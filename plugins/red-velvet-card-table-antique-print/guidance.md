---
id: "098"
title: Red velvet card table, antique print
category: faceless
genre: "horoscope / daily tarot"
technique: [svg, dom, canvas2d]
difficulty: 3
duration_s: 6
narration: false
name_vi: "Bàn bài nhung đỏ in cổ"
description: "Ba lá bài in thạch bản cũ trên nền nhung đỏ cạnh ngọn nến, lá giữa lật phóng to, thẻ giấy kem kết."
---

# 098 · Red velvet card table, antique print

Present three symbolic cards on velvet with one central choice and a short interpretation on paper. Use candlelight to separate brass edges from cloth.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Bàn bài tarot nhung đỏ** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “— IV — THE SUN — IX — THE MOON — VII — THE STAR Today: The Star. Just begin. · @astrodaily”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.velvet-canvas`, `.card-center`, `.card-left`, `.card-right`, `.candle-flame`, `.flame-halo`, `.sparkles`, `[data-oracle]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#1C1412`, `#EDE3CC`, `#E8B83A`, `#120406`, `#FFB060`, `#B08A44`, `#2A1408`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Flip the center card first and move it closer for a read. Settle it into the row before revealing the neighbors and sliding up the interpretation.

Check front lettering after each turn. Use one soft card slide followed by two quieter turns. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.4–1 s | `cFlip` | `smooth(0.4, 1.0, t)` |
| 0.4–1.15 s | `zoomUp` | `smooth(0.4, 1.15, t)` |
| 2.2–2.9 s | `zoomUp` | `smooth(2.2, 2.9, t)` |
| 3.9–4.5 s | `op` | `smooth(3.9, 4.5, t)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.

For a sample copy, run `sframe comp init --template 098 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
