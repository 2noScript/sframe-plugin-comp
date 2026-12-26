---
id: "143"
title: Four seismic panels
category: multi-style
genre: "short comedy / cause chain / four steps"
technique: [svg, canvas2d, dom]
difficulty: 3
duration_s: 6
narration: false
blurb: "Four cream comic panels stacked vertically, linked by a red seismograph line that shakes harder and harder, then folds itself into the punchline."
name_vi: "Bốn khung địa chấn"
description: "Four cream comic panels stacked vertically, linked by a red seismograph line that shakes harder and harder, then folds itself into the punchline."
---

# 143 · Four seismic panels

Show escalating reactions in four graph-paper panels. Give each panel an independent expression, trace and clearly labeled illustrative reading.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Bốn khung địa chấn** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “FOUR SEISMIC PANELS ESCALATION METER · M 1.2 → M 8.9”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.comp-canvas`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#111111`, `#2F6F6A`, `#FBF3DF`, `#FFCF4A`, `#163B38`, `#C8261D`, `#FF8F7A`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Advance the disturbance panel by panel. Grow the line excursion and the character response together while keeping the panel frames aligned for comparison.

Check label order and keep each waveform inside its cell. Increase the low rumble gradually without masking dialogue. Sound cues are production suggestions. Check the media track separately.

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 143 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
