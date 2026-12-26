---
id: "081"
title: Shattered ceramic reassembling with 3D kintsugi gold
category: ads
genre: "pottery class / handicraft"
technique: [three, webgl-shader, dom]
difficulty: 4
duration_s: 8
narration: false
name_vi: "Gốm vỡ tự ghép vàng kintsugi 3D"
description: "Mảnh gốm 3D tự bay lại ghép thành bát dưới nắng xiên, vàng lỏng chảy dọc vết nứt."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 081 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 081 · Shattered Ceramic Reassembling with 3D Kintsugi Gold

## 1. Visual Style & Art Direction
- **Aesthetic**: Tactile Japanese *kintsugi* restoration in 3D — matte deep-slate ceramic shards on a dark walnut workshop table reassembling mid-air, sealed by luminous molten 24k gold seams, then filled with vibrant ceremonial matcha green tea.
- **Lighting & Mood**: Slanted late-afternoon window sunlight (`#FFE8C4`) casting long soft `PCFSoftShadowMap` shadows across the wood grain, catching high-metalness gold lacquer (`metalness 0.92, roughness 0.16`). Serene, restorative, artisanal.
- **Typography**: Minimalist editorial serif (`Georgia`, `Times New Roman`, serif) in warm gold-ivory `#FFF4DC` at the lower safe zone.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Workshop Shadow | `#16100C` | Warm dark studio backdrop |
| Walnut Table | `#2E1E14` | Rich wooden workbench surface |
| Ceramic Slate | `#24384D` | Matte stoneware bowl shards |
| Kintsugi Gold | `#F5C542` | Luminous metallic crack seams |
| Matcha Tea | `#5D9E4A` | Vibrant poured green tea interior |
| Ivory Serif | `#FFF4DC` | Poetic closing caption |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Dark Studio & Walnut Table**: Warm-lit wooden surface receiving soft diagonal shadows.
  2. **Shattered Ceramic Shards (8 radial segments)**: Scattered outward initially, flying smoothly into a unified stoneware bowl.
  3. **3D Kintsugi Gold Seams**: Glowing metallic gold arcs/ribbons tracing the joined fractures.
  4. **Matcha Tea Fill**: Smoothly rising jade-green tea disc inside the restored bowl.
  5. **DOM Serif Closing Line**: Centered lower-third (`"Broken, healed in gold."`).
- **Framing**:
  - **9:16 (1080×1920)**: Bowl centered at `50%` Y; camera at `(0, 3.2, 5.2)`; serif caption at `78–88%` Y.
  - **16:9 (960×540)**: Bowl centered (`x=50%, y=48%`) with scattered shards spanning `x=25–75%` initially; slanted sunlight from top-left; serif caption anchored cleanly at `y=85%`.

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Shard interpolation, gold seam reveal, tea rise, and camera orbit derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–0.6s`: Hook — shattered ceramic bowl shards lie scattered on the dark walnut table.
  - `0.6–2.4s`: Shards lift and fly smoothly back together (`easeOutCubic`) to form the complete bowl.
  - `2.4–3.6s`: Liquid kintsugi gold seams illuminate and trace along the bowl's fractures.
  - `3.6–4.8s`: Warm green matcha tea rises inside the bowl as the serif closing caption fades in.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `do_vat`: Ceramic vessel being restored (tea bowl, vase, plate).
  - `cau_ket`: Short poetic serif closing line (`<= 8` words).
- **Invariants**: Scattered-to-unified shard reassembly, glowing metallic kintsugi gold seams, slanted warm sunlight, and dark walnut tabletop.
