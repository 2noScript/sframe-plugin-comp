---
id: "079"
title: Mirror-lacquer 3D puppet stage
category: ads
genre: "tourism promotion / traditional culture"
technique: [three, webgl-shader, dom]
difficulty: 5
duration_s: 8
narration: false
name_vi: "Sân khấu rối 3D sơn mài mặt gương"
description: "Thuỷ đình mái đỏ đèn lồng đêm, con rối 3D bóng sơn mài diễn trên mặt hồ phản chiếu."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 079 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 079 · Mirror-Lacquer 3D Puppet Stage

## 1. Visual Style & Art Direction
- **Aesthetic**: Glossy lacquered 3D Vietnamese water-puppetry diorama (`Thủy Đình`) set in a blue-violet twilight lake — curved crimson-tiled pavilion roof, warm glowing paper lanterns, and high-gloss painted wooden puppets (`roughness 0.14`) emerging from a mirror-like water surface.
- **Lighting & Mood**: Deep nocturnal indigo (`#1A1538`) contrasted against warm amber lantern glow (`#FFB84D`) reflecting on calm rippled water. Festive, cultural, theatrical.
- **Typography**: Refined serif display (`Georgia`, `Times New Roman`, serif) in warm lantern-ivory `#FFF4DE` at the lower safe zone.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Night Sky | `#1A1538` | Twilight indigo backdrop & fog |
| Mirror Lake | `#0E1833` | Reflective water stage |
| Pavilion Roof | `#A92622` | Curved crimson lacquer tiles |
| Lantern Glow | `#FFB84D` | Hanging paper lanterns & warm point lights |
| Dragon Gold | `#F5C542` | Lacquered golden dragon puppet |
| Carp Vermilion | `#E84838` | Leaping red carp puppet |
| Ivory Serif | `#FFF4DE` | Cultural event invitation |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Twilight Sky & Mirror Lake**: Deep indigo horizon meeting a dark reflective water plane with expanding concentric ripples.
  2. **Water Pavilion (`Thủy Đình`)**: Curved crimson-roofed stage with bamboo-slat backdrop and glowing amber lanterns.
  3. **Lacquered Wooden Puppets**: Conical-hatted angler puppet on left, rising golden dragon spouting water arcs at center, swimming ducks, and leaping red carp on right.
  4. **DOM Serif Invitation**: Centered lower-third title (`WATER PUPPETRY NIGHT · TRADITIONAL STAGE`).
- **Framing**:
  - **9:16 (1080×1920)**: Pavilion roof at `18–34%` Y; puppets & water stage at `44–68%` Y; invitation at `78–88%` Y.
  - **16:9 (960×540)**: Wide water pavilion across `x=20–80%`; angler on left (`x=-1.6`), golden dragon rising center (`x=0`), leaping carp on right (`x=1.5`); invitation centered cleanly at `y=85%`.

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Dragon rise, water-jet arc, carp leap, and lantern sway derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–1.4s`: Lanterns glow warmly over the mirror lake; angler puppet & ducks glide across the water.
  - `1.4–3.0s`: Golden dragon rises smoothly from the lake, undulating and spouting a sparkling water arc.
  - `3.0–4.4s`: Red carp leaps in a crisp parabolic arc toward the angler's fishing line.
  - `4.2–6.0s`: Camera dollies gently inward as the serif cultural invitation fades into place.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `tieu_de`: Cultural festival / theater name.
  - `lich_dien`: Performance schedule or invitation line.
  - `roi_chinh`: Hero water puppet (golden dragon, fairy, lion, carp).
- **Invariants**: Glossy lacquer finish on puppets, curved crimson-roofed water pavilion, warm lanterns against indigo night, and mirror-like water surface.
