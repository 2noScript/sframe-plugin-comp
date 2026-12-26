---
id: "121"
title: Cloisonne forecast
category: viet-nam
genre: "forecast / event calendar / personal finance"
technique: [webgl-shader, svg, dom]
difficulty: 4
duration_s: 6
narration: false
blurb: "A cloisonne enamel sky with gold wire, AR-style floating forecast cards and a stream of light that fires the card from gray to glowing enamel."
name_vi: "Pháp lam dự báo"
description: "A cloisonne enamel sky with gold wire, AR-style floating forecast cards and a stream of light that fires the card from gray to glowing enamel."
---

# 121 · Cloisonne forecast

Build an enamel dial for a weather comparison. Partition the sky and lower rosette with continuous gold boundaries and leave a margin for the question.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Pháp lam dự báo** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “FORECAST · CLOISONNÉ How rainy is your week? Chạm ánh sáng để nung màu men”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.comp-canvas`, `.title-box`, `.caption-pill`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#FFF7DE`, `#26B2A8`, `#F5BE28`, `#06173A`, `#1A4AAA`, `#0E2660`, `#D63A22`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Pass heat diagonally across the surface. Introduce the glass reflection behind the raised wire and use the changed color cells to direct attention to the reading.

Check that the wire remains continuous through the brightest sweep. Let a soft kiln hiss resolve into a glass tap. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 4.4–4.85 s | `capP` | `(t - 4.4) / 0.45` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 121 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
