---
id: "054"
title: Antique botanical engraving
category: ads
genre: "spa / skin care"
technique: [svg, canvas2d, dom]
difficulty: 3
duration_s: 6
narration: false
name_vi: "Tranh khắc thực vật cổ"
description: "Trang tranh thực vật cổ trên giấy ố: nét mực tự vẽ, màu nước loang, tên Latin nghiêng."
---

# 054 · Antique botanical engraving

Present a plant as a numbered specimen with a verified name and a separate use label. Preserve the ivory ground between fine engraved lines.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Tranh khắc thực vật cổ** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “HERBARIUM BOTANICUM · PL. IV HB Calendula officinalis COLD-PRESSED EXTRACT · 45 MIN · $85 BOOK TREATMENT”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-wash]`, `[data-petals]`, `[data-ripples]`, `[data-drift-petal]`, `[data-latin]`, `[data-service]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#4A3728`, `#F3EBD8`, `#B08948`, `#2F241C`, `#8A6240`, `#E67E22`, `#3D2C1E`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Trace the stem toward the flower. Let one colored petal detach and drift into the quiet margin before revealing the identifying label.

Check fine hatching at delivery scale. Let a dry leaf sound follow the detached petal. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 1.5–2.8 s | `leafWash` | `(t - 1.5) / 1.3` |
| 2.1–3.5 s | `bloomWash` | `(t - 2.1) / 1.4` |
| 2.6–3.1 s | `latinEl.style.opacity` | `(t - 2.6) / 0.5` |
| 3.4–5.6 s | `rp` | `(t - 3.4) / 2.2` |
| 3.9–4.4 s | `serviceEl.style.opacity` | `(t - 3.9) / 0.5` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 054 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
