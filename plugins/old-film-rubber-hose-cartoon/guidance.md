---
id: "052"
title: Old-film rubber-hose cartoon
category: ads
genre: "home insurance"
technique: [svg, canvas2d, dom]
difficulty: 4
duration_s: 6
narration: false
name_vi: "Hoạt hình rubber-hose phim cũ"
description: "Hoạt hình đen trắng sepia kiểu thập niên 30: nhân vật tay ống, hạt phim, iris đóng."
---

# 052 · Old-film rubber-hose cartoon

Stage a protection gag with flexible limbs, an umbrella and a single incoming hazard. Leave room around the figure for the closing iris.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Hoạt hình rubber-hose phim cũ** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “COVERED ZAP! ★ SAFEHOME MUTUAL ★ THAT'S ALL, FOLKS! ☞ PROTECT YOUR ROOF ☜”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-iris]`, `[data-house]`, `[data-umbrella]`, `[data-bolt]`, `[data-grain]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#261B12`, `#E8D8B8`, `#F5EBD6`, `#D8C39E`, `#A88C64`, `#6B5138`, `#1A120B`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Snap the canopy open before the hit. Let the body recoil on curved limbs while the umbrella absorbs the event, then close the picture around the surviving expression.

Check the grip stays on the handle. Match a cloth snap to the opening and let projector noise continue under the iris. Sound cues are production suggestions. Check the media track separately.

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 052 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
