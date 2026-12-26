---
id: "004"
title: Mystery file, stormy night
category: faceless
genre: "mystery / unsolved case"
technique: [webgl-shader, svg, dom]
difficulty: 3
duration_s: 6
narration: true
name_vi: "Hồ sơ bí ẩn đêm bão"
description: "Đêm bão mưa xiên, vật thể bóng tối giữa sóng, chữ máy gõ, vòng khoanh manh mối, dấu đỏ."
---

# 004 · Mystery file, stormy night

Introduce an investigation with a dated case, a ship and a short ordered list of clues. Leave clear space for a red conclusion mark.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Mystery file, stormy night** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “CABIN LAMP · STILL LIT LOG · STOPS AT PAGE 40 UNSOLVED GULF OF TONKIN · 20°30′N 107°40′E SHIP EMPTY.”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.noir-shader`, `.noir-ship`, `.noir-waves`, `.noir-clue-1`, `.noir-clue-2`, `.noir-year-text`, `.noir-cursor`, `.noir-stamp`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#F2F4F5`, `#F2B544`, `#E5484D`, `#14181D`, `#C9CED3`, `#0A0C0F`, `#F2A93B`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Pitch the vessel against the waves while the year types in. Reveal one clue per reading pause. Drop the stamp only after the final clue can be read.

Keep clue text steady through the storm. Duck the wind under each key strike and give the stamp one dry impact. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 4.1–4.21 s | `flash` | `(s - 4.1) / 0.11` |
| 4.35–4.6 s | `stampP` | `smooth(4.35, 4.6, s)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 004 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
