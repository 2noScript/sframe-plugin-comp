---
id: "068"
title: 3D plastic toy mascot assembling a dish
category: ads
genre: "restaurant ad (pizza) in the \"Italian brainrot\" trend"
technique: [three, dom]
difficulty: 4
duration_s: 8
narration: true
name_vi: "Linh vật đồ chơi nhựa 3D lắp món"
description: "Linh vật 3D bóng như đồ chơi nhựa tung món lên trời tím hồng, nguyên liệu bay tới lắp ráp."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 068 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 068 · 3D Plastic Toy Mascot Assembling a Dish

## 1. Visual Style & Art Direction
- **Aesthetic**: Glossy vinyl/plastic toy figurine aesthetic ("Italian brainrot" meme-ad energy) — high-specular toy surfaces (`roughness 0.16`, `clearcoat`-like highlights), candy pink-lavender sky, and floating mid-air food assembly.
- **Lighting & Mood**: High-key toy-commercial studio rig with warm key light (`#FFF4E0`), cool sky fill (`#E5D8FF`), and soft `PCFSoftShadowMap` grounding the character. Absurd, upbeat, punchy.
- **Typography**: Bold rounded comic/karaoke display (`Nunito`, `Arial Black`, `system-ui` `900`) with bouncy word-by-word highlight in `#FFE34D` and crisp dark outline shadow.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Candy Sky | `#E9A6D6` | Pink-lavender studio backdrop |
| Studio Floor | `#F4C8E8` | Soft pastel tabletop |
| Toy Navy | `#202B46` | Glossy penguin mascot body |
| Toy Cream | `#FFF7E8` | Penguin belly, chef hat, coffee cups |
| Crust Gold | `#E8A652` | Tossed pizza dough base |
| Tomato Red | `#D93829` | Sauce & pepperoni slices |
| Basil Green | `#48A84C` | Fresh basil leaf toppings |
| Karaoke Gold | `#FFE34D` | Bouncing mascot name caption |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Pastel Sky & Studio Floor**: Seamless `#E9A6D6` studio backdrop + soft shadow-receiving floor.
  2. **3D Toy Mascot (Lower-Left/Center)**: Glossy plastic penguin with puffy chef hat, curled mustache, standing inside twin espresso cups.
  3. **Mid-Air Dish Assembly (Upper-Center)**: Spinning pizza crust tossed overhead; sauce disc, mozzarella blobs, pepperoni slices, and basil leaves flying in radially to snap onto the crust.
  4. **DOM Karaoke Mascot Caption**: Bold bottom-center bouncing title (`CAPPUCCINO PINGUINO`).
- **Framing**:
  - **9:16 (1080×1920)**: Mascot at `58–82%` Y; tossed pizza assembling at `24–44%` Y; karaoke title at `84–92%` Y.
  - **16:9 (960×540)**: Mascot positioned at `x=32%, y=62%` tossing pizza up toward center-right (`x=60%, y=44%`), leaving clean room for toppings to fly in from both sides and karaoke title at bottom-center (`y=82–93%`).

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. All toss arcs, ingredient trajectories, spin angles, and karaoke bounces derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–1.2s`: Mascot bounces playfully in its espresso cups and tosses the pizza dough upward in a crisp arc.
  - `1.2–3.8s`: Dough hovers and spins in mid-air while tomato sauce, cheese, pepperoni, and basil leaves zoom in sequentially (`stagger 0.28s`) and snap onto the crust.
  - `3.8–6.0s`: Camera tilts/dollies slightly toward the finished spinning pizza; karaoke mascot title bounces in word-by-word at the bottom.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `linh_vat`: Absurd hybrid 3D toy mascot (animal + everyday object/cup/sneakers).
  - `mon_an` & `nguyen_lieu`: Hero dish assembled mid-air from 3–5 flying ingredients.
  - `ten_linh_vat`: Punchy 2–3 word Italian-style mascot name.
- **Invariants**: Glossy plastic-toy material finish, first-second upward toss, and mid-air radial ingredient assembly.
