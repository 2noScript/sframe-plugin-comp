---
id: "047"
title: Origami that folds itself under a desk lamp
category: ads
genre: "real estate brokerage"
technique: [three, canvas2d, dom]
difficulty: 4
duration_s: 6
narration: false
name_vi: "Origami tự gấp dưới đèn bàn"
description: "Các tấm giấy tự gấp thành mô hình origami 3D trên bàn gỗ ấm, hạc giấy bay ngang."
---

# 047 · Origami that folds itself under a desk lamp

Assemble a paper house under a desk lamp. Use connected wall panels, a separate roof crease and an open lane for the crane.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Origami tự gấp dưới đèn bàn** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “HANDCRAFTED LIVING 3 BEDROOMS OAK FLOORING SUNLIT LOFT”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`, `[data-specs]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#FDF6E9`, `#241710`, `#C2410C`, `#431407`, `#EDE0C8`, `#EA580C`, `#2B1D14`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Rotate each wall around its bottom edge. Seat the roof as the window warms. Pull back and lower the camera so the flying crane clears the roofline.

Check for gaps at the ridge. Place a soft paper snap on each completed fold. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.5–1.6 s | `fold2` | `(t - 0.5) / 1.1` |
| 1.2–2.2 s | `roofP` | `(t - 1.2) / 1.0` |
| 1.6–2 s | `glowOn` | `(t - 1.6) / 0.4` |
| 2.2–5.6 s | `cp` | `(t - 2.2) / 3.4` |
| 3.6–4.05 s | `specsEl.style.opacity` | `(t - 3.6) / 0.45` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **three** · Use the Three.js scene and update the camera projection when the design frame changes. Keep world units independent of panel zoom.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 047 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`
- [three.module.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js) · `sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=`
- [three.core.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js) · `sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
