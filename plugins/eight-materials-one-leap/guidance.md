---
id: "038"
title: Eight materials, one leap
category: multi-style
genre: "style showcase / AI image generation"
technique: [webgl-shader, canvas2d, dom]
difficulty: 5
duration_s: 6
narration: false
name_vi: "Tám chất liệu một cú nhảy"
description: "Cùng một chuyển động, vẽ lại qua tám chất liệu bằng shader."
---

# 038 · Eight materials, one leap

Compare eight illustration media using a fox jump. Keep the moon, ground and flight path common to every rendering.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Tám chất liệu một cú nhảy** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “01 · STAINED GLASS ONE LEAP EIGHT WORLDS”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`, `[data-tag]`, `[data-slogan]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#0D1224`, `#F8FAFC`, `#FFFFFF`, `#FBBF24`, `#0B132B`, `#1C2541`, `#3A506B`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Drive the jump from one phase value. Pass through glass, thread and grid-based treatments midair and preserve the direction of the tail through every swap.

Trace the nose across each cut for continuity. Carry one uninterrupted air rush between takeoff and landing. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 4.8–5.15 s | `sloganEl.style.opacity` | `(t - 4.8) / 0.35` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 038 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
