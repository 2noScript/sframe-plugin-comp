---
id: "099"
title: Glowing 3D circuit board macro
category: ads
genre: "phone repair / technical services"
technique: [three, webgl-shader, dom]
difficulty: 4
duration_s: 6
narration: false
name_vi: "Bo mạch macro 3D phát sáng"
description: "Cận cảnh 3D bo mạch, tia điện nổ và dòng sáng cam lan theo đường mạch, máy đậy nắp và bật màn hình."
---

# 099 · Glowing 3D circuit board macro

Explain a power-up sequence on a miniature circuit board. Establish the traces and leave a socket-sized gap for the arriving panel.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Mạch lên điện** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “Mạch lên điện Bo mạch nhìn cận”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#FFF0DA`, `#201829`, `#FBD7AD`, `#344551`, `#FFF0DD`, `#EEF2FF`, `#6A546D`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Let a fluctuating arc lead into the connection. Lower and straighten the screen, withdraw the arc and expose the small status light as the assembly seats.

Check that the panel clears the traces. End the electric buzz with a muted connector click. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.3–2.4 s | `up` | `smoothstep(.3,2.4,seconds)` |
| 3.42–5.06 s | `land` | `ease(t,3.42,5.06)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **three** · Use the Three.js scene and update the camera projection when the design frame changes. Keep world units independent of panel zoom.
- **webgl-shader** · Base shader time on the Comp tick. Check the shader on both a bright and a dark frame and release GPU resources on disposal.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 099 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`
- [three.module.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js) · `sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=`
- [three.core.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js) · `sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
