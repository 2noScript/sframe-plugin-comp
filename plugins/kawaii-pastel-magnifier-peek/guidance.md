---
id: "008"
title: Kawaii pastel magnifier peek
category: faceless
genre: "kids' science"
technique: [svg, dom]
difficulty: 3
duration_s: 6
narration: true
name_vi: "Kawaii pastel soi kính lúp"
description: "Minh hoạ kawaii pastel viền nâu dày, con vật giữa phòng, kính lúp soi bộ phận bên trong."
---

# 008 · Kawaii pastel magnifier peek

Turn a tiny behavior into a discovery. Put the cat against a quiet pastel field with one detail worth inspecting.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Kawaii pastel magnifier peek** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “purr~ JOY BOX ★ KIDS SCIENCE Why do cats purr?”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.kawaii-cat`, `.eyes-open`, `.eyes-happy`, `.kawaii-hand`, `.kawaii-purr`, `.kawaii-lens`, `.kawaii-bulb`, `.kawaii-subs`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#3B2A3A`, `#FBF1E1`, `#FFD23F`, `#F6A8C0`, `#E58BAA`, `#FFFFFF`, `#FFF8EE`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Start the purr in the chest and narrow the eyes. Sweep the lens over the vibrating patch. Let the idea bulb arrive after the viewer can see the cause.

Match the image at the lens center to the chest beneath. Pair a soft rumble with a brief glass ping. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.4–1.3 s | `stroke` | `smooth(0.4, 1.3, s)` |
| 1.05–1.35 s | `happy` | `smooth(1.05, 1.35, s)` |
| 1.3–2.8 s | `purrP` | `smooth(1.3, 2.8, s)` |
| 2.1–2.7 s | `lensIn` | `smooth(2.1, 2.7, s)` |
| 4.3–4.8 s | `bulbP` | `smooth(4.3, 4.8, s)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 008 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
