---
id: "061"
title: Y2K glossy blue sky
category: ads
genre: "drinks / sparkling water"
technique: [canvas2d, svg, dom, webgl-shader]
difficulty: 3
duration_s: 8
narration: false
name_vi: "Kính bóng trời xanh Y2K"
description: "Trời xanh, đồi cỏ, bong bóng kính và vòng crôm bóng loáng kiểu Y2K trong veo."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 061 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 061 · Y2K Glossy Blue Sky (Frutiger Aero)

## 1. Visual Style & Art Direction
- **Aesthetic**: 2000s Frutiger Aero — crystal-clear, hyper-glossy, optimistic eco-tech minimalism. Every surface is translucent, reflective, or backlit; no flat matte fills.
- **Lighting & Mood**: High-key midday sunlight from top-left (`12% x, 15% y`) casting soft bloom, 12–14 rotating translucent sunbeams (`opacity 0.25–0.32`), and bright specular crescents on glass spheres and chrome rings.
- **Surface & Texture Treatment**:
  - Glass bubbles: radial transparency (clear center, `#D8F4FF` rim, `#FFFFFF` upper-left crescent highlight, subtle `#9CE8FF`/`#E2C6FF` iridescent edge).
  - Chrome rings: tilted 3D-style tori with multi-stop metallic sky reflection (`#1A6976` → `#FFFFFF` → `#77969A` → `#F2FAFF`).
  - Grassy hills: layered sine curves with subtle horizontal grass-sheen streaks and flowing semi-transparent white light ribbons.
  - Typography: rounded geometric sans-serif (`Nunito`, `Quicksand`, `system-ui`), bold `800` weight in deep navy `#0E2A50`, never thin or serif.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Sky Top | `#2E8BE0` | Upper sky gradient anchor |
| Sky Horizon | `#A8D8F5` | Lower sky mist & cloud bounce |
| Sun & Highlight | `#FFFFFF` | Sun core, rays, bubble speculars, sparkles |
| Cloud Shadow | `#D8ECFA` | Soft underside of layered clouds |
| Hill Bright | `#7ED83A` | Foreground sunlit grass crest |
| Hill Deep | `#3EAA2A` | Midground/foreground hill base |
| Bottle Water | `#8EDDEB` | Pale turquoise sparkling liquid |
| Goldfish Accent | `#FF7A1A` | Hero creature inside main bubble |
| Glass Pill Top | `#F2FAFF` | Glossy CTA button upper gradient |
| Glass Pill Bottom | `#7CCBF2` | Glossy CTA button lower gradient |
| Brand & Text | `#0E2A50` | High-contrast navy typography |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Sky & Sunbeams**: Vertical sky gradient + top-left radial bloom + rotating light rays.
  2. **Far Clouds & Light Ribbons**: Soft-edged multi-puff clouds + 3–4 sweeping translucent sine-wave light bands.
  3. **Rolling Hills (3 depth planes)**: Back hill (desaturated, slower parallax), mid hill, front vibrant hill.
  4. **Hero Product & Bubbles**: Centered glass bottle (`~26%` width in 9:16, `~14%` in 16:9) with internal fizz; large hero fish-bubble (`~26%` width) rising above bottle mouth.
  5. **Foreground Accents**: Floating glass bubbles (`2–12%` width), tilted chrome rings, diagonal green leaves (`#7EDC4A`), 4-point white sparkles.
  6. **DOM Glass Pill CTA**: Centered glossy pill (`~82%` width in 9:16, `~46%` width in 16:9) rising into view on the final tilt-up.
- **Framing**:
  - **9:16 (1080×1920)**: Bottle centered at `58–92%` Y; fish bubble at `35–55%` Y; final glass pill at `62–75%` Y with `8%` side margins.
  - **16:9 (960×540)**: Wide rolling hills across full width; bottle centered slightly right or center (`x=50%`, `y=55–98%`), clouds & chrome rings spread laterally (`15%–85%` X) to fill widescreen; glass pill centered at `y=48%` after tilt-up.

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond, durationTicks })` returns instance state for `renderFrame({ state, timeTicks, params })`. All positions, rotations, scales, and opacities are pure functions of `seconds = timeTicks / ticksPerSecond` (preview `6000ms` compressed choreography, full `8000ms` in production).
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–0.6s`: Establishing drift — sun rays rotate (`0.08 rad/s`), clouds & light bands glide, ambient bubbles rise.
  - `0.6–1.2s`: Cap pop — bottle cap launches upward in a parabolic arc (`y - v0*t + 0.5*g*t^2`) with spin; fizz stream shoots from neck.
  - `1.2–2.2s`: Bubble burst & hero birth — fizz cluster scales `0 → 1` then pops into sparkles; hero bubble containing water waves and swimming goldfish (`tailAngle = sin(t * 10) * 0.28`) stabilizes at center.
  - `2.2–4.2s`: Buoyant float — hero bubble bobs (`sin(t * 2.4) * 10px`), chrome rings precess (`ry = cos(t * 1.5)`), leaves glide diagonally.
  - `4.2–6.0s`: Camera tilt-up — hills & bottle ease downward (`smoothstep`), hero bubble ascends above frame, glossy glass pill scales `0.88 → 1` and fades `0 → 1` cleanly.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `san_pham`: Transparent bottle/jar/can with sparkling liquid.
  - `nhan_san_pham`: Product name (`<= 12` chars uppercase) + subtitle (`<= 16` chars lowercase).
  - `linh_vat_bong_bong`: Small creature/object inside hero bubble (goldfish, mint leaf, citrus slice).
  - `ten_thuong_hieu` & `khau_hieu`: Brand name (`<= 12` chars) + tagline (`<= 22` chars) on final glass pill.
- **Invariants**: Never replace glossy gradients with flat opaque fills; never use dark/warm-red backgrounds; keep continuous upward bubble drift and top-left sun bloom across every frame.
