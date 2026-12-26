---
id: "003"
title: Bold-outline flat animation, time slipping by
category: faceless
genre: "situational comedy / everyday meme"
technique: [svg, dom]
difficulty: 4
duration_s: 6
narration: false
name_vi: "Hoạt hình phẳng viền đậm, giờ trôi"
description: "Hoạt hình vector viền đậm: một phòng, đồng hồ nhảy giờ, ánh sáng trôi từ đêm sang sáng."
---

# 003 · Bold-outline flat animation, time slipping by

Show a lost night with one fixed desk, a readable clock and a window. Use a single heavy stroke weight across furniture and hands.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Bold-outline flat animation, time slipping by** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “06:00 AM Time slips from night to dawn”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.room-wall-warm`, `.room-floor-warm`, `.win-dawn`, `.win-sun`, `.win-mtn-warm`, `.win-stars`, `.win-moon`, `.room-beam`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#2D2130`, `#FAC969`, `#FFF2BD`, `#FFE7A3`, `#FFF3DC`, `#6B4B4E`, `#5DA678`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Drive the hands from the late hour to morning. Push the sun into the window mask, wash light across the desk and reduce the lamp contribution as daylight takes over.

Check that the hand angles agree with the hour. Let a clock tick yield to the first street sounds. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.2–5.6 s | `hoursElapsed` | `smooth(0.2, 5.6, s)` |
| 1–5.2 s | `dawn` | `smooth(1.0, 5.2, s)` |
| 1.4–5.4 s | `sunY` | `smooth(1.4, 5.4, s)` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 003 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
