---
id: "092"
title: Cyanotype print with brushed edges
category: faceless
genre: "nature / science facts"
technique: [canvas2d, webgl-shader, dom]
difficulty: 4
duration_s: 6
narration: true
name_vi: "Ảnh in cyanotype mép cọ"
description: "Ảnh in đơn sắc xanh Phổ trên giấy màu nước mép quét cọ, đàn cá voi dưới tia nắng, chữ hiện như rửa ảnh."
---

# 092 · Cyanotype print with brushed edges

Introduce one verified marine fact through a developing blue print. Leave a pale margin around the whale and brush texture on the perimeter.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Cyanotype cá voi ngủ đứng** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “Balaenoptera musculus A blue whale's heart is car-sized. @oceanarchive”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.cyano-canvas`, `.cyano-shader`, `.sci-name`, `.channel-pill`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#F2F4F8`, `#EEEAE0`, `#B8CCE4`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Hold the resting shape, lift into a breach and rotate into the dive. Let the last image develop fully while the animal settles and the fact becomes readable.

Keep the brushed perimeter fixed. Cue a distant splash on reentry and soften it for the reading pause. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 3.4–4 s | `sci.style.opacity` | `smooth(3.4, 4.0, t)` |
| 3.8–4.5 s | `style.opacity` | `smooth(3.8, 4.5, t)` |
| 4.3–5 s | `style.opacity` | `smooth(4.3, 5.0, t)` |
| 4.8–5.4 s | `pill.style.opacity` | `smooth(4.8, 5.4, t)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 092 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
