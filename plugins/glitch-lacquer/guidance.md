---
id: "112"
title: Glitch lacquer
category: viet-nam
genre: "explainer / value / craft"
technique: [webgl-shader, canvas2d, dom]
difficulty: 4
duration_s: 6
narration: false
blurb: "A black-and-vermilion lacquer painting, a cracked eggshell moon, a gold-leaf lotus splitting into 3 RGB channels then locking back on the beat."
name_vi: "Sơn mài glitch"
description: "A black-and-vermilion lacquer painting, a cracked eggshell moon, a gold-leaf lotus splitting into 3 RGB channels then locking back on the beat."
---

# 112 · Glitch lacquer

Turn an unstable lacquer image into a signal that locks. Align the channel-offset display with a short explanatory phrase.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Sơn mài nhiễu kênh** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “R +14 G ±0 B −14 BEAT LOCK 01/04 Why an emergency fund? 6 MONTHS · 1 CUSHION”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.lacquer-canvas`, `.lacquer-shader`, `[data-hud-l]`, `[data-hud-r]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#F7D774`, `#0B0302`, `#F5EBD6`, `#B8893A`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Separate the red and blue edges over the reflective field, build the split through the middle of the cue and register the channels together for the answer.

Inspect small letters after the lock. Cut a brief static burst exactly when their edges meet. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.8–1.5 s | `split` | `smooth(0.8, 1.5, t)` |
| 3.6–4.1 s | `split` | `smooth(3.6, 4.1, t)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 112 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
