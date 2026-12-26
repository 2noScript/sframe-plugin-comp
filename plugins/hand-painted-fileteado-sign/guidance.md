---
id: "087"
title: Hand-painted fileteado sign
category: ads
genre: "bakery / restaurant"
technique: [svg, dom]
difficulty: 3
duration_s: 8
narration: false
name_vi: "Biển sơn tay fileteado"
description: "Biển hiệu đen bóng sơn tay, dây lá cuộn vàng tự mọc, ruy băng chữ và huy hiệu sản phẩm."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 087 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 087 · Hand-Painted Fileteado Sign

## 1. Visual Style & Art Direction
- **Aesthetic**: Traditional Buenos Aires *Fileteado Porteño* hand-painted lacquer sign mounted on a warm terracotta brick wall — glossy obsidian black board (`#0E0F14`), symmetrical curling gold acanthus scrolls (`#F2C542`), sky-blue ribbon banners (`#38A3E8`) with 3D drop-shadowed lettering, and a diagonal specular gloss sweep.
- **Lighting & Mood**: Rich enamel-paint luster with crisp highlight/shadow bevels on every scroll and ribbon, finishing with a sweeping diagonal glass reflection. Classic, artisanal, proud.
- **Typography**: Ornate serif & bold block display (`Georgia`, `Impact`, serif) with crisp white face and deep drop shadows.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Brick Wall | `#7C3E2D` | Warm textured street backdrop |
| Lacquer Board | `#0E0F14` | Glossy black sign ground |
| Fileteado Gold | `#F2C542` | Symmetrical curling vines, sun & laurel |
| Ribbon Sky | `#38A3E8` | Curved Argentine blue ribbon banner |
| Pastry Ochre | `#E8922E` | Central laurel-framed croissant/pastry |
| Scroll Cream | `#FAF0D7` | Lower parchment shop name scroll |
| Gloss Sheen | `#FFFFFF` | Sweeping diagonal specular highlight |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Terracotta Brick Wall**: Textured brick facade framing the hanging sign.
  2. **Glossy Black Signboard**: Centered rounded-corner enamel plaque with double gold pinstripe border.
  3. **Self-Painting Scrolls & Laurel**: Symmetrical gold acanthus vines, rising sun, songbird, and laurel wreath framing a golden pastry.
  4. **Sky-Blue Ribbon & Parchment Scroll**: Top curved ribbon (`"FRESH BAKED"`) + bottom cream scroll (`PANADERÍA SOL`).
  5. **Diagonal Gloss Sweep**: Translucent white sheen gliding across the finished sign.
- **Framing**:
  - **9:16 (1080×1920)**: Signboard spans `84%` width, `68%` height; top ribbon at `24%` Y; laurel & pastry at `48%` Y; parchment scroll at `72%` Y.
  - **16:9 (960×540)**: Centered landscape fileteado plaque (`x=14–86%, y=10–90%`) on brick wall; top blue ribbon, central laurel & pastry flanked by symmetrical gold scrolls, bottom parchment scroll.

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Scroll stroke reveal, ribbon unfurl, laurel bloom, and diagonal gloss sweep derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–1.8s`: Glossy black sign hangs on the brick wall as symmetrical gold acanthus vines curl outward stroke-by-stroke.
  - `1.8–3.2s`: Sky-blue ribbon banner unfurls with drop-shadowed lettering; laurel wreath and golden pastry bloom at center.
  - `3.2–4.4s`: Cream parchment scroll reveals the bakery name at the bottom.
  - `4.4–5.8s`: Crisp diagonal gloss sheen sweeps smoothly across the lacquered sign.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `mon_chinh`: 1–2 word signature item on the blue ribbon (`FRESH BAKED` / `CROISSANT`).
  - `ten_tiem`: Bakery/restaurant name on the bottom parchment scroll.
  - `bieu_tuong`: Central laurel-framed illustration (pastry, coffee cup, steak).
- **Invariants**: Glossy black sign on brick wall, symmetrical curling gold fileteado scrolls, sky-blue ribbon, and diagonal specular gloss sweep.
