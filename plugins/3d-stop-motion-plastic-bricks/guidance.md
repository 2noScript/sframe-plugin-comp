---
id: "093"
title: 3D stop-motion plastic bricks
category: ads
genre: "toy store / kids event"
technique: [three, webgl-shader, dom]
difficulty: 4
duration_s: 6
narration: false
name_vi: "Gạch nhựa 3D stop-motion"
description: "Gạch nhựa bóng 3D tự bay vào khớp kiểu stop-motion macro, chữ ghép bằng nút tròn, bokeh nhiều màu."
---

# 093 · 3D stop-motion plastic bricks

Invite viewers to a build challenge. Keep a studded green base and a dark letter board behind a stackable robot.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Gạch nhựa ráp rô-bốt** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “Gạch nhựa ráp rô-bốt 12fps Stop-Motion BRICK LAB Build-off · Sat 9:00”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`, `.brick-sign`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#1E5AC8`, `#4E425C`, `#D0201C`, `#F2B81C`, `#2EA82E`, `#1A1A1A`, `#F2F0EA`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Snap body blocks into registered poses in discrete steps. Give the eyes a clear beat before activating the small rocket flames against the soft background.

Test each foot against the stud spacing. Align short plastic clicks with arrivals rather than every sampled frame. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 3.8–4.4 s | `hover` | `ease(t, 3.8, 4.4)` |
| 4.5–5.05 s | `signP` | `ease(t, 4.5, 5.05)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **three** · Use the Three.js scene and update the camera projection when the design frame changes. Keep world units independent of panel zoom.
- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 093 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`
- [three.module.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js) · `sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=`
- [three.core.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js) · `sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
