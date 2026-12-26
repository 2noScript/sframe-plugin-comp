---
id: "043"
title: Ironbow thermal-camera HUD
category: ads
genre: "dentistry"
technique: [webgl-shader, dom]
difficulty: 3
duration_s: 6
narration: false
name_vi: "HUD camera nhiệt ironbow"
description: "Ảnh nhiệt tím-đỏ-vàng với HUD đo đạc, cơ thể nguội dần khi chỉ số tụt."
---

# 043 · Ironbow thermal-camera HUD

Use a simulated thermal monitor to illustrate tension. Supply a pose and clearly illustrative instrument labels, with an iron-to-yellow heat gradient.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **HUD camera nhiệt ironbow** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “REC 00:00:00:00 94% ELEVATED STRESS HEART RATE ELEVATED · HANDS CLENCHED”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`, `[data-tc]`, `[data-pct]`, `[data-bar]`, `[data-status]`, `[data-caption]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#FFFFFF`, `#FFF685`, `#0E0436`, `#EF4444`, `#8A1C6B`, `#EB5E28`, `#C084FC`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Let warm areas emerge within the soft silhouette. Bring the sensor overlays into view and keep the recording indicators independent of the subject.

Verify that labels remain readable across hot and cold areas. Keep the pulse synthetic and avoid implying a medical measurement. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 2.5–5.1 s | `cool` | `(t - 2.5) / 2.6` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 043 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
