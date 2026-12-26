---
id: "129"
title: Spinning shadow lantern
category: viet-nam
genre: "spending story told in time loops"
technique: [canvas2d, dom]
difficulty: 3
duration_s: 6
narration: false
blurb: "A red-paper revolving lantern spins, shadows of a vendor, a bicycle and a money bag circle on the wall and change scene on the beat."
name_vi: "Đèn kéo quân"
description: "A red-paper revolving lantern spins, shadows of a vendor, a bicycle and a money bag circle on the wall and change scene on the beat."
---

# 129 · Spinning shadow lantern

Represent a week as one turn of a lantern. Give each event a recognizable profile and leave the paper wall clear enough for shadows.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Đèn kéo quân** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “ONE TURN · ONE WEEK'S MONEY This week's cash gone where? Mon Wed Fri Sun”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.comp-canvas`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#5A1C08`, `#5E1D0B`, `#F9CF86`, `#A3220F`, `#F0582A`, `#E0A02A`, `#2A0D04`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Counter-rotate the two bands of silhouettes around the candle. Let the near figures cross the brighter paper first and the distant figures fill the gaps behind.

Check that the ribs stay attached to the caps. Carry a low paper flutter through the rotation. Sound cues are production suggestions. Check the media track separately.

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 129 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
