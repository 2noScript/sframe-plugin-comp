---
id: "005"
title: Cosmic scale zoom
category: faceless
genre: popular science / cosmic scale
technique: [canvas2d, svg, dom]
difficulty: 3
duration_s: 8
narration: true
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 005 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

[Use this guide in an SFrame Comp](https://github.com/2noScript/sframe/blob/main/skills/sframe-comp/references/comp-style-guides.md)

## 1. One line
A powers-of-10 zoom-out, cute edition: it starts with a boy in a knit cap standing on a hill beside a telescope, and the camera pulls back continuously through a town, the Earth, the Solar System, a galaxy, to the cosmic web, a "SCALE ×10ⁿ m" counter running alongside, then snaps back to the boy in a panic with the closing joke (cau_dua_ket). Viewers stop because of the unrelenting pull-back and a "YOU" pin that always follows them.

## 2. Fits which content
- Comparing sizes/distances on a power-of-ten scale: the universe, atoms, geological time, population.
- "Perspective" stories: zooming out very far to shrink an everyday worry, ending on a joke.
- A script of 4–6 sentences, each tied to 1 level of the scale.
- Not a fit: content with no order from small to large; lists of tips; money figures.
- Not a fit: a serious, dark tone.

## 3. Content slots
Examples only show the slot format; do not copy the examples into the video.
| Slot | Required | Limit | Example (neutral) |
|---|---|---|---|
| nhan_kenh | yes | ≤ 14 chars uppercase + icon | <CHANNEL NAME> |
| nhan_thang | yes | ≤ 6 chars uppercase | SCALE |
| don_vi | yes | ≤ 3 chars | m |
| cac_tang | yes | 5–8 levels, each: an exponent + a drawing | 0 boy, 3 town, 6 Earth, 8 Moon's orbit, 10 Sun, 13 Solar System, 18 star region, 21 galaxy, 23 galaxy group, 24 cosmic web |
| nhan_vat | yes | 1 chibi character | boy in a red knit cap, jade-green shirt |
| ghim | yes | ≤ 4 chars uppercase | YOU |
| cau_theo_tang | yes | 4–5 sentences, each ≤ 5 words, 1 word in yellow | You are here. / A small city. / A blue dot. / A speck of stardust. |
| cau_dua_ket | yes | ≤ 7 words, 2 lines, 1 word in pink-red | …and you're still stressed about deadlines? |

## 4. Visual style
- Deep blue-purple night background `#1C1B45` → `#121233`, scattered with small white stars + a few twinkling 4-point stars + faint bokeh dots. No paper texture.
- Flat kawaii vector illustration, no black outlines, soft shadows in 1 tone: a grassy hill in green `#7ED957` → `#3E9B4F` at the foot, with small red/yellow flowers; multicolored houses, pale purple clouds `#B9B3E6`.
- Character: a big round head, a red `#E5484D` knit cap with a yellow `#F5C542` pompom, a jade-green shirt `#2EC4A6`, pink cheeks; a white telescope with red stripes.
- The "YOU" pin: a rounded red `#E03A3E` pill, bold uppercase white text, with a pointed tail aiming down + a glowing dot at the spot.
- Cosmic objects: Earth in turquoise `#2BB3C0` with green continents, flat white clouds; the Sun yellow `#FFD45C` with a halo; orbits are thin `#FFFFFF` circles at 15–20%, the Moon's orbit dashed; the galaxy and cosmic web are made of thousands of purple `#8F84F0` + white particles with a glow.
- Subtitle text: very bold rounded sans ('Baloo 2' 800, chubby round letters), white, the highlighted word yellow `#FFC94D`; the closing sentence highlighted pink-red `#FF5A6E`; unread text faint gray.
- Channel label: a dark pill with a thin `#FFFFFF` 15% border, an orange planet icon, white uppercase text with 0.1em spacing.
- Scale counter: nhan_thang small pale purple `#B7B2F0`; "×10" big white monospace, the exponent small yellow `#FFC94D` raised, "m" monospace.

## 5. Layout
| Zone (from top) | Span | Content |
|---|---|---|
| 8–10% | label row | nhan_kenh pill 5% left margin; nhan_thang + ×10ⁿ m right-aligned at a 5% margin |
| 15–70% | objects by level | the zoom center (the "YOU" position) always around 50% horizontally, 40–50% vertically |
| 25–60% | hill + character (level 0) | hilltop at ~58%, character ~25% of the frame tall |
| 72–80% | subtitles | 1–2 centered lines, text ~3.5% of the frame tall |
| 80–100% | dark ground/hill or empty background | |
Left/right margins 5%.

## 6. Timeline
| Second | What happens | Motion |
|---|---|---|
| 0.0–0.5 | Hook: the boy waves on the hill, the first word of sentence 1 appears, SCALE ×10⁰ m | karaoke text; the boy waves |
| 0.5–1.5 | Sentence 1 done; the camera starts pulling back: the boy shrinks, the town + clouds appear, the YOU pin pops up above the boy's head | exponential zoom-out; pin pops scale 0→1 |
| 1.5–2.5 | ×10³ → ×10⁶: the town becomes a strip of tiny houses on a curve, then a big Earth appears; sentence 2 | the exponent jumps by whole numbers every ~0.15s |
| 2.5–4.0 | ×10⁸ → ×10¹³: Earth + the Moon's orbit → the Sun flashes in the left corner → the Solar System with many orbits; sentence 3 | each new level fades in as the old level shrinks to a dot |
| 4.0–5.5 | ×10¹⁸ → ×10²⁴: a spiral star region → a spiral galaxy → a purple band → the cosmic web (bright nodes joined by purple strands); sentence 4; at 10²⁴ no text | climax: the fastest zoom, the web rotating slowly |
| 5.5–6.0 | Snaps back to ×10⁰: the boy reappears, hand raised, face panicked | hard cut or an ultra-fast zoom-in of 0.2s |
| 6.0–8.0 | End frame: cau_dua_ket (2 lines), the boy shrugs, "panic" lines around his head, the camera pushes in close | slow push-in 1→1.25 |

## 7. Motion rules
- The camera pulls back continuously exponentially: displayed scale = 10^(−n(t)), n(t) rising evenly ~4 units/second; no standing sections.
- The YOU pin is always over the "you" point and always the same size on screen, even when the object is only 1 pixel.
- The exponent changes in whole numbers (jumping), no decimal interpolation.
- Stars twinkle, planetary orbits rotate slowly, the cosmic web drifts; no frame is still.
- Level change = the old object shrinks to a dot + the new level fades in (crossfade 300ms), no scene cuts, except the snap back at the end.

## 8. How to build in code
- Each level is 1 layer (SVG for hill/character/town/Earth/Sun; canvas 2D for particles). Layer k has a real size S_k (meters); on-screen size = S_k · 10^(−n(t)) · pixel factor. Layer k's opacity = a bell shape in |n − k| (clearest when n ≈ k, faint when off by > 1.5).
- Every layer's center is anchored at the "YOU" point so only scaling is needed, no panning.
- Spiral galaxy: 4000 particles, angle θ = a·ln(r) + arm·π + small Gaussian noise, drawn ONCE in setup onto a buffer canvas (glow via `globalCompositeOperation = 'lighter'`, 2 passes per particle: radius 1px and 4px at alpha 0.05); each frame only `drawImage` the buffer canvas with scale/rotation (don't redraw thousands of particles each frame, AUTHORING §10.8).
- Cosmic web: generate 20 nodes (fixed seed) + connect pairs that are close; along each edge scatter 200 Gaussian-offset particles; a node = a dense particle cluster + halo; also drawn once onto a buffer canvas and then only rotated/scaled.
- Character: an SVG rig (head, eyes, a mouth with several states, 2 arms); "panic" lines = 3 small line segments flickering around the head.
- Subtitles + scale counter: DOM; the exponent uses a yellow `<sup>`.

## 9. Sound (suggested)
With a narration voice-over by a young, warm, slightly mischievous voice. Light piano/glockenspiel background music swelling with the zoom, a wide-chord climax at 4–5.5s. A "whoosh" stretched across the whole pull-back; a "pop" as the YOU pin appears; at 5.5s the music cuts dead + a cartoon "boing"; the closing line has a cricket sound/comic silence.

## 10. When content runs longer than 8 seconds
Keep the channel label, scale counter and YOU pin throughout. Add levels and sentences, each level 1–1.5s; it can go both ways: pulling out to the universe and then diving into the micro world (negative exponents: cells, atoms) before returning to the boy. The closing joke is always at level 0, after a snap back.

## 11. Don't
- Don't cut scenes between levels: it must be one continuous zoom.
- Don't lose the YOU pin at any level.
- Don't use real astronomy photos; everything is a flat illustration or glowing particles.
- Don't let the exponent run backward or jump many units while the picture hasn't changed.
- Don't drop the closing joke; the zoom is only the path to the punchline.

## 12. Self-check
- Run `sframe fingerprint preview` and `sframe validate-comp preview --json`.
- Verify continuous scale exponent (`0 → 24 → 0`), `YOU` pin tracking, and `SCALE ×10ⁿ m` counter are deterministic from `timeTicks`.

## 13. AI Style & Reproduction Spec
### Visual Style & Art Direction
- **Aesthetic**: Playful kawaii flat-vector cosmos (no black outlines, soft single-tone gradients) set against a deep indigo starfield.
- **Lighting & Texture**: Smooth atmospheric and solar radial glows (`#7FE3E8`, `#FFD45C`, `#8F84F0`), twinkling stars, and zero paper/grunge grain.
- **Typography**: `Baloo 2` / `Nunito` 800 chubby rounded sans for comedic subtitles; `JetBrains Mono` 700 `tabular-nums` for the `SCALE ×10ⁿ m` exponent readout.

### Color Palette
- Night sky: `#1C1B45` (center) → `#121233` (edge)
- Hill & character: `#7ED957` → `#3E9B4F` (grass), `#2EC4A6` (jade shirt), `#E5484D` (red knit cap), `#F5C542` (pompom), `#FFD9B8` (skin)
- Cosmic layers: `#2BB3C0` / `#6FD469` (Earth), `#FFD45C` (Sun), `#8F84F0` (galaxy/cosmic web)
- Pin & accents: `#E03A3E` (`YOU` pin), `#FFC94D` (key highlight), `#FF5A6E` (closing joke highlight)

### Layer & Composition Rules
- **Background**: Full-bleed Canvas2D (`960×540` 16:9; `1080×1920` 9:16) with radial deep-space gradient and twinkling starfield.
- **Midground**: Logarithmic scale layers (cosmic web → spiral galaxy → Solar System → Earth → grassy hill with houses & chibi boy) centered around `(50%, 52%)`.
- **Foreground**: Red `YOU` pin anchored to center; top `COSMIC SCALE` pill and `SCALE ×10ⁿ m` counter; bottom chubby rounded subtitles.

### Motion & Timing Grammar
- **Powers-of-10 pull-back (`0.2s → 4.7s`)**: `exp = smoothstep(0.2, 4.7, s) * 24` drives `scale = 10^(-exp * 0.42)` continuously.
- **Comedic whip-zoom (`4.85s → 5.25s`)**: `exp` snaps back to `0` (`mix(zoomOut, 0, smoothstep(4.85, 5.25, s))`) for the closing punchline.
- **Deterministic contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`.

### Customizable Slots & Invariants
- **Replaceable**: `nhan_kenh`, `cac_tang` (scale milestones), `nhan_vat`, `ghim`, `cau_theo_tang`, and `cau_dua_ket`.
- **Invariants**: Keep continuous exponential zoom (no hard cuts between scales), persistent `YOU` pin, live `×10ⁿ` counter, and fast whip-zoom return for the final joke.
- Does the 0s frame have the character with a clear face + the first subtitle word?
- Does the exponent on the scale counter rise evenly over time and match the picture?
- Is the YOU pin present in every frame from 1s to 5s?
- At ~4.5s is the picture a glowing galaxy/purple particle web?
- Is there a snap back to the character at ~5.5s and a 2-line closing sentence with 1 pink-red word?
- Does every subtitle sentence have exactly 1 accent-colored phrase?

## Xem trước mẫu Comp 16:9

Mẫu **005 · Lùi khỏi Trái đất** dài 6 giây. Trái đất lùi từ cận cảnh về một điểm cạnh hệ sao. Vành thiên hà tỏa ra khi đổi thang đo.

Cảnh dùng các lớp SVG trong [index.html](preview/index.html). [style.css](preview/style.css) giữ khung 16:9 và [animation.js](preview/animation.js) tính chuyển động theo tick để tua trực tiếp. Khung ảnh đại diện lấy tại 4,5 giây.

### Lớp đồ họa của preview

Canvas 2D vẽ lớp hạt sao và quỹ đạo. DOM đặt nhãn hoặc tiêu đề cùng tỷ lệ với cảnh. [Mã lớp đồ họa](preview/graphics.js)
