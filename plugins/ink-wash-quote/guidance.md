---
id: "012"
title: Ink-wash quote
category: faceless
genre: "inspiration / philosophical quotes"
technique: [webgl-shader, svg, dom]
difficulty: 3
duration_s: 6
narration: true
name_vi: "Thuỷ mặc trích dẫn"
description: "Nét bút lông vẽ núi và lữ khách, minh hoạ một câu nói."
---

# 012 · Ink-wash quote

Give a short original quotation room to breathe. Place the darkest brush marks away from the text and keep an attribution line separate.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Đường vòng lên núi · Thủy mặc** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “Bước chậm qua những đoạn quanh co. Đường dài cũng mở từng lối nhỏ. — SFrame · Thủy mặc”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.template-shader-layer`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#EFE9DA`, `#F7F4EC`, `#D4CDBD`, `#272722`, `#282721`, `#AAA69A`, `#E1DCCF`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Lead the eye along a fading ink contour. Bring the first thought into the open paper, hold through the pause and answer it with the second line.

Inspect the thinnest strokes against the wash. Let a brush drag fade before the attribution appears. Sound cues are production suggestions. Check the media track separately.

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 012 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
