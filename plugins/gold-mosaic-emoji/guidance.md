---
id: "131"
title: Gold mosaic emoji
category: multi-style
genre: "social media psychology / habits"
technique: [canvas2d, dom]
difficulty: 3
duration_s: 6
narration: false
blurb: "A Byzantine mosaic of gold glass tesserae; tiles fall away to reveal light behind them, then fly back to assemble a large emoji."
name_vi: "Khảm vàng emoji"
description: "A Byzantine mosaic of gold glass tesserae; tiles fall away to reveal light behind them, then fly back to assemble a large emoji."
---

# 131 · Gold mosaic emoji

Build a reaction icon from small gold tiles. Save target positions for each eye, cheek and corner of the smile on the curved surface.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Khảm vàng emoji** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “PURE GOLD · REVEAL ★ +1,240 Byzantine gold tesserae reassemble on cue”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.comp-canvas`, `.count-pill`, `.closing-band`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#24180C`, `#1B2F6B`, `#142252`, `#D4A63F`, `#A82222`, `#FFE37A`, `#121836`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Drop the first tiles away to expose the bright backing. Reverse the flow toward the face and let features become readable as the last gaps close.

Inspect the spacing around the smile at the final angle. Scatter small ceramic ticks across the return. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 3.6–3.85 s | `countPill.style.opacity` | `(t - 3.6) / 0.25` |
| 3.6–4.05 s | `pillP` | `(t - 3.6) / 0.45` |
| 4.3–4.8 s | `closingBand.style.opacity` | `(t - 4.3) / 0.5` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 131 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
