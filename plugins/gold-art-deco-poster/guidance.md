---
id: "051"
title: Gold Art Deco poster
category: ads
genre: "beauty (lash extensions, brow shaping)"
technique: [svg, dom]
difficulty: 3
duration_s: 6
narration: false
name_vi: "Áp phích Art Deco vàng kim"
description: "Khung Art Deco đen vàng đối xứng, vật nét vàng biến hoá thành tia nắng ánh kim."
---

# 051 · Gold Art Deco poster

Reveal a beauty or appointment message through a gold clock face. Keep the central eye and surrounding rays aligned with the dial.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Áp phích Art Deco vàng kim** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “◆ MAISON LUMIÈRE ◆ Awaken your radiance RESERVE SESSION”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-rays]`, `[data-clock]`, `[data-hand]`, `[data-eye]`, `[data-sparkles]`, `[data-btn]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#FEF08A`, `#0B0B0E`, `#D4AF37`, `#926B15`, `#065F46`, `#022C22`, `#F8FAFC`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Ring the moving hands to a stop. Open the eye from the center, spread the ray shimmer outward and let small stars lead attention toward the invitation.

Keep the pupil inside the opening. Stop the ticking when the eye opens. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 1.65–2 s | `shrink` | `(t - 1.65) / 0.35` |
| 1.8–2.35 s | `eyeP` | `(t - 1.8) / 0.55` |
| 3.8–4.3 s | `btn.style.opacity` | `(t - 3.8) / 0.5` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 051 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
