---
id: "074"
title: Copper Art Deco corridor
category: ads
genre: "cocktail bar / lounge ad"
technique: [three, webgl-shader, dom]
difficulty: 4
duration_s: 8
narration: false
name_vi: "Hành lang Art Deco đồng đỏ"
description: "Hành lang 3D đối xứng đá đỏ, đồng thau và chrome, camera bay xuyên tới vòm cửa sáng."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 074 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 074 · Copper Art Deco Corridor

## 1. Visual Style & Art Direction
- **Aesthetic**: Perfectly symmetrical 1920s Neo Art Deco cocktail lounge — polished deep crimson marble, brushed copper & gold geometric arches, backlit bottle shelves, and a glowing coupe glass at the vanishing point.
- **Lighting & Mood**: Opulent warm metallic reflections (`metalness 0.85, roughness 0.22`) illuminated by amber arch sconces (`#FFD07A`) and a blazing golden portal at the corridor's end. Sophisticated, nocturnal, seductive.
- **Typography**: Geometric Art Deco display (`Georgia`, `Didot`, serif / clean uppercase sans) framed by a fan-shaped gold sunburst crest.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Crimson Marble | `#4A0E17` | Corridor floor & wall panels |
| Brushed Copper | `#D98A4E` | Geometric arches & cocktail shaker |
| Champagne Gold | `#F4C87A` | Trim lines, backlit portal, fan logo |
| Amber Cocktail | `#FFB833` | Poured drink & backlit bottle glow |
| Cherry Ruby | `#D92638` | Coupe glass garnish |
| Ivory Serif | `#FFF3DC` | Venue name & opening hours |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Symmetrical Art Deco Corridor**: Repeating geometric copper arches receding along `-Z` toward a blazing golden arched doorway.
  2. **Backlit Bottle Shelves**: Flanking warm amber shelves lining both corridor walls.
  3. **Foreground Bar & Cocktail Pour**: Copper shaker tilting to pour a golden stream into a coupe glass with a ruby cherry.
  4. **DOM Art Deco Fan Crest & Venue Lockup**: Centered lower-third fan emblem + venue name (`THE COPPER ARCH · OPEN 19:00`).
- **Framing**:
  - **9:16 (1080×1920)**: Strict 1-point perspective down `x=0`; coupe glass at `58%` Y; fan logo & venue lockup at `78–90%` Y.
  - **16:9 (960×540)**: Wide symmetrical Neo Deco corridor (`fov 42`) with flanking bottle shelves; coupe glass & pour at center foreground (`0–2.4s`), then camera pulls back smoothly through the arches (`2.4–4.8s`) as the gold fan crest locks in at bottom-center.

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Shaker tilt, golden pour stream, and symmetrical camera pullback derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–2.2s`: Close-up on the copper shaker pouring a glowing golden cocktail into the coupe glass.
  - `2.2–4.6s`: Camera glides backward down the symmetrical marble-and-brass corridor toward the blazing golden arch.
  - `4.2–6.0s`: Art Deco fan logo and lounge title fade up cleanly at the bottom.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `ten_quan`: Cocktail bar or lounge name.
  - `gio_mo_cua`: Evening hours / event time.
  - `ly_cocktail`: Signature drink & garnish in the foreground coupe.
- **Invariants**: Strict 1-point symmetrical Art Deco corridor, crimson-marble + brushed-copper palette, and smooth backward camera glide.
