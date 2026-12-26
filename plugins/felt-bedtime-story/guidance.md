---
id: "026"
title: Felt bedtime story
category: faceless
genre: "children's stories / bedtime"
technique: [svg, canvas2d, dom]
difficulty: 3
duration_s: 6
narration: true
name_vi: "Truyện vải nỉ trước giờ ngủ"
description: "Thế giới vải nỉ khâu tay, nhịp chậm, ánh đèn ấm."
---

# 026 · Felt bedtime story

Guide a small felt boat home with a blinking lighthouse and stitched stars. Keep fibers fine enough to preserve the shape of the beacon.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Felt bedtime story** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Locate the scene elements via `.felt-canvas`, `.lantern-bulb`, `.felt-light-beam`, `.lh-eyes-open`, `.lh-eyes-shut`, `.felt-stars`, `.felt-boat`, `.felt-subs`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#1E2758`, `#F2D27A`, `#D8323C`, `#F2EAD8`, `#FFF4B8`, `#F4EEE6`, `#E89AB0`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Let the light close briefly, then spread its beam back across the water. Open the embroidered stars one by one while the boat sails into the safe patch.

Watch the beam pivot at the lamp. Bring back soft water sounds after the quiet blink. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.4–2 s | `night` | `smooth(0.4, 2.0, s)` |
| 1.4–1.7 s | `shut` | `smooth(1.4, 1.7, s)` |
| 2.3–2.6 s | `shut` | `smooth(2.3, 2.6, s)` |
| 2.35–2.85 s | `lit` | `smooth(2.35, 2.85, s)` |
| 2.5–5.7 s | `bx` | `smooth(2.5, 5.7, s)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 026 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
