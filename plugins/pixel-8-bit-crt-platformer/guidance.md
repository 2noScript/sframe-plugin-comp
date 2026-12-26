---
id: "010"
title: Pixel 8-bit CRT platformer
category: faceless
genre: "games / countdown list"
technique: [canvas2d, dom]
difficulty: 3
duration_s: 6
narration: true
name_vi: "Platformer pixel 8-bit CRT"
description: "Cảnh platformer pixel hoàng hôn trong khung CRT, HUD xu điểm, tiêu đề rơi từng chữ."
---

# 010 · Pixel 8-bit CRT platformer

Present a score challenge on a coarse platform grid. Keep the HUD outside the playable strip and draw all sprites at one pixel pitch.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Pixel 8-bit CRT platformer** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “RETRO TOP ● ×00 SCORE 00000 TOP 7 BEST GAMES #7 ??? ▶ PRESS START”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.crt-canvas`, `.coin-val`, `.score-val`, `.crt-blink`, `.crt-rank`, `.crt-cta`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#FFE34D`, `#1E2440`, `#E0345A`, `#F2F2F2`, `#3FA9F5`, `#10121E`, `#2B3150`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Move through the coin pickups, time the jump to the underside of the block and reveal the ranking after contact. Keep the start prompt on a slower blink.

Confirm each pickup changes the score once. Give a block hit a lower knock than a collected coin. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 3.65–4.05 s | `rankP` | `smooth(3.65, 4.05, s)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 010 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
