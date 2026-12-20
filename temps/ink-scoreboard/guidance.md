---
id: "124"
title: Ink scoreboard
category: multi-style
genre: head-to-head / sports / personal finance
technique: [canvas2d, svg, dom]
difficulty: 3
duration_s: 8
narration: false
blurb: A TV-style scoreboard on rice paper, a splash of India ink bursts into a giant number.
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 124 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

[Use this guide in an SFrame Comp](https://github.com/2noScript/sframe/blob/main/skills/sframe-comp/references/comp-style-guides.md)

## 1. One line
A red-and-blue sports TV scoreboard sits on an ivory sheet of rice paper; a drop of India ink falls, and at 4.0 seconds the ink splashes into a giant jet-black number with flying ink streaks, then the number flows a stream of ink upward to fill the score cell. Viewers stop because of the powerful ink burst and the hybrid of calligraphy with sports graphics.

## 2. Fits which content
- Two-sided head-to-head: saving vs spending, income vs expenses, this month vs last month.
- A "comeback" in habits, a surprising number.
- Casual sports, challenges, countdowns.
- Not a fit: content that needs lots of text, a gentle tone.
- Not a fit: betting, odds, wagers (forbidden).

## 3. Content slots
Examples only show the slot format; do not copy the examples into the video.

| Slot | Required | Limit | Example (neutral) |
|---|---|---|---|
| tieu_de_1 | yes | 1 line ≤ 9 chars, uppercase, very large | COMEBACK |
| tieu_de_2 | yes | 1 line ≤ 22 chars, red | in just 3 months? |
| dong_ho | yes | ≤ 5 chars match-clock style | 89:47 or Q3 |
| ben_a, ben_b | yes | names of the 2 sides ≤ 9 chars uppercase | SAVING / SPENDING |
| so_a, so_b | yes | 1 digit per side; so_a is the number that gets "shot" in ink | 3 / 2 |
| nhan_live | no | ≤ 10 chars in a red tab | LIVE |
| con_dau | yes | 2 lines ≤ 6 chars/line in a red square | TURNED / AROUND |
| ket | yes | end card: line ≤ 30 chars + CTA ≤ 26 chars + channel name | <closing line> / <CTA> / <channel> |

## 4. Visual style
- Rice paper: ivory `#F2ECE0`, large soft gray-brown mottled patches (blurred), thin curved gray fibers at alpha 0.15, a few very faint red vertical lines `rgba(200,35,30,.08)` spaced 190px (like column-ruled paper).
- India ink: black `#0C0A09`, the ink surface has dry gray brush streaks `#3A3530` (dry-brush strokes running horizontally), small ink grains clinging around the number's edge.
- Ink streaks: 40–70 pointed elongated drop-shaped streaks (30–260px long) radiating from the number's center, plus 150–250 round/elliptical ink dots r 2–14px; a few stray red ink drops `#D42A25` splotched in the bottom-right corner.
- Scoreboard: 112px tall; black clock cell `#111` with white text; side A cell with a red gradient `#D52B25 → #A31712`; 2 white score cells (the A score cell background `#FFFDF6` with a 4px black outline — the cell that will receive the ink); side B cell with a blue gradient `#1F3F8F → #132A63`; a soft drop shadow under the bar. A red live tab `#C8231E` on the right edge, with a white round dot.
- Stamp: a square with a red outline `#C8231E` 6px, tilted −8°, paper background, red text.
- Type: tieu_de_1 `'Anton'` 400 ~200px black `#111` spaced 2px; tieu_de_2 `'Oswald'` 700 ~74px red `#C8231E`. Scoreboard: `'Oswald'` 600–700 44px white, numbers `'Anton'` 78px. The giant ink number: `'Anton'` 400 ~900px used as a mask. Stamp `'Be Vietnam Pro'` 800 34px. Line-height for uppercase accented titles ≥ 1.05.

## 5. Layout
| Zone (from top) | Span | Content |
|---|---|---|
| 14–24% | tieu_de_1 | left x 6.5% |
| 25.5–29.5% | tieu_de_2 | left x 7% |
| 30–32% | live tab | right, flush on top of the bar |
| 32–38% | scoreboard | x 6–94% |
| 40–85% | giant ink number | center (55%, 62%), ~42% of the frame tall |
| 87–96% | con_dau | right x 79–94% |
| 88–95% | closing line + CTA (end card) | left x 6–74% |
Safe margin 6%.

## 6. Timeline
| Second | What happens | Motion |
|---|---|---|
| 0.0–1.0 | Hook: the scoreboard slides in from the left (TV graphics style), the clock is running in seconds; the A score cell is empty | slide 300ms ease-out-expo; clock digits jump every second |
| 1.0–2.0 | tieu_de_1 is stamped letter by letter, tieu_de_2 slides up; the live tab's dot blinks | stamp scale 1.3→1 60ms/letter |
| 2.0–3.0 | so_b appears in the white cell on side B; the A cell's black outline blinks "waiting" | |
| 3.0–3.9 | A big ink drop falls from above (the drop's shadow grows on the paper), the frame darkens slightly | fall ease-in 0.9s |
| **4.0** | **Signature: the drop hits the paper, ink splashes into a giant so_a number — ink streaks shoot far out first, the number body spreads after, dry-brush streaks show within the number body** | burst 0.25s ease-out-expo; streaks lengthen another 0.4s; shake 8px 0.15s |
| 4.4–5.4 | A stream of ink flows backward from the top of the number up into the A score cell on the bar, the ink fills the cell into a digit; the clock stops | ink stream 0.6s; cell fill 0.3s |
| 5.4–6.5 | The red stamp is pressed down in the bottom-right corner; a few red ink drops fly | stamp scale 1.4→1 120ms |
| 6.5–8.0 | End card: the closing line + CTA + channel appear bottom-left (Oswald black/red); a few small ink drops are still dripping | slide up 250ms |

## 7. Motion rules
- The TV graphics (bar, tab, text) move sharply and fast, with ease-out-expo; the ink moves organically (splash, spread, flow).
- The clock on the bar runs second by second until the ink fills cell A.
- After 4.0s the ink is still "alive": the number's edge spreads very slowly, 1–2 small drops fall each second.
- The camera is still; the frame shakes only when the ink bursts.

## 8. How to build in code
- Paper: a buffer canvas drawn once (mottle, fibers, lines).
- Ink number: a mask canvas — `ctx.font = "400 900px 'Anton'"`, `fillText(so_a)` (wait for `VideoScene.fontsReady(["400 900px 'Anton'"])` in setup). The ink layer = that mask, `globalCompositeOperation='source-atop'` filled with `#0C0A09`, then draw 200–300 thin gray horizontal strokes (dry-brush streaks) inside the mask. Pre-draw once.
- Reveal the number over t: draw the pre-baked number image through a circular mask of radius `r(t)` from the burst center (ease-out) + a jagged edge (mask versions pre-drawn at 4 levels).
- Ink streaks: parameters generated once (angle, length, width); each frame draw a pointed drop shape (2 `quadraticCurveTo`) with length `len·ease(t)`. ≤ 70 streaks + 250 dots — lightweight. Or cache into a canvas once done (after 4.7s).
- The ink stream flowing up into the cell: a bezier path 7–16px wide drawn by progress; cell A filled with a `fillRect` growing in height from the bottom + a black `'Anton'` 82px digit.
- Scoreboard, tab, title, stamp: DOM/SVG. Don't use any real tournament, team or TV network logos.

## 9. Sound (suggested)
Tense sports background music (driving electronic drums) with faint distant crowd noise. A "whoosh" as the scoreboard enters; clock ticking; 3.0–3.9s a falling sound that grows louder; at 4.0s an ink "splat" + a cheer bursting out; at 5.4s a stamp "thunk". No narration.

## 10. When content runs longer than 8 seconds
Each idea = a round: the scoreboard stays on top, fresh paper slides up, a new ink number shoots out for the side that scores. Keep the rice paper, India ink, red-and-blue bar. The stamp appears only in the last round. End card in the last 1.5s.

## 11. Don't
- Don't use real team, tournament, TV network names or symbols.
- Don't mention betting, wagers, odds.
- Don't draw the number in any color other than India-ink black, or fill it flat without brush streaks.
- Don't fade the ink in; it must shoot out from the center.
- Don't let the uppercase accented title be clipped (low line-height).

## 12. Self-check
- Does the ivory rice paper background have mottle and fibers?
- Does the scoreboard have a black clock cell, a red side, 2 white score cells, a blue side and a live tab?
- At 4.0s is there a giant number of splashing ink with pointed streaks and ink dots?
- Is there a stream of ink flowing from the number up to fill the score cell on the bar?
- Is there a tilted red square stamp in the bottom-right corner?
- Does the end frame have the CTA and channel name, with text complete and not overflowing the 6% margin?

## 13. AI Reproduction Spec (Style, Palette, Layers, Timing, Slots)

### Visual Style & Art Direction
- **Aesthetic**: High-contrast sports broadcast HUD colliding with expressive East Asian India ink (*mực tàu*) calligraphy on textured ivory rice paper.
- **Ink & Paper Treatment**: Rice paper (`#F2ECE0`) with soft mottled patches, fine organic fibers, and faint red column rules (`rgba(200,35,30,0.08)`); India ink (`#0C0A09`) rendered with horizontal dry-brush gaps (`#3A3530`), pointed radial splatter streaks, and droplets.
- **Lighting & Mood**: Crisp daylight editorial contrast — glossy broadcast scoreboard gradients (`#D52B25` red vs `#1F3F8F` blue) with a hard drop shadow, sharp frame shake on ink impact.

### Color Palette
| Role | Hex | Usage |
|---|---|---|
| Background / Paper | `#F2ECE0`, `#FFFDF6` | Ivory rice paper and scoreboard score cells |
| India Ink | `#0C0A09`, `#3A3530` | Giant burst number, ink stream, dry-brush texture |
| Broadcast Red (Side A) | `#D52B25`, `#A31712`, `#C8231E` | Side A gradient, LIVE tab, subtitle, red stamp |
| Broadcast Blue (Side B) | `#1F3F8F`, `#132A63` | Side B gradient |
| Typography | `#111111`, `#FFFFFF`, `#C8231E` | Anton display headline, Oswald bar labels, stamp |

### Layer & Composition Rules
- **Layer Stack**: (1) Pre-baked rice paper canvas, (2) DOM broadcast scoreboard (`clock | Side A | score A | score B | Side B | LIVE`), (3) Falling ink drop + radial splatter streaks + dry-brushed giant ink digit, (4) Upward ink stream filling score A cell, (5) Tilted red square stamp (`-8°`) + end card.
- **9:16 Framing**: Giant headline at `14–29%`, scoreboard at `30–38%`, giant ink number at `40–85%`, stamp bottom-right (`79–94%`) and CTA bottom-left (6% safe margin).
- **16:9 Framing (960×540)**: Headline top-left (`6%`), scoreboard across `top: 24%`, giant ink number centered below at `(485, 365)`, stamp bottom-right (`-8°`).

### Motion & Timing Grammar
- **Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Derive all positions, impact shake, and ink stream dash offsets deterministically from `t = timeTicks / ticksPerSecond`.
- **Easing**: `easeOutExpo` (`1 - 2^(-10t)`) for TV scoreboard slide-in, ink burst, and red stamp slam; quadratic gravity `p^2` for falling ink drop.
- **Impact & Stream**: At `t = 2.6s`, apply damped sinusoidal camera/HUD shake (`Math.sin((t - 2.6) * 85) * 7`); at `t = 3.25s`, animate ink stream upward into Score A cell.

### Customizable Slots & Invariants
- **Replaceable Slots**: `tieu_de_1`, `tieu_de_2`, `dong_ho`, `ben_a` / `ben_b`, `so_a` / `so_b`, `nhan_live`, `con_dau`, `ket`.
- **Invariants**: Rice paper texture, red-vs-blue TV scoreboard, giant dry-brushed India ink number bursting from a falling drop and flowing up to fill the score cell.

## Xem trước mẫu Comp 16:9

Mẫu **124 · Mực điền bảng điểm** dài 6 giây. Giọt mực rơi và bắn vệt, tạo số lớn trên giấy gạo. Một đường mực nối lên ô điểm đỏ lam.

Cảnh dùng các lớp SVG trong [index.html](preview/index.html). [style.css](preview/style.css) giữ khung 16:9 và [animation.js](preview/animation.js) tính chuyển động theo tick để tua trực tiếp. Khung ảnh đại diện lấy tại 4,5 giây.

### Lớp đồ họa của preview

Canvas 2D vẽ vệt giọt mực xuất hiện khi chạm bảng. DOM đặt nhãn hoặc tiêu đề cùng tỷ lệ với cảnh. [Mã lớp đồ họa](preview/graphics.js)
