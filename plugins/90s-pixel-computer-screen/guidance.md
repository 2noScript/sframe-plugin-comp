---
id: "056"
title: 90s pixel computer screen
category: ads
genre: "online shop / handmade products"
technique: [dom, canvas2d, svg]
difficulty: 3
duration_s: 6
narration: false
name_vi: "Màn hình máy tính 90s pixel"
description: "Desktop thập niên 90 pixel art: con trỏ mở file, hộp thoại cài đặt, cửa sổ bật cứng."
---

# 056 · 90s pixel computer screen

Stage a miniature desktop story with an installer, one warning and a final shop window. Use coarse pixels and a persistent cursor.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Màn hình máy tính 90s pixel** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “candle.exe love.dat INSTALL_MAGIC.EXE X Extracting cozy vibes... SYSTEM ALERT X TOO MUCH CHARM DETECTED! YES YES…”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `[data-bg]`, `[data-win-main]`, `[data-win-warn]`, `[data-win-end]`, `[data-typed]`, `[data-fill]`, `[data-cursor]`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#FFFFFF`, `#000000`, `#404040`, `#D4D0C8`, `#F97316`, `#141414`, `#DC2626`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Type and fill progress in parallel. Interrupt with the warning, close the old windows and route the cursor to the active button on the replacement window.

Keep the cursor hotspot over the button. Separate the warning sound from the successful click. Sound cues are production suggestions. Check the media track separately.

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.

For a sample copy, run `sframe comp init --template 056 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
