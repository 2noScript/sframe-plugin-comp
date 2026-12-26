---
id: "020"
title: Top-down wooden table with milk-foam art
category: ads
genre: "food & drink / cafe, bakery"
technique: [svg, canvas2d, dom]
difficulty: 3
duration_s: 6
narration: false
name_vi: "Bàn gỗ nhìn từ trên, vẽ bọt sữa"
description: "Góc nhìn thẳng xuống bàn gỗ: bọt sữa tự vẽ thành hình trong tách, món kèm trượt vào."
---

# 020 · Top-down wooden table with milk-foam art

Stage a café opening from overhead. Keep the cup rim circular, offset the handle and let a small sign occupy a separate patch of wood grain.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Mộc Sớm · Latte Rosetta** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “Mộc Sớm CÀ PHÊ · BÁNH NƯỚNG Rót chậm, vị sâu. MỞ CỬA TỪ 06:30”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.template-painted-layer`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#382018`, `#321910`, `#F8EED8`, `#A8784C`, `#B47B56`, `#F8D795`, `#E0AF72`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Bring the pour to the coffee surface. Build paired foam leaves outward from a central stem and finish with a fine pull through the pattern. Hold the opening time in view.

Check for white shapes escaping the rim. Let the liquid sound stop when the last thread lifts. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0–0.56 s | `arrive` | `progress(seconds, 0, .56)` |
| 0.6–1.8 s | `round` | `progress(seconds, .6, 1.8)` |
| 3–4.8 s | `lift` | `progress(seconds, 3, 4.8)` |
| 5.24–5.35 s | `pouring` | `progress(seconds, 5.24, 5.35)` |
| 5.3–5.85 s | `settle` | `progress(seconds, 5.3, 5.85)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 020 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
