---
id: "048"
title: Cut-and-paste photocopy zine
category: ads
genre: "streetwear / fashion retail"
technique: [svg, canvas2d, dom]
difficulty: 3
duration_s: 6
narration: false
name_vi: "Zine photocopy cắt dán"
description: "Trang zine đen trắng tram chấm điểm đỏ cam: chữ cắt báo, kéo cắt sticker, băng keo dán."
---

# 048 · Cut-and-paste photocopy zine

Announce a small print event with a torn headline, a clipped picture and a strip carrying the venue and time.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Zine photocopy cắt dán** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “ZINE ISSUE 09 RAW COPY HAND 50 COPIES TAPE A FRIDAY · 8PM · ZINE.CLUB”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-noise]`, `.comp-template-scene`, `[data-scrap-1]`, `[data-scrap-2]`, `[data-scrap-3]`, `[data-scissors]`, `[data-tape]`, `[data-marker]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#141414`, `#EBEBEA`, `#E64833`, `#FFFFFF`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Let each word land at a slightly different tilt. Track the scissors around the oval cut and resolve the wobble before the event details become the focus.

Check that the cut edge follows the blades. Alternate close snips with a low copier rhythm. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 1.4–3.2 s | `sp` | `(t - 1.4) / 1.8` |
| 3.6–3.95 s | `mp` | `(t - 3.6) / 0.35` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 048 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
