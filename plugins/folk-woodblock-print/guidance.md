---
id: "025"
title: Folk woodblock print
category: faceless
genre: "folk tales / East Asian mythology"
technique: [svg, canvas2d, dom]
difficulty: 4
duration_s: 6
narration: true
name_vi: "Tranh khắc gỗ dân gian"
description: "Sóng chàm cuộn bọt, truyện dân gian kể bằng mảng màu phẳng."
---

# 025 · Folk woodblock print

Turn a fishing tale into a printed sea legend. Separate the boat, crest, creature and horizon with distinct carved contours.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Folk woodblock print** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “TALE FAR SEA The wind took the net…”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.ukiyo-canvas`, `.ukiyo-wave`, `.ukiyo-dragon`, `.ukiyo-boat`, `.ukiyo-text`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#1C2438`, `#F4F1E8`, `#B83227`, `#2C3D68`, `#E8A030`, `#C9B38A`, `#C9A573`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Lift the boat onto the swell. Let the dragon emerge along the crest while the hull pitches away. Change the caption when the apparent wave acquires a face.

Check that the hull still meets the waterline. Build surf into the crest and leave space for the second line. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.1–2 s | `waveIn` | `smooth(0.1, 2.0, s)` |
| 2.1–3.1 s | `drIn` | `smooth(2.1, 3.1, s)` |
| 2.6–3.8 s | `by` | `smooth(2.6, 3.8, s)` |
| 3.4–5.4 s | `sunset` | `smooth(3.4, 5.4, s)` |
| 4.7–5.7 s | `drDive` | `smooth(4.7, 5.7, s)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 025 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
