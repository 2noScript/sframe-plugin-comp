---
id: "021"
title: Seeds become a home
category: ads
genre: "finance / home loans"
technique: [svg, dom]
difficulty: 3
duration_s: 6
narration: false
name_vi: "Gieo hạt thành nhà"
description: "Minh hoạ phẳng ấm áp: hạt nảy mầm, cây lớn thành ngôi nhà."
---

# 021 · Seeds become a home

Link a savings goal to a house using a seed, one shared ground line and a key. Reserve a separate clear area for the actual terms.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Seeds become a home** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “⌂ OAKWOOD HOME LOANS Plant it today. Own a home sooner. HOME LOAN RATE 9.5% PAY EACH MONTH $1,520 $1,390/mo* -$1…”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.seed-tree`, `.seed-house`, `.house-glow`, `.seed-key`, `.rate-val`, `.pay-card`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#E86F52`, `#2B2D42`, `#FFD25C`, `#FFF8EE`, `#2C3E50`, `#F4C7A5`, `#34495E`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Grow the trunk before the canopy. Trade the tree volume for the house at the same base, then arc the key toward the payment detail.

Check that the roots and foundation register. Use a leaf rustle followed by a small key jingle. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.1–2 s | `treeGrow` | `smooth(0.1, 2.0, s)` |
| 0.4–3.4 s | `rate` | `smooth(0.4, 3.4, s)` |
| 2.1–2.6 s | `treeOut` | `smooth(2.1, 2.6, s)` |
| 3.2–4.3 s | `keyP` | `smooth(3.2, 4.3, s)` |
| 3.4–4 s | `payP` | `smooth(3.4, 4.0, s)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 021 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
