---
id: "124"
title: Ink scoreboard
category: multi-style
genre: "head-to-head / sports / personal finance"
technique: [canvas2d, svg, dom]
difficulty: 3
duration_s: 6
narration: false
blurb: "A TV-style scoreboard on rice paper, a splash of India ink bursts into a giant number."
name_vi: "Mực tàu tỉ số"
description: "A TV-style scoreboard on rice paper, a splash of India ink bursts into a giant number."
---

# 124 · Ink scoreboard

Turn a comparison into a final-minute score change. Give each side a short name and leave space for one oversized brushed digit.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Mực tàu tỉ số** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “COMEBACK in just 3 months? 89:47 SAVING 3 2 SPENDING LIVE TURNED AROUND”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.comp-canvas`, `.comp-hud`, `.scoreboard`, `.sb-clock`, `.sb-fill`, `.sb-digit`, `.live-dot`, `.stamp-box`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#0C0A09`, `#111111`, `#C8231E`, `#FFFFFF`, `#F2ECE0`, `#FFFDF6`, `#D52B25`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Hold the old count through the falling ink drop. Shake the board at contact, spread ink along the dry stroke and settle on the revised result.

Check that the score changes once. Use a wet impact followed by the short decay of a distant crowd. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 1.6–2.6 s | `dropP` | `(t - 1.6) / 1.0` |
| 2.6–3.05 s | `burstP` | `(t - 2.6) / 0.45` |
| 3.25–3.9 s | `sp` | `(t - 3.25) / 0.65` |
| 3.7–4.15 s | `fillP` | `(t - 3.7) / 0.45` |
| 4.35–4.6 s | `stampP` | `(t - 4.35) / 0.25` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 124 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
