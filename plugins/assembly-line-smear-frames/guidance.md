---
id: "133"
title: Assembly-line smear frames
category: multi-style
genre: "speed / process / productivity"
technique: [svg, dom]
difficulty: 3
duration_s: 6
narration: false
blurb: "Animated objects stretched into long multi-eyed smears on a conveyor belt, shooting through 3 dashboard columns then snapping back to the standard shape."
name_vi: "Nét nhòe dây chuyền"
description: "Animated objects stretched into long multi-eyed smears on a conveyor belt, shooting through 3 dashboard columns then snapping back to the standard shape."
---

# 133 · Assembly-line smear frames

Explain throughput with a conveyor and a dashboard. Set the old and new rates on the same unit basis and give the runner a clear route.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Nét nhòe dây chuyền** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “SMEAR LINE · UNIT 04 RUNNING 3× FASTER ON THE LINE THROUGHPUT 50 → 180 / MIN”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.comp-canvas`, `.bar-fill`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#15171C`, `#FFC928`, `#FFFFFF`, `#19C37D`, `#F3EFE6`, `#2A2D35`, `#2F6BFF`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Roll the belt, stretch the figure briefly between strong poses and let each nearby column bulge as the figure passes. Resolve the number sharply after the burst.

Verify the stated multiplier from the displayed values. Accelerate the roller sound through the smear. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 1.2–3.4 s | `smearP` | `(t - 1.2) / 2.2` |
| 3.4–3.95 s | `snapP` | `(t - 3.4) / 0.55` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 133 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
