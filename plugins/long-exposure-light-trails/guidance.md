---
id: "103"
title: Long-exposure light trails
category: ads
genre: "dance studio / evening movement class"
technique: [canvas2d, dom]
difficulty: 3
duration_s: 6
narration: false
name_vi: "Vệt sáng phơi sáng dài"
description: "Phòng tối, bóng người mờ, đèn LED ở tay chân vẽ vệt neon phơi sáng rồi tự viết thành chữ sáng."
---

# 103 · Long-exposure light trails

Write one short word with moving lights over a dark field. Plan strokes in drawing order and leave negative space for the event details.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Vệt sáng phơi sáng lâu** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “LUMINA STUDIO THURSDAY EVENING CLASS”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.light-canvas`, `[data-end]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#0E121C`, `#FFFFFF`, `#BFF0F0`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Establish the path with a bright moving tip. Accumulate the readable word through the middle interval, then dim the trails before the closing line reaches full contrast.

Check the counters of letters at peak glow. Fade an airy pass into quiet room tone. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 2.1–4.1 s | `wordProgress` | `smooth(2.1, 4.1, t)` |
| 4.3–5.2 s | `trailDim` | `smooth(4.3, 5.2, t)` |
| 4.4–5.1 s | `endEl.style.opacity` | `smooth(4.4, 5.1, t)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 103 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
