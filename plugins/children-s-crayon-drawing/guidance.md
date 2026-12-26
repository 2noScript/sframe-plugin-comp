---
id: "057"
title: Children's crayon drawing
category: ads
genre: "pediatric dentistry / services for kids"
technique: [svg, canvas2d, webgl-shader]
difficulty: 3
duration_s: 6
narration: false
name_vi: "Tranh bút sáp thiếu nhi"
description: "Tranh bút sáp trẻ con nét run, gạch chéo lộ giấy, cảnh cuộn từ phòng lên vũ trụ."
---

# 057 · Children's crayon drawing

Recast a first appointment as a crayon rocket launch. Set the countdown apart from the window, engine flame and paper landscape.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Tranh bút sáp thiếu nhi** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “3 FIRST CHECKUP NO TEARS · $0 SUNNY KIDS DENTAL”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`, `[data-count]`, `[data-board]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#1E1B2E`, `#EF4444`, `#FDF8EC`, `#FFFFFF`, `#3B82F6`, `#FDE047`, `#38BDF8`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Count down in three distinct colors. Push the ground and clouds downward as the rocket rises, then carry its wobbling linework into the field of stars.

Keep the passenger window steady relative to the rocket. Build a paper scrape into a gentle launch rush. Sound cues are production suggestions. Check the media track separately.

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.

For a sample copy, run `sframe comp init --template 057 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
