---
id: "136"
title: Sticker-bomb breaking news
category: multi-style
genre: quick news / tips / everyday money matters
technique: [dom, svg]
difficulty: 2
duration_s: 8
narration: false
blurb: A gray laptop lid slapped full of colorful stickers one after another, the last and biggest carrying the breaking-news headline.
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 136 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

[Use this guide in an SFrame Comp](https://github.com/2noScript/sframe/blob/main/skills/sframe-comp/references/comp-style-guides.md)

## 1. One line
A "clickbait" news bulletin built from stickers: on a wooden desk sits a dark gray laptop lid, and vinyl stickers with thick white borders (a yellow circle, a blue pill, a pink lightning bolt, a speech bubble, a heart, an arrow) get slapped down on the beat with speed streaks, then the last and biggest sticker is a cream paper card carrying the main headline in black-and-red poster type, with a peeled corner. Viewers stop because in the first 0.3 seconds a sticker is already slamming down, shaking the whole lid.

## 2. Fits which content
- A curiosity-driven question/news item about money: price hikes, saving tips, "is it true?".
- A list of 4–6 short ideas, each packable into 1–3 words on a sticker.
- The opener of a "quick news every morning" series of clips.
- Not a fit: formal or sad content, content needing long figures or charts.
- Not a fit: stories with many scenes or many characters.

## 3. Content slots
Examples only show the slot format; do not copy the examples into the video.

| Slot | Required | Limit | Example (neutral) |
|---|---|---|---|
| nhan_tin | yes | 1 red label ≤ 10 chars uppercase | BREAKING |
| tieu_de | yes | 2–3 lines, each line ≤ 12 chars uppercase; 1 line is a red accent phrase | WHY ARE WE / BROKE BY / MONTH-END? |
| dong_phu | yes | 1 line ≤ 40 chars, sentence case (not all caps) | A small question under the headline |
| sticker_chu | yes | 4–6 phrases, each 1–2 lines ≤ 10 chars | 24H / UPDATE, HOT!, WOW / for real?, ?! |
| sticker_so | no | 1 number ≤ 6 chars + label ≤ 8 chars | +30% / EXTRAS |
| kenh | yes | ≤ 16 chars | <channel name> |
| cta | yes | ≤ 24 chars | <call to action> |

## 4. Visual style
- Brown wooden desk background: vertical gradient `#8A5F3E` → `#5E3F28`, the wood grain is thin, nearly vertical stripes (88–92°) at alpha 0.04–0.06.
- Laptop lid: a block with 46px rounded corners, a radial gradient gray `#5D6168` → `#3F4248` → `#2B2D31`, a thin light inner rim `rgba(255,255,255,.08)`, 1 diagonal white sheen streak at alpha 0.07, a large black drop shadow beneath.
- Stickers: saturated flat color blocks, ALWAYS with a thick white border 6–12px (die-cut look) + a short drop shadow `0 7px 7px rgba(0,0,0,.38)`. Colors: yellow `#FFD21F`, blue `#2F7BFF` (guess), pink `#FF4F9A`, purple `#8B5CF6`, red `#E8262B`, cyan `#16C6D6` (guess), black `#141414`, orange `#FF7A1A`.
- Headline card: cream paper `#FFF6DC`, 34px corners, a 12px white border, with the bottom-right corner peeled (a gradient triangle `#E9E2CF` → `#CFC6AD` → white).
- Fonts: sticker text `'Bungee'` 400 (white or black); headline `'Anton'` 400, size 130–150px, line-height 1.17, black `#141414`, red accent phrase `#E8262B`; sub-line `'Be Vietnam Pro'` 700 40px `#3B3B3B`; small figures `'JetBrains Mono'`.
- Red label stuck diagonally on the top edge of the headline card: background `#E8262B`, `'Bungee'` white text 54px, an 8px white border, rotated −3°.
- Speed streaks: rounded white bars 10px thick, alpha 0.85, placed diagonally at the edge of the sticker that just landed.
- Always on the frame: the wooden desk, the laptop lid, ≥ 3 stickers.

## 5. Layout
| Zone (from top) | Span | Content |
|---|---|---|
| 0–6% | desk edge | wood |
| 6–93% | laptop lid | 5% from the left/right margins, 6% from the top |
| 8–22% | top sticker row | 3 stickers: yellow circle left, blue pill middle, pink lightning bolt right |
| 24–63% | headline card | ~83% wide, rotated −4°, the red label hanging over the top-left edge |
| 66–90% | bottom sticker cluster | 2 rows × 3: a black number badge, a purple card, a yellow speech bubble / a red rectangle, a pink heart, a cyan arrow cell |
| 93–100% | desk edge | wood |
Stickers may overhang the lid's edge by at most 3%. Safe margin 5% for all text.

## 6. Timeline
| Second | What happens | Motion |
|---|---|---|
| 0.0–0.3 | Hook: the lid is empty on the desk, the first yellow circle sticker slaps down at the top-left corner | scale 1.6→0.94→1, random rotation −8°→−3°, 220ms; lid shakes 6px for 3 frames |
| 0.3–1.0 | The blue pill sticker then the pink lightning sticker slap down in turn, each 0.3s apart | as above, a white speed streak flashes 150ms at the edge |
| 1.0–2.6 | Bottom row: 6 stickers slap down one by one every 0.25s in a seeded random order (black number, purple, speech bubble, red, heart, cyan) | each one slaps + a light 3px shake; the number on the badge counts up over 0.6s |
| 2.6–3.4 | A brief calm: the stickers "breathe" (scale 1→1.02), the yellow dashed outline on the black badge rotates | sine loop 1.2s |
| 3.4–4.2 | The red label `nhan_tin` slaps diagonally mid-frame, with no card yet | scale 2→1, shake 8px |
| 4.2–4.9 | SIGNATURE MOMENT: the biggest cream headline card slaps down over the middle, pushing the stickers around it 10–20px off; the red label sticks onto the card's top edge | scale 1.5→0.96→1, 260ms, ease-out-back; the whole lid shakes 10px; 6 speed streaks radiate out |
| 4.9–5.6 | The headline appears line by line (red accent line last), the sub-line types out | each line slides up 30px + fades in 160ms |
| 5.6–6.5 | The card's peeled corner flaps up and down; 1 small "?!" sticker slaps over the bottom-right corner | corner flips 0→12° and back, 0.8s |
| 6.5–8.0 | End card: a white rectangular sticker with a black border slaps under the headline (over the bottom cluster) carrying `cta`, a small yellow sticker carrying `kenh`; the remaining stickers breathe gently | slap 220ms + shake; held until 8.0s |
Hook 0–1s (the first 3 slaps); climax at 4.2s; end 6.5–8.0s.

## 7. Motion rules
- Slap rhythm: 1 new sticker every 0.25–0.35s during 0–2.6s; each slap = scaled up then pressed down, touching the desk slightly flat (0.94) then bouncing back to 1.
- Signature easing: `cubic-bezier(.2,1.6,.4,1)` (overshoot), no fade-in for stickers.
- The laptop lid shakes (translate the whole lid layer) on every slap, amplitude proportional to sticker size: 3–10px, decaying over 4 frames.
- The camera is still; no scene transitions. Everything happens on 1 laptop lid.
- Never fully still: after being stuck on, stickers breathe in scale ±2% out of phase; the badge's dashed ring rotates; the diagonal sheen on the lid slides slowly.

## 8. How to build in code
- Desk and lid: 2 `div`s with static gradient `background` (already good enough, no canvas needed).
- White die-cut border: do NOT stack `filter: drop-shadow` 4 times for each sticker changing with t (heavy). Each sticker is 1 SVG: draw the same shape twice — the lower layer `fill:#fff; stroke:#fff; stroke-width:16` (the border), the upper in the main color; the drop shadow is a black copy at alpha 0.3 offset (0,7px).
- Sticker shapes: circle (`circle`), pill (`rect rx` = half the height), lightning bolt (6-vertex polygon), speech bubble (ellipse + tail triangle), heart (2-arc path), rounded square + zig-zag arrow (polyline stroke 18 round linecap).
- Slap order and rotation angles: pre-generated from a seed (mulberry32), each sticker has `tIn`, `rot`, `x`, `y`; scale computed from `t - tIn` via a pure overshoot function, no CSS transitions.
- Headline: a DOM `div` in `'Anton'`, uppercase, `line-height:1.17` (enough room for accented capitals); the accent phrase wrapped in a red `<em>`, italics removed.
- Speed streaks: rounded white `div`s, shown 150ms around the sticker that just landed.
- Peeled corner: a triangle `div` at the card's bottom-right corner, `transform-origin` on the diagonal edge, rotating by a sine.

## 9. Sound (suggested)
A fun "breaking news" background track: fast electronic drums ~120 BPM, a bouncy bass. Each sticker gets a vinyl "pop" of sticking on (with slight pitch variation); a paper-peeling "rip" at 3.3s; the headline card slap at 4.2s is a deep "THUD" + a ting; a light bell when the CTA enters at 6.5s. No narration.

## 10. When content runs longer than 8 seconds
Each idea is a "full lid": slap 4–6 supporting stickers then 1 big headline card (about 5–7s per idea). Switch ideas by sticking one giant sticker covering the whole frame and then peeling it off (flipping to the top-right corner in 0.4s) to reveal a new empty lid. Keep the same wooden desk, the same laptop lid, the sticker color palette. The CTA only on the last card.

## 11. Don't
- Don't drop the thick white border on stickers; a sticker without a border looks like an interface button.
- Don't fade stickers in; always slap down with overshoot and a lid shake.
- Don't leave the headline lying straight at 0° without a peeled corner.
- Don't use glossy gradients on stickers; flat color, with only a short drop shadow.
- Don't use emoji or characters like ▲★✓: draw them in SVG.
- Don't let a sticker cover the headline text after 4.9s.

## 12. Self-check
- Does the 0.3s frame already have at least 1 white-bordered sticker on the gray laptop lid, on a brown wood background?
- By 2.6s are there ≥ 8 multicolor stickers, tilted at different angles?
- At 4.5s is the biggest cream card, tilted −4°, over the middle with the red label on its top edge?
- Is the headline in narrow uppercase poster type, with exactly 1 red line, complete, and not overflowing the card?
- Does the card have a peeled bottom-right corner?
- Does the 7.5s frame have the CTA sticker and channel name, with the other stickers still breathing?

## 13. AI Reproduction Spec (Style, Palette, Layers, Timing, Slots)

### Visual Style & Art Direction
- **Aesthetic**: Tactile die-cut sticker-bombed dark gray laptop lid resting on a warm brown wooden desk, culminating in a peeled-corner cream breaking-news headline card.
- **Sticker & Card Treatment**: Saturated flat color blocks ALWAYS framed by a thick `6–12px` white die-cut border and short drop shadow (`0 7px 7px rgba(0,0,0,0.38)`); headline card in `#FFF6DC` with a peeled bottom-right corner and tilted `-3°` red `BREAKING` tag.
- **Lighting & Mood**: Punchy editorial slap-stick energy; subtle diagonal sheen (`alpha 0.07`) across the matte-metallic `#3F4248` laptop lid.

### Color Palette
| Role | Hex | Usage |
|---|---|---|
| Desk & Laptop Lid | `#8A5F3E`, `#5E3F28`, `#3F4248`, `#2B2D31` | Vertical wood desk and rounded laptop lid |
| Die-Cut Stickers | `#FFD21F`, `#2F7BFF`, `#FF4F9A`, `#8B5CF6`, `#16C6D6` | Saturated sticker cluster with `#FFFFFF` borders |
| Breaking Headline | `#FFF6DC`, `#E8262B`, `#141414` | Cream paper card, red tag & accent, Anton headline |

### Layer & Composition Rules
- **Layer Stack**: (1) Wood-grain desk surface, (2) Matte gray laptop lid with drop shadow & inner rim, (3) Staggered die-cut sticker cluster, (4) Slap-in cream headline card + speed streaks + tilted red `BREAKING` tag.
- **9:16 Framing**: Desk edges `0–6%` and `93–100%`, laptop lid `6–93%`, top sticker row `8–22%`, headline card `24–63%`, bottom sticker cluster `66–90%` (5% margin).
- **16:9 Framing (960×540)**: Centered laptop lid `(76, 36, 808×468)`, 5 stickers arranged around the perimeter, tilted headline card centered at `(50%, 50%)`.

### Motion & Timing Grammar
- **Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Each sticker's slap-down scale and speed streaks derive deterministically from `t = timeTicks / ticksPerSecond`.
- **Easing**: `easeOutBack` (`c = 1.70158`) with `scale 1.55 → 1.0` for snappy sticker slaps and headline impact.

### Customizable Slots & Invariants
- **Replaceable Slots**: `tieu_de`, `phu_de`, `nhan_do`, sticker badges, `kenh`, `cta`.
- **Invariants**: Brown wooden desk + gray laptop lid, thick white die-cut sticker borders, tilted cream breaking-news headline card with red tag.

## Xem trước mẫu Comp 16:9

Mẫu **136 · Bản tin dán sticker** dài 6 giây. Icon nhảy vào tờ tin từng nhịp và chừa chỗ giữa nhãn đậm với dải chữ cuối.

Cảnh dùng các lớp SVG trong [index.html](preview/index.html). [style.css](preview/style.css) giữ khung 16:9 và [animation.js](preview/animation.js) tính chuyển động theo tick để tua trực tiếp. Khung ảnh đại diện lấy tại 4,5 giây.

### Lớp đồ họa của preview

DOM đặt nhãn hoặc tiêu đề cùng tỷ lệ với cảnh.
