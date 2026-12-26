---
id: "042"
title: Bauhaus myth-busting poster
category: ads
genre: "home-loan brokerage"
technique: [svg, dom]
difficulty: 2
duration_s: 6
narration: false
name_vi: "Áp phích Bauhaus phá ngộ nhận"
description: "Một con số khổng lồ bị chém nát, câu đúng hiện ra."
---

# 042 · Bauhaus myth-busting poster

Correct a numerical misconception with two independently sourced figures. Separate the claim, correction and unit using large geometric blocks.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Áp phích Bauhaus phá ngộ nhận** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “20% 3.5% MYTH FACT HOMEOWNERSHIP MYTH BUSTER CHECK YOUR REAL RATE →”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-logo]`, `[data-myth-group]`, `[data-slash]`, `[data-shards]`, `[data-fact-house]`, `[data-badge-myth]`, `[data-badge-fact]`, `[data-cta]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#111111`, `#F5F1E6`, `#DC2626`, `#FACC15`, `#1D4ED8`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Land the first figure on a stable axis. Move the competing shape through the frame to transfer attention to the verified value. Keep corner ornaments moving slowly.

Hold the corrected digits clear of the rotating decoration. Give the correction a dry mechanical stop. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 1.8–2.25 s | `sp` | `(t - 1.8) / 0.45` |
| 1.9–2.8 s | `fragP` | `(t - 1.9) / 0.9` |
| 2.6–3.15 s | `hp` | `(t - 2.6) / 0.55` |
| 3.6–4 s | `cta.style.opacity` | `(t - 3.6) / 0.4` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 042 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
