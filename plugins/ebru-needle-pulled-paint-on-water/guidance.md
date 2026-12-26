---
id: "083"
title: Ebru needle-pulled paint on water
category: ads
genre: "coffee shop / drinks"
technique: [webgl-shader, dom]
difficulty: 4
duration_s: 8
narration: false
name_vi: "Vẽ màu trên nước ebru kéo kim"
description: "Nhìn từ trên khay nước rải đốm màu, kim kéo màu loang thành hoa, tờ giấy in lấy tranh."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 083 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 083 · Ebru Needle-Pulled Paint on Water

## 1. Visual Style & Art Direction
- **Aesthetic**: Traditional Turkish *Ebru* water-marbling craft — overhead wooden marbling tray filled with size water, floating concentric pigment drops deformed by a fine steel *biz* needle into a blooming tulip, then lifted onto cotton paper.
- **Lighting & Mood**: Soft studio daylight reflecting subtly off the water surface and steel needle, with rich mineral-pigment contrast (`#D93829`, `#2E5FA8`, `#F2C542`, `#3B8C6E`). Meditative, fluid, artisanal.
- **Typography**: Refined editorial serif (`Georgia`, `Times New Roman`, serif) in deep espresso `#261812` on a cream cotton-paper label.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Tray Wood | `#5E3A22` | Overhead wooden marbling vat frame |
| Size Water | `#E4ECF2` | Pale reflective water surface |
| Cobalt Ink | `#2E5FA8` | Marbled background swirls |
| Tulip Crimson | `#D93829` | Needle-pulled tulip petals |
| Stem Emerald | `#3B8C6E` | Pulled stem & leaf |
| Ochre Gold | `#F2C542` | Accent pigment rings |
| Cotton Paper | `#FAF5E8` | Lifted print card & shop lockup |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Wooden Marbling Tray & Size Water**: Overhead wooden frame enclosing the shimmering water bath.
  2. **Marbled Pigment Drops → Needle-Pulled Tulip**: Floating concentric ink pools warping smoothly along needle drag vectors into a classic Ebru tulip.
  3. **Steel Marbling Needle**: Fine metallic needle gliding across the water during the pull phase.
  4. **Lifted Cotton Paper Print**: Cream sheet lifting gently to display the crisp transferred tulip + DOM shop title (`EBRU ROASTERY · SLOW MARBLED CRAFT`).
- **Framing**:
  - **9:16 (1080×1920)**: Marbling tray fills `88%` width, `72%` height; tulip centered at `46%` Y; shop lockup on lifted paper at `76–88%` Y.
  - **16:9 (960×540)**: Overhead wooden tray spans `x=14–86%, y=8–86%`; tulip centered (`x=50%, y=46%`); lifted paper & shop lockup centered cleanly at bottom (`y=80%`).

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Pigment drop deformation, needle trajectory, and paper lift derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–0.8s`: Concentric pigment drops float gently on the marbled water bath.
  - `0.8–3.0s`: Steel needle glides along vertical & curved drag paths, stretching the crimson and emerald drops into a blooming Ebru tulip.
  - `3.0–4.6s`: Cream cotton paper lowers onto the tray, absorbs the print, and lifts cleanly into view.
  - `4.2–6.0s`: Shop name and craft tagline lock in cleanly on the lifted print.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `hoa_van`: Needle-pulled Ebru motif (tulip, carnation, heart, coffee swirl).
  - `ten_quan`: Coffee shop / studio name (`<= 18` chars).
- **Invariants**: Overhead wooden water tray, fluid needle-pull pigment deformation, and lifted cotton-paper print reveal.
