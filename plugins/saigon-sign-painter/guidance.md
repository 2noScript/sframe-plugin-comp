---
id: "140"
title: Saigon sign painter
category: viet-nam
genre: "everyday stories / small business / tips"
technique: [svg, canvas2d]
difficulty: 3
duration_s: 6
narration: false
blurb: "A hand-painted Saigon-style blue tin sign, yellow letters with a double outline and a 3-layer drop shadow appearing stroke by stroke, paint dripping."
name_vi: "Kẻ biển Sài Gòn"
description: "A hand-painted Saigon-style blue tin sign, yellow letters with a double outline and a 3-layer drop shadow appearing stroke by stroke, paint dripping."
---

# 140 · Saigon sign painter

Recreate a shop sign being painted above an awning. Give script, slab letters and the tall closing line separate baselines on the riveted tin.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Kẻ biển Sài Gòn** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Locate the scene elements via `.comp-canvas`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#F4EFE2`, `#E23A2A`, `#FFD23F`, `#D9B77E`, `#2A211A`, `#5C140D`, `#7A1D14`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Sweep the brush along the active line. Register yellow faces over red and cream outlines, preserve the stepped shadow and let a few drips extend beneath the fresh paint.

Check diacritics at the tightest line spacing. Follow each brush pass with a short bristle scrape. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.4–1.5 s | `p1` | `(t - 0.4) / 1.1` |
| 1.4–2.8 s | `p2` | `(t - 1.4) / 1.4` |
| 2.8–4 s | `p3` | `(t - 2.8) / 1.2` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.

For a sample copy, run `sframe comp init --template 140 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
