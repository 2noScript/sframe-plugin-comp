---
id: "046"
title: Watercolor sketch
category: ads
genre: "luxury real estate"
technique: [svg, webgl-shader, dom]
difficulty: 4
duration_s: 6
narration: false
name_vi: "Màu nước phác hoạ"
description: "Nét mực tự phác, mảng màu nước loang dần vào."
---

# 046 · Watercolor sketch

Present a villa through successive drawing stages. Start with the outline, then separate pigment pools, window light and listing details.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Màu nước phác hoạ** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “VILLA MEDITERRANEA Casa del Sol 4 Beds · Sea Terrace · Sunset View EXPLORE RESIDENCE”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-wash]`, `[data-card]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#F8F3E8`, `#2D241E`, `#9C7A4C`, `#8C6A3E`, `#5C4B3E`, `#3D2C22`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Draw the architectural contours in order. Bleed color up to darker wet rims while the last lines finish, then lower the sun and switch on the windows.

Keep light confined to the arch openings. Crossfade pen scratches into the exterior evening ambience. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 1.3–2.7 s | `skyP` | `(t - 1.3) / 1.4` |
| 1.8–3.1 s | `wallP` | `(t - 1.8) / 1.3` |
| 2.3–3.6 s | `gardenP` | `(t - 2.3) / 1.3` |
| 3.4–4.8 s | `sunP` | `(t - 3.4) / 1.4` |
| 4–4.55 s | `cp` | `(t - 4.0) / 0.55` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 046 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
