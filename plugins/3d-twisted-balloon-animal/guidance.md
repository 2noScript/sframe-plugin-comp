---
id: "050"
title: 3D twisted balloon animal
category: ads
genre: "home loan brokerage"
technique: [three, dom]
difficulty: 5
duration_s: 6
narration: false
name_vi: "Bóng bay xoắn 3D"
description: "Nhân vật bóng bay trong phòng pastel, hài và dễ thương."
---

# 050 · 3D twisted balloon animal

Give a short-armed balloon dinosaur a reach problem. Place a chart beyond its hands and introduce a helper star above the gap.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Bóng bay xoắn 3D** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “SO CLOSE... YET SO SHORT! 3.2%* BIG DREAMS, TINY ARMS? WE GOT YOU. INFLATE YOUR RATE →”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`, `[data-bubble]`, `[data-stat]`, `[data-footer]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#4A2C2A`, `#FFFFFF`, `#FACC15`, `#F9C5D5`, `#FDE047`, `#38BDF8`, `#F43F5E`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Compress the body with each reach. Swoop the star to the lowest column, inflate the small house and wait until it holds shape before dropping beads.

Keep the glossy seams aligned across bent limbs. Use rubber squeaks and a short patter for falling beads. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 1–2 s | `dino.rotation.z` | `(t - 1.0) / 1.0` |
| 1.8–2.6 s | `sp` | `(t - 1.8) / 0.8` |
| 2.6–2.95 s | `stp` | `(t - 2.6) / 0.35` |
| 3.5–4.05 s | `hp` | `(t - 3.5) / 0.55` |
| 3.8–4.2 s | `footerEl.style.opacity` | `(t - 3.8) / 0.4` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **three** · Use the Three.js scene and update the camera projection when the design frame changes. Keep world units independent of panel zoom.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 050 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`
- [three.module.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js) · `sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=`
- [three.core.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js) · `sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
