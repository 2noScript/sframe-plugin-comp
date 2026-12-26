---
id: "041"
title: Tilt-shift miniature model
category: ads
genre: "restaurant advertising"
technique: [three, webgl-shader, dom]
difficulty: 5
duration_s: 6
narration: false
name_vi: "Mô hình tí hon tilt-shift"
description: "Góc phố đêm 3D như mô hình đồ chơi, tilt-shift nhoè trên dưới, máy lao vào lò nướng."
---

# 041 · Tilt-shift miniature model

Introduce a tiny pizzeria from above. Establish the awning, pavement tables and a bright oven opening as three depth markers.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Mô hình tí hon tilt-shift** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “WOOD-FIRED · 450°C BAKED IN 90 SECONDS FORNO NAPOLI”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`, `[data-card]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#14172B`, `#F8FAFC`, `#FF5E7E`, `#FFE2A8`, `#FFFFFF`, `#FACC15`, `#DC2626`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Fly continuously down from the roofline, cross the sign and finish inside the warm opening. Move the sharp focus strip toward the destination as the façade grows.

Check awning clearance along the dive. Let street chatter fade into a close fire crackle. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 4.2–4.7 s | `cardEl.style.opacity` | `(t - 4.2) / 0.5` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **three** · Use the Three.js scene and update the camera projection when the design frame changes. Keep world units independent of panel zoom.
- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 041 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`
- [three.module.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js) · `sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=`
- [three.core.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js) · `sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
