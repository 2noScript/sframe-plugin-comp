---
id: "101"
title: Art Nouveau lithograph poster
category: ads
genre: "flower shop / handmade gifts"
technique: [svg, dom, canvas2d]
difficulty: 3
duration_s: 6
narration: false
name_vi: "Áp phích Art Nouveau in đá"
description: "Áp phích Art Nouveau in thạch bản: nhân vật trong khung vòm có hào quang hoa văn, hoa lá bung ra rồi thu lại."
---

# 101 · Art Nouveau lithograph poster

Frame a wedding invitation with a large iris, smaller bouquet elements and a separate nameplate. Let the border carry the ornament.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Áp-phích Art Nouveau** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “ROSE & LEAF WEDDING PACKAGES”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.paper-canvas`, `.halo-ring`, `.iris-bloom`, `.name-plate`, `.gold-ribbon`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#2A2018`, `#D88A8A`, `#2E6A5A`, `#F2EAD6`, `#D8A84A`, `#B86A2A`, `#E8DFC6`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Bloom toward the lens, then draw the iris back into the bouquet. Drift leaves through the remaining space and open the gold ribbon beneath the names.

Keep the longest names clear of the flower edge. Use a soft fabric pull when the ribbon opens. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.4–1.5 s | `bloom` | `smooth(0.4, 1.5, t)` |
| 2–3.2 s | `bloom` | `smooth(2.0, 3.2, t)` |
| 3.4–4.1 s | `plateP` | `smooth(3.4, 4.1, t)` |
| 4–4.65 s | `ribP` | `smooth(4.0, 4.65, t)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.

For a sample copy, run `sframe comp init --template 101 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
