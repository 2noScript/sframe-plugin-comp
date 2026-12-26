---
id: "118"
title: Spreadsheet aquarium
category: multi-style
genre: "personal finance / number comparison"
technique: [canvas2d, dom]
difficulty: 3
duration_s: 6
narration: false
blurb: "A spreadsheet sunk in a fish tank: each row of numbers is a fish, and the biggest one swims into the winning row."
name_vi: "Bể cá bảng tính"
description: "A spreadsheet sunk in a fish tank: each row of numbers is a fish, and the biggest one swims into the winning row."
---

# 118 · Spreadsheet aquarium

Find the largest value in a small table by turning its cells into an aquarium. Keep the formula, row labels and number column visible.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Bảng tính dưới bể cá** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “=MAX(B2:B6) Where did your money swim? Eating out = $1,200 (TOP ROW)”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.aqua-canvas`, `[data-winner]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#21A366`, `#FFFFFF`, `#0F4B47`, `#144A32`, `#0E3834`, `#FF6A1A`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Move the fish through the grid before drawing attention to the winning row. Slide up the result only after the selection has nearly settled.

Recalculate the maximum when replacing the numbers. Use bubbling under the movement and one selection click. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 3.4–4.3 s | `selectP` | `smooth(3.4, 4.3, t)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 118 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
