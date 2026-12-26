---
id: "015"
title: 3D construction time-lapse diorama
category: ads
genre: "construction contractor advertising"
technique: [three, dom]
difficulty: 4
duration_s: 6
narration: false
name_vi: "Diorama 3D tua nhanh công trình"
description: "Khối đất isometric trên biển mây, cần cẩu dựng nhà theo giai đoạn, trời trôi ngày sang đêm."
---

# 015 · 3D construction time-lapse diorama

Compress a building project into a miniature on a floating base. Make each floor a separate rigid unit and silhouette the crane against the sky.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Xây trên mây** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “Xây trên mây Móng · khung · hoàn thiện”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#FFF0DA`, `#201829`, `#FBD7AD`, `#B8A6A9`, `#FFF0DD`, `#EEF2FF`, `#6A546D`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Lower the floors in sequence while the cable crosses the site. Drift the clouds laterally and turn the sky toward dusk as the camera settles on the finished form.

Check floor seams and cable clearance at every landing. Reduce the construction clatter as the light changes. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.3–4.51 s | `cable.position.x` | `ease(t,.3,4.51)` |
| 2.05–5.8 s | `evening` | `ease(t,2.05,5.8)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **three** · Use the Three.js scene and update the camera projection when the design frame changes. Keep world units independent of panel zoom.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 015 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`
- [three.module.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js) · `sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=`
- [three.core.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js) · `sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
