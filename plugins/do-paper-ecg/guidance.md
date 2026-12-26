---
id: "116"
title: Do paper ECG
category: viet-nam
genre: "general health / life rhythm / personal finance"
technique: [canvas2d, dom]
difficulty: 3
duration_s: 6
narration: false
blurb: "An ECG line runs across do paper, each beat raising paper fibers into a shape, the highest peak tears the paper and red thread stitches it shut."
name_vi: "Giấy dó điện tim"
description: "An ECG line runs across do paper, each beat raising paper fibers into a shape, the highest peak tears the paper and red thread stitches it shut."
---

# 116 · Do paper ECG

Represent a spending pattern as a pulse drawn on fibrous paper. Identify the event that breaks the line and the correction that repairs it.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Nhịp tim giấy dó** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “PULSE LOG · SPENDING Why so broke by month-end?”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.ecg-canvas`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#EFE6D2`, `#5C462C`, `#241A12`, `#B02C24`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Write the trace across the page, tear the substrate at the large disturbance and stitch the gap closed as the line continues along its course.

Check that the repaired edges meet. Let the tear interrupt the pencil noise and follow with thread pulls. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.2–4.6 s | `traceP` | `smooth(0.2, 4.6, t)` |
| 3.1–3.6 s | `tearP` | `smooth(3.1, 3.6, t)` |
| 4–5.2 s | `stitchP` | `smooth(4.0, 5.2, t)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 116 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
