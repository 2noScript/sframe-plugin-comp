---
id: "108"
title: Postage stamp unboxing
category: multi-style
genre: "unboxing / price reveal / shopping comparison"
technique: [svg, dom]
difficulty: 2
duration_s: 6
narration: false
blurb: "A serrated vintage stamp on kraft paper tears in half, a red postmark slams down to lock in the number."
name_vi: "Tem thư khui hộp"
description: "A serrated vintage stamp on kraft paper tears in half, a red postmark slams down to lock in the number."
---

# 108 · Postage stamp unboxing

Reveal an item through a perforated postage stamp. Pair a parcel slip with an opening mark and one short title.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Xé tem mở hộp** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “FRAGILE · CARE · FRAGILE · CARE · FRAGILE PARCEL SLIP To: YOU Item: SAVINGS POSTAL SAVINGS $35 PIGGY BANK · MONT…”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.stamp-left`, `.stamp-right`, `.red-postmark`, `.oval-stamp`, `[data-title]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#C4271F`, `#2B1A0D`, `#F6EEDB`, `#1F5A66`, `#C79A62`, `#F3EAD6`, `#5A381A`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Split the sheet along its perforations, move the two pieces apart and strike the red postmark on the exposed layer. Reserve the oval mark for the final confirmation.

Check that both torn edges interlock at the start. Use a close paper tear and a rubber stamp thump. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 1.4–2.6 s | `tear` | `smooth(1.4, 2.6, t)` |
| 3.1–3.5 s | `pm` | `smooth(3.1, 3.5, t)` |
| 4.1–4.5 s | `ov` | `smooth(4.1, 4.5, t)` |
| 4.3–4.8 s | `title.style.opacity` | `smooth(4.3, 4.8, t)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 108 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
