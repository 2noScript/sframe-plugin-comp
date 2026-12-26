---
id: "017"
title: Comic-book superhero
category: ads
genre: "healthcare / dental"
technique: [svg, dom]
difficulty: 3
duration_s: 6
narration: false
name_vi: "Siêu anh hùng truyện tranh"
description: "Quảng cáo dịch vụ kể như một trận đánh, chữ tượng thanh dồn dập."
---

# 017 · Comic-book superhero

Turn a care routine into a miniature rescue. Give the tooth, germs and brush hero separate silhouettes with a clear travel lane across the frame.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Comic-book superhero** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “POW! BRIGHT DENTAL MEANWHILE, IN THE MOUTH… Clean teeth, big smiles. Book a trial visit →”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.comic-rays`, `.comic-tooth`, `.tooth-scared`, `.tooth-happy`, `.tooth-sparkles`, `.g1`, `.g2`, `.g3`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#1E2340`, `#FFFFFF`, `#E0234E`, `#FFE34D`, `#4FD6D9`, `#F79BBE`, `#F7A8C4`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Tremble the threatened tooth before the brush sweeps through. Send germs away from the collision and change the tooth to a relieved bounce before the offer appears.

Keep the impact word off the hero's face. Match a brush swish to the sweep and a pop to the last germ. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 1.6–3.6 s | `swoop` | `smooth(1.6, 3.6, s)` |
| 2.2–3 s | `hit1` | `smooth(2.2, 3.0, s)` |
| 2.8–3.5 s | `burstP` | `(s - 2.8) / 0.7` |
| 3.4–3.8 s | `saved` | `smooth(3.4, 3.8, s)` |
| 4.1–4.6 s | `closeP` | `smooth(4.1, 4.6, s)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 017 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
