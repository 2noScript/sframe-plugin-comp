---
id: "049"
title: Floating isometric voxel island
category: ads
genre: "garden / landscape design"
technique: [three, dom]
difficulty: 4
duration_s: 6
narration: false
name_vi: "Đảo voxel isometric lơ lửng"
description: "Hòn đảo khối lập phương nhìn isometric nổ tung thành hàng trăm khối rồi tự lắp lại."
---

# 049 · Floating isometric voxel island

Transform a neglected lot on a floating voxel base. Separate the soil, lawn squares, deck, tree and string lights into independently movable layers.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Đảo voxel isometric lơ lửng** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “BEFORE · OVERGROWN LOT CEDAR DECK CHECKER LAWN STRING LIGHTS BUILD YOUR YARD →”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`, `[data-before]`, `[data-features]`, `[data-cta]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#2F3E46`, `#3F4D38`, `#E2E8F0`, `#14532D`, `#FFFFFF`, `#15803D`, `#FFF6E0`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Lift the blocks off the core, turn the site bright, then bring the improved surface back onto the same grid. Shift toward evening for the lights.

Check every block meets the grid on return. Pan small placement clicks along the deck. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 1.3–2.15 s | `expOut` | `(t - 1.3) / 0.85` |
| 2.2–3.15 s | `expIn` | `(t - 2.2) / 0.95` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **three** · Use the Three.js scene and update the camera projection when the design frame changes. Keep world units independent of panel zoom.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 049 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`
- [three.module.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js) · `sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=`
- [three.core.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js) · `sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
