---
id: "072"
title: 3D macro clay with blurred foreground
category: ads
genre: "stationery / gift shop ad"
technique: [three, webgl-shader, dom]
difficulty: 5
duration_s: 8
narration: true
name_vi: "Đất sét 3D macro mờ tiền cảnh"
description: "Nhân vật đất sét 3D có vân tay, stop-motion 12 hình/s, tiền cảnh cỏ nhoè kiểu macro."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 072 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 072 · 3D Macro Clay with Blurred Foreground

## 1. Visual Style & Art Direction
- **Aesthetic**: Tactile macro claymation diorama (`12fps` stop-motion cadence) — matte polymer-clay surfaces (`roughness 0.78`), soft rounded sculpting, and out-of-focus foreground grass/pebble elements framing a miniature meadow.
- **Lighting & Mood**: Warm golden-hour tabletop key light (`#FFE8C8`) + cozy glowing mushroom cottage window (`#FFCC66`). Heartwarming, handcrafted, sincere.
- **Typography**: Warm editorial serif (`Georgia`, `Times New Roman`, serif) in cream `#FFF8EC` revealed word-by-word along the lower edge.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Meadow Moss | `#78A85A` | Sculpted clay ground & hills |
| Mushroom Cap | `#D9483B` | Spotted red toadstool roof |
| Mushroom Stem | `#F2E4CE` | Warm cream cottage walls |
| Snail Shell | `#C98A54` | Spiraled clay shell |
| Postman Cap | `#3B6FA8` | Blue postman cap & satchel strap |
| Wax Seal Red | `#C92A2A` | Heart-shaped wax stamp & chimney heart |
| Caption Cream | `#FFF8EC` | Word-by-word serif closing line |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Soft Pastel Sky & Distant Hills**: Warm twilight-peach horizon (`#D8C8D8`).
  2. **Mushroom Cottage (Right)**: Spotted red-cap house with glowing amber doorway & stone chimney.
  3. **Snail Postman & Envelope (Left → Center)**: Bug-eyed clay snail in a blue postman cap carrying a leather satchel and airmail envelope.
  4. **Macro Blurred Foreground**: Soft low-camera grass blades and pebbles near the lens.
  5. **DOM Word-by-Word Serif Caption**: Centered lower-third (`"Slowly carried, sincerely sealed."`).
- **Framing**:
  - **9:16 (1080×1920)**: Snail crawls from `28%` X to `52%` X at `58%` Y; mushroom cottage at `52%` Y; caption at `80–90%` Y.
  - **16:9 (960×540)**: Snail crawls left-to-center (`x=-2.2 → -0.35`), mushroom cottage on right (`x=1.65`), rising heart above chimney (`y=2.2 → 3.1`), caption centered cleanly at bottom (`y=84%`).

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Quantize `seconds` to `12fps` (`Math.floor(s * 12) / 12`) for tactile claymation motion.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–2.4s`: Snail postman inches across the clay meadow toward the mushroom cottage, eyestalks bobbing gently.
  - `2.4–3.6s`: Snail pauses by the airmail envelope as the red heart wax seal stamps down cleanly.
  - `3.6–5.2s`: A sculpted red clay heart puffs upward from the cottage chimney as the serif caption appears word-by-word.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `nhan_vat`: Sculpted clay messenger (snail, hedgehog, frog).
  - `nha_cua`: Miniature clay destination (mushroom house, mailbox, teacup).
  - `cau_ket`: 2-clause serif message (`<= 8` words).
- **Invariants**: Matte polymer-clay shading, 12fps stop-motion cadence, macro shallow-depth framing, and red heart wax seal / chimney motif.
