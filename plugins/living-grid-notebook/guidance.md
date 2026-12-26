---
id: "120"
title: Living grid notebook
category: viet-nam
genre: "study tips / money tips / education"
technique: [svg, dom]
difficulty: 2
duration_s: 6
narration: false
blurb: "A grid-lined notebook page in purple ink writes itself, a red 10-point stamp slams down and a scribbled doodle jumps off the page."
name_vi: "Vở ô li sống dậy"
description: "A grid-lined notebook page in purple ink writes itself, a red 10-point stamp slams down and a scribbled doodle jumps off the page."
---

# 120 · Living grid notebook

Teach a three-step habit on squared notebook paper. Supply a lesson heading, three short verbs and a doodle that can leave the page.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Vở ô ly mực tím** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “Monday · Lesson: Smart Spending Keep your cash in 3 steps 1. Log every expense 2. Cap eating out 3. Save 20% fir…”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.page-shake`, `.rev-title`, `.rev-l1`, `.rev-l2`, `.rev-l3`, `.rev-comment`, `.score-stamp`, `.doodle-body`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#3D1F9A`, `#E2433F`, `#E0262E`, `#DDD3F2`, `#FCFAF4`, `#B6A5E3`, `#D8D0BE`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Write along the ruling from left to right. Stamp the grade with a brief page shake, then lift the doodle away from the sheet so its shadow separates.

Check that no line crosses the grade. Use pencil strokes, a stamp and one paper flick. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 3.4–3.75 s | `sp` | `smooth(3.4, 3.75, t)` |
| 4.1–4.6 s | `pop` | `smooth(4.1, 4.6, t)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 120 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
