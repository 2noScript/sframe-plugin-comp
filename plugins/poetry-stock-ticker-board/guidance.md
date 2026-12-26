---
id: "128"
title: Poetry stock ticker board
category: viet-nam
genre: "quotes / financial verse"
technique: [canvas2d, dom]
difficulty: 2
duration_s: 6
narration: false
blurb: "A stock-exchange LED board scrolls a poem; the text stops exactly on the rhyme, the rhyme cell glows green, the price board flips green and red."
name_vi: "Bảng điện chứng khoán thơ"
description: "A stock-exchange LED board scrolls a poem; the text stops exactly on the rhyme, the rhyme cell glows green, the price board flips green and red."
---

# 128 · Poetry stock ticker board

Turn a pair of rhyming lines into an exchange display. Choose two endings that fit a shared column and separate them from the lower ticker.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Bảng điện chứng khoán thơ** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “RHYME EXCHANGE · PM 14:45:00 RHYME LOCK ▲ TICKER PRICE +/− % SAVE 128.4 +4.2 +3.38% RHYME 164.0 +10.8 +7.00% IMP…”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.comp-canvas`, `.led-clock`, `.rhyme-badge`, `.row-ceil`, `.closing-line`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#3DFF7A`, `#FFB21A`, `#2C261D`, `#16130F`, `#D66BFF`, `#0B0A09`, `#FFF1D6`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Slide both lines along clipped dot-matrix strips. Align the matching syllables under one highlight and keep the lowest ribbon moving through the pause.

Preview long accents and the last character of each rhyme. Use two short relay stops as the lines align. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 4.1–4.6 s | `closingLine.style.opacity` | `(t - 4.1) / 0.5` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 128 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
