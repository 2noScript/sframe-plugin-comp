---
id: "011"
title: Paper cutout explainer
category: faceless
genre: "psychology explainer / self-development"
technique: [svg, dom]
difficulty: 3
duration_s: 6
narration: true
name_vi: "Giấy cắt dán giải thích"
description: "Giấy vở, băng keo, nhân vật cắt giấy giảng một ý tâm lý."
---

# 011 · Paper cutout explainer

Explain a habit with a paper clock, a thought bubble and one handwritten correction. Use narrow contact shadows to lift each cutout.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Paper cutout explainer** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “the brain fears the first step WHY WE FEAR STARTING LESS > NONE TIP Just do the first 5 min ✓”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.cutout-clock`, `.cutout-thought`, `.cutout-note`, `.cutout-stamp`, `.cutout-tip`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#D9483B`, `#26315C`, `#1E2238`, `#F3ECDD`, `#E8B83A`, `#FFFFFF`, `#B87F32`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Ring the clock into place, let the thought expand, then drive the stamp down. Reveal the correction and move the highlight along its reading direction.

Keep the hand lettering clear of the stamp. Use the flutter of a paper edge before the heavier desk hit. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.4–0.85 s | `clockP` | `smooth(0.4, 0.85, s)` |
| 1.2–1.65 s | `thP` | `smooth(1.2, 1.65, s)` |
| 2.4–2.7 s | `stP` | `smooth(2.4, 2.7, s)` |
| 4–4.5 s | `tipP` | `smooth(4.0, 4.5, s)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 011 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
