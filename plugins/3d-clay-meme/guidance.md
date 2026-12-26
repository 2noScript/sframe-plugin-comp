---
id: "034"
title: 3D clay meme
category: faceless
genre: "meme comedy"
technique: [three, dom, canvas2d]
difficulty: 5
duration_s: 6
narration: false
name_vi: "Đất sét meme 3D"
description: "Nhân vật đất sét có mặt, nhịp meme ngắn và lật kết."
---

# 034 · 3D clay meme

Give a houseplant a two-state comedy performance. Prepare a paired caption, a watering can and expressive leaves on a single clay body.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Đất sét meme 3D** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “me before MORNING water me after ONE drop”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`, `[data-meme-1]`, `[data-meme-2]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#18141C`, `#F3DDB8`, `#E2583E`, `#FFF7E6`, `#F7B23B`, `#FFFFFF`, `#E5533D`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Step poses at twelve per second. Droop from the leaf joints, cut close at the low point and wait for the water before snapping upright into a proud flex.

Keep the pot planted during squash. Punctuate the recovery with one tiny drop and a springy pop. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 1.1–3.3 s | `wiltAmt` | `(t - 1.1) / 2.2` |
| 3.6–4.1 s | `canP` | `(t - 3.6) / 0.5` |
| 4.35–4.7 s | `sp` | `(t - 4.35) / 0.35` |
| 4.35–4.8 s | `canP` | `(t - 4.35) / 0.45` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **three** · Use the Three.js scene and update the camera projection when the design frame changes. Keep world units independent of panel zoom.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.

For a sample copy, run `sframe comp init --template 034 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`
- [three.module.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js) · `sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=`
- [three.core.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js) · `sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
