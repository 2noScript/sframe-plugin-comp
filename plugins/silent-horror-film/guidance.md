---
id: "029"
title: Silent horror film
category: faceless
genre: "short horror story"
technique: [svg, dom, canvas2d]
difficulty: 3
duration_s: 6
narration: false
name_vi: "Phim câm kinh dị"
description: "Đen trắng, cầu thang méo, cái bóng tự tách khỏi tường."
---

# 029 · Silent horror film

Create suspense with a staircase, a walker and a shadow that can move independently. Keep the destination door visible above the steps.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Silent horror film** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “HE WENT UP TO BED... ◉ SOME SHADOWS WALK ALONE. THE END ?”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.silent-grain`, `.silent-girl`, `.silent-halo`, `.silent-shadow`, `.silent-card`, `.silent-card-inner`, `.silent-intertitle`, `.inter-q`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#0B0E14`, `#9DB0CC`, `#1A2130`, `#B89B6A`, `#FFE7B0`, `#8FA3C4`, `#F2A54A`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Match the first steps closely. Advance the shadow faster until it reaches the top ahead of the person. Leave room at the bottom for a brief silent-film card.

Check where the silhouettes split. Let the last step land in silence or keep the entire cue silent. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0–4 s | `climb` | `smooth(0.0, 4.0, s)` |
| 1.6–3.8 s | `detach` | `smooth(1.6, 3.8, s)` |
| 5.1–5.4 s | `interQ.style.opacity` | `smooth(5.1, 5.4, s)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.

For a sample copy, run `sframe comp init --template 029 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
