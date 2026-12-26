---
id: "037"
title: Ten materials, one composition
category: multi-style
genre: "style showcase / design"
technique: [webgl-shader, canvas2d, svg, dom]
difficulty: 5
duration_s: 6
narration: false
name_vi: "Mười chất liệu một bố cục"
description: "Cùng một cảnh vẽ lại liên tục qua mười chất liệu: sơn dầu, LED, dither, dao động ký, hạt nhựa…"
---

# 037 · Ten materials, one composition

Demonstrate ten surface treatments with a single sun and mountain composition. Lock the horizon, feature points and material label position.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Mười chất liệu một bố cục** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “01 · OIL PAINT ONE SCENE · TEN MATERIALS”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`, `[data-tag]`, `[data-progress]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#101420`, `#F8FAFC`, `#FBBF24`, `#1D3557`, `#E76F51`, `#F4A261`, `#FFE6A7`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Carry the same contour across every switch. Change the mark system from paint to illuminated dots, trace lines, wood or sand while keeping the sun registered.

Scrub across adjacent styles to detect silhouette jumps. Vary texture sounds at the swaps without restarting the ambience. Sound cues are production suggestions. Check the media track separately.

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 037 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
