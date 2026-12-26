---
id: "066"
title: Melting frosted glass revealing warm light
category: ads
genre: "coffee shop / hot drinks in cold season"
technique: [webgl-shader, canvas2d, dom]
difficulty: 4
duration_s: 8
narration: false
name_vi: "Kính đóng băng tan lộ ánh ấm"
description: "Băng lông vũ mọc kín ô kính xanh đêm, rồi một lỗ tan mở ra cảnh quán ấm nhoè đèn vàng."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 066 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 066 · Melting Frosted Glass Revealing Warm Light

## 1. Visual Style & Art Direction
- **Aesthetic**: High-contrast winter-to-warmth reveal — crystalline dendritic frost on a cold night windowpane melting away to expose a cozy, amber-lit café interior with soft bokeh and rising steam.
- **Lighting & Mood**: Dramatic temperature shift: icy slate-blue `#0E1E36` and crisp white frost crystals surrounding a glowing amber core (`#FFB347` → `#FFF0C2`). Intimate, inviting, sensory.
- **Typography**: Clean warm sans-serif or modern serif pairing (`Georgia` + `system-ui`), with `dong_1` in glowing amber-orange `#FF8C32` and `dong_2` in warm cream `#FFF5E4`.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Winter Night | `#0E1E36` | Cold outer window backdrop |
| Ice Crystal | `#D8EEFF` | Dendritic frost feathers & snowflakes |
| Café Amber | `#FFB347` | Warm interior bokeh & rim glow |
| Café Wood | `#4A2715` | Foreground table & cozy interior |
| Cup Ceramic | `#FAF5ED` | Steaming hot coffee mug |
| Headline Orange | `#FF8C32` | First invitation line (`Step in`) |
| Headline Cream | `#FFF5E4` | Second invitation line (`from the cold.`) |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Warm Café Interior (Revealed Core)**: Deep cozy wood tones, blurred golden bokeh orbs, ceramic coffee cup with rising curling steam.
  2. **Frosted Windowpane Mask**: Semi-opaque icy blue-white frost layer with growing dendritic fern crystals; center aperture melts open radially with a glistening wet rim.
  3. **Condensation Droplets**: Gravity-pulled water beads sliding down along the melting rim.
  4. **DOM Warm Invitation Copy**: 2-line invitation + shop badge anchored cleanly in the upper-left/lower-right safe zone.
- **Framing**:
  - **9:16 (1080×1920)**: Melted circular aperture centered at `48%` Y (`radius ~38%` width); coffee cup at `52–68%` Y; 2-line invitation at `72–84%` Y.
  - **16:9 (960×540)**: Melted window aperture centered (`x=50%, y=50%`, expanding to `r=240px`), coffee cup centered on wooden table, warm bokeh flanking both sides, invitation copy stacked cleanly on left (`x=7%, y=34%`).

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Crystal growth, melt radius, steam curl, bokeh pulse, and water drips are pure functions of `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–1.4s`: Frost crystallization — branching ice feathers grow inward across the cold glass pane.
  - `1.4–4.2s`: Warm melt — central circular aperture expands smoothly (`easeOutCubic`), revealing the glowing café table, bokeh, and steaming cup while droplets slide down the wet rim.
  - `4.2–6.0s`: Cozy hold — steam curls continuously, bokeh shimmers softly, and the 2-line invitation (`Step in / from the cold.`) + shop badge fade into view.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `canh_ben_trong`: Warm hero object inside the café (coffee cup, pastry, hotpot, tea).
  - `dong_1` & `dong_2`: 2-line invitation (`Step in` / `from the cold.`).
  - `nhan_quan`: Shop name badge.
- **Invariants**: Must contrast icy blue dendritic frost against warm amber interior light, with a visible wet melting rim and rising steam.
