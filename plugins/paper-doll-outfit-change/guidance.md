---
id: "137"
title: Paper doll outfit change
category: multi-style
genre: "lifestyle / smart shopping / choice lists"
technique: [svg, dom]
difficulty: 2
duration_s: 6
narration: false
blurb: "A cut-out paper doll on a cream catalog page, each outfit folding its paper tabs onto her on the beat of the music."
name_vi: "Búp bê giấy thay đồ"
description: "A cut-out paper doll on a cream catalog page, each outfit folding its paper tabs onto her on the beat of the music."
---

# 137 · Paper doll outfit change

Let viewers compare outfits on one paper figure. Align every piece to the same shoulder tabs and keep the waiting options on separate cards.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Búp bê giấy thay đồ** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “CATALOG CUT-OUT EDITION · VOL. 03 Pick your signature look $24 · STYLE 02 BEAT 2/3”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.comp-canvas`, `.beat-badge strong`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#FFFAF0`, `#2A1D13`, `#C9AB86`, `#8A6A4A`, `#B4472F`, `#F0E3CF`, `#E9B949`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Move the selected garment from the margin to the torso. Seat the shoulders before the hem, update the offer and move the displaced piece back to a free card.

Check both tabs against the neck after every swap. Use a card slide and a small crease on attachment. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 1–1.55 s | `outfit1P` | `(t - 1.0) / 0.55` |
| 3.2–3.75 s | `outfit2P` | `(t - 3.2) / 0.55` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 137 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
