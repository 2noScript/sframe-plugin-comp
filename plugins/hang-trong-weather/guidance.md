---
id: "107"
title: Hang Trong weather
category: viet-nam
genre: "bulletin / seasonal tips / forecast"
technique: [svg, canvas2d, dom]
difficulty: 3
duration_s: 6
narration: false
blurb: "Hang Trong folk-print clouds curl into forecast cards, a pink silk ribbon flips the cards, a raindrop spreads into a map."
name_vi: "Hàng Trống khí tượng"
description: "Hang Trong folk-print clouds curl into forecast cards, a pink silk ribbon flips the cards, a raindrop spreads into a map."
---

# 107 · Hang Trong weather

Turn a financial comparison into a folk-print weather report. Assign four conditions to four cards and keep the final seal separate from the readings.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Dự báo tranh Hàng Trống** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “1008 hPa 1014 hPa Your wallet: sunny or rainy? FOLK PRINT BULLETIN MON 29° SUNNY TUE 26° CLOUD WED 24° RAIN THU…”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.do-paper`, `.cloud-left`, `.cloud-right`, `.cloud-center`, `.raindrop`, `.ripple-circle`, `.ht-seal`, `.card-1`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#2A1C12`, `#2F6AA3`, `#EFE0C2`, `#F6ECD8`, `#8A6F4A`, `#C8324A`, `#A8CDA4`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Flip the cards in sequence. Drop one bead of rain into the clear space, expand its ripple and place the vermilion seal as the wave fades.

Keep each reading legible after the flip. Follow the drop with a heavier woodblock knock. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0–0.7 s | `cIn` | `smooth(0.0, 0.7, t)` |
| 3.3–3.8 s | `dropP` | `(t - 3.3) / 0.5` |
| 3.8–4.7 s | `ripP` | `smooth(3.8, 4.7, t)` |
| 4.5–4.85 s | `sp` | `smooth(4.5, 4.85, t)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 107 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
