---
id: "076"
title: Pencil sketch slides away to reveal the real dish
category: ads
genre: "restaurant ad (ramen)"
technique: [svg, canvas2d, dom]
difficulty: 3
duration_s: 8
narration: false
name_vi: "Phác chì trượt lộ món thật"
description: "Nét chì tự vẽ món ăn trên giấy kẻ dòng, tờ giấy trượt đi lộ món thật đúng vị trí."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 076 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 076 · Pencil Sketch Slides Away to Reveal the Real Dish

## 1. Visual Style & Art Direction
- **Aesthetic**: Top-down "sketch-to-reality" culinary transformation — crisp graphite pencil strokes on cream ruled notebook paper aligned 1:1 over a rich, steaming ramen bowl on a warm wooden tabletop.
- **Lighting & Mood**: Clean studio daylight on paper (`#FAF7EE`) giving way to warm, appetizing overhead restaurant lighting (`#FFE4B5`) with rising steam and glossy broth highlights.
- **Typography**: Editorial serif (`Georgia`, `Times New Roman`, serif) in warm cream `#FFF8EC` for the closing line, paired with a crisp corner state pill (`SKETCH` → `REAL`).

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Notebook Paper | `#FAF7EE` | Sliding sketch sheet |
| Graphite Pencil | `#3B3B40` | Hand-drawn ramen & chopsticks lines |
| Ruled Line | `#C4D4E6` | Horizontal notebook lines |
| Wood Table | `#5E3820` | Real tabletop underneath |
| Ceramic Bowl | `#1E242E` | Dark matte ramen bowl |
| Ramen Broth | `#D98A2B` | Rich golden miso/tonkotsu broth |
| Ajitama Egg | `#FFB833` | Jammy yolk centerpiece |
| Scallion Green | `#4CA64C` | Fresh garnish accents |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Real Wooden Tabletop & Steaming Ramen Bowl**: Centered overhead ramen bowl with broth, noodles, chashu pork, egg, scallions, and chopsticks lifting noodles.
  2. **Sliding Ruled Sketch Paper**: Covers the full frame initially, displaying progressive graphite pencil strokes at the exact same coordinates.
  3. **Corner State Toggle Pill**: Top-right pill switching from `SKETCH` to `REAL` at the exact reveal moment.
  4. **DOM Word-by-Word Serif Closing Line**: Lower-third poetic line (`"From sketchbook dream to steaming bowl."`).
- **Framing**:
  - **9:16 (1080×1920)**: Centered ramen bowl at `48%` Y; toggle pill at top-right (`6%, 6%`); serif closing line at `80–90%` Y.
  - **16:9 (960×540)**: Centered overhead ramen bowl (`x=50%, y=47%`) flanked by wooden chopsticks & ceramic spoon; ruled sketch sheet slides horizontally right (`x: 0 → +960px`); toggle pill at top-right (`5%, 6%`) and serif caption centered at `y=85%`.

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Progressive stroke length, paper slide offset, steam curl, and word reveals derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–2.2s`: Graphite pencil strokes progressively draw the ramen bowl, egg, chashu, and chopsticks on ruled paper.
  - `2.2–3.5s`: Ruled paper slides cleanly off to the right (`easeInOutCubic`), revealing the real steaming ramen bowl in exact alignment; corner pill flips `SKETCH` → `REAL`.
  - `3.5–6.0s`: Steam curls upward from the broth and the 2-line serif closing caption reveals word-by-word.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `mon_an`: Overhead hero dish (ramen, pasta, bento, pastry).
  - `cau_ket`: 2-line serif closing line (`<= 10` words).
- **Invariants**: 1:1 coordinate registration between pencil sketch and real dish, clean horizontal paper-slide reveal, and corner `SKETCH / REAL` toggle.
