---
id: "104"
title: Transit map glyph drawing
category: ads
genre: "delivery / urban logistics"
technique: [svg, dom]
difficulty: 3
duration_s: 6
narration: false
name_vi: "Sơ đồ tuyến tàu vẽ ký tự"
description: "Sơ đồ tuyến tàu điện phẳng: biểu tượng xe vẽ các tuyến màu qua ga, ghép thành một ký tự khổng lồ."
---

# 104 · Transit map glyph drawing

Encode a route as a large numeral. Map named stops to positions on the same stroke followed by the courier.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Bản đồ tàu vẽ ký tự** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “PORT MARKET OLD TOWN BRIDGE PIER GARDEN DEPOT 6 METRO COURIER Citywide delivery in 45 min”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.map-camera`, `.bike-cursor`, `[data-sign]`, `.line-red`, `.line-orange`, `.line-green`, `.line-blue`, `.line-yellow`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#FFFFFF`, `#E0202A`, `#141414`, `#EEF0EC`, `#F08020`, `#22B04A`, `#1E6ED0`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Stay close to the bicycle for the first turns. Draw the traveled section behind it. Pull up to expose the entire glyph and its relation to the stops.

Verify that the bike follows the inner loop without jumping. Place a small bell at the last stop. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 1.8–3.6 s | `wide` | `smooth(1.8, 3.6, t)` |
| 4.1–4.7 s | `sp` | `smooth(4.1, 4.7, t)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 104 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
