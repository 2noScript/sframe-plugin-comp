---
id: "111"
title: Kaleidoscope of likes
category: multi-style
genre: "social media / milestone / big number"
technique: [webgl-shader, canvas2d, dom]
difficulty: 3
duration_s: 6
narration: false
blurb: "A like heart duplicates symmetrically in a purple-pink kaleidoscope, blooming into a pattern and a number."
name_vi: "Kính vạn hoa like"
description: "A like heart duplicates symmetrically in a purple-pink kaleidoscope, blooming into a pattern and a number."
---

# 111 · Kaleidoscope of likes

Translate cumulative reactions into a radial pattern. Set a single counting rule and a central area for its final value.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Kính vạn hoa lượt thích** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “365 days saving daily ♥ 0”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.kaleido-shader`, `.kaleido-canvas`, `[data-pill]`, `[data-num]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#3A0D2A`, `#FF2E74`, `#FFE6EE`, `#FFFFFF`, `#FFD2E0`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Build mirrored sectors around the heart motif. Increase pattern density in step with the count and reduce the visual rate when the largest value arrives.

Verify digit grouping and the final total. Spread soft pops around the field while keeping the middle quiet. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 2.8–4.2 s | `bloom` | `smooth(2.8, 4.2, t)` |
| 3.4–4 s | `pillP` | `smooth(3.4, 4.0, t)` |
| 3.6–5.4 s | `countP` | `smooth(3.6, 5.4, t)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 111 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
