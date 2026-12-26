---
id: "089"
title: Living brushstroke impressionist painting
category: ads
genre: "riverside cafe / relaxing space"
technique: [canvas2d, webgl-shader, dom]
difficulty: 4
duration_s: 8
narration: false
name_vi: "Tranh ấn tượng nét cọ sống"
description: "Cảnh hiên quán ven sông vẽ toàn bằng nét cọ ấn tượng rung liên tục, bóng tím, nước lấp lánh."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 089 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 089 · Living Brushstroke Impressionist Painting

## 1. Visual Style & Art Direction
- **Aesthetic**: French Impressionist *plein-air* oil painting (`Monet` / `Renoir` terrace vibe) where the entire canvas is composed of short, directional oil brushstrokes (`q = Math.floor(s * 10)`) that subtly shimmer and breathe with sunlight.
- **Lighting & Mood**: Warm dappled afternoon light filtering through riverside cypress trees onto a red-and-white striped café awning, sparkling cobalt-and-gold water, and a breeze carrying a straw hat onto the river. Breezy, poetic, tranquil.
- **Typography**: Classic French bistro serif (`Georgia`, `Times New Roman`, serif) in warm cream `#FAF5E8` on a forest-green café plaque.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Sky Pastel | `#9ECAE8` | Soft afternoon impressionist sky |
| River Cobalt | `#3B76B8` | Rippling river water strokes |
| Sun Sparkle | `#FFE894` | Sunlight glints on water & straw hat |
| Cypress Green | `#4E8C4A` | Opposite-bank trees & bistro chairs |
| Awning Crimson | `#D93829` | Red-and-white striped café awning |
| Dress Violet | `#7E4EA8` | Woman seated at riverside terrace |
| Straw Gold | `#F2C542` | Wind-blown straw hat |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Impressionist Sky & Cypress Bank**: Short pastel & emerald oil dabs across the upper `42%` of frame.
  2. **Sparkling River & Passing Rower**: Horizontal shimmering blue/gold/cream brushstrokes + wooden skiff gliding past.
  3. **Riverside Terrace & Red-White Awning (Left)**: Café tables, green bistro chairs, striped awning, and seated woman in a violet dress.
  4. **Wind-Blown Straw Hat**: Lifts from the terrace and flutters gently down onto the sparkling river.
  5. **DOM Bistro Plaque**: Centered/lower-left green & cream café sign (`CAFÉ AU BORD DE L'EAU`).
- **Framing**:
  - **9:16 (1080×1920)**: Cypress bank at `24–38%` Y; river at `40–62%` Y; café terrace & awning at `64–86%` Y; café sign at `80–90%` Y.
  - **16:9 (960×540)**: Wide riverside panorama — café terrace & red-white awning on left (`x=0–38%`), sparkling river & cypress bank stretching right (`x=36–100%`), straw hat blowing from left-terrace onto right-river, café plaque at bottom-right (`y=82%`).

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Brushstroke dabs use deterministic `q = Math.floor(s * 10)` shimmer; hat flight, rower glide, and water sparkles derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–1.5s`: Living oil-paint river sparkles and cypress leaves shimmer in the breeze.
  - `1.5–3.4s`: Gust of wind lifts the golden straw hat off the terrace and carries it onto the sparkling water.
  - `2.6–4.6s`: A wooden rowing skiff glides smoothly across the river past the floating hat.
  - `4.0–6.0s`: Forest-green bistro café sign fades cleanly into place.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `ten_quan`: Café / restaurant name on the bistro plaque.
  - `vat_bay`: Light object carried by the breeze (straw hat, napkin, flower petal).
- **Invariants**: Short directional oil-brushstroke texture across every layer, living 10fps brushstroke shimmer, and red-white striped terrace awning.
