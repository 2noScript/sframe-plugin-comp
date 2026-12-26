---
id: "031"
title: Flipping azulejo tile painting
category: faceless
genre: "language and culture"
technique: [three, canvas2d, svg]
difficulty: 4
duration_s: 6
narration: false
name_vi: "Tranh gạch men lật"
description: "Tường gạch men xanh lật từng cột để đổi cảnh."
---

# 031 · Flipping azulejo tile painting

Define a feeling with a pair of blue tile paintings and a short definition. Preserve a single grout grid across the two views.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Tường gạch men lật** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “saudade (Portuguese) a longing for something or someone that is absent”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`, `[data-def]`, `[data-keyword]`, `[data-cartouche]`, `[data-banner]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#1F3A8F`, `#F4F6FB`, `#2E4FB8`, `#5B78CF`, `#D8DCE6`, `#FFFFFF`, `#3A55A8`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Turn successive columns about their own centers to exchange the figures. Ease the camera closer and run a narrow glaze reflection diagonally across the new image.

Check reversed faces halfway through each flip. Pan quiet ceramic ticks with the column wave. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.25–0.8 s | `kwP` | `(t - 0.25) / 0.55` |
| 0.8–1.2 s | `bP` | `(t - 0.8) / 0.4` |
| 0.9–2.2 s | `chars` | `(t - 0.9) / 1.3` |
| 4.7–5.8 s | `gp` | `(t - 4.7) / 1.1` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **three** · Use the Three.js scene and update the camera projection when the design frame changes. Keep world units independent of panel zoom.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.

For a sample copy, run `sframe comp init --template 031 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`
- [three.module.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js) · `sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=`
- [three.core.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js) · `sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
