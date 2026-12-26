---
id: "070"
title: Low-poly tilt-shift street model
category: ads
genre: "city tourism promotion"
technique: [three, webgl-shader, dom]
difficulty: 4
duration_s: 8
narration: false
name_vi: "Mô hình phố tilt-shift low-poly"
description: "Khu phố 3D low-poly màu kẹo như mô hình, dải giữa nét, xe chạy vù quanh vòng xuyến."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 070 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 070 · Low-Poly Tilt-Shift Street Model

## 1. Visual Style & Art Direction
- **Aesthetic**: Miniature candy-colored low-poly 3D architectural diorama with tilt-shift depth-of-field illusion — sharp central focal band with soft top/bottom optical blur.
- **Lighting & Mood**: Crisp afternoon sunlight (`#FFF5E0`) casting clean geometric shadows across pastel-roofed townhouses, a central stone fountain roundabout, and bustling time-lapse toy cars. Charming, vibrant, welcoming.
- **Typography**: Clean editorial tourism badge on a warm cream card (`#FFF9EE`) with dark navy serif/sans pairing (`#1B2A4A`).

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Sky & Horizon | `#BCE2F7` | Crisp sunny miniature backdrop |
| Cobble Plaza | `#E6DEC8` | Roundabout & street surface |
| Coral Facade | `#F5A68C` | Terracotta/coral low-poly townhouses |
| Mint Facade | `#98D4BB` | Pastel sage/mint storefronts |
| Ochre Facade | `#F7D788` | Warm mustard corner buildings |
| Fountain Aqua | `#5BC4E6` | Central plaza fountain water |
| Card Cream | `#FFF9EE` | City tourism lockup card |
| Card Navy | `#1B2A4A` | Crisp city title typography |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Miniature Street Grid & Plaza**: Radial cobblestone roundabout with central tiered fountain and radial avenue stripes.
  2. **Low-Poly Townhouses & Trees**: Candy-pastel gabled buildings with contrasting roofs and conical/icosahedron trees lining all 4 quadrants.
  3. **Time-Lapse Vehicles**: Miniature colorful cars & tram orbiting the roundabout briskly.
  4. **Tilt-Shift Blur Overlay**: Subtle top and bottom `backdrop-filter: blur(5px)` gradient bands simulating shallow macro lens focus.
  5. **DOM Tourism Card**: Clean cream card locking in at lower-left/center (`OLD TOWN PLAZA · VISIT THE MINIATURE HEART`).
- **Framing**:
  - **9:16 (1080×1920)**: Camera swoops from 3/4 isometric (`y=5.5, z=8.5`) to near-overhead (`y=9.5, z=2.2`); roundabout centered at `50%` Y; tourism card at `78–90%` Y.
  - **16:9 (960×540)**: Wide low-poly district filling entire frame; roundabout centered (`x=50%, y=50%`), camera swooping smoothly from `3/4` angle to high overhead (`1.6–4.5s`); cream tourism card anchored at lower-left (`6%, 10%`).

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. All vehicle orbits, fountain spray, and camera swoop derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–1.5s`: 3/4 isometric view of the bustling miniature district; tiny cars zip around the central fountain.
  - `1.5–4.4s`: Camera swoops smoothly upward into a crisp top-down miniature angle (`smoothstep`).
  - `4.2–6.0s`: Cream tourism card slides/fades in cleanly while time-lapse traffic continues orbiting.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `ten_thanh_pho`: City or district name on the cream card.
  - `mo_ta`: Short tourism tagline (`<= 28` chars).
  - `diem_nhan`: Central roundabout landmark (fountain, clocktower, monument).
- **Invariants**: Candy-pastel low-poly architecture, brisk time-lapse traffic, top/bottom tilt-shift blur bands, and 3/4-to-overhead camera swoop.
