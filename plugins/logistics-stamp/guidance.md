---
id: "113"
title: Logistics stamp
category: multi-style
genre: "process / checklist / progress"
technique: [svg, canvas2d, dom]
difficulty: 3
duration_s: 6
narration: false
blurb: "Yellow parcels run upward, black, blue and red ink stamps slam status marks, then stack into a delivery map."
name_vi: "Con dấu tiếp vận"
description: "Yellow parcels run upward, black, blue and red ink stamps slam status marks, then stack into a delivery map."
---

# 113 · Logistics stamp

Map a three-way allocation onto a dispatch desk. Supply real category names, destination regions and a consistent total.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Đóng dấu giao vận** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “SPENDING SPLIT SENT Pay Spend Save ZONE 01 · 02 · 03 · 04 PAYDAY · WHERE TO?”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.grid-canvas`, `.layer-black`, `.layer-blue`, `.layer-red`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#161616`, `#E2332F`, `#2F5FD0`, `#F0C850`, `#C89A28`, `#ECEAE4`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Roll parcels upward as the three colored impressions hit separate regions. Keep earlier marks anchored to the map while the transport layer continues.

Confirm that later impressions leave the first labels readable. Give each stamp a different desk resonance. Sound cues are production suggestions. Check the media track separately.

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 113 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
