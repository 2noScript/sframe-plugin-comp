---
id: "105"
title: Corner-street 3D illusion LED billboard
category: ads
genre: "ice cream / snacks / F&B"
technique: [three, dom]
difficulty: 5
duration_s: 6
narration: false
name_vi: "Biển LED 3D ảo giác góc phố"
description: "Biển LED 3D anamorphic ôm góc toà nhà đêm mưa: sản phẩm và mascot như lao ra khỏi màn hình."
---

# 105 · Corner-street 3D illusion LED billboard

Stage a forced-perspective display around a building corner. Use the corner seam, a layered cone and a stable street-level viewing position.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Biển LED góc phố** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “Biển LED góc phố Ảo giác góc nhìn”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#FFF0DA`, `#201829`, `#FBD7AD`, `#484661`, `#FFF0DD`, `#EEF2FF`, `#6A546D`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Keep the display planes anchored to the building. Move the cone forward and slightly upward past the apparent frame, rocking it enough to expose depth.

Check the silhouette against both screen edges. Let the passing rush grow only as the tip approaches. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.82–4.52 s | `emerge` | `ease(t,.82,4.52)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **three** · Use the Three.js scene and update the camera projection when the design frame changes. Keep world units independent of panel zoom.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 105 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`
- [three.module.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js) · `sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=`
- [three.core.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js) · `sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
