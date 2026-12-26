---
id: "069"
title: Mother-of-pearl desert with serif captions
category: faceless
genre: "sci-fi short story (micro-fiction)"
technique: [three, webgl-shader, dom]
difficulty: 4
duration_s: 8
narration: true
name_vi: "Sa mạc xà cừ phụ đề serif"
description: "Sa mạc 3D ánh xà cừ pastel, vật phát sáng trôi trên trời, phụ đề serif hiện từng cụm từ."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 069 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 069 · Mother-of-Pearl Desert with Serif Captions

## 1. Visual Style & Art Direction
- **Aesthetic**: Dreamlike iridescent sci-fi micro-fiction — pearlescent dunes shimmering with rose, lavender, and aqua nacre reflections under a twilight pastel sky.
- **Lighting & Mood**: Soft ethereal iridescence via Fresnel + normal-angle color shift (`ShaderMaterial`), paired with a glowing cyan-pearl tractor beam and faceted crystal flora. Mysterious yet gentle.
- **Typography**: Literary editorial serif (`Georgia`, `Times New Roman`, serif) in luminous pearl-white `#FFF8FD` with subtle dark plum halo, revealed word-by-word.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Twilight Sky | `#3B2854` | Upper cosmic gradient & fog |
| Pearl Rose | `#F2B8E0` | Dune crest iridescence |
| Pearl Lavender | `#B89CF5` | Mid-slope nacre reflection |
| Pearl Aqua | `#8CE8E8` | Tractor beam & crystal tree facets |
| Saucer Chrome | `#E8F2FF` | Luminous hovering UFO hull |
| Caption Cream | `#FFF8FD` | Word-by-word serif storytelling |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Iridescent Twilight Sky & Twin Moons**: Deep violet-rose horizon with two soft pastel moons.
  2. **3D Mother-of-Pearl Dunes**: Undulating sine-displaced terrain mesh with custom nacre Fresnel shader.
  3. **Hovering Saucer & Tractor Beam**: Sleek metallic UFO gliding in from upper-left, projecting a translucent cyan-pearl light cone.
  4. **Growing Crystal Tree**: Faceted octahedron/prism branches sprouting inside the light beam.
  5. **DOM Word-by-Word Serif Caption**: Centered lower-third literary micro-story (`"They came from beyond the rings — only to plant a single tree."`).
- **Framing**:
  - **9:16 (1080×1920)**: Dunes occupy bottom `45%`; saucer hovers at `25–35%` Y; crystal tree grows at `48–68%` Y; serif captions at `76–88%` Y.
  - **16:9 (960×540)**: Wide rolling pearl dunes across full width; saucer glides from `x=-2.5` to `x=0.6`, projecting beam onto center-right crystal tree while serif caption spans cleanly at bottom-center (`y=82%`).

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. All saucer drift, beam opacity, crystal branch growth, shader shimmer, and word reveals derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–1.8s`: Saucer drifts quietly across the pearlescent dunes; camera tilts gently upward.
  - `1.8–3.0s`: Translucent cyan-pearl tractor beam illuminates from beneath the saucer.
  - `3.0–4.6s`: Faceted crystal tree sprouts and unfolds inside the beam.
  - `3.2–6.0s`: Word-by-word serif captions reveal the gentle sci-fi twist.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `cau_chuyen`: 1–2 sentence micro-fiction with a gentle twist (`<= 16` words total).
  - `vat_the_moc`: Luminous object sprouting in the beam (crystal tree, flower, monolith).
- **Invariants**: Iridescent mother-of-pearl dune shading, glowing tractor beam, and word-by-word literary serif captions.
