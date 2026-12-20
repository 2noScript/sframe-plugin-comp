---
id: "128"
title: Poetry stock ticker board
category: viet-nam
genre: quotes / financial verse
technique: [canvas2d, dom]
difficulty: 2
duration_s: 8
narration: false
blurb: A stock-exchange LED board scrolls a poem; the text stops exactly on the rhyme, the rhyme cell glows green, the price board flips green and red.
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 128 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

[Use this guide in an SFrame Comp](https://github.com/2noScript/sframe/blob/main/skills/sframe-comp/references/comp-style-guides.md)

## 1. One line
A stock-exchange-style LED electronic board on a black background: text built from glowing round LED dots (amber, white, green, red, purple), two bands of text scrolling horizontally carrying two lines of verse, then both bands jolt to a stop exactly when the rhyme words sit inside a green framed "RHYME LOCK" column; the price board below flips its numbers and changes green/red/purple according to the meaning of the verse. Viewers stop because the voice of poetry is "listed" like a stock ticker.

## 2. Fits which content
- Sayings, folk verses, parody poems about money, saving, compound interest.
- Comparing good/bad habits as "stocks up / stocks down".
- Short quotes with 2 rhyming halves.
- Not a fit: long content without a rhyming pair; multi-step instructions.
- Not a fit: real stock prices or buy/sell recommendations.

## 3. Content slots
Examples only show the slot format; do not copy the examples into the video.

| Slot | Required | Limit | Example (neutral) |
|---|---|---|---|
| ten_phien | yes | ≤ 20 chars uppercase | RHYME EXCHANGE · PM |
| tieu_de | yes | 2 lines, each line ≤ 12 chars | Saving is / a short poem |
| cau_1 | yes | ≤ 24 chars uppercase, ending on the rhyme word | SAVE A LITTLE EVERY DAY |
| cau_2 | yes | ≤ 28 chars uppercase, with a rhyme word rhyming with cau_1 | AND A TRIP IS ON ITS WAY |
| chu_van | yes | 2 rhyme words (1 word per line), ≤ 5 chars | DAY / WAY |
| bang_ma | yes | 3 rows: a ticker ≤ 9 chars + 3 numbers (price, +/-, %), row 3 is the bad ticker (red) | <GOOD TICKER> / <RHYME TICKER> / <BAD TICKER> |
| bang_chay | yes | 1 long scrolling line ≤ 60 chars | <fake index> · SIX-EIGHT VERSE · FOLK SAYING |
| cau_chot | yes | ≤ 42 chars, lowercase | Save a little, time does the rest |
| cta | yes | ≤ 30 chars | <channel name> · <invitation> |

The numbers on the board are illustrative and labeled as not real prices; if they are a calculation, it must be computed correctly.

## 4. Visual style
- Warm black background `#0B0A09`. Each board is a frame `#16130F` with a 4px border `#2C261D`, 96% wide (2.2% margin).
- Unlit LED grid: round dots `rgba(255,190,120,.055)` covering each frame evenly, 7–10px pitch.
- LED text: take the glyph shapes from the font `'Be Vietnam Pro'` 800, sampled on a grid with a 4–9px pitch; each sampled point with ink draws 1 round dot of radius 0.42·pitch; with a glow of the same color.
- LED colors: amber `#FFB21A` (default), warm white `#FFF1D6` (title line 2, tickers), green `#3DFF7A` (rhyme, up), red `#FF3B2F` (down), purple `#D66BFF` (ceiling/highlight), cyan `#5AD8FF` (beat).
- Rhyme-lock column: a rectangle with a 4px green outline and a glow, background `rgba(61,255,122,.10)`, ~19% of the frame wide, covering both bands; at its foot a solid green label with dark green text `#062B12` "RHYME LOCK" + a triangle drawn with a path.
- Scrolling bands: text fades out at the left/right edges (140px).
- Price board: a small amber header (TICKER, PRICE, +/−, %), alternating row backgrounds `rgba(255,255,255,.025)`, the rhyme row has a glowing purple frame.
- Glass cover: a diagonal white gradient at alpha 0.03–0.05 like the glass front of an electronic board.
- Regular text: the closing line `'Be Vietnam Pro'` 600, 38px, `rgba(255,241,214,.85)`; secondary label `'JetBrains Mono'` 700, 26px amber alpha 0.7. The corner clock on the right is a green LED.

## 5. Layout
| Zone (from top) | Span | Content |
|---|---|---|
| 3.6–9.9% | top board | left: `ten_phien` in amber LED 48px; right: a green LED clock running seconds |
| 13–30% | title board | 2 large LED lines (text 140px, pitch 9px), line 1 amber, line 2 white |
| 32–40% | scrolling band 1 | `cau_1`, text 84px pitch 5px |
| 41–49% | scrolling band 2 | `cau_2` |
| 31–50% | rhyme column | at 59–78% across |
| 49.5–52% | labels | "BEAT a / b" in cyan LED on the left; "RHYME LOCK" under the rhyme column |
| 53.6–71% | price board | 3 rows + header |
| 74–79.6% | bottom ticker strip | `bang_chay` in amber LED, continuous |
| 83–89% | closing line + mono label | centered |

## 6. Timeline
| Second | What happens | Motion |
|---|---|---|
| 0.0–1.0 | Hook: frame 0 has the top board, the clock, and title line 1 lighting up column by column of dots; the 2 bands already scrolling | the title sweeps lit left→right 0.6s |
| 1.0–1.4 | Title line 2 lights up | as above |
| 0.0–3.6 | The 2 verse bands scroll horizontally from right to left at ~420px/s, band 2 out of phase | linear |
| 3.6–4.2 | The two bands slow down | outCubic |
| 4.2 | SIGNATURE: both bands jolt to a stop, the 2 rhyme words sitting exactly inside the column; the rhyme words change amber → green, the framed column lights up | stop + 3 flashes in 0.3s |
| 4.5 | The "RHYME LOCK" label pops out under the column | scale 0.6→1 outBack 0.2s |
| 4.6–5.8 | The price board flips numbers: cell by cell changing color, green up/red down; the rhyme-ticker row gets the purple frame | each cell flips its number 0.15s, 0.12s apart |
| 0.0–8.0 | The bottom ticker strip runs continuously; the clock ticks seconds | linear |
| 5.8–6.5 | The closing line types out | 30 chars/second |
| 6.5–8.0 | End card: the title board switches to `cta` (white + amber LED), the rhyme column pulses lightly, the bottom strip still runs | switch by sweeping columns of dots 0.4s |

## 7. Motion rules
- All text on the board is LED: it appears by lighting dot columns, text changes by a sweep, no soft fades, no smooth half-dot sliding (the scrolling band's position is rounded to the grid pitch).
- There is always at least 1 thing moving: the bottom strip, the clock, the verse bands.
- The signature moment is the only time all bands stand still together; the stop position is computed backward from the rhyme word so it lands in the middle of the column.
- Color carries meaning: green = good/rhyme matched, red = bad/down, purple = highlight. No colors by whim.
- Camera is static.

## 8. How to build in code
- Build the "LED raster" once in setup for each string: draw white text onto a temp canvas (after `await VideoScene.fontsReady([...])`), read `getImageData`, sample on the pitch, draw colored dots onto that string's own buffer canvas (with a glow by overdrawing large low-alpha dots, no `shadowBlur` each frame). Each frame only `drawImage` the buffer canvas with an offset; NO `getImageData` in render.
- Strings that change color (the rhyme words) get 2 buffer versions (amber, green) and are chosen by t.
- Scrolling band: `x = x0 - v·t` until 3.6s; after that interpolate outCubic to `xStop` such that the rhyme word's center = the column's center. Round `x` to the grid pitch.
- Fading edges: draw 2 black→transparent gradients over the left and right edges of each band.
- The unlit LED grid and board frames are drawn once onto the background canvas.
- Price board: each number cell has LED buffer versions for the old/new value; "flip" = a sweep by column.
- The ▲▼ triangle symbols are drawn as paths, don't type the characters.

## 9. Sound (suggested)
Light `upbeat` or `chill` music with a steady beat. A small `beep` when the title lights up (0.1s, 1.0s), a small steady `tick` following the clock seconds (gain −14), a `swoosh` at 3.6s as it slows, a `ding` exactly at 4.2s, a `pop` at 4.5s, a `click` for each price-board cell (gain −12), `typing` at 5.8s, a `chime` at 6.5s. No narration.

## 10. When content runs longer than 8 seconds
Each rhyming pair of lines is a 6–8s "session": the 2 bands scroll and then stop at the rhyme column, the price board updates. Keep the top board, bottom ticker strip and the clock throughout (the clock keeps running). The rhyme column may shift horizontally between sessions. Switch sessions by turning the whole board off for 0.15s and then lighting it back up by column.

## 11. Don't
- Don't write text on the board in a regular font; text on the board must be LED dots.
- Don't use a blue/gray background or a color gradient; the board is black, the LEDs glow on their own.
- Don't let the verse bands stop off the rhyme column.
- Don't write real stock prices, real tickers or investment advice.
- Don't call `getImageData` every frame (the render runs out of time).

## 12. Self-check
- Does the 0.0s frame already have the top board, the green LED clock and the title lighting up?
- Is each round dot of the text clearly visible, with the faint unlit dot grid behind?
- At the 4.5s frame, are the 2 rhyme words inside the green-outlined column and turned green?
- Is there a solid green "RHYME LOCK" label under the column?
- Does the price board have at least 1 green row, 1 red row and 1 purple-framed row?
- Does the bottom ticker strip run for all 8 seconds?
- Are the letters complete (glyph marks inside the dot grid, not clipped)?

## 13. AI Reproduction Spec (Style, Palette, Layers, Timing, Slots)

### Visual Style & Art Direction
- **Aesthetic**: Financial stock-exchange LED ticker board repurposed as a rhythmic poetry & rhyme-lock showcase.
- **LED & Glass Treatment**: Warm black chassis (`#0B0A09`) with dark `#16130F` display panels (`#2C261D` 4px border), unlit LED dot grid (`rgba(255,190,120,0.055)`), glowing round-dot glyph text, and a faint diagonal glass reflection (`alpha 0.03–0.05`).
- **Lighting & Mood**: High-contrast nocturnal broadcast glow — amber, green, red, and ceiling-purple LEDs illuminating the dark board.

### Color Palette
| Role | Hex | Usage |
|---|---|---|
| Background / Chassis | `#0B0A09`, `#16130F`, `#2C261D` | Warm black backdrop, panel faces, borders |
| Primary LED | `#FFB21A`, `#FFF1D6` | Amber & warm white verse text and ticker strip |
| Rhyme & Gain LED | `#3DFF7A`, `#062B12` | Rhyme-lock column, live clock, positive ticker |
| Loss & Ceiling LED | `#FF3B2F`, `#D66BFF` | Negative ticker row, ceiling-hit purple highlight |

### Layer & Composition Rules
- **Layer Stack**: (1) Chassis & unlit LED dot matrix, (2) Green Rhyme-Lock column highlight, (3) Two opposite-scrolling LED verse bands, (4) 3-row ticker price board + bottom continuous strip, (5) Glass reflection + closing caption.
- **9:16 Framing**: Top session/clock bar at `3.6–9.9%`, 2-line LED title at `13–30%`, verse bands & rhyme lock at `31–52%`, price board at `53.6–71%`, bottom strip at `74–89%` (2.2% margin).
- **16:9 Framing (960×540)**: Top bar at `4%`, two scrolling verse bands (`y: 74, 146`), Rhyme Lock column at `x: 562`, price board at `top: 292px`, bottom ticker at `y: 444`.

### Motion & Timing Grammar
- **Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Scroll offsets, clock digits, and lock highlights derive deterministically from `t = timeTicks / ticksPerSecond`.
- **Easing**: `easeOut` (`1 - (1 - t)^3`) bringing both verse lines into exact rhyme alignment at `lockT = 2.85s`, snapping the `RHYME LOCK` badge and purple ceiling border into active state.

### Customizable Slots & Invariants
- **Replaceable Slots**: `ten_phien`, `tieu_de`, `cau_1`, `cau_2`, `chu_van`, `bang_ma`, `bang_chay`, `cau_chot`, `cta`.
- **Invariants**: Warm black LED board aesthetic, opposite-scrolling verse bands locking onto a green vertical Rhyme Lock column, illustrative-only ticker disclaimer.

## Xem trước mẫu Comp 16:9

Mẫu **128 · Bảng thơ điện tử** dài 6 giây. Hai câu thơ quét qua hàng chấm LED rồi dừng bên ô bắt vần. Hàng số đổi màu phía dưới.

Cảnh dùng các lớp SVG trong [index.html](preview/index.html). [style.css](preview/style.css) giữ khung 16:9 và [animation.js](preview/animation.js) tính chuyển động theo tick để tua trực tiếp. Khung ảnh đại diện lấy tại 4,5 giây.

### Lớp đồ họa của preview

Canvas 2D vẽ hàng điểm LED. DOM đặt nhãn hoặc tiêu đề cùng tỷ lệ với cảnh. [Mã lớp đồ họa](preview/graphics.js)
