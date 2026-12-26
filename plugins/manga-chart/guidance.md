---
id: "109"
title: Manga chart
category: multi-style
genre: "finance / rising-falling figures / breaking news"
technique: [svg, canvas2d, dom]
difficulty: 3
duration_s: 6
narration: false
blurb: "A black-and-white screentone comic page, a green candlestick punches through the panel border with a BOOM sound word."
name_vi: "Biểu đồ manga"
description: "A black-and-white screentone comic page, a green candlestick punches through the panel border with a BOOM sound word."
---

# 109 · Manga chart

Dramatize a metric breaking a prior range. Put a verified comparison on a candlestick chart inside a heavy comic border.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Biểu đồ manga phá khung** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “MONEY SAVED SKYROCKETS 2X! HOLD ×12 BOOM! Again next month?”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.screentone-canvas`, `.green-rocket`, `.shards`, `.boom-star`, `.speech-bubble`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#111111`, `#F6F2E8`, `#19C46A`, `#777777`, `#7FE3AE`, `#FFFFFF`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Build small bars in order. Drive one bar through the top rule, throw fragments from that contact and bring in a question after the impact space clears.

Keep the baseline visible and label illustrative values. Time the crack to the first broken pixel of the border. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 2.4–2.95 s | `rp` | `smooth(2.4, 2.95, t)` |
| 2.75–3.15 s | `burst` | `smooth(2.75, 3.15, t)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 109 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
