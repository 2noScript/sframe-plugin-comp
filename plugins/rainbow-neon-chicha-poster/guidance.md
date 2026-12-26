---
id: "090"
title: Rainbow neon chicha poster
category: ads
genre: "music club / night event"
technique: [svg, dom, canvas2d]
difficulty: 3
duration_s: 8
narration: false
name_vi: "Poster chicha neon cầu vồng"
description: "Poster nền đen chữ khối dạ quang dải cầu vồng đập lên tường gạch, nảy theo nhịp và glitch."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 090 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 090 · Rainbow Neon Chicha Poster

## 1. Visual Style & Art Direction
- **Aesthetic**: Peruvian *Chicha* street-music wheatpaste poster — fluorescent rainbow-gradient block typography (`#FF2A85`, `#FFE600`, `#38FF7A`, `#00E5FF`) glowing off a deep velvet-black poster sheet (`#0A090F`) slammed onto a weathered brick street wall.
- **Lighting & Mood**: High-voltage club energy with neon edge glow, rhythmic beat bounce, and vibrant street-poster layering. Loud, festive, electric.
- **Typography**: Ultra-bold condensed block display (`Impact`, `Arial Black`, system-ui) stacked tightly with a high-contrast electric-yellow schedule band (`#FFE600`) at the bottom.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Brick Wall | `#4D241A` | Weathered street wall backdrop |
| Poster Black | `#0A090F` | High-contrast velvet-black poster sheet |
| Neon Magenta | `#FF2A85` | Top rainbow headline gradient |
| Neon Yellow | `#FFE600` | Bottom event-info band & accent rays |
| Neon Green | `#38FF7A` | Mid rainbow gradient & halftone stars |
| Neon Cyan | `#00E5FF` | Lower rainbow gradient & border glow |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Weathered Brick Wall**: Dark street brick background with faint torn wheatpaste remnants.
  2. **Main Chicha Poster (`0–2.4s`)**: Tilted black poster slamming onto the wall with neon-bordered sunburst rays and rainbow-gradient block lettering bouncing to the beat.
  3. **Second Overlapping Poster (`2.4–3.8s`)**: Secondary angled neon flyer slapping onto the right edge.
  4. **DOM Electric-Yellow Info Band**: Crisp high-contrast bottom band (`DOORS 22:00 · CLUB LIMA · TONIGHT!`).
- **Framing**:
  - **9:16 (1080×1920)**: Main poster fills `84%` width, `72%` height; rainbow headline centered at `34–58%` Y; yellow info band at `78–90%` Y.
  - **16:9 (960×540)**: Main black chicha poster centered-left (`x=10–72%`), secondary angled flyer on right (`x=64–92%`), rainbow neon headline pulsing in center, yellow info band spanning cleanly along bottom (`y=79–93%`).

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Poster slam, beat bounce (`abs(sin(s * 7.5))`), rainbow hue shift, and info-band slide derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–0.8s`: Velvet-black chicha poster slams onto the brick wall (`scale 1.25 → 1.0`).
  - `0.8–2.6s`: Rainbow neon block lettering bounces rhythmically to the beat while fluorescent hues shift across the letters.
  - `2.6–4.0s`: Second angled neon poster slaps onto the right side of the wall.
  - `4.0–6.0s`: Electric-yellow info band locks in at the bottom with date, time, and venue.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `tieu_de`: Loud 2–3 word event headline (`TONIGHT! / CUMBIA ELECTRICA`).
  - `lich_su_kien`: Venue, time, and door info in the yellow bottom band.
- **Invariants**: Fluorescent rainbow gradient typography on black poster sheet, brick street wall, rhythmic beat bounce, and electric-yellow bottom info band.
