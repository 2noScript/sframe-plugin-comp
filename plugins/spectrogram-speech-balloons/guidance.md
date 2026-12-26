---
id: "138"
title: Spectrogram speech balloons
category: multi-style
genre: "short question / quote / podcast / explainer"
technique: [canvas2d, svg, dom]
difficulty: 3
duration_s: 6
narration: false
blurb: "Comic speech balloons pop up on a purple-orange spectrogram background, burst into spectrum streaks, then get sucked into one keyword."
name_vi: "Khung thoại phổ âm"
description: "Comic speech balloons pop up on a purple-orange spectrogram background, burst into spectrum streaks, then get sucked into one keyword."
---

# 138 · Spectrogram speech balloons

Visualize speech rhythm inside a balloon. Reserve a frequency ruler, a moving time marker and smaller response shapes outside the main contour.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Khung thoại phổ âm** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “8k Hz 4k Hz 2k Hz 1k Hz 500 Hz 312 Hz 5.4 s”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.comp-canvas`, `.time-pill`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#12061F`, `#FFF6D8`, `#FFFFFF`, `#2A0B3D`, `#FFD25A`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Group spectral streaks around syllable events. Let the marker cross the emphasis before the reaction balloons expand. Open the radial accent only at the strongest response.

Keep the ruler fixed and source real readings from audio when claimed. Align the visual accent to the stressed syllable. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.3–0.75 s | `b1` | `(t - 0.3) / 0.45` |
| 3.4–3.85 s | `kp` | `(t - 3.4) / 0.45` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 138 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
