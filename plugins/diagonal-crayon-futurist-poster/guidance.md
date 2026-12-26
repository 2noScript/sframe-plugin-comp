---
id: "088"
title: Diagonal crayon Futurist poster
category: ads
genre: "espresso coffee shop"
technique: [svg, canvas2d, dom]
difficulty: 3
duration_s: 8
narration: false
name_vi: "Poster Vị lai sáp màu chéo"
description: "Khối phẳng sáp màu theo trường phái Vị lai, bóng lặp tốc độ, chữ tượng thanh và tia nắng chéo."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 088 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 088 · Diagonal Crayon Futurist Poster

## 1. Visual Style & Art Direction
- **Aesthetic**: Italian Futurist dynamic speed poster — sharp diagonal compositional slashes, raw wax-crayon texture, repeating motion-echo ghost silhouettes, and explosive comic onomatopoeia (`VROOM!`, `CLACK!`).
- **Lighting & Mood**: High-energy contrast between cream paper (`#FAF3E0`), blazing crimson (`#D93829`), electric ochre (`#F2C542`), and jet charcoal (`#111218`). Fast, kinetic, caffeinated.
- **Typography**: Heavy condensed uppercase display (`Impact`, `Arial Black`, system-ui) tilted along dynamic `12–18°` diagonals.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Poster Paper | `#FAF3E0` | Warm off-white crayon ground |
| Futurist Crimson | `#D93829` | Speed rays & delivery tricycle |
| Electric Ochre | `#F2C542` | Sunburst wedges & crema highlight |
| Charcoal Ink | `#111218` | Diagonal slash, espresso machine & type |
| Crema Brown | `#6E381B` | Espresso shot & cup |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Radiating Speed Rays**: Dynamic crimson & ochre diagonal wedges fanning from lower-left.
  2. **Espresso Shot Pull (`0–1.5s`)**: Geometric blocky espresso machine pulling a dark-crema shot.
  3. **Diagonal Slash & Racing Tricycle (`1.5–3.4s`)**: Bold black diagonal wipe; delivery tricycle racing upward-right with 3 translucent motion-ghost echoes + `"VROOM!"`.
  4. **Final Espresso Cup Slam (`3.4–6.0s`)**: Cup lands with `"CLACK!"` impact lines and tilted shop title (`VELOCE ESPRESSO`).
- **Framing**:
  - **9:16 (1080×1920)**: Diagonal composition slicing from lower-left (`20%, 75%`) to upper-right (`80%, 25%`); shop lockup at `78–90%` Y.
  - **16:9 (960×540)**: Wide Futurist speed lines spanning `0–960px`; espresso pull on left (`0–1.5s`), tricycle racing diagonally center (`1.5–3.3s`), cup slam & `"VELOCE ESPRESSO"` lockup centered-right (`3.3–6.0s`).

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. All diagonal wipes, motion-ghost offsets, and impact shakes derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–1.5s`: Blocky espresso machine pulls a fast golden-crema shot.
  - `1.5–3.3s`: Diagonal black slash cuts across; tricycle speeds diagonally with 3 ghost trails and `"VROOM!"`.
  - `3.3–6.0s`: Espresso cup slams down with `"CLACK!"` starburst and bold tilted shop title locks in.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `ten_tiem`: Coffee/food brand name (`<= 18` chars).
  - `tu_tuong_thanh`: Speed & impact words (`VROOM!`, `CLACK!`).
- **Invariants**: Strong diagonal axes, crimson-ochre-charcoal Futurist palette, motion-echo ghosts, and flying onomatopoeia.
