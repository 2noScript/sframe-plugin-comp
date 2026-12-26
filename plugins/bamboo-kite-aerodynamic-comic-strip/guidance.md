---
id: "117"
title: Bamboo kite aerodynamic comic strip
category: viet-nam
genre: "kids' science / study tips / journey"
technique: [svg, canvas2d, dom]
difficulty: 4
duration_s: 6
narration: false
blurb: "An orange bamboo-frame kite flies through three vertical comic panels, airflow lines swirl around it and then pull the whole page into a ribbon."
name_vi: "Diều tre khí động truyện dọc"
description: "An orange bamboo-frame kite flies through three vertical comic panels, airflow lines swirl around it and then pull the whole page into a ribbon."
---

# 117 · Bamboo kite aerodynamic comic strip

Explain kite lift across three illustrated panels. Keep a single kite silhouette, readable pressure arrows and a rising path through the gutters.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Diều sáo khí động** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “PANEL 1 · WIND PANEL 2 · PRESSURE LOW PRESSURE ↑ PANEL 3 · LIFT OFF KEEP GOING IT FLIES! ZOOM! 8-SECOND SCIENCE…”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.kite-canvas`, `.bamboo-kite`, `.zoom-burst`, `.kite-bubble`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#111111`, `#F4E9CF`, `#E0512A`, `#E8C880`, `#FFCF6B`, `#FFFFFF`, `#1F6FB2`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Lead with the wind, carry the tilted frame through the pressure sketch and flatten its angle as it climbs into the last panel. Let the tether follow last.

Check arrow direction and kite clearance at the dividers. Sweep wind across the panels and add a small line flutter. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.25–4.4 s | `fly` | `smooth(0.25, 4.4, t)` |
| 3.35–3.85 s | `bp` | `smooth(3.35, 3.85, t)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 117 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
