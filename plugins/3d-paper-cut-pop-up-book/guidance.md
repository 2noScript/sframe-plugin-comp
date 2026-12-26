---
id: "044"
title: 3D paper-cut pop-up book
category: ads
genre: "kitchen remodeling / interiors"
technique: [three, canvas2d, dom]
difficulty: 4
duration_s: 6
narration: false
name_vi: "Sách pop-up giấy cắt 3D"
description: "Sách pop-up trên bàn gỗ: trang cũ gập xuống, cảnh mới bằng giấy bật dựng lên."
---

# 044 · 3D paper-cut pop-up book

Compare two room treatments as hinged paper models on one book spread. Reserve the spine and one shared footprint for the exchange.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Sách pop-up giấy cắt 3D** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “Before: Cluttered After: Fresh & Bright PAPER STUDIO · 48H MAKEOVER”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`, `[data-before]`, `[data-after]`, `[data-offer]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#FDE047`, `#FDF6E9`, `#74C69D`, `#D97746`, `#F9F1E1`, `#6B442A`, `#F6E6CC`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Fold the old layers flat against the page. Raise the replacement walls and flanking trees just as the old edges clear, then make the new label readable.

Check hinge contact from the drifting camera. Layer a page rustle with two separate crease sounds. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 1.6–2.35 s | `foldDown` | `(t - 1.6) / 0.75` |
| 2.3–3.15 s | `popRaw` | `(t - 2.3) / 0.85` |
| 3.9–4.35 s | `offerEl.style.opacity` | `(t - 3.9) / 0.45` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **three** · Use the Three.js scene and update the camera projection when the design frame changes. Keep world units independent of panel zoom.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 044 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`
- [three.module.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js) · `sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=`
- [three.core.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js) · `sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
