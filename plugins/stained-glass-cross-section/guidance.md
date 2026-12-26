---
id: "141"
title: Stained-glass cross-section
category: multi-style
genre: "\"what's inside\" explainer / structure / cost breakdown"
technique: [webgl-shader, svg, dom]
difficulty: 4
duration_s: 6
narration: false
blurb: "An object painted like red-green-gold stained glass on black, a scan plane splitting its layers, the slices fanning out into a glass fan."
name_vi: "Tranh kính cắt lớp"
description: "An object painted like red-green-gold stained glass on black, a scan plane splitting its layers, the slices fanning out into a glass fan."
---

# 141 · Stained-glass cross-section

Present a decorative cross-section as a scanning instrument. Divide the rind, colored glass wedges and dark seeds into repeatable slices.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Tranh kính cắt lớp** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “VIEW · AXIAL W 400 / L 40 Inside the stained-glass core DRAG FAST ×12 SLICE 001 / 120 Δ 1.2 mm”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.comp-canvas`, `.slider-fill`, `.slider-knob`, `.slice-num`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#050505`, `#8A8A8A`, `#F4C542`, `#FF2E7A`, `#FFFFFF`, `#D4A017`, `#FFFDF2`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Fan the slices in depth while a bright plane travels through them. Keep the ruler and viewfinder fixed so the changing section remains measurable.

Check the layer order where the plane meets the rind. Pair the passage with a low glass resonance. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 2.6–4.4 s | `fanP` | `(t - 2.6) / 1.8` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 141 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
