---
id: "114"
title: Bamboo zoetrope scanner
category: viet-nam
genre: "process / craft / education"
technique: [three, canvas2d, dom]
difficulty: 4
duration_s: 6
narration: false
blurb: "A bamboo-slat cage spins into a zoetrope, a neon-green scan beam freezes it on one frame and that figure jumps out of the cage."
name_vi: "Tre zoetrope quét mã"
description: "A bamboo-slat cage spins into a zoetrope, a neon-green scan beam freezes it on one frame and that figure jumps out of the cage."
---

# 114 · Bamboo zoetrope scanner

Demonstrate a moving image on a bamboo drum. Keep the top rim, repeated slats and scanning ring distinct in depth.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Một vòng ống tre** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “Một vòng ống tre Ống phim · ánh quét xanh”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#705269`, `#FFF0DA`, `#201829`, `#FBD7AD`, `#A28781`, `#FFF0DD`, `#EEF2FF`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Turn the cylinder while raising the light from the lower rim to the crown. Reduce rotational speed near the upper crossing so the repeated frames can be inspected.

Check that the ring encloses the drum at every height. Ease a dry ratchet sound with the rotation. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.53–4.93 s | `scan.position.y` | `ease(t,.53,4.93)` |
| 3.2–5.59 s | `stop` | `ease(t,3.20,5.59)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **three** · Use the Three.js scene and update the camera projection when the design frame changes. Keep world units independent of panel zoom.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 114 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`
- [three.module.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js) · `sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=`
- [three.core.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js) · `sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
