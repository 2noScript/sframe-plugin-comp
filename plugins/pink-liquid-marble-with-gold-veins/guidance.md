---
id: "018"
title: Pink liquid marble with gold veins
category: ads
genre: "spa / aesthetics"
technique: [webgl-shader, dom]
difficulty: 4
duration_s: 6
narration: false
name_vi: "Cẩm thạch lỏng hồng gân vàng"
description: "Nền cẩm thạch lỏng hồng-ngà gân vàng chảy cuộn, giọt nước gợn sóng, chữ serif mảnh."
---

# 018 · Pink liquid marble with gold veins

Frame one treatment or invitation over pink fluid bands. Reserve a calm area for the service, duration, price and booking line.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Pink liquid marble with gold veins** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “AURA SPA & SKIN Slow down. Deep hydration 60 MIN • $65 Book now”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.marble-shader`, `.marble-invite`, `.marble-offer`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#3E2C2A`, `#C99E3F`, `#F3EFEA`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Let thin metallic seams follow the changing marble. Fade the opening phrase down before the package details arrive, keeping the background moving slowly beneath both.

Inspect the lightest vein behind the small price text. Carry a gentle water sound through the copy change. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.05–0.6 s | `invIn` | `smooth(0.05, 0.6, s)` |
| 2.2–2.7 s | `invOut` | `smooth(2.2, 2.7, s)` |
| 2.8–3.5 s | `offIn` | `smooth(2.8, 3.5, s)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 018 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
