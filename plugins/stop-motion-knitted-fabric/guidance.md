---
id: "065"
title: Stop-motion knitted fabric
category: ads
genre: "yarn shop / handmade goods"
technique: [webgl-shader, canvas2d, dom]
difficulty: 4
duration_s: 8
narration: false
name_vi: "Tấm đan len stop-motion"
description: "Cả khung là mũi len đan chữ V, đồi len, thảm ô móc, vật len đính nổi rung kiểu stop-motion."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 065 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 065 · Stop-Motion Knitted Fabric

## 1. Visual Style & Art Direction
- **Aesthetic**: Tactile wool stop-motion diorama where every sky, hill, cloud, sun, and character is built from visible V-shaped knit stitches and crocheted lace.
- **Lighting & Mood**: Warm studio tabletop lighting with soft cast shadows under felt/yarn cutouts and subtle 12fps stop-motion cadence (`Math.floor(seconds * 12) / 12`) for authentic handmade charm.
- **Typography**: Embroidered/stitched serif or hand-crafted label typography (`Georgia`, `serif`) on a cream woven fabric tag (`#FAF4E6`) with dashed stitch border.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Sky Yarn | `#73BAE6` | Knitted sky stitch backdrop |
| Hill Moss | `#5BA646` | Rolling mid-hill knit rows |
| Hill Pine | `#3E7D30` | Foreground grassy knit slope |
| Crochet Sun | `#F4CC46` | Rising 14-petal doily sun |
| Wool Cream | `#FBF6EC` | Fluffy yarn clouds, sheep fleece, fabric tag |
| Sheep Cocoa | `#6B4429` | Sheep face, ears, legs |
| Berry Accent | `#D94E4E` | Granny-square blanket & accent stitches |
| Stitch Ink | `#2E2018` | Embroidered slogan & tag border |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Knitted Sky Grid**: Full-frame V-shaped yarn stitches (`#73BAE6` / `#88C8EE` highlights).
  2. **Crochet Sun & Yarn Clouds**: 14-petal lace sun rising behind hills; multi-puff cream wool clouds.
  3. **Knitted Rolling Hills**: 2 layered green knit slopes with visible stitch columns.
  4. **Granny-Square Blanket**: Multicolor crocheted square border along the lower `16%` of frame.
  5. **Trotting Wool Sheep**: Center-stage handmade sheep trotting left-to-right across the hill ridge.
  6. **DOM Woven Fabric Label**: Stitched cream linen tag revealing brand & 2-line handcrafted slogan.
- **Framing**:
  - **9:16 (1080×1920)**: Sun rises at `28–42%` Y; sheep trots at `52–64%` Y; granny-square blanket at `76–92%` Y; woven label centered at `18–32%` Y.
  - **16:9 (960×540)**: Wide knitted hills across full width; crochet sun rises on left-center (`x=28%`), sheep trots center-to-right (`x=25% → 72%`), woven label settles cleanly at top-right (`x=58–92%, y=12–34%`).

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Quantize `seconds` to `12fps` (`const q = Math.floor(s * 12) / 12`) for stop-motion charm while remaining 100% deterministic.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–1.5s`: Crochet doily sun rises above the green knitted hill and unfolds its 14 petals (`scale 0.4 → 1.0`).
  - `1.5–4.2s`: Wool sheep trots across the hill crest with gentle bobbing leg cycles (`sin(q * 10)`).
  - `4.2–6.0s`: Cream woven fabric label slides down/fades in as the embroidered slogan stitches out character-by-character.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `ten_tiem`: Shop/brand name (`<= 14` chars) on the woven label.
  - `nhan_vat`: Wool animal or plush character walking across the hill.
  - `khau_hieu`: 2-line handcrafted slogan stitched onto the fabric tag.
- **Invariants**: Visible V-stitch knit texture across background/hills, 12fps stop-motion quantization, and warm handmade textile palette.
