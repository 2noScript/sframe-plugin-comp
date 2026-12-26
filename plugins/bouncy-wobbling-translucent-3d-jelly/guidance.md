---
id: "067"
title: Bouncy wobbling translucent 3D jelly
category: ads
genre: "candy shop / snacks"
technique: [three, webgl-shader, dom]
difficulty: 4
duration_s: 8
narration: false
name_vi: "Thạch 3D trong suốt nảy rung"
description: "Khối thạch và gấu dẻo 3D trong suốt nảy rung trên sàn gương tím hồng."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 067 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 067 · Bouncy Wobbling Translucent 3D Jelly

## 1. Visual Style & Art Direction
- **Aesthetic**: Hyper-glossy 3D translucent gummy-candy world — soft subsurface/Fresnel-lit gelatin cubes, plump gummy bears, and a sugar-dusted peach gummy ring on a mirror-like lavender-pink studio floor.
- **Lighting & Mood**: Bright studio key light (`#FFF0DD`) + cool rim fill (`#D9F0FF`) + warm bounce (`#FFD0E8`), casting soft `PCFSoftShadowMap` shadows and crisp specular highlights (`roughness 0.12`). Playful, juicy, tactile.
- **Typography**: Bouncy rounded display sans (`Nunito`, `SF Pro Rounded`, `system-ui` `900`) in cream `#FFF6FA` with magenta drop shadow + pill-shaped slogan badge.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Studio Backdrop | `#A56FA7` | Soft lavender-orchid background & fog |
| Glossy Floor | `#C288BD` | Reflective candy studio surface |
| Peach Jelly | `#FF8C78` | Hero sugar-coated gummy ring |
| Berry Jelly | `#E05288` | Translucent gummy bears & cubes |
| Citrus Jelly | `#FFD24C` | Accent gummy bear & cubes |
| Mint Jelly | `#6EE6B8` | Supporting translucent jelly block |
| Specular Rim | `#FFFFFF` | Fresnel highlights & sugar crystals |
| Brand & Pill | `#FFF6FA` | Hopping title & slogan pill |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Studio Backdrop & Horizon Fog**: Smooth `#A56FA7` studio cyclorama with soft distance fog.
  2. **Reflective Glossy Floor**: Mirror-tinted studio floor catching soft shadows and candy bounce light.
  3. **3D Translucent Jelly Ensemble**: Background rounded jelly cubes, bouncing multicolor gummy bears, and hero sugar-dusted peach gummy ring rolling/bouncing to center.
  4. **DOM Bouncy Brand & Slogan Pill**: Bottom/top-left rounded brand letters hopping in sequence + clean pill-shaped slogan tag.
- **Framing**:
  - **9:16 (1080×1920)**: Camera at `(0, 2.2, 6.2)` looking at `(0, 0.7, 0)`; hero gummy ring lands at center (`50%` X, `55%` Y); hopping title at `18%` Y, slogan pill at `82%` Y.
  - **16:9 (960×540)**: Wide studio stage (`fov 36`); hero peach ring centered at `x=50%, y=52%`, flanked by bouncing gummy bears (`x=28%, 72%`) and translucent jelly cubes; title & pill anchored cleanly at top-left (`7%, 9%`).

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. All squash-and-stretch (`scaleY = 1 + amp * sin(w * t)`, `scaleXZ = 1 / sqrt(scaleY)`), parabolic bounces, and camera orbit are pure functions of `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–1.5s`: Translucent jelly cubes & gummy bears bounce in place with juicy volume-preserving squash-and-stretch.
  - `1.5–3.2s`: Hero sugar-coated peach gummy ring rolls in from the left, hops in a decaying bounce arc, and lands center stage with damped jelly wobble (`exp(-d * t) * sin(w * t)`).
  - `3.2–4.5s`: Camera glides smoothly inward (`z: 6.4 → 5.1`) while gummy bears bounce around the hero ring.
  - `4.5–6.0s`: Brand letters hop sequentially (`stagger 0.08s`) and the pill slogan locks in cleanly.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `san_pham_chinh`: Hero 3D candy shape (peach ring, gummy bear, jelly cube).
  - `ten_thuong_hieu`: Round hopping brand name (`<= 12` chars).
  - `khau_hieu`: Short flavor/brand slogan inside the pill badge.
- **Invariants**: Translucent Fresnel-glossy jelly shader, volume-preserving squash-and-stretch wobble, and soft candy studio lighting.
