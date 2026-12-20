---
id: "126"
title: Bronze drum bullet hell
category: viet-nam
genre: challenge / countdown / quick warning
technique: [canvas2d, dom]
difficulty: 4
duration_s: 8
narration: false
blurb: A verdigris bronze drum face spins while an orange bullet storm, bullet-hell style, freezes into a bronze star.
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 126 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

[Use this guide in an SFrame Comp](https://github.com/2noScript/sframe/blob/main/skills/sframe-comp/references/comp-style-guides.md)

## 1. One line
The face of a Dong Son bronze drum in verdigris bronze fills the whole frame, its pattern rings (dotted circles, sawtooth, flying birds) rotating against one another while hundreds of glowing orange "bullets" fly in spiral paths like a bullet-hell game; a small white ship slips through the safe gap. At 4.8 seconds every bullet freezes, then gets sucked into the center of the drum and explodes into a blazing 14-point bronze star. Viewers stop because the scene is both Vietnamese archaeological patterning and a running arcade level, with a score and a lives bar.

## 2. Fits which content
- A challenge "do X in N days/seconds", dodging spending temptations, getting through hardship.
- Countdowns, warnings (spending traps, scams), "surviving to the end of the month".
- Quick history, Vietnamese origin stories told at a game's pace.
- Not a fit: content that needs lots of text, long number tables, product photos.
- Not a fit: a gentle, relaxed tone (this scene is always dense and urgent).

## 3. Content slots
Examples only show the slot format; do not copy the examples into the video.

| Slot | Required | Limit | Example (neutral) |
|---|---|---|---|
| tieu_de | yes | 2 lines, each line ≤ 16 chars; 1 number/verb phrase in orange | Dodge <N> urges / in <N> days |
| so_dan | yes | 1 number counting the obstacles (shown in the title or HUD) | 300 |
| diem | yes | a 6-digit number, mono, with thousands spacing | 048 120 |
| chuoi_ne | no | `×` + a 1–2 digit number | ×27 |
| nhan_moc | yes | 1 line ≤ 26 chars, uppercase, shown at the freeze | FROZEN · <2-word lesson> |
| vong | no | "ROUND a / b" | ROUND 07 / 12 |
| the_ket | yes | 1 closing sentence ≤ 34 chars + channel name/CTA ≤ 28 chars | <closing line> · <channel name> |

## 4. Visual style
- Background: verdigris bronze, a radial gradient from the center `#4F9480` → `#2F6B5C` (45%) → `#10302A` at the edge; mottled by ~2,600 soft round blotches (light `rgba(120,200,170,.07)`, dark `rgba(10,40,30,.10)`), radius 4–30px.
- Raised patterns: golden bronze strokes `#D8B067` 3–4px thick, each stroke with a dark green shadow `#1D4A3F` offset down 3px (the feel of cast relief). Do not color the patterns any other way.
- Pattern rings from the center out (radius, drum center at 50% across, 55% down): double dotted circle r 175–235 (30 small circles with a center dot); stair-step bars r 262–300 (96 bars); a band of flying birds r 330–470 (10 long-beaked heron-like birds, triangular wings); sawtooth r 500–540; tangent circles r 570–640 (44 double circles); diagonal hatching r 668–760 (160 strokes). Single boundary circles at 150, 470, 640, 760, 790.
- Wear highlight: a cream glow `rgba(255,235,190,.22)` offset up-left of center; a dark vignette `rgba(4,14,12,.8)` at the 4 corners.
- Bullets: cream core `#FFF0C8` → orange `#FF962A` → transparent, core radius 6–9px, halo ×3.2; an orange gradient trail ~70px long; additive (`lighter`).
- Signature star: a 14-point bronze star `#F2B552` with a brown outline `#7A4210`, a cream round center `#FFF6DC` r 40, 14 thin brown rays; an orange glow r 420; cream shockwave rings.
- Player ship: a mint-white triangle `#F4FFF9` ~60px tall, a red dot `#E5492B` in the middle, a dashed ring `rgba(200,255,235,.5)` r 54, a mono label "SAFE GAP" on the right.
- Text: title `'Alfa Slab One'` 400, ~104px, cream `#FFF4DC`, accent phrase orange `#FF9A2E`, a 2-layer block shadow `#6B3A12` (6px) and `#2B1405` (10px) + an orange glow. HUD and milestone label `'Bungee'` 400 in `#FFD9A0`; small labels `'JetBrains Mono'` 600 in `#BFE3D6`, letter-spacing 3px.
- The ◆ (lives) and `×` symbols are drawn as paths/canvas, don't type special characters.

## 5. Layout
| Zone (from top) | Span | Content |
|---|---|---|
| 5–9% | HUD | left: a small "SCORE" + the number `diem`; right: "DODGE STREAK" + `chuoi_ne`; 6% margin |
| 15–27% | title | 2 centered lines, 6% margin |
| 14–100% | drum face | center at (50%, 55%), outer ring r 790 spilling past the left and right edges |
| 60–64% | milestone label | `nhan_moc` centered (shown only from 4.8s) |
| 72–80% | player ship | offset right at 65–75% across |
| 90–94% | bottom strip | "LIVES ◆◆◆ · ROUND", a progress bar with an orange `#FF7A1A`→`#FFD36B` gradient and a bronze outline `#B58A4C` |
The end card sits at 62–80% down, inside the safe area.

## 6. Timeline
| Second | What happens | Motion |
|---|---|---|
| 0.0–1.0 | Hook: frame 0 already has the drum, HUD, ~80 bullets spiraling in, and title line 1 slams down | bullets fly steadily; title scale 1.25→1 in 0.25s outBack |
| 1.0–2.0 | Title line 2 slams; the bullet count grows to ~300; the ship glides into the first safe gap | the score counts up in mono; the ship slides along a smooth curve |
| 2.0–3.6 | Dodge phase: 12 spiral arms rotating, 3 petal-shaped bullet rings rotating against each other; the ship dodges 3 times, each time `chuoi_ne` +1 | pattern rings rotate 0.05–0.12 turns/second, alternating direction |
| 3.6–4.8 | Frantic: bullets fly ×1.6 faster, the progress bar runs to 80%, the drum shakes ±3px | rhythm rising, no cuts |
| 4.8 | SIGNATURE: every bullet freezes in place (trails vanish, only glowing dots remain), the patterns stop rotating, `nhan_moc` appears | instant stop, 1 faint white flash frame at alpha 0.25 |
| 4.9–5.6 | The bullets get sucked into the center along spirals, shrinking | inCubic 0.7s |
| 5.6–6.5 | The 14-point bronze star bursts from the center, the orange glow blooms, a shockwave ring spreads from r 250→700 | star scale 0→1 outBack 0.35s; wave outCubic 0.8s |
| 6.5–8.0 | End card: `the_ket` on a dark translucent bronze plate at 62–80%; the star rotates slowly, the patterns rotate again, a few stray bullets drift | the plate slides up 40px + appears in 0.3s; held to 8s |

## 7. Motion rules
- Never standing still before 4.8s: there are always bullets flying and at least 2 pattern rings rotating in opposite directions.
- The freeze moment is the only time the whole scene stops; it must stop sharply (no ease) so the viewer feels a "game pause".
- Bullets fly as a function of t: `a = a0 + w·t`, `r = r0 - v·t` (spiraling in) or along a petal ring `r = R + A·sin(k·a)`; when r < 60 respawn outside (use `mod`).
- Camera is static, only shaking lightly 3.6–4.8s and jolting once when the star bursts.
- Text enters by slamming (large scale → 1), no soft fades.

## 8. How to build in code
- Background + patina mottling drawn once onto a buffer canvas in setup. Each pattern ring is pre-drawn onto its own canvas (square 1600×1600, centered); each frame only `ctx.rotate(angle(t))` then `drawImage` that ring. Never redraw thousands of strokes each frame (AUTHORING §10.8).
- Function `rel(fn)`: draw the shadow stroke `#1D4A3F` offset (0,3) first, then the bronze stroke `#D8B067`.
- Bullets: create 1 halo sprite (a 64×64 canvas round gradient) in setup; each frame `drawImage` the sprite for ~300 bullets with `globalCompositeOperation='lighter'`. The trail = 3 shrinking small sprites at `p(t-0.03k)`. Bullet data generated once with `VideoScene.rng(seed)`.
- Freeze: `tf = min(t, 4.8)` for the bullet positions; from 4.9s interpolate positions toward the center with `lerp(pFreeze, center, inCubic(prog(t,4.9,0.7)))`.
- 14-point star: a path of 28 vertices alternating r 160 / 44; the glow = a pre-drawn round gradient, no `shadowBlur` that changes with t.
- HUD, title, end card use DOM stacked over the canvas; the score counts with `'JetBrains Mono'` or `'Bungee'` so the width doesn't jitter.
- Wait for fonts in `async setup()` if any text is drawn on canvas (the "SAFE GAP" label).

## 9. Sound (suggested)
`retro-8bit` or `tense` music at a fast tempo. A small `pop` when the title slams (0.1s and 1.0s), a `whoosh` each time the ship dodges (2.3 / 2.9 / 3.4s), a `riser` from 3.3s building to 4.8s, a `glitch` or `zap` exactly at 4.8s, an `impact` when the star bursts at 5.6s, a `sparkle` at 5.8s, a `success` when the end card appears at 6.5s. No narration.

## 10. When content runs longer than 8 seconds
Each 6–8s "round" is a level: change `vong`, change the firing pattern (spiral, petal, straight rain, expanding ring), keeping the drum and HUD unchanged. Each level ends with 1 freeze + bronze star, with a different `nhan_moc` line each time. The score and progress bar accumulate throughout. The end card only in the last level.

## 11. Don't
- Don't change the background to black/purple like an ordinary game; the background is always verdigris bronze with raised patterns.
- Don't color the patterns in multiple colors; only golden bronze strokes + dark green shadows.
- Don't keep bullets sparse (< 150) or standing still before 4.8s.
- Don't copy a real drum face verbatim; rebuild the patterns with geometry.
- Don't drop text in with a slow fade or use a soft rounded font.

## 12. Self-check
- Does the 0.0s frame already have the drum face, HUD, bullets and title line 1?
- Are at least 2 pattern rings rotating in opposite directions (compare the 1s and 2s frames)?
- At the 5.0s frame are bullets standing still/being sucked toward the center and the milestone label shown?
- At the 6.0s frame is a 14-point bronze star blazing at the center?
- Is the white ship with its dashed ring in an empty gap between the bullets?
- Is the cream slab title with a brown block shadow, orange accent phrase, all letters intact and not spilling past the margin?
- Does the 7.5s frame have the end card with the closing sentence and channel name within 62–80% down?

## 13. AI Reproduction Spec (Style, Palette, Layers, Timing, Slots)

### Visual Style & Art Direction
- **Aesthetic**: Archaeological Dong Son verdigris bronze drum relief fused with intense retro arcade bullet-hell HUD and glowing projectiles.
- **Relief & Particle Treatment**: Concentric bronze relief rings (`#D8B067` stroke with `#1D4A3F` 3px drop shadow) over mottled verdigris patina; additive (`lighter`) radial-glow bullets (`#FFF0C8` core → `#FF962A` halo) and a crisp 14-point bronze star burst.
- **Lighting & Mood**: Dense, urgent arcade energy; radial patina center glow (`#4F9480`) falling off to dark corner vignette (`rgba(4,14,12,0.8)`).

### Color Palette
| Role | Hex | Usage |
|---|---|---|
| Background / Patina | `#4F9480`, `#2F6B5C`, `#10302A` | Radial verdigris bronze drum face & vignette |
| Cast Bronze Relief | `#D8B067`, `#1D4A3F`, `#F2B552` | Drum pattern rings, relief shadow, 14-point star |
| Bullet-Hell Glow | `#FFF0C8`, `#FF962A`, `#FF7A1A` | Bullet cores, trails, progress bar gradient |
| Player Ship | `#F4FFF9`, `#E5492B`, `#BFE3D6` | Mint-white triangle ship, red core, dashed ring |
| Typography | `#FFF4DC`, `#FFD9A0`, `#FF9A2E` | Alfa Slab One title, Bungee HUD, JetBrains Mono |

### Layer & Composition Rules
- **Layer Stack**: (1) Mottled verdigris drum base + vignette, (2) Counter-rotating bronze relief rings (dots, heron birds, sawtooth), (3) Additive spiral bullet-hell streams + mint-white player ship, (4) 14-point bronze star & shockwave, (5) DOM top HUD, milestone banner, bottom progress strip.
- **9:16 Framing**: Top HUD at `5–9%`, 2-line title at `15–27%`, drum center at `(50%, 55%)`, ship at `72–80%`, bottom strip at `90–94%` (6% margin).
- **16:9 Framing (960×540)**: Drum centered at `(480, 286)`, top HUD at `4.5%`, milestone banner at `56%`, bottom progress bar at `4.5%` from bottom.

### Motion & Timing Grammar
- **Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. All ring angles, bullet positions, and star bursts derive deterministically from `t = timeTicks / ticksPerSecond`.
- **Easing**: `easeOut` for bullet inward pull and shockwave ring; `easeOutBack` (`c = 1.70158`) for the 14-point star and milestone banner pop.
- **Counter-Rotation**: Alternate drum ring angular velocities (`+0.35`, `-0.28`, `+0.18` rad/s) until `freezeT`, then freeze and implode into the central star.

### Customizable Slots & Invariants
- **Replaceable Slots**: `tieu_de`, `so_dan`, `diem`, `chuoi_ne`, `nhan_moc`, `vong`, `the_ket`.
- **Invariants**: Verdigris bronze drum relief rings, counter-rotating pattern bands, glowing orange spiral bullets freezing into a 14-point bronze star.

## Xem trước mẫu Comp 16:9

Mẫu **126 · Trống đồng xoay** dài 6 giây. Hai vòng hoa và chim quay chéo nhau. Đốm cam xoáy quanh tàu nhỏ, ngôi sao 14 tia nở lúc kết.

Cảnh dùng các lớp SVG trong [index.html](preview/index.html). [style.css](preview/style.css) giữ khung 16:9 và [animation.js](preview/animation.js) tính chuyển động theo tick để tua trực tiếp. Khung ảnh đại diện lấy tại 4,5 giây.

### Lớp đồ họa của preview

Canvas 2D vẽ đường bay của đốm đồng nóng. DOM đặt nhãn hoặc tiêu đề cùng tỷ lệ với cảnh. [Mã lớp đồ họa](preview/graphics.js)
