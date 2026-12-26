---
id: "130"
title: Rear-projection chase
category: multi-style
genre: "delivery / journey / quick switch"
technique: [svg, canvas2d, dom]
difficulty: 4
duration_s: 6
narration: false
blurb: "A cardboard car rattles in front of a candy-colored street backdrop; a giant turn arrow bursts out and the car drives onto the UI layer."
name_vi: "Phông chiếu sau truy đuổi"
description: "A cardboard car rattles in front of a candy-colored street backdrop; a giant turn arrow bursts out and the car drives onto the UI layer."
---

# 130 · Rear-projection chase

Stage a chase on a deliberately visible studio set. Keep the cardboard car, paper riders, screen, guide arrow and curtains in separate planes.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Phông chiếu sau truy đuổi** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “REAR PROJECTION · SCENE 12 Send money in 5s — how? ↱ 200 m · Turn off screen 1 min 200 m · shortcut GOING”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.comp-canvas`, `.turn-card`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#FFFFFF`, `#14408F`, `#2B1F4A`, `#FF4F8B`, `#12B76A`, `#FFD166`, `#7BE0C3`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Move the projected road behind the car, bounce the chassis on its support and push the turn arrow out of the screen toward the foreground.

Check wheel contact and the arrow's occlusion at the screen edge. Pan the road rush beneath a crisp navigation cue. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 2.4–2.8 s | `turnCard.style.opacity` | `(t - 2.4) / 0.4` |
| 2.6–3.15 s | `arrowP` | `(t - 2.6) / 0.55` |
| 3.6–5.1 s | `driveP` | `(t - 3.6) / 1.5` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 130 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
