---
id: "062"
title: 3-color risograph poster
category: ads
genre: "record shop / music event"
technique: [svg, canvas2d, webgl-shader, dom]
difficulty: 3
duration_s: 8
narration: false
name_vi: "Poster in risograph 3 màu"
description: "Poster in risograph cam-xanh-vàng lệch khuôn, chấm halftone, đĩa than quay theo nhịp."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 062 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 062 · 3-Color Risograph Poster

## 1. Visual Style & Art Direction
- **Aesthetic**: Tactile 3-color Risograph printmaking on warm uncoated cream paper. Bold geometric shapes, intentional plate misregistration (`2–5px` X/Y offset), halftone dot screens at distinct angles (`15°`, `45°`, `75°`), and `multiply`-style overprint darks where inks overlap.
- **Lighting & Mood**: Flat-ink graphic punch with analog print warmth, subtle paper fibers, and ink-bleed speckles. Energetic, rhythmic, indie record-shop vibe.
- **Typography**: Heavy condensed/grotesque uppercase display (`Impact`, `Arial Black`, `system-ui` `900`) with misregistered secondary ink shadow and tilted yellow ink-block highlight.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Paper Base | `#F2EDE0` | Warm cream uncoated cardstock |
| Ink 1 (Blue) | `#2A7AA8` | Vinyl record, speaker cones, halftone bands |
| Ink 2 (Orange) | `#E8603A` | Turntable plinth, sleeve accents, offset shadow type |
| Ink 3 (Yellow) | `#F2E030` | Tilted title block, center label, floating music notes |
| Overprint Dark | `#163B54` | Multiply-style overlap of Blue + Orange |
| Paper Speckle | `#D9D0BE` | Subtle analog paper grain & ink fleck |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Paper & Grain**: Cream `#F2EDE0` base with procedural fine paper fibers and edge registration marks.
  2. **Halftone & Ink Bands**: Angled halftone dot bands (Blue & Yellow) framing the composition.
  3. **Turntable & Speakers (Right / Center)**: Orange plinth with offset blue shadow line, spinning vinyl platter with concentric grooves & yellow center label, pivoted tonearm, twin pulsing speakers.
  4. **Record Sleeve & Notes**: Bold `"A"` record sleeve on the left/back; floating quarter/eighth notes rising from the needle.
  5. **DOM Misregistered Poster Type**: Stacked headline (`ĐĨA BÊN HIÊN` / `QUAY LẠI ĐĨA THAN`) with orange offset layer and tilted yellow ink slab.
- **Framing**:
  - **9:16 (1080×1920)**: Title & yellow ink block in top `12–34%`, turntable & speakers centered at `40–84%`.
  - **16:9 (960×540)**: Split widescreen poster — misregistered title & yellow slab on left (`6–42%` X), turntable & twin speakers on right (`46–94%` X).

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. All transforms, platter rotation, tonearm angle, and note positions derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–1.4s`: Vinyl record slides smoothly (`easeOutCubic`) out of the `"A"` sleeve onto the platter spindle.
  - `1.4–2.2s`: Tonearm swings inward (`26°` arc) and drops onto the outer groove.
  - `2.2–4.2s`: Vinyl spins continuously (`1.6 rad/s`), speakers pulse (`1 + 0.04 * sin(t * 14)`), music notes float upward along sine paths.
  - `4.2–6.0s`: Camera/stage settles into full poster composition as the tilted yellow ink slab and misregistered headline lock in on the left.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `tieu_de_chinh`: Main 2–3 word uppercase headline.
  - `tieu_de_phu`: Accent phrase stamped on the tilted yellow ink block.
  - `nhan_dia`: Center vinyl label text or monogram.
- **Invariants**: Strictly 3 ink colors + paper base + overprint dark; visible halftone dot screens; intentional `3–5px` plate misregistration on key silhouettes and type.
