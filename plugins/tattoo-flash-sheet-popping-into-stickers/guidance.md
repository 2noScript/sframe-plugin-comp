---
id: "091"
title: Tattoo flash sheet popping into stickers
category: ads
genre: "tattoo shop / lifestyle service"
technique: [svg, dom, canvas2d]
difficulty: 3
duration_s: 6
narration: false
name_vi: "Tờ flash xăm bật sticker"
description: "Tờ giấy hình xăm cổ điển dưới đèn treo, từng hình bứt ra thành sticker viền trắng rồi đáp về."
---

# 091 · Tattoo flash sheet popping into stickers

Make an illustrated appointment board feel collectible. Assign distinct paper edges to the eagle, swallow, flower, cat and banner.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Flash tattoo thành sticker** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “TATTOO FLASH SHEET NO. 3 · HAND-DRAWN TRADITIONAL FLAT $50 NO APPOINTMENT · WALK-INS”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.bg-canvas`, `.camera-rig`, `.lamp-halo`, `.tattoo-eagle`, `.tattoo-swallow`, `.tattoo-rose`, `.tattoo-cat`, `.heart-banner`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#141414`, `#E8B828`, `#FDFAF0`, `#140C08`, `#C8242A`, `#E8DCC0`, `#D8CCA8`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Lift the eagle first with loose scraps. Flip the swallow, open the rose and scratch the page beneath the cat. Unroll the heart banner before the shop sign takes focus.

Keep a clean gap around each lifted sticker. Vary the peel length and finish with a short metal sign rattle. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0–6 s | `camScale` | `smooth(0, 6, t)` |
| 1.65–2.25 s | `flipP` | `(t - 1.65) / 0.6` |
| 3.92–4.37 s | `bChars` | `(t - 3.92) / 0.45` |
| 4.95–5.18 s | `offerP` | `smooth(4.95, 5.18, t)` |
| 5.25–5.8 s | `glossP` | `(t - 5.25) / 0.55` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.

For a sample copy, run `sframe comp init --template 091 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
