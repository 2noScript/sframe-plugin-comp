---
id: "035"
title: 3D little shop on a rainy night
category: faceless
genre: "everyday storytelling"
technique: [three, canvas2d, dom]
difficulty: 5
duration_s: 6
narration: false
name_vi: "Quán nhỏ đêm mưa 3D"
description: "Mặt tiền quán nhỏ sáng đèn vàng giữa phố mưa đêm, mặt đường ướt soi bóng, máy đẩy chậm vào quầy."
---

# 035 · 3D little shop on a rainy night

Make a night shop feel occupied with a sleeping cat, a working proprietor and a warm pool of light behind wet glass.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Quán nhỏ đêm mưa 3D** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “ALLEY NOODLE · 47”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`, `[data-rain]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#141628`, `#F6E7C8`, `#FFD9A0`, `#FF7FB0`, `#5A3020`, `#B8492E`, `#7D2C1B`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Pass rain in front of the façade. Offset the lamp fluctuation, the cat's breathing and the proprietor's idle motion so the shop feels unhurried.

Check that rain stays outside the room. Mix a low indoor clink behind a steady exterior patter. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.4–2.7 s | `walkP` | `(t - 0.4) / 2.3` |
| 2.1–5.5 s | `dolly` | `(t - 2.1) / 3.4` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **three** · Use the Three.js scene and update the camera projection when the design frame changes. Keep world units independent of panel zoom.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 035 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`
- [three.module.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js) · `sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=`
- [three.core.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js) · `sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
