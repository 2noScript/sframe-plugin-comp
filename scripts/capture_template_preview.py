#!/usr/bin/env python3
"""Capture a template Comp at the same frame indexes in worker and WebView."""

import argparse
import json
import shutil
import struct
import subprocess
from decimal import Decimal, InvalidOperation
from pathlib import Path
from tempfile import TemporaryDirectory


PACK_ROOT = Path(__file__).resolve().parents[1]
MANIFEST = PACK_ROOT / "plugin.json"
FPS = 30
TICKS_PER_SECOND = 120_000
TICKS_PER_FRAME = TICKS_PER_SECOND // FPS
MAX_PREVIEW_SECONDS = 6


def run(command: list[str], *, cwd: Path | None = None) -> str:
    result = subprocess.run(command, cwd=cwd, capture_output=True, text=True, check=False)
    if result.returncode != 0:
        raise RuntimeError(f"{' '.join(command)} failed:\n{result.stdout}{result.stderr}")
    return result.stdout


def sframe(*args: str, cwd: Path | None = None) -> dict:
    response = json.loads(run(["sframe", *args, "--json"], cwd=cwd))
    if not response["ok"]:
        raise RuntimeError(json.dumps(response["error"], ensure_ascii=False))
    return response["result"]


def read_dimensions(frame_path: Path) -> tuple[int, int]:
    with frame_path.open("rb") as frame:
        header = frame.read(24)
    if len(header) != 24 or header[:16] != b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR":
        raise ValueError(f"Invalid PNG capture at {frame_path}")
    return struct.unpack(">II", header[16:24])


def check_ratio(frame_path: Path) -> None:
    width, height = read_dimensions(frame_path)
    if not height or height * 16 != width * 9:
        raise ValueError(f"Expected a 16:9 capture at {frame_path}, found {width} × {height}")


def capture_worker(project: Path, source: str, frames: list[int], destination: Path) -> dict[int, Path]:
    ticks = ",".join(str(frame * TICKS_PER_FRAME) for frame in frames)
    result = sframe(
        "snapshot", str(project), "--source", source, "--ticks", ticks,
        "--backend", "worker", "--max-edge", "960", "--output", str(destination),
    )
    snapshots = {entry["position_ticks"] // TICKS_PER_FRAME: Path(entry["path"]) for entry in result["snapshots"]}
    if set(snapshots) != set(frames):
        raise ValueError("The worker returned a different set of frame indexes")
    for frame_path in snapshots.values():
        check_ratio(frame_path)
    return snapshots


def capture_webview(project: Path, source: str, frames: list[int], destination: Path) -> dict[int, Path]:
    # Use millisecond values at or just after each frame boundary. WebView maps
    # seconds down to the previous whole frame.
    times = ",".join(str((frame * 1000 + FPS - 1) // FPS / 1000) for frame in frames)
    result = sframe(
        "snapshot", str(project), "--source", source, "--at", times,
        "--fps", str(FPS), "--backend", "webview", "--output", str(destination),
    )
    snapshots = {entry["frame"]: Path(entry["path"]) for entry in result["snapshots"]}
    if set(snapshots) != set(frames):
        raise ValueError("WebView returned a different set of frame indexes")
    for frame_path in snapshots.values():
        check_ratio(frame_path)
    return snapshots


def frame_at(seconds: str) -> int:
    try:
        value = Decimal(seconds) * FPS
    except InvalidOperation as error:
        raise argparse.ArgumentTypeError(f"Invalid time {seconds}") from error
    if not value.is_finite() or value < 0:
        raise argparse.ArgumentTypeError("Time must be nonnegative and finite")
    return int(value)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("id", help="Three-digit Comp template ID")
    parser.add_argument("--at", nargs="+", type=frame_at, required=True, metavar="SECONDS")
    parser.add_argument("--select", type=frame_at, required=True, metavar="SECONDS")
    parser.add_argument("--output", type=Path, required=True, help="New directory for review frames")
    args = parser.parse_args()

    items = json.loads(MANIFEST.read_text(encoding="utf-8"))["items"]
    entry = next((item for item in items if item["id"] == args.id), None)
    if entry is None or entry["kind"] != "comp_template":
        parser.error(f"Unknown Comp template {args.id}")
    preview = (PACK_ROOT / entry["entry"]).parent / "preview"
    for filename in ("index.html", "style.css", "animation.js"):
        if not (preview / filename).is_file():
            parser.error(f"Comp {args.id} needs an authored preview at {preview / filename}")
    frames = sorted(set(args.at))
    if len(frames) < 4 or args.select not in frames:
        parser.error("Provide at least four distinct frames and include the selected time in --at")
    output = args.output.resolve()
    if output.exists():
        parser.error(f"Review output already exists at {output}")
    if not shutil.which("sframe") or not shutil.which("cwebp"):
        parser.error("The preview review uses the sframe and cwebp commands")

    try:
        with TemporaryDirectory(prefix="sframe-template-") as temporary:
            project = Path(temporary)
            result = sframe("project", "create", str(project), "--name", f"Template {args.id}")
            project = Path(result["entry"]).parent
            source = f"clips/comp/template-{args.id}"
            package = project / source
            shutil.copytree(preview, package)
            validation = sframe("validate-comp", str(package))
            duration = validation["duration_ticks"]
            if not 0 < duration <= MAX_PREVIEW_SECONDS * TICKS_PER_SECOND:
                raise ValueError(f"Library samples must be at most {MAX_PREVIEW_SECONDS} seconds")
            if frames[-1] * TICKS_PER_FRAME >= duration:
                raise ValueError("All review times must be inside the sample duration")
            output.mkdir(parents=True)

            worker = capture_worker(project, source, frames, output / "worker")
            webview = capture_webview(project, source, frames, output / "webview")
            for backend, snapshots in (("worker", worker), ("webview", webview)):
                content = {path.read_bytes() for path in snapshots.values()}
                if len(content) < 2:
                    raise ValueError(f"The Comp produced identical frames in {backend}")
            other = frames[-1] if frames[-1] != args.select else frames[0]
            seek = capture_worker(project, source, [other, args.select], output / "seek")
            if worker[args.select].read_bytes() != seek[args.select].read_bytes():
                raise ValueError("The selected worker frame changed after a seek")

            candidate = output / "thumb.webp"
            run(["cwebp", "-quiet", "-q", "92", "-resize", "640", "360", str(worker[args.select]), "-o", str(candidate)])
            summary = {"id": args.id, "fps": FPS, "selected_frame": args.select, "candidate": str(candidate)}
            summary["frames"] = [{"index": index, "worker": str(worker[index]), "webview": str(webview[index])} for index in frames]
            print(json.dumps(summary, indent=2))
    except (OSError, ValueError, RuntimeError) as error:
        parser.exit(1, f"Template {args.id}: {error}\n")


if __name__ == "__main__":
    main()
