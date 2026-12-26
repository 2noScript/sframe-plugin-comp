---
id: "009"
title: Green terminal board, compound interest
category: faceless
genre: "personal finance"
technique: [svg, dom]
difficulty: 2
duration_s: 6
narration: false
name_vi: "Bảng terminal xanh lãi kép"
description: "Bảng điều khiển nền đen xanh lá: số lớn đếm lên, đường cong tự vẽ, thanh so sánh chốt kết."
---

# 009 · Green terminal board, compound interest

Compare deposits with compound growth. Provide a periodic contribution, rate, compounding interval and total term. Reserve a dark margin for units.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Green terminal board, compound interest** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “> COMPOUND · CALC COFFEE -$2 · AUTO-SEND ON · 8%/YR $100/MONTH FOR 25 YEARS TOTAL ASSETS · YEAR 0 $0 > 300 depos…”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.term-cursor`, `.term-year`, `.term-kpi-val`, `.term-curve`, `.term-area`, `.term-dot`, `.term-split`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#22E584`, `#64748B`, `#F5C542`, `#5B826D`, `#060A08`, `#7CA38E`, `#143020`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Grow the plotted area up to the displayed year. Let the terminal digits follow the same calculation. Introduce the two comparison bars when the curve separates clearly.

Verify a zero-rate run against total deposits. Use small terminal taps on year changes and pause on the final comparison. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.3–4.9 s | `prog` | `smooth(0.3, 4.9, s)` |
| 4.5–5.2 s | `splitP` | `smooth(4.5, 5.2, s)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 009 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
