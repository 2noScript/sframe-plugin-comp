---
id: "022"
title: Midnight VHS tape
category: faceless
genre: "analog horror"
technique: [webgl-shader, svg, dom]
difficulty: 4
duration_s: 6
narration: false
name_vi: "Băng VHS nửa đêm"
description: "Hình nhiễu, lệch kênh, phụ đề trắng. Kinh dị analog."
---

# 022 · Midnight VHS tape

Make a found-tape incident with a distant house, a dark attic window and a persistent recording overlay. Supply a fictional timestamp and alert line.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Midnight VHS tape** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “PLAY ▶ TAPE 07 2:47: 10 AM MAR.04 1996 TRACKING EMERGENCY ALERT THIS IS NOT A TEST STAY INSIDE. LOCK YOUR DOORS.…”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.vhs-shader`, `.vhs-house`, `.attic-glow`, `.attic-lit`, `.attic-figure`, `.vhs-sec`, `.vhs-tracking`, `.vhs-subs`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#151A16`, `#111511`, `#3E4A40`, `#F2E7A0`, `#FFFFFF`, `#FFF8D8`, `#232A23`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Creep toward the house. Light the attic long enough to reveal the silhouette and keep the seconds advancing until the alert interrupts the picture.

Separate fixed camera graphics from the zoomed world. Break the tape hiss sharply at the alert. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.4–4.3 s | `zoom` | `smooth(0.4, 4.3, s)` |
| 1.6–1.9 s | `lit` | `smooth(1.6, 1.9, s)` |
| 3.7–4.4 s | `glitch` | `(s - 3.7) / 0.7` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 022 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
