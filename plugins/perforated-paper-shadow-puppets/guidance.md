---
id: "032"
title: Perforated paper shadow puppets
category: faceless
genre: "children's fable"
technique: [svg, dom, canvas2d]
difficulty: 3
duration_s: 6
narration: false
name_vi: "Rối bóng giấy đục lỗ"
description: "Sân khấu rối bóng giấy cắt đục lỗ sau màn hổ phách, khán giả bóng đen ngồi phía dưới."
---

# 032 · Perforated paper shadow puppets

Direct a translucent puppet stage with a hero, a flying bird and a near-black audience strip. Leave holes in the cutouts for the lamp to shine through.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Rối bóng giấy đục lỗ** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “SÂN KHẤU HỔ PHÁCH Rối giấy xuyên sáng”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-puppet-hero]`, `[data-hero-arm]`, `[data-puppet-bird]`, `[data-lamp-rays]`, `[data-audience]`, `.template-painted-layer`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#231929`, `#FFD478`, `#FFF5CC`, `#2A1A28`, `#291220`, `#301627`, `#58263D`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Bounce the hero across the screen. Swing the bird down along a different arc, articulate the wings and let dust drift in the backlight as the crowd watches.

Keep the perforations open at the smallest display size. Tie light wooden clicks to wing turns. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.3–4.7 s | `heroProgress` | `(t - 0.3) / 4.4` |
| 0.6–5.4 s | `bx` | `(t - 0.6) / 4.8` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.

For a sample copy, run `sframe comp init --template 032 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
