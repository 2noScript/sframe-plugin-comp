---
id: "125"
title: Liquid Bat Trang blue ceramic
category: viet-nam
genre: "craft / culture / gentle message / personal finance"
technique: [webgl-shader, canvas2d, dom]
difficulty: 4
duration_s: 6
narration: false
blurb: "A cobalt-glaze brushstroke touches a white porcelain plate, bleeds like ink in water into words, then the plate turns to reveal a new pattern."
name_vi: "Gốm lam Bát Tràng lỏng"
description: "A cobalt-glaze brushstroke touches a white porcelain plate, bleeds like ink in water into words, then the plate turns to reveal a new pattern."
---

# 125 · Liquid Bat Trang blue ceramic

Present a cobalt motif on a porcelain plate. Separate the outer ornament from the inner well and reserve a clean white patch for contrast.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Gốm lam Bát Tràng** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “BLUE CERAMIC · BÁT TRÀNG one small stroke, blue glaze spreads itself”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.comp-canvas`, `.top-label`, `.bottom-sub`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#1D3F9E`, `#E7E2D6`, `#163A96`, `#3B4A6B`, `#F2EEE4`, `#CFC7B7`, `#2A4BB0`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Follow the first blue stroke with progressively softer wet edges. Use the spin to exchange rim ornaments, then settle the dish so the new pattern is easy to inspect.

Check that the rings stay concentric while turning. Let a damp brush pass end on a soft ceramic scrape. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.4–0.9 s | `topLabel.style.opacity` | `(t - 0.4) / 0.5` |
| 0.65–1.75 s | `rimRingP` | `(t - 0.65) / 1.1` |
| 1.55–2.4 s | `textP1` | `(t - 1.55) / 0.85` |
| 2.95–3.3 s | `brushOut` | `(t - 2.95) / 0.35` |
| 4.4–5 s | `bottomSub.style.opacity` | `(t - 4.4) / 0.6` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 125 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
