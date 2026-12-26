---
id: "115"
title: Sonar pin screen
category: multi-style
genre: "discovery / quiz / number reveal"
technique: [webgl-shader, canvas2d, dom]
difficulty: 4
duration_s: 6
narration: false
blurb: "A silver pin surface in relief under a sonar ring; each hit target adds orange points, then the pins build up into a number."
name_vi: "Màn kim sonar"
description: "A silver pin surface in relief under a sonar ring; each hit target adds orange points, then the pins build up into a number."
---

# 115 · Sonar pin screen

Frame a seven-item search as an instrument sweep. Place a score outside the pin field and define a unique position for every target.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Màn hình đinh sonar** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “SCORE 000 000 TARGETS 0/7 Your wallet has how many leaks?”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.pin-canvas`, `.sonar-shader`, `[data-score]`, `[data-targets]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#CFD4D8`, `#0D7F78`, `#14191D`, `#FF6A1A`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Advance the detection front, register each hit once and let the combined pin pattern resolve into the final numeral. Hold the target total beside it.

Scrub backward across a hit and confirm the counter reverses. Vary short pings by screen position. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 3.8–4.7 s | `sevenReveal` | `smooth(3.8, 4.7, t)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 115 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
