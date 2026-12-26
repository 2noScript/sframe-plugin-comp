---
id: "086"
title: Bold-outline vector art under the moon
category: faceless
genre: "children's story / lullaby"
technique: [svg, dom]
difficulty: 3
duration_s: 8
narration: true
name_vi: "Tranh vector viền đậm dưới trăng"
description: "Vector phẳng viền đen dày, sinh vật gỗ đổi từ xỉn sang rực rỡ bên bậu cửa sổ đêm trăng."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 086 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 086 · Bold-Outline Vector Art Under the Moon

## 1. Visual Style & Art Direction
- **Aesthetic**: Storybook flat vector illustration with thick, confident dark-navy outlines (`3.5–4.5px`, `#0D1120`) — a quiet moonlit town beneath a luminous full moon (`#FFF4C4`), where a carved wooden *alebrije* creature transforms from muted wood tones into vivid folk-art neon colors.
- **Lighting & Mood**: Serene midnight indigo (`#141D3D`) contrasted with warm glowing town windows (`#FFB833`) and a magical burst of magenta, cyan, and marigold when the creature awakens. Gentle, comforting, enchanted.
- **Typography**: Soft storybook serif (`Georgia`, `Times New Roman`, serif) in warm moonlight cream `#FFF8E4` at the lower safe zone.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Midnight Sky | `#141D3D` | Deep nocturnal backdrop |
| Full Moon | `#FFF4C4` | Luminous moon disc & halo |
| Dull Wood | `#8D7B68` | Sleeping alebrije state |
| Alebrije Magenta | `#FF4FA3` | Awakened body & wing trim |
| Alebrije Cyan | `#38D6FF` | Awakened folk patterns |
| Marigold Petal | `#FFB833` | Drifting bedtime petals & town lights |
| Bold Outline | `#0D1120` | Crisp 4px storybook vector strokes |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Midnight Sky & Full Moon**: Deep indigo sky with glowing full moon and twinkling stars.
  2. **Sleeping Town Rooftops**: Layered silhouettes of pitched-roof houses with tiny warm lit windows.
  3. **Wooden Windowsill & Alebrije Creature**: Foreground sill where the creature sleeps → awakens in vivid color → flies a protective arc over the town → returns to sleep.
  4. **Marigold Petals**: Softly drifting golden petals during the flight beat.
  5. **DOM Bedtime Serif Caption**: Centered lower-third (`"Goodnight, little dreamer."`).
- **Framing**:
  - **9:16 (1080×1920)**: Full moon at `22%` Y; town rooftops at `42–60%` Y; windowsill & alebrije at `68%` Y; lullaby caption at `82–90%` Y.
  - **16:9 (960×540)**: Full moon at upper-left (`x=24%, y=26%`); sleeping town across lower-midground (`y=56–80%`); foreground windowsill & alebrije on right (`x=72%, y=68%`), flying smoothly over the town (`1.8–3.8s`); lullaby caption centered at bottom (`y=86%`).

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Color burst, wing flap, flight arc, and marigold petal drift derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–1.0s`: Quiet moonlit town; dull-wood alebrije sleeps peacefully on the windowsill.
  - `1.0–1.8s`: Eyes snap open; vivid magenta, cyan, and gold folk patterns burst across its wings.
  - `1.8–3.8s`: Alebrije soars in a gentle protective arc above the rooftops through drifting marigold petals.
  - `3.8–6.0s`: Returns to the windowsill, folds its wings back to sleep, and the serif lullaby caption fades in.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `linh_vat`: Sleeping folk creature (alebrije, owl, wooden fox).
  - `loi_chuc`: Gentle bedtime caption (`<= 8` words).
- **Invariants**: Thick bold vector outlines (`#0D1120`), dull-wood-to-vivid-color awakening, full moon backdrop, and calm wake-fly-sleep loop.
