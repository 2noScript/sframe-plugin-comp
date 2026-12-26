---
id: "059"
title: Windswept anime backdrop
category: faceless
genre: "anime story / inspirational"
technique: [canvas2d, webgl-shader, svg, dom]
difficulty: 4
duration_s: 6
narration: true
name_vi: "Phông nền anime gió lộng"
description: "Phông nền anime vẽ tay: đồi cỏ lộng gió, mây khổng lồ, camera ngước theo vật bay tới mặt trời."
---

# 059 · Windswept anime backdrop

Send a paper plane from a windy hill toward the sun. Repeat the wind direction in grass, loose ribbon and high streaks.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Phông nền anime gió lộng** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “Every breeze carries a promise Look up and fly”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`, `[data-line-1]`, `[data-line-2]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#4F6D9C`, `#FDF6E9`, `#FDE047`, `#2F4B82`, `#749FD4`, `#E2D4F0`, `#9586B8`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Start near the silhouetted figure. Carry the plane diagonally up while tilting the hill out of view. Let three values of cloud shading frame the last bright interval.

Check that the plane stays separated from the cloud highlight. Shift the sound from grass rustle to open air. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.8–5.2 s | `planeP` | `(t - 0.8) / 4.4` |
| 1.2–5 s | `tilt` | `(t - 1.2) / 3.8` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 059 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
