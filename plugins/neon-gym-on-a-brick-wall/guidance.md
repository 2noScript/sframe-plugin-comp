---
id: "019"
title: Neon gym on a brick wall
category: ads
genre: "fitness / gym"
technique: [svg, canvas2d, dom]
difficulty: 3
duration_s: 6
narration: false
name_vi: "Neon phòng tập tường gạch"
description: "Biển neon trên tường gạch tối, người vẽ bằng nét neon tập lặp, bộ đếm LED nhảy số."
---

# 019 · Neon gym on a brick wall

Explain a repetition with a neon athlete, a weighted swing and a counter on a masonry backdrop. Separate the pulse display from the arc.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Neon gym on a brick wall** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “LIFT NOW. REPS 10 150 BPM ⚡ IRON LAB 21-DAY CHALLENGE First session $0”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.neon-canvas`, `.neon-now`, `.ath-head`, `.ath-pony`, `.ath-body`, `.ath-kb`, `.kb-trail`, `.neon-reps`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#FF4FA3`, `#3FE7F2`, `#6B7280`, `#E8FDFF`, `#FFE3F1`, `#9BEFF0`, `#16131C`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Hinge at the hips, take the bell through its lowest point and extend into the swing. Advance the count at the top while the short trail dissipates.

Check hand contact with the handle at both extremes. Time an exhale to extension and keep the pulse quiet. Sound cues are production suggestions. Check the media track separately.

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 019 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
