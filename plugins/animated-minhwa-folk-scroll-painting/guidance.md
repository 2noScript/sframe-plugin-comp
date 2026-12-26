---
id: "080"
title: Animated minhwa folk scroll painting
category: ads
genre: "restaurant ad (Korean BBQ) / grand opening"
technique: [svg, canvas2d, dom]
difficulty: 3
duration_s: 8
narration: false
name_vi: "Tranh cuộn dân gian minhwa cử động"
description: "Tranh cuộn lụa xanh giấy ngà, con vật nét cọ khô cử động cắt giấy, con dấu đỏ chốt."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 080 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 080 · Animated Minhwa Folk Scroll Painting

## 1. Visual Style & Art Direction
- **Aesthetic**: Traditional Korean *Minhwa* (Joseon folk painting) brought to comic life on a hanging scroll — indigo silk brocade border, warm ivory *hanji* mulberry paper, bold brush-ink outlines, mineral pigments, and a red vermilion seal stamp.
- **Lighting & Mood**: Flat mineral-pigment warmth with subtle paper fibers and a glowing charcoal BBQ brazier at the comic truce. Playful, folkloric, appetizing.
- **Typography**: Clean editorial serif (`Georgia`, `Times New Roman`, serif) in charcoal ink `#241C16` paired with a traditional square vermilion seal (`#C92622`).

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Silk Border | `#2B4470` | Hanging scroll brocade frame |
| Hanji Paper | `#F5EBD4` | Warm textured folk-painting paper |
| Tiger Ochre | `#E8982E` | Goofy grinning Minhwa tiger |
| Pine Green | `#2F5E38` | Gnarled pine needles |
| Sun & Seal | `#C92622` | Red sun & vermilion shop stamp |
| Charcoal Glow | `#FF772B` | Friendly BBQ grill embers |
| Ink Outline | `#241C16` | Brushwork & scroll typography |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Indigo Silk Scroll & Wooden Rollers**: Full-frame brocade border with top/bottom wooden dowels.
  2. **Hanji Paper & Folk Landscape**: Red sun, gnarled pine branch, and swirling ink clouds.
  3. **Comic Minhwa Characters**: Goofy striped tiger pouncing at a black-and-white magpie → sprawling flat → sharing a sizzling charcoal BBQ grill together.
  4. **DOM Shop Banner & Red Seal**: Bottom-center shop title + vermilion chop seal (`TIGRE BBQ · GRAND OPENING`).
- **Framing**:
  - **9:16 (1080×1920)**: Vertical hanging scroll filling `92%` width; pine & sun at `18–34%` Y; tiger/magpie/grill at `45–68%` Y; shop banner & seal at `76–88%` Y.
  - **16:9 (960×540)**: Horizontal scroll framing; pine & sun on left (`x=20%`), tiger & magpie action centered (`x=48–68%`), shop banner & vermilion seal anchored cleanly at bottom-center (`y=82%`).

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Pounce arc, sprawl squash, grill sizzle, and seal stamp derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–1.0s`: Calm folk scroll — tiger grins beneath the pine tree while magpie perches nearby.
  - `1.0–2.4s`: Tiger leaps in a comic arc at the magpie, misses, and sprawls flat on the hanji paper.
  - `2.4–4.2s`: Truce — tiger and magpie sit peacefully beside a sizzling charcoal grill with rising embers.
  - `4.2–6.0s`: Shop title and vermilion seal stamp cleanly onto the lower scroll.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `ten_quan`: Restaurant/brand name on the scroll banner.
  - `mon_chinh`: Shared food prop at the truce (charcoal BBQ, tea pot, hotpot).
- **Invariants**: Indigo silk scroll border + wooden rollers, warm hanji paper, folk brush-ink tiger & magpie, and red vermilion seal.
