---
id: "006"
title: Parchment map, chibi showdown
category: faceless
genre: "history / ancient warfare"
technique: [canvas2d, svg, dom]
difficulty: 4
duration_s: 6
narration: true
name_vi: "Bản đồ giấy da, chibi đối đầu"
description: "Bản đồ cổ giấy da, dấu sáp đỏ đóng xuống, hai nhân vật chibi đồ chơi và đường hành quân."
---

# 006 · Parchment map, chibi showdown

Stage a dispute on parchment. Supply two distinct factions, a meeting point and a path that avoids important map labels.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Parchment map, chibi showdown** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “CARTHAGE ROME 218 BCE ✦ QUICK HISTORY ✦ General, age 29 vs the region's top empire Who wins? Part 2 →”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.map-canvas`, `.map-seal`, `.map-march`, `.map-chibi-a`, `.map-chibi-b`, `.map-swords`, `.map-ribbon`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#2B1D14`, `#B3262E`, `#F4EEDF`, `#F2C46B`, `#7A5A35`, `#D4A23C`, `#F3ECDD`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Set the seal first. Reveal the marching route behind the advancing figures. Shorten each hop near the rendezvous and let the crossed weapons mark contact.

Both feet should meet the route at landings. Use paper taps for the march and a single metal accent at contact. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.25–0.65 s | `sealP` | `smooth(0.25, 0.65, s)` |
| 1.3–2.2 s | `litB` | `smooth(1.3, 2.2, s)` |
| 1.6–3.4 s | `marchP` | `smooth(1.6, 3.4, s)` |
| 2.6–4.1 s | `clash` | `smooth(2.6, 4.1, s)` |
| 4.5–5.1 s | `ribP` | `smooth(4.5, 5.1, s)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 006 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
