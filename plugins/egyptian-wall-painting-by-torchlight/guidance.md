---
id: "084"
title: Egyptian wall painting by torchlight
category: ads
genre: "bakery / food"
technique: [svg, canvas2d, dom]
difficulty: 3
duration_s: 8
narration: false
name_vi: "Bích hoạ Ai Cập dưới ánh đuốc"
description: "Bức tường bích hoạ cổ nứt ố dưới đuốc lập loè, nhân vật cắt giấy làm việc theo tầng."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 084 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 084 · Egyptian Wall Painting by Torchlight

## 1. Visual Style & Art Direction
- **Aesthetic**: Ancient Egyptian limestone tomb fresco (`#D9B98C`) illuminated by warm flickering torchlight — crisp profile-view figures, hieroglyphic register bands, terracotta skin tones, lapis-lazuli kilts/collars (`#1F4E8C`), and gold leaf accents (`#F2C542`).
- **Lighting & Mood**: Warm flickering torchlight vignette (`#FF9E3D`) casting subtle stone-wall warmth across the carved relief. Playful, historic, comedic.
- **Typography**: Bold engraved serif (`Georgia`, `Times New Roman`, serif) inside a golden royal cartouche (`#F2C542` border).

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Limestone Wall | `#D9B98C` | Textured sandstone fresco background |
| Torch Amber | `#FF9E3D` | Flickering sconce flames & radial glow |
| Lapis Blue | `#1F4E8C` | Egyptian kilts, collars & hieroglyphic trim |
| Terracotta Ochre | `#B85A3A` | Baker skin & clay bread oven |
| Gold Leaf | `#F2C542` | Golden bread loaves & royal cartouche |
| Relief Ink | `#2B1E14` | Crisp profile outlines & cat stripes |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Sandstone Wall & Register Bands**: Textured limestone with horizontal hieroglyphic border strips top & bottom.
  2. **Flanking Torches**: Left & right wall sconces casting warm flickering radial light.
  3. **Three Profile Bakers**: Left baker milling grain, center baker kneading dough, right baker tending a domed clay oven.
  4. **Striped Cat Thief**: Sneaks in from right, snatches a golden loaf as the baker points in surprise.
  5. **DOM Royal Cartouche**: Centered lower cartouche (`KHEMET BAKERY · FRESH SINCE 3000 BC`).
- **Framing**:
  - **9:16 (1080×1920)**: Two horizontal fresco tiers (`28%` Y & `52%` Y); torches at `18%` Y; royal cartouche at `78–88%` Y.
  - **16:9 (960×540)**: Wide single tomb register (`y=24–72%`) with all 3 bakers spaced cleanly (`x=22%, 44%, 64%`), cat sneaking in at `x=80%`, cartouche centered at bottom (`y=82%`).

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Torch flicker, baker arm cycles, cat sneak, and cartouche reveal derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–2.4s`: Bakers mill grain, knead dough, and tend the oven in rhythmic profile cycles under flickering torchlight.
  - `2.4–3.8s`: Striped Egyptian cat sneaks in from the right and snatches a golden loaf while the nearest baker points in alarm.
  - `3.8–6.0s`: Golden royal cartouche slides/fades cleanly into place at the bottom.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `ten_tiem`: Bakery / restaurant name inside the cartouche.
  - `quy_trinh`: 3-step artisanal process shown by the profile workers.
  - `ke_pha_dam`: Mischievous animal (striped cat, ibis, jackal) stealing the product.
- **Invariants**: Egyptian profile-view relief figures, sandstone wall with flickering torchlight, and golden royal cartouche.
