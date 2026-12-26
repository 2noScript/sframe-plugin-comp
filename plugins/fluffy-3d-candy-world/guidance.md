---
id: "055"
title: Fluffy 3D candy world
category: ads
genre: "mobile pet grooming service"
technique: [three, webgl-shader, dom]
difficulty: 5
duration_s: 6
narration: false
name_vi: "Thế giới kẹo 3D lông xù"
description: "Thế giới 3D pastel hồng tím: chủ thể lông bết đi vào cỗ máy, bước ra trắng xù."
---

# 055 · Fluffy 3D candy world

Show a grooming transformation with a muddy ball of fur, a mint van and a clean bounce on the opposite side.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Thế giới kẹo 3D lông xù** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “MUDDY FLUFF BUBBLE WASH! 100% FLUFFY! SPLASH! BOOK GROOMING →”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`, `[data-pill-before]`, `[data-pill-mid]`, `[data-pill-after]`, `[data-pop]`, `[data-bottom]`, `[data-fill]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#2A1E3A`, `#FFFFFF`, `#6EE7B7`, `#F472B6`, `#F9D5E5`, `#B08968`, `#FDE047`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Roll into the opening. Hide the swap behind the shaking van, then release a bright fluffy silhouette through bubbles that drift more slowly than the subject.

Check for exposed duplicate bodies during the wash. Turn wet sloshing into a soft landing. Sound cues are production suggestions. Check the media track separately.

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **three** · Use the Three.js scene and update the camera projection when the design frame changes. Keep world units independent of panel zoom.
- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 055 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`
- [three.module.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js) · `sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=`
- [three.core.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js) · `sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
