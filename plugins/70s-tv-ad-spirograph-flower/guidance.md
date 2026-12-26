---
id: "075"
title: 70s TV ad spirograph flower
category: ads
genre: "art supplies / creative toy store ad"
technique: [canvas2d, svg, webgl-shader, dom]
difficulty: 3
duration_s: 8
narration: true
name_vi: "Quảng cáo TV 70s thước vẽ hoa"
description: "Bàn caro nắng chiều nhìn từ trên, bánh răng vẽ hoa, lớp phim TV cũ bo góc, hạt ấm."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 075 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 075 · 70s TV Ad Spirograph Flower

## 1. Visual Style & Art Direction
- **Aesthetic**: Nostalgic 1970s television toy commercial — rounded CRT screen bezel, warm Kodachrome film grain, orange gingham tablecloth, and diagonal afternoon window-frame sunbeams.
- **Lighting & Mood**: Warm sunlit tabletop (`#FCEAD2`) transitioning into a dramatic dark-velvet spotlight (`#1D1418`) where the completed spirograph flower shimmers with retro star sparkles. Playful, nostalgic, tactile.
- **Typography**: Chubby 1970s rounded bubble display (`Nunito`, `Cooper Black`-style heavy `900`) in sunny yellow `#FFD83D` with warm brown drop shadow `#4A1F0D`.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Tablecloth Orange | `#E86A28` | 70s gingham check squares |
| Tablecloth Cream | `#FCEAD2` | Alternating check & drawing paper |
| Ink Crimson | `#D93829` | Outer spirograph petal ring |
| Ink Marigold | `#E8921E` | Mid spirograph ring |
| Ink Forest | `#2E8B57` | Inner spirograph ring |
| Ink Cobalt | `#2E5FA8` | Center rosette |
| Spotlight Dark | `#1D1418` | Late-scene dramatic glow backdrop |
| Bubble Yellow | `#FFD83D` | Bouncing 70s product title |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Orange Gingham Tablecloth**: Top-down checkered cloth with soft afternoon window shadow bars.
  2. **Cream Drawing Sheet & Spirograph Gear**: Centered paper sheet where a toothed plastic gear orbits and traces progressive hypotrochoid flower rings.
  3. **Spotlight Dimmer & Star Sparkles**: Warm dark vignette fading in at `3.4s` so the finished flower glows.
  4. **CRT Rounded Frame & Film Grain**: Subtle curved TV corner vignette and 24fps analog grain.
  5. **DOM Chubby Bubble Title & Tagline**: Bouncing yellow product name (`SPIRO-BLOOM`) + crisp bottom slogan (`Draw endless flowers in seconds!`).
- **Framing**:
  - **9:16 (1080×1920)**: Drawing sheet centered at `48%` Y; bouncing title at `14–26%` Y; slogan at `82–90%` Y.
  - **16:9 (960×540)**: Wide gingham tabletop; drawing sheet & spirograph flower centered (`x=50%, y=48%`); bouncing 70s bubble title above/left (`y=10%`) and slogan centered cleanly at bottom (`y=86%`).

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Curve progress `thetaMax`, gear orbit angle, sparkle pulse, and bubble bounce derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–3.2s`: Toothed plastic gear orbits smoothly around the paper ring, drawing multi-colored hypotrochoid flower loops in real time.
  - `3.2–4.2s`: Tablecloth dims into a warm 70s spotlight; the finished spirograph flower radiates with 4-point sparkles.
  - `4.0–6.0s`: Chubby yellow 70s title bounces down and slogan locks in cleanly inside the CRT frame.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `ten_san_pham`: Chubby 1–2 word product name (`<= 14` chars).
  - `khau_hieu`: Short retro slogan (`<= 34` chars).
  - `hoa_van`: Spirograph flower color rings & petal count.
- **Invariants**: Orange gingham tablecloth, progressive mathematical spirograph drawing, CRT rounded frame, and chubby yellow 70s typography.
