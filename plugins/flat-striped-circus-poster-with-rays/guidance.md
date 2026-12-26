---
id: "064"
title: Flat striped circus poster with rays
category: ads
genre: "play center / birthday party planning"
technique: [svg, dom, canvas2d]
difficulty: 2
duration_s: 8
narration: false
name_vi: "Poster xiếc phẳng sọc toả tia"
description: "Sân khấu xiếc vector phẳng, phông sọc đỏ-kem toả tia, con vật nhảy qua vòng lửa."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 064 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 064 · Flat Striped Circus Poster with Rays

## 1. Visual Style & Art Direction
- **Aesthetic**: Vintage mid-century flat-vector circus poster — crisp geometric silhouettes, radiating carnival sunburst stripes, scalloped velvet curtains, and festive bunting pennants.
- **Lighting & Mood**: High-contrast warm theatrical stage glow (`#F2B84B` spotlight) against deep navy drapes and bold crimson-and-cream stripes. Joyful, energetic, celebratory.
- **Typography**: Bold slab-serif or condensed display (`Georgia`, `Impact`, `system-ui` `900`) inside a bordered cream signboard, with the final accent word highlighted in circus red `#D93829`.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Ray Red | `#D93829` | Alternating sunburst rays, bow, hoop trim, accent word |
| Ray Cream | `#FAF0D7` | Alternating sunburst rays, signboard, stars |
| Velvet Navy | `#172B4D` | Side curtains, poodle silhouette, typography |
| Stage Gold | `#F2B84B` | Pedestal, spotlights, star accents, flame core |
| Flame Orange | `#FF772B` | Outer hoop fire tongues |
| Shadow Ink | `#0E1A30` | Crisp drop shadows & stage floor |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Sunburst Rays**: 24 alternating `#D93829` / `#FAF0D7` radial wedges rotating slowly from behind the stage.
  2. **Stage Floor & Pedestal**: Warm golden stage floor with central striped circus pedestal.
  3. **Flaming Hoop & Performer**: Suspended central ring with flickering stylized flames; navy poodle balancing on ball → leaping through hoop → bowing on pedestal.
  4. **Velvet Curtains & Paper Stars**: Deep navy side drapes + hanging folded paper stars on thin strings.
  5. **Bunting Pennants & Signboard**: Triangular pennant flags dropping from top + 2-line signboard (`TURN EVERY DAY / INTO A SHOW!`).
- **Framing**:
  - **9:16 (1080×1920)**: Title banner in top `8–18%`, sunburst focal center at `42%` Y, stage & pedestal at `68–82%` Y, signboard at `84–94%` Y.
  - **16:9 (960×540)**: Wide tent stage (`x=14–86%`), ball-start on left (`x=28%`), flaming hoop centered (`x=50%, y=44%`), pedestal on right (`x=72%`), signboard centered at bottom (`y=76–93%`).

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. All rotations, parabolic leap coordinates, flame flicker, and pennant drops derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–1.3s`: Sunburst rotates (`0.12 rad/s`); poodle balances on rolling striped ball on the left.
  - `1.3–2.1s`: Central hoop ignites with animated flat-vector flame tongues.
  - `2.1–3.4s`: Poodle leaps along a crisp parabolic arc through the flaming hoop (`x` linear, `y = baseY - 4 * peak * u * (1 - u)`).
  - `3.4–4.4s`: Poodle lands on the right pedestal and bows; top pennant bunting drops into frame.
  - `4.4–6.0s`: Signboard slides/scales cleanly into center-bottom with bold 2-line slogan.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `ten_thuong_hieu`: Brand name (`<= 20` chars) flanked by SVG stars.
  - `nhan_vat_bieu_dien`: Performing animal/mascot + prop.
  - `khau_hieu`: 2-line signboard slogan with final accent word in `#D93829`.
- **Invariants**: Radiating red-and-cream sunburst rays, navy curtain framing, and clean flat-vector silhouettes without muddy gradients.
