---
id: "016"
title: Glossy 3D color-swap toy
category: ads
genre: "e-commerce / retail"
technique: [three, dom]
difficulty: 3
duration_s: 6
narration: false
name_vi: "Đồ chơi 3D bóng đổi màu"
description: "Sản phẩm 3D bóng mềm rơi xuống bục tròn, đổi 3 màu kéo theo nền, giá mới đập xuống."
---

# 016 · Glossy 3D color-swap toy

Compare three colorways using a single glossy toy. Keep a constant highlight shape and a distinct complementary backdrop for each swatch.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Bộ ba màu** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “Bộ ba màu Kẹo mềm · bật màu”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`, `[data-beat]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#FFF0DA`, `#201829`, `#FBD7AD`, `#907297`, `#FFF0DD`, `#EEF2FF`, `#6A546D`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Drop the toy into a soft landing. Switch the surface and background together at the two phase boundaries while the toy continues to turn and compress.

Check that the silhouette never jumps at a color switch. Use a rubbery landing and two short switch clicks. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.04–1.13 s | `contact` | `ease(t,.04,1.13)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **three** · Use the Three.js scene and update the camera projection when the design frame changes. Keep world units independent of panel zoom.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 016 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`
- [three.module.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js) · `sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=`
- [three.core.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js) · `sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
