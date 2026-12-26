---
id: "142"
title: Pixel cross-stitch
category: multi-style
genre: "saving tips / gradual accumulation / small habits"
technique: [canvas2d, dom]
difficulty: 3
duration_s: 6
narration: false
blurb: "A wooden embroidery hoop over cream fabric, a needle pulling thread to stitch cross-stitches one by one into an 8-bit sprite, then the character steps out."
name_vi: "Thêu chữ thập pixel"
description: "A wooden embroidery hoop over cream fabric, a needle pulling thread to stitch cross-stitches one by one into an 8-bit sprite, then the character steps out."
---

# 142 · Pixel cross-stitch

Make an embroidered pig resolve into a game sprite. Map each color cell onto the same fabric lattice inside a wooden hoop.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Thêu chữ thập pixel** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “STITCH YOUR 8-BIT STITCH 214/220 +365 TASKS!”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.comp-canvas`, `.stitch-tag`, `.reward-pop`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#B5233A`, `#2A1A1F`, `#EFE6D0`, `#D29A5A`, `#2F6E9C`, `#FFF8EA`, `#F2B705`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Follow the silver needle through successive crosses. Keep trailing thread attached to its eye and turn the completed stitches into sharp square pixels on the freeze.

Compare the final sprite to the stitched grid cell by cell. End the thread pulls on a single confirmation click. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.3–3.7 s | `stitchP` | `(t - 0.3) / 3.4` |
| 3.9–4.35 s | `freezeP` | `(t - 3.9) / 0.45` |
| 4.1–4.45 s | `rewardPop.style.opacity` | `(t - 4.1) / 0.35` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 142 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
