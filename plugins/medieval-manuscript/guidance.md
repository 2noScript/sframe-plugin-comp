---
id: "028"
title: Medieval manuscript
category: faceless
genre: "fun history"
technique: [svg, dom]
difficulty: 3
duration_s: 6
narration: true
name_vi: "Bản thảo trung cổ"
description: "Trang sách cổ có chữ dát vàng, hình vẽ lề sống dậy."
---

# 028 · Medieval manuscript

Build a time jump from a cat crossing a manuscript. Keep marginal decoration distinct from the writing block and choose a clean path over the page.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Medieval manuscript** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “Liber Ignotus fol. xiv M edia vita in morte sumus quem quaerimus adjutorem nisi te domine qui pro peccatis nostr…”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.ms-cam`, `.ms-aged-tint`, `.ms-aged-vig`, `.ms-cat`, `.ms-lens`, `.ms-caption`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#3A2E22`, `#D88B44`, `#1E1B18`, `#EFE3C4`, `#A82424`, `#D9C6A5`, `#D4A23C`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Plant a wet print under each contacting paw. Leave the trail fixed in paper coordinates when the cat exits. Age the page around that evidence.

Ensure no footprint appears ahead of its paw. Use a quiet pad sound and a dry page turn at the time jump. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.4–2.9 s | `walk` | `smooth(0.4, 2.9, s)` |
| 2.6–3 s | `cAlpha` | `smooth(2.6, 3.0, s)` |
| 3.1–4.3 s | `age` | `smooth(3.1, 4.3, s)` |
| 3.5–5.2 s | `zoom` | `smooth(3.5, 5.2, s)` |
| 3.9–4.4 s | `lensP` | `smooth(3.9, 4.4, s)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 028 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
