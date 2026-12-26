---
id: "127"
title: Dong Ho prints with a health bar
category: viet-nam
genre: "saving tips / quest-style challenge"
technique: [svg, canvas2d, dom]
difficulty: 3
duration_s: 6
narration: false
blurb: "A Dong Ho woodblock print on diep paper turned into an RPG screen: an HP bar, a dialogue box, a red quest-complete seal."
name_vi: "Đông Hồ có thanh máu"
description: "A Dong Ho woodblock print on diep paper turned into an RPG screen: an HP bar, a dialogue box, a red quest-complete seal."
---

# 127 · Dong Ho prints with a health bar

Give a weekly goal a folk-print mascot. Frame the pig and path with a carved border and keep progress indicators outside the animal.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js) · [Graphics helpers](preview/graphics.js)

## Prepare the scene

The supplied scene **Đông Hồ có thanh máu** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “LV 4 PIGGY BANK · WEEKLY QUEST HP 8/10 PIGGY Log spending 7 days straight — Steady Ledger ×1!”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.comp-canvas`, `.exp-fill`, `.dialogue-text`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#1D1712`, `#F6ECD2`, `#B8262A`, `#EFE2C2`, `#2E5F63`, `#E3A51C`, `#C8202A`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Move the pig under falling coins, float the earned points above its back and close with a seal. Let a sheen travel across the paper after the reward.

Keep the belly swirl readable through the highlight. Match a small coin contact to each credited pickup. Sound cues are production suggestions. Check the media track separately.

### Timing anchors in the supplied JavaScript

| Source interval | Binding | Progress expression |
| --- | --- | --- |
| 0.8–3.2 s | `typeCount` | `(t - 0.8) / 2.4` |
| 1–3.2 s | `expP` | `(t - 1.0) / 2.2` |
| 1.5–3 s | `fp` | `(t - 1.5) / 1.5` |
| 3.5–3.75 s | `sp` | `(t - 3.5) / 0.25` |
| 4.35–5.55 s | `mp` | `(t - 4.35) / 1.2` |

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.
- **canvas2d** · Scale the 2D backing store to the design resolution. Restore transforms and clipping after each pass so a repeated tick draws the same pixels.
- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.

For a sample copy, run `sframe comp init --template 127 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
