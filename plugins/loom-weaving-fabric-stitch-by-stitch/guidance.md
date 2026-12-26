---
id: "085"
title: Loom weaving fabric stitch by stitch
category: ads
genre: "tailor shop / festive fashion"
technique: [canvas2d, svg, dom]
difficulty: 3
duration_s: 8
narration: false
name_vi: "Khung cửi dệt từng mũi vải"
description: "Khung cửi dệt từng hàng sợi, dải vải hoạ tiết ghép thành tấm rồi thành khăn trên ma-nơ-canh."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 085 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 085 · Loom Weaving Fabric Stitch by Stitch

## 1. Visual Style & Art Direction
- **Aesthetic**: Tactile artisanal weaving & bespoke tailoring — visible warp-and-weft kente cloth woven row by row on a wooden loom, transitioning to a finished ceremonial stole draped on a mannequin in front of folded fabric shelves.
- **Lighting & Mood**: Warm sunlit workshop lighting (`#FAF2E4` highlights) emphasizing rich textile geometry (`#E89B1E`, `#D93829`, `#2E7D32`, `#1E2430`). Proud, crafted, celebratory.
- **Typography**: Clean bespoke-atelier serif (`Georgia`, `Times New Roman`, serif) in deep charcoal `#1E1B18` on a cream woven label.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Workshop Wall | `#EDE0CC` | Warm plaster & fabric shelf backdrop |
| Loom Wood | `#6B4426` | Wooden loom frame & shuttle |
| Warp Cream | `#F5EBD8` | Vertical loom threads |
| Kente Gold | `#E89B1E` | Primary woven geometric bands |
| Kente Crimson | `#D93829` | Accent weft stripes |
| Kente Emerald | `#2E7D32` | Interlaced geometric blocks |
| Kente Obsidian | `#1E2430` | High-contrast structural bars |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Atelier Backdrop & Fabric Shelf**: Warm sunlit studio with stacked colorful fabric bolts on shelves.
  2. **Wooden Loom & Progressive Weft (`0–2.6s`)**: Taut vertical warp threads with a wooden shuttle gliding left-right, filling in crisp kente weft rows stitch by stitch.
  3. **Patterned Strips & Mannequin Stole (`2.6–4.8s`)**: Woven strips align and drape as a finished graduation stole over a mannequin with a mortarboard cap.
  4. **DOM Tailor Label**: Lower-right/bottom cream atelier tag (`KENTE ATELIER · HANDWOVEN STOLES`).
- **Framing**:
  - **9:16 (1080×1920)**: Loom & mannequin centered at `45%` Y; fabric shelves behind; atelier tag at `80–90%` Y.
  - **16:9 (960×540)**: Loom weaving on left-center (`0–2.6s`) transitioning smoothly to the draped mannequin & fabric shelves (`x=50%, y=48%`), with the atelier tag anchored cleanly at bottom-center (`y=84%`).

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Shuttle oscillation, weft row count, strip drop, and mannequin reveal derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–2.4s`: Wooden shuttle passes back and forth, weaving kente geometric weft rows stitch by stitch.
  - `2.4–3.6s`: Woven strips drop into alignment and cross-fade/reveal into the finished kente stole on a mortarboard-crowned mannequin.
  - `3.6–6.0s`: Camera settles gently on the tailored atelier display as the bespoke label fades in.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `ten_tiem`: Tailor shop / textile brand name.
  - `san_pham`: Finished garment (graduation stole, sash, scarf, ao dai).
- **Invariants**: Visible stitch-by-stitch shuttle weaving, kente geometric palette, and raw-thread-to-finished-garment transformation.
