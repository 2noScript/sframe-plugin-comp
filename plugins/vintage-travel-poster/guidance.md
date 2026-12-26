---
id: "033"
title: Vintage travel poster
category: faceless
genre: "travel"
technique: [svg, dom, canvas2d]
difficulty: 3
duration_s: 6
narration: false
name_vi: "Áp phích du lịch cổ điển"
description: "Mặt trời toả quạt, núi tuyết, đoàn tàu lao qua mây."
---

# 033 · Vintage travel poster

Advertise a rail journey with a destination, one route statistic and a locomotive on a high crossing. Frame it with radiating print bands.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Áp phích du lịch cổ điển** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “9 HOURS 4 PASSES EP 07 ALL ABOARD Coast Line ★ THROUGH HIGHLAND PASSES ★”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-rays]`, `[data-sun]`, `[data-train]`, `[data-smoke]`, `[data-speed-lines]`, `[data-clouds-front]`, `[data-layer-far]`, `[data-layer-mid]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#2B1E1A`, `#E0574A`, `#E5A92B`, `#2E8C7E`, `#FBF4E6`, `#EFE2C8`, `#8FCFC2`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Lead smoke onto the viaduct before the engine fills the gap. Add short streaks along the track direction and leave the far scenery stable behind the passing carriages.

Check wheel alignment with the bridge. Raise the rail rhythm as the engine approaches and roll it off after the crossing. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.5–4.3 s | `trainP` | `(t - 0.5) / 3.8` |
| 0.7–1.15 s | `slOpacity` | `(t - 0.7) / 0.45` |
| 3.2–4.1 s | `num1.textContent` | `(t - 3.2) / 0.9` |
| 3.5–4.4 s | `num2.textContent` | `(t - 3.5) / 0.9` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.

For a sample copy, run `sframe comp init --template 033 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
