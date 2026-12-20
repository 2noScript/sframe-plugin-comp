---
id: "125"
title: Liquid Bat Trang blue ceramic
category: viet-nam
genre: craft / culture / gentle message / personal finance
technique: [webgl-shader, canvas2d, dom]
difficulty: 4
duration_s: 8
narration: false
blurb: A cobalt-glaze brushstroke touches a white porcelain plate, bleeds like ink in water into words, then the plate turns to reveal a new pattern.
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 125 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

[Use this guide in an SFrame Comp](https://github.com/2noScript/sframe/blob/main/skills/sframe-comp/references/comp-style-guides.md)

## 1. One line
A glossy white porcelain plate sits on an ivory cloth background; a brush tip loaded with cobalt-blue glaze touches the plate and the blue bleeds outward like ink dissolving in water, flowing into words; at 4.5 seconds the plate spins one full turn, the blue streaks on the rim flow with the spin and reveal a new ring of patterns. Viewers stop because of the soft bleeding glaze, clean and very "Vietnamese".

## 2. Fits which content
- A short 2-line question/message that needs a refined, slow feel: slow-living tips, mindful spending.
- Craft, trade villages, gifts, culture.
- "A small habit spreads into a big change" (the bleed).
- Not a fit: numbers, tables, a fast, frantic pace.
- Not a fit: humor, memes.

## 3. Content slots
Examples only show the slot format; do not copy the examples into the video.

| Slot | Required | Limit | Example (neutral) |
|---|---|---|---|
| nhan | yes | ≤ 22 chars uppercase | BLUE CERAMIC · <topic> |
| chu_dia | yes | 2 lines on the plate: line 1 ≤ 9 chars, line 2 ≤ 12 chars | Pennies / spread how? |
| hoa_van_1 | yes | the existing rim pattern ring: swirling clouds (default), waves, lotus petals | swirling clouds |
| hoa_van_2 | yes | the pattern ring revealed when the plate spins: bodhi leaves, round dots, lotus petals | leaves + dots |
| phu_de | yes | 1 italic sentence ≤ 44 chars | one small stroke, blue glaze spreads itself |
| ket | yes | end card: CTA ≤ 26 chars + channel name | <CTA> / <channel> |

## 4. Visual style
- Background: ivory cloth `#E7E2D6` with a fine woven fiber texture (vertical + horizontal at alpha 0.04), brightening toward the middle, a light brown vignette.
- Plate: round, r ~42% of the width (~455px), center (50%, 47.5%). White glaze with a radial gradient from the top-left: `#FFFFFF → #F4F6F8 (75%) → #E3E8EE (93%) → #C9D1DA` (edge); the raised rim has 1 curved white highlight at the top-left (reflection off the glossy glaze); a soft warm-gray drop shadow under the plate offset down 30px.
- Cobalt glaze: 4 stacked layers per stroke: a wide bleed halo `#7F9BE0` alpha 0.5 (blurred ~26px), a medium bleed `#4D6FC8` alpha 0.45 (~10px), a soft core `#2A4BB0` alpha 0.9 (~3px), a sharp core `#163A96` alpha 1. The bleed edge is uneven (noise), with faint water veins inside.
- Motifs: 2 blue line rings on the rim (5px and 2px), swirling-cloud pattern repeated 12 times around the rim, a ring of 12 pale blue bodhi leaves, a row of round dots under the text.
- Brush: bamboo handle `#A37A4C → #D8B07A → #6E4A26`, black ferrule `#2A2A2A`, a blue-dipped tip `#1D3F9E`; entering diagonally from the top-left.
- Rotation arrow: a blue arc `#1D3F9E` 5px around the plate's right edge, a triangular arrowhead.
- Text on the plate: `'Lora'` italic 700, line 1 ~128px, line 2 ~104px, colored as the blue glaze (drawn through the bleed shader, not flat DOM text).
- Label: `'Be Vietnam Pro'` 600 26px blue `#1D3F9E` letter-spaced 9px. Subtitle: `'Lora'` italic 500 30px `#3B4A6B`.

## 5. Layout
| Zone (from top) | Span | Content |
|---|---|---|
| 14.5–16% | nhan | centered |
| 23–72% | plate | center (50%, 47.5%) |
| 42–55% | chu_dia | centered in the plate's well, ≤ 60% wide |
| 57–58.5% | row of dots | |
| 81–83% | phu_de | centered |
| 87–93% | CTA + channel (end card) | centered |
Safe margin 7%; text on the plate must not touch the leaf ring (≥ 8% away from the well's edge).

## 6. Timeline
| Second | What happens | Motion |
|---|---|---|
| 0.0–1.0 | Hook: the pure white plate appears mid-frame (the camera descending from above), the brush sweeps in and dabs a blue drop onto the rim — the drop blooms and bleeds at once | zoom 1.15→1 ease-out 0.8s; drop blooms 0.3s |
| 1.0–2.0 | The label appears; the blue drop flows along the rim into 2 line rings, hoa_van_1 (swirling clouds) bleeds into view around the rim | the line runs around the ring 0.8s |
| 2.0–3.6 | The brush moves into the plate's well; the blue stroke flows after the brush tip and then spreads itself into chu_dia line 1 then line 2 (the sharp core appears first, the bleed halo blooms 0.3s later) | 0.7s per line; bleed ease-out |
| 3.6–4.4 | The bodhi-leaf ring fades in; the row of dots dabs dot by dot; the brush lifts away | dots 60ms each |
| **4.5** | **Signature: the plate spins one full turn (an arc arrow appears on the right); the blue glaze on the rim is dragged by the spin into curved streaks; when it stops, hoa_van_1 has been replaced by hoa_van_2 — the center text stays still and readable** | spin 360° over 1.1s ease-in-out (4.5–5.6); the drag streaks fade over 0.4s |
| 5.6–6.5 | A glaze sheen sweeps across the rim; the italic subtitle appears | sweep 0.8s; subtitle fade + slide 10px 400ms |
| 6.5–8.0 | End card: CTA + channel appear under the subtitle in blue; the bleed edges of the text on the plate still bloom very slowly | text slides up 300ms |

## 7. Motion rules
- The blue glaze is always "wet": the bleed edges keep spreading slowly (≤ 2px/second) and the water veins inside drift lightly through the whole video.
- Slow, soft rhythm: ease-out / ease-in-out easing, no bounce, no frame shake.
- The text on the plate does not rotate with the plate at 4.5s (only the rim and its pattern spin).
- Camera is almost static after 1s; may tilt in perspective very slightly (≤ 3°).

## 8. How to build in code
- Plate and background: canvas2d drawn once (glaze gradient, rim, highlight, drop shadow, cloth background).
- Motifs + text: draw into a ½-resolution (540×960) mask canvas with `#000` strokes: `'Lora'` italic 700 text (wait for `VideoScene.fontsReady(["italic 700 128px 'Lora'","italic 700 104px 'Lora'"])` in setup), pattern paths. Each part has its own "reveal time": draw progress with a mask swept along the brush path; re-upload the texture only when progress changes (AUTHORING §10.7).
- **Bake the glaze first, the shader only reveals** (in a trial, a shader taking many blur samples per pixel at 1080×1920 made the preview time out): in setup, pre-draw with canvas2d the COMPLETE GLAZE IMAGE of each part (text, rim hoa_van_1, rim hoa_van_2) — each part drawn in the 4 color layers of section 4 using `ctx.filter='blur(26px)'` / `blur(10px)` / `blur(3px)` / no blur, each `filter` called only once in setup. Put these images into ½-resolution textures (540×960), uploaded once.
- Shader (Three.js `ShaderMaterial`, a plane covering the frame, rendered at ½ resolution then scaled up): each pixel reads ≤ 4 textures: the glaze image of the part being shown × a reveal mask (brush-stroke progress = distance along the brush path, prebaked into 1 "reveal time" texture; a pixel shows when `uTime > tReveal`, the edge blooming softly with `smoothstep`) + 1 256×256 noise texture offsetting coordinates for the uneven bleed edge. End the fragment with `#include <colorspace_fragment>`.
- Plate spin: for rim pixels (r > the well's radius) rotate the sample coordinates by `θ(t)`; the drag streak = 3 samples along the angle (no more); blend hoa_van_1 → hoa_van_2 by the rotated angle. The center text does not rotate.
- The cheapest acceptable way: drop the shader, `drawImage` the baked glaze images through the reveal mask with canvas2d (`globalCompositeOperation='destination-in'` on a ½-resolution temp canvas); spin the rim with `ctx.rotate`.
- Budget: a trial `--frame 5` must finish in a few seconds; don't run the preview in background mode.
- Brush: canvas2d/SVG on top, the brush tip following the stroke path.
- DOM text: label, subtitle, CTA.

## 9. Sound (suggested)
Sparse monochord or piano music, lots of silence, with a gentle dripping-water sound. A "tick" of the glaze drop touching the plate at 0.6s; a soft brush sweeping sound 2.0–3.6s; at 4.5s a soft ceramic turntable "whoosh"; at 6.5s wind chimes. No narration.

## 10. When content runs longer than 8 seconds
Each idea = a different ceramic piece (a plate, a bowl seen from above, a vase seen from the side) on the same cloth background; transition with blue bleeding to cover the whole frame and then retreating into the new piece. Keep the 4 glaze color layers, the brush, the italic Lora text. The spin that swaps the pattern on the last piece.

## 11. Don't
- Don't use colors other than cobalt blue on white (no yellow, red, green).
- Don't make the text on the plate flat sharp type with no bleed.
- Don't spin the center text along with the plate when the plate spins.
- Don't use a fast rhythm, shaking or bouncing.
- Don't write the name of a real kiln or brand.

## 12. Self-check
- Is there a white glossy porcelain plate with a highlight and a soft shadow on an ivory cloth background?
- Do the text and patterns have a layered blue (a deep core, a pale bleed halo)?
- Is there a glaze brush and a blue stroke flowing after it into text?
- At 4.5s does the plate spin, the rim have drag streaks and the rim pattern change to the new style?
- Is the center text still readable, all letters intact, not touching the pattern ring?
- Does the end frame have the italic subtitle, CTA and channel name, with no text spilling past the 7% margin?

## 13. AI Reproduction Spec (Style, Palette, Layers, Timing, Slots)

### Visual Style & Art Direction
- **Aesthetic**: Serene, tactile Vietnamese Bát Tràng cobalt-on-porcelain ceramic craft on woven ivory linen.
- **Glaze & Porcelain Treatment**: White porcelain plate with radial glaze shading (`#FFFFFF → #F4F6F8 → #E3E8EE → #C9D1DA`), curved top-left specular rim highlight, and 4-layer wet cobalt bleed (`#7F9BE0` wide halo → `#4D6FC8` → `#2A4BB0` → `#163A96` sharp core).
- **Lighting & Mood**: Soft diffused studio daylight casting a warm-gray drop shadow beneath the plate; calm, unhurried rhythm with zero bounce or camera shake.

### Color Palette
| Role | Hex | Usage |
|---|---|---|
| Background / Linen | `#E7E2D6`, `#F2EEE4` | Woven ivory cloth background |
| Porcelain Plate | `#FFFFFF`, `#F4F6F8`, `#C9D1DA` | Glossy plate face, well shadow, rim shading |
| Cobalt Glaze | `#163A96`, `#2A4BB0`, `#4D6FC8`, `#7F9BE0` | Core stroke, soft bleed, outer water halo |
| Bamboo Brush | `#D8B07A`, `#A37A4C`, `#2A2A2A` | Brush handle, shading, black ferrule |
| Typography | `#1D3F9E`, `#3B4A6B` | Be Vietnam Pro label, Lora italic subtitle |

### Layer & Composition Rules
- **Layer Stack**: (1) Woven ivory cloth canvas, (2) Soft plate drop shadow, (3) Porcelain plate + inner well ring, (4) Cobalt rim rings + swappable rim motif (`swirling clouds` → `bodhi leaves`), (5) Static center Lora italic cobalt calligraphy, (6) Bamboo brush + DOM label/subtitle.
- **9:16 Framing**: Label at `14.5%`, centered plate (`r ~42%` width) at `(50%, 47.5%)`, italic subtitle & CTA at `81–93%` (7% safe margin).
- **16:9 Framing (960×540)**: Centered plate (`r = 192px`) at `(480, 270)`, top label at `5.5%`, bottom italic subtitle at `4.5%` from bottom.

### Motion & Timing Grammar
- **Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. All brush sweeps, rim rotation, and bleed breathing derive deterministically from `t = timeTicks / ticksPerSecond`.
- **Easing**: `easeOut` (`1 - (1 - t)^3`) for initial camera descent (`1.12 → 1.0`) and calligraphy sweep; `easeInOut` (`t*t*(3-2*t)`) for the signature 360° plate spin (`3.4–4.55s`).
- **Invariance During Spin**: Only the rim and its cobalt motifs rotate (`spinAngle`) with curved drag streaks; the center calligraphy remains stationary and readable.

### Customizable Slots & Invariants
- **Replaceable Slots**: `nhan` (uppercase label), `chu_dia` (2-line italic plate text), `hoa_van_1` (initial rim motif), `hoa_van_2` (revealed rim motif), `phu_de` & `ket` (subtitle + CTA).
- **Invariants**: Cobalt-blue-only palette on white porcelain over ivory cloth, wet multi-layer glaze bleed, center text remaining stationary while the rim spins to swap motifs.

## Xem trước mẫu Comp 16:9

Mẫu **125 · Men lam Bát Tràng** dài 6 giây. Cọ chạm men trắng, các nhánh cobalt loang. Vành hoa xoay quanh chữ hiện giữa đĩa.

Cảnh dùng các lớp SVG trong [index.html](preview/index.html). [style.css](preview/style.css) giữ khung 16:9 và [animation.js](preview/animation.js) tính chuyển động theo tick để tua trực tiếp. Khung ảnh đại diện lấy tại 4,5 giây.

### Lớp đồ họa của preview

Canvas 2D vẽ vệt men ngoài vành đĩa. Thớ men lam bị kéo theo vòng quay và sáng ở viền đĩa sứ. DOM hiển thị nhãn tên cảnh ở cạnh dưới. [Mã lớp đồ họa](preview/graphics.js)
