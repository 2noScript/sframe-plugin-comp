---
id: "060"
title: 3D bedroom light shift
category: faceless
genre: "bedtime story for kids"
technique: [three, webgl-shader, dom]
difficulty: 5
duration_s: 6
narration: true
name_vi: "Phòng ngủ 3D đổi ánh sáng"
description: "Phòng trẻ con 3D ban đêm: một nguồn sáng nhỏ xua bóng tối, phòng chuyển từ ấm tối sang xanh dịu."
---

# 060 · 3D bedroom light shift

Resolve a bedtime fear with a toy box, a cast shadow and a small living light. Keep the bed and window fixed to establish scale.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Phòng ngủ 3D đổi ánh sáng** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “BEDTIME STORIES”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`, `[data-caption]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#140F1A`, `#FDE047`, `#3B2838`, `#2D1E2B`, `#FEF08A`, `#F8FAFC`, `#FDF6E9`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Let the dark projection dominate first. Lift the firefly out of the box and relax the shadow as the room cools toward blue. Finish with gentle points of light.

Keep the halo centered on the insect. Fade the low room creak under a quiet flutter. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 1.4–3.8 s | `flyP` | `(t - 1.4) / 2.4` |
| 1.8–3.6 s | `shift` | `(t - 1.8) / 1.8` |
| 2–3.2 s | `mOp` | `(t - 2.0) / 1.2` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **three** · Use the Three.js scene and update the camera projection when the design frame changes. Keep world units independent of panel zoom.
- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 060 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`
- [three.module.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js) · `sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=`
- [three.core.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js) · `sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
