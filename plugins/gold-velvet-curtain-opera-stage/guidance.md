---
id: "071"
title: Gold velvet-curtain opera stage
category: ads
genre: "wine bar/restaurant event teaser"
technique: [svg, canvas2d, dom]
difficulty: 3
duration_s: 8
narration: false
name_vi: "Sân khấu opera rèm nhung vàng"
description: "Khung sân khấu mạ vàng, rèm nhung đỏ vén ra, vật biểu tượng hiện trong vòng đèn rọi."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 071 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 071 · Gold Velvet-Curtain Opera Stage

## 1. Visual Style & Art Direction
- **Aesthetic**: Opulent baroque opera house teaser — gilded ornate proscenium arch, heavy crimson velvet curtains, warm spotlight cone, and drifting rose petals around a gold feathered masquerade mask.
- **Lighting & Mood**: Theatrical chiaroscuro — deep burgundy-black stage shadows pierced by a crisp circular golden spotlight (`#FFE8A3` → `#D4AF37`). Luxurious, mysterious, festive.
- **Typography**: Refined high-contrast serif (`Georgia`, `Times New Roman`, serif) in warm ivory `#FFF4DE` with letter-spaced uppercase subtitle.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Stage Void | `#14060B` | Deep backstage darkness |
| Velvet Crimson | `#8C1226` | Draped curtains & fold highlights |
| Velvet Shadow | `#450612` | Curtain pleat recesses |
| Opera Gold | `#D4AF37` | Proscenium frame, mask & trim |
| Spotlight Glow | `#FFE8A3` | Central circular light pool |
| Rose Petal | `#E8486B` | Drifting foreground/midground petals |
| Ivory Serif | `#FFF4DE` | Event title & schedule typography |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Backstage Void & Spotlight Cone**: Deep `#14060B` backdrop with warm radial spotlight circle at center.
  2. **Hero Mystery Prop (Gold Feathered Mask)**: Centered inside the spotlight, gleaming with metallic gold gradients, then ascending cleanly out of frame.
  3. **Falling Rose Petals**: Softly tumbling crimson/rose petals catching spotlight rim light.
  4. **Crimson Velvet Curtains**: Parting symmetrically left/right with realistic vertical fold shading.
  5. **Gilded Proscenium Arch**: Ornate gold architectural border framing the stage.
  6. **DOM Serif Event Lockup**: Centered at lower third (`MASQUERADE NOCTURNE · FRIDAY 21:00`).
- **Framing**:
  - **9:16 (1080×1920)**: Proscenium arch frames outer `6%`; spotlight & mask centered at `42%` Y; event lockup at `74–88%` Y.
  - **16:9 (960×540)**: Wide gilded proscenium arch across `960×540`; velvet curtains part from `x=50%` to `x=16% / 84%`; spotlight & mask centered (`x=50%, y=44%`); event lockup centered cleanly at `y=76–92%`.

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Curtain parting, petal fall, mask hover/ascent, and spotlight pulse derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–1.8s`: Heavy crimson velvet curtains draw apart smoothly (`easeInOutCubic`), revealing the golden spotlight and shimmering masquerade mask.
  - `1.8–3.6s`: Gold feathered mask hovers gracefully (`sin(t * 2.2)`) amidst gently tumbling rose petals.
  - `3.6–4.8s`: Mask ascends smoothly out of the top of the spotlight, leaving a luminous empty pool of light.
  - `4.2–6.0s`: Cream serif event title & schedule fade up into the lower spotlight zone.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `vat_bi_an`: Central mystery prop (masquerade mask, wine bottle, golden key, invitation).
  - `ten_su_kien`: Event title (`<= 22` chars).
  - `lich_su_kien`: Date/time/venue line.
- **Invariants**: Gilded proscenium arch, parting crimson velvet curtains, circular spotlight pool, and cream serif typography.
