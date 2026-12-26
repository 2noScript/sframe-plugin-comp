---
id: "094"
title: PS1 low-poly 3D gameplay
category: ads
genre: "sporting goods retail / skateboards"
technique: [three, dom, canvas2d]
difficulty: 4
duration_s: 6
narration: false
name_vi: "Gameplay 3D low-poly PS1"
description: "Khung game 3D low-poly vỡ điểm có HUD điểm số, nhân vật khối hộp, màn mở khoá vật phẩm trên bục neon."
---

# 094 · PS1 low-poly 3D gameplay

Frame a skating trick as a low-poly reward run. Put the rail on a strong perspective line and lock score and time to the screen.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Vật phẩm mở khóa** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “SCORE 0000 TIME 2:30 KICKFLIP! NEW DECK UNLOCKED! ▶ ON SALE SATURDAY”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-stage]`, `[data-score]`, `[data-clock]`, `[data-trick]`, `[data-dialog]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#FFE45C`, `#FFFFFF`, `#FF9A3C`, `#141020`, `#3EE8F0`, `#2338A0`, `#FFC57A`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Approach the rail, cue the airborne trick at separation and delay the unlock until the landing. Rotate the prize deck in its own pool of space.

Check board clearance on the rail. Cut the grinding sound while airborne and resume with a wheel slap. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.1–4.2 s | `track` | `ease(t, 0.1, 4.2)` |
| 0.7–1.6 s | `deck.rotation.x` | `ease(t, 0.7, 1.6)` |
| 0.7–1.9 s | `lift` | `ease(t, 0.7, 1.9)` |
| 3.2–4 s | `lift` | `ease(t, 3.2, 4.0)` |
| 4.2–4.7 s | `dp` | `ease(t, 4.2, 4.7)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **three** · Use the Three.js scene and update the camera projection when the design frame changes. Keep world units independent of panel zoom.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.

For a sample copy, run `sframe comp init --template 094 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`
- [three.module.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js) · `sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=`
- [three.core.min.js](https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js) · `sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
