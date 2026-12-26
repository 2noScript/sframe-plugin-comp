---
id: "095"
title: Pulp halftone magazine cover
category: ads
genre: "pest control / home services"
technique: [svg, dom, canvas2d]
difficulty: 3
duration_s: 6
narration: false
name_vi: "Bìa tạp chí pulp halftone"
description: "Bìa tạp chí kinh dị cũ in chấm halftone lệch màu, quái vật hoạt hình, con dấu đỏ đập xuống."
---

# 095 · Pulp halftone magazine cover

Turn a pest encounter into a pulp cover. Keep the masthead, price medallion and distressed frame distinct from the cat and giant ant.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Bìa tạp chí pulp halftone** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “★ ★ ★ ★ ★ ★ ★ ★ ★ ★ SCREAMS SCREAMS 5¢ STRANGE & CREEPY TALES THE ATTACK OF KITCHEN ANTS! KITCHEN ANTS! ...THE E…”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.halftone-canvas`, `.pulp-ant`, `.pulp-cat`, `.pulp-hero`, `.spray-cloud`, `.end-stamp`, `.brand-badge`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#2A1A14`, `#C8262C`, `#FDF6DC`, `#F0C63A`, `#E87A24`, `#8A3A26`, `#DCE4E8`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Shake the cat while the threat grows. Bring help from the right, let the spray pass over the ant and shrink it before the final stamp and badge.

Keep the spray off the title. Let the hiss resolve before the stamp lands. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 1.4–2.1 s | `heroIn` | `smooth(1.4, 2.1, t)` |
| 2.6–3.6 s | `menace` | `smooth(2.6, 3.6, t)` |
| 2.6–3.8 s | `retreat` | `smooth(2.6, 3.8, t)` |
| 2.8–3.4 s | `shiver` | `smooth(2.8, 3.4, t)` |
| 4.5–4.9 s | `badgeP` | `smooth(4.5, 4.9, t)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.

For a sample copy, run `sframe comp init --template 095 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
