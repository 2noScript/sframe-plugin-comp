---
id: "096"
title: 3D molten metal macro
category: ads
genre: "jewelry / goldsmith shop"
technique: [three, webgl-shader, dom]
difficulty: 5
duration_s: 6
narration: false
name_vi: "Kim loại nóng chảy macro 3D"
description: "Cận cảnh 3D ấm: kim loại nóng chảy phát sáng rót vào khuôn, loé trắng, thành phẩm bóng gương xoay trên nền đen."
---

# 096 · 3D molten metal macro

Show the transformation from glowing metal to a finished ring. Establish the vessel and workbench at macro scale before revealing the polished edge.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Đúc nhẫn vàng lỏng** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “AURELIA rings cast just for you”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`, `[data-flash]`, `[data-end]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#1A0A04`, `#E8B84A`, `#FF7A18`, `#FFF8DC`, `#FFB84D`, `#FF6A18`, `#F3E2B0`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Lead the eye along the pour. Compress the hottest transition into a brief flare near the end of the fourth second, matching the highlight to the ring that follows.

Check the shape on both sides of the flare. Turn the furnace bed down for a small bright contact sound. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.2–3.2 s | `pourP` | `ease(t, 0.2, 3.2)` |
| 4.15–4.75 s | `endEl.style.opacity` | `ease(t, 4.15, 4.75)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **three** · Use the Three.js scene and update the camera projection when the design frame changes. Keep world units independent of panel zoom.
- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 096 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`
- [three.module.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js) · `sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=`
- [three.core.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js) · `sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
