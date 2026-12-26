---
id: "073"
title: Focus-pulled beaded-scale macro
category: faceless
genre: "nature / fun facts (macro)"
technique: [webgl-shader, canvas2d, dom]
difficulty: 4
duration_s: 8
narration: true
name_vi: "Macro vảy hạt cườm lấy nét"
description: "Cận cảnh macro mặt vảy như hạt cườm xanh tím, độ sâu rất mỏng, một hoạ tiết tròn lấy nét."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 073 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 073 · Focus-Pulled Beaded-Scale Macro

## 1. Visual Style & Art Direction
- **Aesthetic**: Ultra-macro nature documentary photography — shimmering overlapping butterfly wing scales catching iridescent blue-violet light, spherical glistening dewdrops, and shallow optical depth-of-field.
- **Lighting & Mood**: Directional raking rim light (`#88E8FF`) across micro-scale ridges, soft optical bokeh around the edges, and a dramatic rack-focus snap onto a golden-black wing eyespot. Awe-inspiring, tactile, curious.
- **Typography**: Crisp editorial serif (`Georgia`, `Times New Roman`, serif) in luminous white `#F7FAFF` revealed word-by-word at the bottom safe zone.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Deep Wing | `#0B1026` | Shadowed wing membrane |
| Cobalt Scale | `#1B4FD8` | Primary iridescent blue scales |
| Violet Sheen | `#6A32C9` | Angle-shifted scale highlights |
| Electric Cyan | `#38D6FF` | Specular scale ridges & dewdrop rim |
| Eyespot Gold | `#F5C542` | Focal "eye" ring |
| Eyespot Pupil | `#110D1A` | Deep velvety center |
| Caption White | `#F7FAFF` | Word-by-word serif fun fact |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Tiled Beaded Wing Scales**: Overlapping scalloped rows with angle-dependent blue/violet/cyan shimmer.
  2. **Golden-Black Wing Eyespot**: Concentric velvet-black pupil, amber-gold iris ring, and crisp micro-scale rim sliding into center.
  3. **Glistening Dewdrops**: Spherical translucent droplets with inverted highlight & caustic bounce.
  4. **Shallow-DOF Edge Vignette**: Soft radial optical falloff keeping the central focal band razor-sharp.
  5. **DOM Word-by-Word Serif Caption**: Lower-third micro-fact (`"Not painted pigment—microscopic crystal scales."`).
- **Framing**:
  - **9:16 (1080×1920)**: Scale rows fill full frame; eyespot pans to `50%` X, `44%` Y; serif caption at `76–88%` Y.
  - **16:9 (960×540)**: Wide macro wing field; camera pans smoothly right-to-center (`x=68% → 50%`), locking the eyespot at `x=50%, y=46%` with caption cleanly centered at `y=83%`.

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Panning offset, focus-pull sharpness, iridescent shimmer, and word reveals derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–2.4s`: Slow macro drift across shimmering cobalt-violet scales and dewdrops; soft shallow focus.
  - `2.4–3.6s`: Golden-black eyespot glides to center and snaps into razor-sharp focus (`blur/softness → 0`).
  - `2.8–6.0s`: Word-by-word serif caption reveals the nature fact while iridescent highlights breathe gently.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `su_that`: 2-part perception-flip nature fact (`<= 12` words).
  - `diem_lay_net`: Central macro focal feature (butterfly eyespot, beetle shell, peacock feather).
- **Invariants**: Overlapping iridescent beaded-scale rows, glistening dewdrops, and a distinct rack-focus snap onto the center motif.
