---
id: "078"
title: Indigo-dyed cloth with spreading color change
category: ads
genre: "home decor / handwoven textile ad"
technique: [webgl-shader, canvas2d, dom]
difficulty: 4
duration_s: 8
narration: false
name_vi: "Vải nhuộm chàm đổi màu loang"
description: "Tấm vải dệt thô nhấc khỏi chum, màu lục loang dần thành chàm, hoạ tiết trắng hiện rõ."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 078 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 078 · Indigo-Dyed Cloth with Spreading Color Change

## 1. Visual Style & Art Direction
- **Aesthetic**: Tactile artisanal Adire indigo-dyeing transformation — handwoven cloth freshly lifted from a dye vat in pale reduced chartreuse-green (`#C5D962`), oxidizing in real time into deep velvety indigo (`#132F63`) as it meets the air.
- **Lighting & Mood**: Soft natural studio light catching wet fabric folds and concentric water ripples in the dark dye vat below. Meditative, authentic, magical.
- **Typography**: Clean editorial serif (`Georgia`, `Times New Roman`, serif) in crisp ivory `#F8FAFC` at the lower safe zone.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Vat Water | `#0B1A33` | Dark reflective indigo dye vat |
| Ripple Rim | `#4C76B8` | Expanding concentric water rings |
| Unoxidized Green | `#C5D962` | Freshly dipped leuco-indigo cloth |
| Deep Indigo | `#132F63` | Oxidized artisanal cloth |
| Resist White | `#F8FAFC` | Crisp Adire tie-dye rings & sun mandala |
| Caption Ivory | `#F8FAFC` | Serif craft closing line |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Studio Backdrop & Dye Vat (Bottom)**: Soft neutral-slate backdrop above a dark rippling indigo dye vat.
  2. **Suspended Handwoven Cloth**: Draped vertical/rectangular textile panel lifting smoothly above the vat with wet vertical fold shading.
  3. **Spreading Oxidation Front**: Organic radial/edge-to-center color transition (`#C5D962` → `#132F63`), leaving the central Adire sun mandala to oxidize last.
  4. **Falling Droplets & Vat Ripples**: Glistening indigo drops hitting the vat surface, spawning expanding concentric rings.
  5. **DOM Serif Closing Line**: Centered lower-third (`"Air & time finish the craft."`).
- **Framing**:
  - **9:16 (1080×1920)**: Suspended cloth spans `18–72%` Y; dye vat & ripples occupy `74–92%` Y; serif caption at `84%` Y.
  - **16:9 (960×540)**: Wide dye vat along bottom `26%` of frame; suspended Adire cloth centered (`x=50%, y=40%`) with central sun mandala clearly visible; serif caption centered at `y=86%`.

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Cloth lift, oxidation front radius, droplet falls, and concentric vat ripples derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–1.4s`: Freshly dipped chartreuse-green cloth hangs just above the vat, dripping onto concentric water rings.
  - `1.4–4.2s`: Cloth rises smoothly; deep indigo oxidation sweeps inward from the outer edges, sharpening the white Adire resist rings, with the center sun mandala turning indigo last.
  - `4.2–6.0s`: Full deep-indigo mandala glows cleanly against ivory resist lines as the serif closing caption fades in.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `hoa_van_vai`: Resist-dyed motif (sun mandala, concentric Adire rings, geometric waves).
  - `cau_ket`: Short serif craft statement (`<= 8` words).
- **Invariants**: Authentic yellow-green-to-indigo oxidation sweep, dripping vat ripples, and crisp white resist-dyed pattern.
