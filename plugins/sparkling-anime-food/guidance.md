---
id: "053"
title: Sparkling anime food
category: ads
genre: "restaurant / eatery"
technique: [canvas2d, svg, dom]
difficulty: 4
duration_s: 6
narration: false
name_vi: "Món ăn anime lấp lánh"
description: "Cận cảnh món ăn vẽ kiểu anime bóng bẩy, lấp lánh, hơi nóng bốc rồi lùi ra quán đêm."
---

# 053 · Sparkling anime food

Make a late-night bowl appetizing with a bright broth surface, an articulated noodle lift and a dim stall behind it.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Món ăn anime lấp lánh** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “MIDNIGHT NOODLE Simmered 12 hours every night OPEN 18:00 – 02:00 · ALLEY 9”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`, `[data-sign]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#FDE047`, `#DC2626`, `#FEF3C7`, `#FEF08A`, `#1A1014`, `#431407`, `#140D14`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Lead upward from the rim with the strands. Let steam lag behind the lift and widen the backlight at the highest point before the service hours settle.

Keep the lower strands inside the bowl until they clear the rim. Place a simmer below a light utensil tap. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 1–1.8 s | `splashP` | `(t - 1.0) / 0.8` |
| 2–3.2 s | `lift` | `(t - 2.0) / 1.2` |
| 3.2–5.2 s | `pull` | `(t - 3.2) / 2.0` |
| 4–4.5 s | `signEl.style.opacity` | `(t - 4.0) / 0.5` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 053 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
