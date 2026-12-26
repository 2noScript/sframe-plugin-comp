---
id: "001"
title: Hypothetical black hole
category: faceless
genre: "space science / \"what if\""
technique: [webgl-shader, svg, dom]
difficulty: 4
duration_s: 6
narration: true
name_vi: "Hố đen giả định"
description: "Shader vũ trụ cho câu hỏi \"nếu như\". Một con số đổi dần trên thẻ đồng hồ."
---

# 001 · Hypothetical black hole

Make an invisible force legible with a human scale reference. Lock the dark core in place and keep a bright suit and its tether on the open side.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Hypothetical black hole** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “WHAT IF ? EP. 08 YOU TIME ×1.00”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.bh-shader`, `.bh-astronaut`, `.bh-astro-legs`, `.bh-astro-glow`, `.bh-tether`, `.bh-card`, `.bh-card-val`, `.bh-subs`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#3B2A26`, `#FFFFFF`, `#F3EDE4`, `#F5A93B`, `#FF6A4D`, `#E0522C`, `#D96B38`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Follow the astronaut inward. Let the time readout decelerate before the suit elongates. Stretch only the stressed word when the silhouette pulls apart.

Watch the tether endpoint during the stretch. Thin the radio hiss as the time multiplier falls. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0–6 s | `zoom` | `easeIn(0.0, 6.0, s)` |
| 0.2–5.8 s | `drift` | `smooth(0.2, 5.8, s)` |
| 0.8–5.4 s | `rot` | `smooth(0.8, 5.4, s)` |
| 2.2–5.4 s | `dilation` | `easeIn(2.2, 5.4, s)` |
| 3.9–5.8 s | `stretch` | `easeIn(3.9, 5.8, s)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 001 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
