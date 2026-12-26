---
id: "039"
title: Parody action trailer
category: ads
genre: "local service advertising (laundromat)"
technique: [three, webgl-shader, canvas2d, dom]
difficulty: 5
duration_s: 6
narration: true
name_vi: "Trailer hành động nhại"
description: "Quảng cáo tiệm nhỏ làm như trailer phim: lửa, chậm, chữ to."
---

# 039 · Parody action trailer

Build a mock blockbuster around a lost sock. Keep the knit pattern legible against a hot backlight and large trailer type.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Trailer hành động nhại** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “IN A WORLD OF LOST PAIRS... THE LONE SOCK SUDS & SPIN LAUNDRY WASH NOW · 50% OFF”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`, `[data-narration]`, `[data-chrome]`, `[data-cta]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#FFFFFF`, `#1A0D08`, `#DC2626`, `#FFB703`, `#0D0808`, `#000000`, `#E2E8F0`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Start with the lone garment, scale up the danger with glowing particles and let the laundry detail puncture the dramatic title reveal.

Check that the sock retains a dark rim against the fire. Cut a deep impact short with an ordinary washing sound. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 2–2.3 s | `cp` | `(t - 2.0) / 0.3` |
| 2–2.35 s | `shake` | `(t - 2.0) / 0.35` |
| 4–4.5 s | `fp` | `(t - 4.0) / 0.5` |
| 4.1–4.5 s | `ctaEl.style.opacity` | `(t - 4.1) / 0.4` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **three** · Use the Three.js scene and update the camera projection when the design frame changes. Keep world units independent of panel zoom.
- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 039 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`
- [three.module.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js) · `sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=`
- [three.core.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js) · `sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
