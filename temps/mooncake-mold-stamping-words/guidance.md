---
id: "123"
title: Mooncake mold stamping words
category: viet-nam
genre: holiday season / gifts / short message / personal finance
technique: [three, canvas2d, dom]
difficulty: 4
duration_s: 8
narration: false
blurb: A carved wooden mold presses into a baked mooncake, lifts to reveal two golden raised words, flour dust drifting down.
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 123 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

[Use this guide in an SFrame Comp](https://github.com/2noScript/sframe/blob/main/skills/sframe-comp/references/comp-style-guides.md)

## 1. One line
On a dark wooden table, a carved wooden mooncake mold (petal pattern, text carved in reverse) presses hard into a block of dough; at 4.6 seconds the mold lifts to reveal a glossy golden baked mooncake with raised text, dusting flour drifting down in warm light. Viewers stop because of the real wood and pastry texture and the "text reveal" like a print.

## 2. Fits which content
- A 1–2 word message: a wish, a goal, a short slogan ("SAVE", "PLENTY", "TOGETHER").
- Holiday seasons, gifts, holiday spending tips.
- A "how to" question whose answer is one word.
- Not a fit: lists, lots of numbers.
- Not a fit: a message longer than 2 lines × 5 characters on the cake.

## 3. Content slots
Examples only show the slot format; do not copy the examples into the video.

| Slot | Required | Limit | Example (neutral) |
|---|---|---|---|
| nhan | yes | ≤ 24 chars uppercase | HOLIDAYS · WOODEN MOLD |
| tieu_de | yes | 2 lines, ≤ 30 chars; last phrase in yellow italics | Holiday spending, <em>how?</em> |
| chu_banh | yes | 1–2 lines, each line ≤ 5 chars, uppercase | SAVE / MORE |
| hoa_van | no | border motif: petals (default), a ring of dots | 12-lobe petals |
| phu_de | no | 1 line ≤ 34 chars under the cake | <short tip> |
| ket | yes | end card: CTA ≤ 26 chars + channel name | <CTA> / <channel> |

## 4. Visual style
- Background: a dark wooden tabletop `#3B2416`, wide horizontal planks ~250px with dark grooves, fine wood grain; darkening toward the top into `#1A0F08` (lit from above, the title area darkest).
- Wooden mold: a rectangular block with 80px rounded corners (~82% of the width), wood `#A8703C` with vertical grain `#7A4A22`, the thick edge showing `#5A3214`, a round handle extending to the right. Mold cavity: a recessed 12-lobe flower `#8C5426`, a ring of oval beads engraved around the edge, text engraved MIRRORED (reading backward) with a dark ridge at the top-left, light at the bottom-right.
- Mooncake: a 12-lobe flower shape, ~110px thick; top face radial gradient `#FFD58E → #EAB060 → #C97A2E`, cake side `#6B300C → #B4672A → #8A4518` (baked darker toward the base); a raised oval-bead border around the edge, a small dot ring, raised text in the middle with a dark shadow `#4A1E05` offset (7, 9) blurred 4px and a light ridge `#FFE2A8` offset (−4, −5). The surface has glossy oil speckles.
- Dusting flour: ivory-white grains `#F5EBDC` r 1–3px, alpha 0.5–0.9, falling and settling on the table around the cake.
- Lighting: 1 warm light from the top-left; a thick drop shadow under the mold and cake `rgba(0,0,0,.7)`.
- Text: title `'Playfair Display'` 900, 108–115px, cream `#FBE9C6`, a soft black shadow; the italic phrase `'Playfair Display'` italic 700 yellow `#F0B04A`. Label `'Be Vietnam Pro'` 600 26px orange-yellow `#E7A94F` letter-spaced 7px. Text on the cake/mold `'Playfair Display'` 900 ~170px (2 lines) or ~230px (1 line). Numbers if any: `lining-nums`.

## 5. Layout
| Zone (from top) | Span | Content |
|---|---|---|
| 15% | nhan | left x 7.5% |
| 17–30% | tieu_de | left, 86% wide |
| 29–56% | wooden mold (after lifting) | tilted −4°, x 10–94% |
| 57–88% | cake | center (50%, 72%), ~80% wide |
| 89–91% | phu_de | centered, `'Be Vietnam Pro'` 500 30px cream |
| 91–96% | CTA + channel (end card) | centered |
Safe margin 7%.

## 6. Timeline
| Second | What happens | Motion |
|---|---|---|
| 0.0–1.0 | Hook: the CARVED FACE of the mold faces up filling the frame, tilted 3/4 — the recessed 12-lobe flower and the mirror-reversed carved text clearly visible, flour dust sprinkling into the mold cavity | camera slides along the mold face 0.9s ease-out; dust falls |
| 1.0–2.2 | The mold flips over (rotating 180° around a horizontal axis) and slams hard into the block of dough on the table at 1.6s, dough squeezing out to both sides, the frame shaking; label + title appear | flip 0.5s ease-in, contact at 1.6s, shake 6px 0.2s; each line of text 400ms |
| 2.2–3.6 | Low 3/4 angle: the mold's thickness, the handle, and the dough edge spilling around the rim under the mold (hinting at the cake shape); a slight push-in; dust falling slowly. Do NOT let the frame be just a flat wooden board seen from above | camera ease-in-out 1.4s |
| 3.6–4.5 | The mold taps 2 more beats "knock knock" (bouncing up and down 10px) to release the cake | 2 beats × 0.3s |
| **4.6** | **Signature: the mold lifts and tilts out to the top-right, revealing its reverse-carved face; underneath is a golden cake with the raised chu_banh text; dusting flour drifts down from the mold onto the cake** | lift 0.6s ease-out; 120–200 flour grains fall by gravity over 1.5s |
| 5.2–6.5 | A light sweeps diagonally across the cake face making the raised text sparkle; the cake rotates slightly 8° | sweep 1s |
| 6.5–8.0 | End card: phu_de (≥ 34px) + a CTA pill (≥ 36px, yellow background `#F0B04A` with dark brown text) + channel appear under the cake; flour dust floating in the light beam | text slides up 300ms |

## 7. Motion rules
- Heavy and solid: the mold drops with a fast ease-in, shakes the frame on contact, doesn't bounce.
- Dusting flour is always in the air after the first contact: grains drift slowly and fall.
- The Three.js camera moves from looking straight down (0–2s) to 3/4 (from 3.6s), always drifting slightly.
- UI text slides up + brightens, no flying or spinning.

## 8. How to build in code
- Three.js: table = a `PlaneGeometry` with a wood-grain `CanvasTexture` drawn in setup. Cake = an `ExtrudeGeometry` from a 12-lobe flower `Shape` (`r(θ) = R·(1 + 0.06·cos(12θ))`) with a bevel; the top face `map` + `bumpMap` is a canvas: bead border, dot ring, text (white = raised). Mold = an `ExtrudeGeometry` rounded rectangle + a `CylinderGeometry` handle; the underside `map`/`bumpMap` is a mirrored version (`ctx.scale(-1,1)`) with recessed text (black = recessed).
- For clearer text depth: add a `normalMap` computed from the height canvas by finite differences (done once in setup). `bumpScale` 3–5.
- Shadows: a dark gradient disc under the cake and mold (scaled by the mold's height); no shadow map, or 1 shadow map at 1024 for the main light.
- Flour: `Points` with 300 grains; position computed from the spawn time `p = p0 + v·Δt + ½g·Δt²` (no accumulation across frames).
- Sweeping light: a secondary `SpotLight` or `DirectionalLight` changing direction by t.
- Text on canvas: in `setup` wait for `VideoScene.fontsReady(["900 176px 'Playfair Display'"])` before drawing. `tex.colorSpace = THREE.SRGBColorSpace`.
- Title, label, CTA: DOM.

## 9. Sound (suggested)
Warm folk music (moon lute, flute) at a slow tempo. At 0.35s a low wooden "thunk"; 3.6–4.5s two "knock knock" taps; at 4.6s the sound of lifting the mold + a soft patter of falling flour; at 6.5s a small bell. No narration.

## 10. When content runs longer than 8 seconds
Each idea = one cake with a different word, lined up on the table; the camera slides sideways to the new cake, the mold slams down and lifts each time (shortened to 2–2.5s per cake). Keep the wooden table, lighting, dusting flour. The end card with the whole row of cakes in the last 1.5s.

## 11. Don't
- Don't let the text on the mold read forward; the mold is carved mirror-reversed, and only the cake reads forward.
- Don't let the text on the cake exceed 5 characters per line (it overflows the flower cavity).
- Don't use a light background or a flat-colored cake without baking gradients.
- Don't let the mold bounce like rubber; it must feel heavy.
- Don't use the name/logo of a real bakery on the cake face.

## 12. Self-check
- Is the background a dark wooden table, the title area darkest, with a warm light from above?
- Does the wooden mold have grain, a recessed 12-lobe flower and mirror-reversed carved text?
- At 4.6s does the mold lift to reveal the cake with raised text and falling flour?
- Does the raised text on the cake have a dark shadow and a light ridge (clearly raised), all letters intact?
- Is the title bold cream serif with a yellow italic phrase?
- Does the end frame have the CTA and channel name, with no text spilling past the 7% margin?

## 13. AI Reproduction Spec (Style, Palette, Layers, Timing, Slots)

### Visual Style & Art Direction
- **Aesthetic**: Warm studio tabletop 3D featuring a carved wooden mooncake mold pressing and lifting off a golden baked 12-lobe mooncake.
- **Material & Relief Treatment**: Planked dark timber table (`#3B2416` with vertical grain `#7A4A22`), matte carved wood mold (`#A8703C`) with recessed mirror-reversed text, and glossy baked pastry (`#FFD58E → #C97A2E`) with raised bead border and bevel-lit embossed characters (`#FFE2A8` highlight / `#4A1E05` shadow).
- **Lighting & Mood**: Warm top-left directional key light (`#FFE8C2`) + amber rim light (`#FFB968`) against a dark `#1A0F08` upper vignette; ivory flour dust (`#F5EBDC`) drifts through the light beam.

### Color Palette
| Role | Hex | Usage |
|---|---|---|
| Background / Table | `#1A0F08`, `#3B2416` | Dark upper vignette and planked wooden tabletop |
| Wooden Mold | `#A8703C`, `#7A4A22`, `#5A3214` | Mold body, grain lines, and recessed cavity |
| Mooncake Pastry | `#FFD58E`, `#EAB060`, `#C97A2E`, `#6B300C` | Baked top radial gradient and darker side crust |
| Flour & Highlights | `#F5EBDC`, `#FFE2A8`, `#4A1E05` | Drifting flour grains, raised text ridge, shadow |
| Typography | `#FBE9C6`, `#F0B04A`, `#E7A94F` | Playfair Display title, yellow italic accent, label |

### Layer & Composition Rules
- **Layer Stack**: (1) Planked wooden table plane, (2) Soft drop shadow under cake & mold, (3) 12-lobe mooncake with embossed top `CanvasTexture` + bead ring, (4) Lifting wooden mold with handle, (5) 75+ drifting flour particles + DOM title/caption.
- **9:16 Framing**: Label & title at `15–30%`, lifted mold at `29–56%`, centered mooncake at `57–88%`, subtitle & CTA at `89–96%` (7% safe margin).
- **16:9 Framing (960×540)**: Three.js `PerspectiveCamera(36, 16/9)` at 3/4 tabletop angle `(3.45, 4.64, 8.17)`, DOM title top-left (`left: 7%; top: 9%`).

### Motion & Timing Grammar
- **Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. All transforms and particle positions are pure functions of `t = timeTicks / ticksPerSecond`.
- **Easing**: Heavy ease-in slam for mold press, sharp tap beats, smoothstep `p*p*(3-2*p)` for mold lift (`1.10–4.80s`).
- **Particles**: Deterministic cyclic gravity `p = (t * 0.55 + random(i)) % 1` for ivory flour grains falling from the lifted mold.

### Customizable Slots & Invariants
- **Replaceable Slots**: `nhan` (label), `tieu_de` (2-line serif title with yellow italic phrase), `chu_banh` (1–2 lines, ≤ 5 chars/line on the cake), `hoa_van` (petal or bead border), `phu_de` & `ket` (subtitle + CTA).
- **Invariants**: Dark wooden tabletop, mirror-reversed carved mold cavity vs forward-reading raised pastry text, 12-lobe baked mooncake with drifting flour dust.

## Xem trước mẫu Comp 16:9

Mẫu **123 · Khuôn bánh mùa thu** dài 6 giây. Khuôn gỗ nhấc từ bánh vàng. Gân gỗ và họa tiết nổi lấy nét, hạt bột bay theo mốc nhấc.

[HTML](preview/index.html) khai báo Three.js 0.185.0 từ CDN và phần tiêu đề. [CSS](preview/style.css) đặt chữ trong khung. [JavaScript](preview/animation.js) tạo hình khối, camera và tính toàn bộ tư thế từ tick. Canvas 2D vẽ texture hoặc lớp chuyển động theo thời gian nguồn. Khung ảnh đại diện lấy tại 4,5 giây.
