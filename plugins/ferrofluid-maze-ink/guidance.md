---
id: "135"
title: Ferrofluid maze ink
category: multi-style
genre: "discovery / route choice / security"
technique: [webgl-shader, canvas2d, dom]
difficulty: 5
duration_s: 6
narration: false
blurb: "A glossy black ferrofluid blob with raised spikes crawls through a white maze; the magnetic poles flip, the spikes lie flat and a shortcut is revealed."
name_vi: "Mực từ mê cung"
description: "A glossy black ferrofluid blob with raised spikes crawls through a white maze; the magnetic poles flip, the spikes lie flat and a shortcut is revealed."
---

# 135 · Ferrofluid maze ink

Solve a maze by switching magnetic polarity. Define a dark fluid body, a clear goal and an initially hidden passage on a pale grid.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Mực từ mê cung** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “FERROFLUID · FIELD LAB N ⇄ S FLIP THE POLE · SHORTCUT ⚡ POLE FLIPPED Spikes flatten & open the cyan route 0.42 s”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.comp-canvas`, `.bottom-card`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#FFFFFF`, `#0B0B0E`, `#EEF0F4`, `#E5242B`, `#18C8E0`, `#050507`, `#2F6BFF`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Lead the spiked edge toward the obstruction. Reverse the field, open the cyan route and let the body compress into the shortcut before reaching the goal.

Check wall clearance and keep the field lines behind the fluid. Use a switch click ahead of the sliding sound. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 3.6–4 s | `bottomCard.style.opacity` | `(t - 3.6) / 0.4` |
| 3.85–5.25 s | `rushP` | `(t - 3.85) / 1.4` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 135 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
