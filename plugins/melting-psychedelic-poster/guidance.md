---
id: "102"
title: Melting psychedelic poster
category: ads
genre: "drinks / smoothie shop"
technique: [svg, webgl-shader, dom]
difficulty: 4
duration_s: 6
narration: false
name_vi: "Áp phích psychedelic tan chảy"
description: "Áp phích ảo giác thập niên 60 màu chói: chữ méo sóng, cả khung tan chảy xoáy vào tâm thành nền paisley."
---

# 102 · Melting psychedelic poster

Turn one fruit flavor into a bright product poster. Prepare a mango silhouette, a cup, a ring of rays and a short name.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Áp-phích tan chảy 1960** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “CF COOL FRESH COOL FRESH COOL FRESH JUICES · FAST SHIP”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.psych-shader`, `.mango-intro`, `.cup-reveal`, `.psych-title`, `[data-plate]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#1E0E2A`, `#F4E6C8`, `#E0208A`, `#A8E83A`, `#3A3AD8`, `#3A1A6A`, `#F28A1A`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Twist the fruit inward as the cup expands from the same center. Keep a small wave in the title and delay the lower nameplate until the rays have opened.

Watch the cup center across the exchange. Use a wet spiral sound followed by a firm cup landing. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 1.4–2.2 s | `mangoOut` | `smooth(1.4, 2.2, t)` |
| 2.1–3 s | `cupP` | `smooth(2.1, 3.0, t)` |
| 4–4.6 s | `pp` | `smooth(4.0, 4.6, t)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 102 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
