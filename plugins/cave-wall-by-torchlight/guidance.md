---
id: "024"
title: Cave wall by torchlight
category: faceless
genre: "history / prehistory"
technique: [webgl-shader, canvas2d, dom]
difficulty: 4
duration_s: 6
narration: true
name_vi: "Vách hang dưới ánh đuốc"
description: "Đuốc rọi vách đá sần, hình vẽ thổ hoàng cổ động đậy trong quầng lửa, máy lướt dọc vách."
---

# 024 · Cave wall by torchlight

Reveal a wall drawing through a moving pool of light. Set the marks into the rock relief and leave part of the wall unreadable at first.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Cave wall by torchlight** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “ANCIENT ECHO”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.cave-wall`, `.cave-light`, `.cave-subs`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#0D0906`, `#E8DCC4`, `#A8321E`, `#EEDFC0`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Sweep a warm edge along the drawing, slow over the meaningful mark and allow a small irregular flicker inside the lit patch as the frame settles.

Keep the drawing fixed to the stone while brightness changes. Let a low flame crackle follow the torch. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.2–5.8 s | `panX` | `smooth(0.2, 5.8, s)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 024 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
