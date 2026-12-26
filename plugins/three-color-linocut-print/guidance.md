---
id: "040"
title: Three-color linocut print
category: ads
genre: "gym / sports advertising"
technique: [svg, canvas2d, dom]
difficulty: 3
duration_s: 6
narration: false
name_vi: "Tranh khắc lino ba màu"
description: "Tranh khắc lino đen–đỏ–kem, nhân vật đấm theo nhịp nhạc, chữ slab đóng dấu, tia áp phích."
---

# 040 · Three-color linocut print

Give a training reminder the force of a carved fight poster. Restrict the print to strong solids, rough gaps and one red announcement.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Tranh khắc lino ba màu** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “9:00 AM ★ NO EXCUSES · ROUND ONE ★ LINOCUT · 3-COLOR”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage-root]`, `.comp-template-scene`, `[data-arm]`, `[data-bag]`, `[data-burst]`, `[data-stamp]`, `[data-banner]`, `[data-rays]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#121112`, `#F4ECE0`, `#E03A2F`, `#C8342A`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Drive the blows from the shoulder. Slam the colored block into the cleared space, then angle the paper strip across it and fan out the final rays.

Keep the speckle stuck to the paper during hits. Pair a glove thud with a sharper printing press sound. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 3.5–3.64 s | `sp` | `(t - 3.5) / 0.14` |
| 4.1–4.25 s | `bp` | `(t - 4.1) / 0.15` |
| 4.5–4.85 s | `rp` | `(t - 4.5) / 0.35` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 040 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
