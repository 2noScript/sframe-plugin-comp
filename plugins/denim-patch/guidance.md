---
id: "122"
title: Denim patch
category: multi-style
genre: "upcycling / fashion / personal finance / reveal"
technique: [three, canvas2d, dom]
difficulty: 3
duration_s: 6
narration: false
blurb: "A denim surface with orange stitching; a needle sews a gold satin border around an embroidered patch, then the patch pops out to reveal the message."
name_vi: "Vá áo jean"
description: "A denim surface with orange stitching; a needle sews a gold satin border around an embroidered patch, then the patch pops out to reveal the message."
---

# 122 · Denim patch

Construct an outdoor badge on denim. Divide the patch into sun rays, pale mountain peaks and layered blue water inside a sewn edge.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Vá denim** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “Vá denim Khâu thành miếng vá”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#A3201D`, `#7FB2FF`, `#FFF0DA`, `#201829`, `#FBD7AD`, `#1F3A66`, `#FFF0DD`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Establish the fabric grain before building the emblem. Follow the outline with short stitches and use the last pass to connect the water to the lower border.

Look for loose stitches outside the silhouette. Use repeated needle contacts with a softer final pull. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 4.15–5.55 s | `lift` | `ease(t,4.15,5.55)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **three** · Use the Three.js scene and update the camera projection when the design frame changes. Keep world units independent of panel zoom.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 122 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`
- [three.module.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js) · `sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=`
- [three.core.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js) · `sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
