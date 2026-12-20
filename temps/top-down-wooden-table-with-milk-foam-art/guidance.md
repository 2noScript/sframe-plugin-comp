---
id: "020"
title: Top-down wooden table with milk-foam art
category: ads
genre: food & drink / cafe, bakery
technique: [svg, canvas2d, dom]
difficulty: 3
duration_s: 8
narration: false
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 020 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

[Use this guide in an SFrame Comp](https://github.com/2noScript/sframe/blob/main/skills/sframe-comp/references/comp-style-guides.md)

## Xem thử mẫu 020 ở 16:9

**Mộc Sớm** là cảnh giới thiệu quán cà phê dài 8 giây, quay thẳng từ trên xuống. Mẫu phù hợp khi muốn người xem thấy món được hoàn thiện ngay trong khung hình, như rót latte, trang trí bánh hoặc chan sốt. Ảnh Library chọn lúc lá rosetta đã hiện rõ và ca sữa đang kéo đường gân ở giữa lá.

![Ảnh preview mẫu 020 tại 5,1 giây](thumb.webp)

| Thành phần | Cách nhận ra trong preview và cách bố trí ở 16:9 |
| --- | --- |
| Bàn và ánh sáng | Mười ván gỗ dọc có màu xen kẽ, đường ghép tối và mắt gỗ. Ánh sáng vàng đi từ trên trái xuống dưới phải. Hai cụm hạt cà phê nằm chéo nhau để dẫn mắt về tách. |
| Tên quán | Bảng kem ở bên trái để người xem đọc được tên ngay ở frame mở. Tên quán dùng serif đậm, dòng sản phẩm ở dưới có chữ hoa giãn cách. |
| Tách và đĩa | Tách lớn ở gần giữa khung, đĩa sứ có hai vòng vàng và bóng lệch xuống phải. Bề mặt cà phê có vòng crema, bọt nhỏ và hơi nước mảnh. |
| Ca sữa và hình lá | Ca thép đi vào từ trên phải. Vệt sáng tối trên thân tách ca khỏi nền gỗ. Dòng sữa đi từ miệng ca tới tách. Hình lá có 14 lớp bọt cong và một đường gân được vẽ ở nhịp cuối. |
| Khung phục vụ | Sau khi rót xong, tách dịch lên trái. Bánh croissant trên giấy lót trượt vào bên phải, để khoảng trống phía dưới cho giờ mở cửa. |

| Thời điểm | Chi tiết cần thấy khi tua |
| --- | --- |
| 0,0 giây | Tên quán và tách đã có trong khung. Ca sữa bắt đầu vào từ bên phải. |
| 2,5 giây | Bọt sữa đã thành hình trái tim. Tách giữ nguyên vị trí. |
| 3,9 giây | Các lớp bọt lần lượt mở ra hai phía. Hình lá còn đang hình thành. |
| **5,1 giây** | **Khung Library.** Đủ lớp rosetta, thấy dòng sữa và đường gân đang được kéo qua lá. |
| 7,1 giây | Tách đã lệch trái, croissant nằm trên giấy lót và dòng giờ mở cửa đã rõ. |

Mã nguồn gồm [index.html](preview/index.html), [style.css](preview/style.css) và [animation.js](preview/animation.js). Bố cục dùng SVG viewBox `960 × 540`. Các lớp gỗ, đĩa, tách, hơi nước, ca và bánh được dựng bằng SVG. Script tính trực tiếp từ `timeTicks`, vì vậy có thể tua tới bất kỳ mốc nào. Đổi tên quán và dòng chữ chốt trong `index.html`. Quy trình chụp lại nằm trong [hướng dẫn preview](https://github.com/2noScript/sframe/blob/main/skills/sframe-comp/references/template-previews.md).

## 1. One line
A cafe ad looking straight down at a wooden tabletop: a steel pitcher pours milk into a cappuccino cup, the foam draws itself into a heart then spreads into a fern leaf (rosetta), after which the cup shifts up and a croissant on a paper liner slides into the corner, with a text strip at the bottom closing on the opening hours. Viewers stop because watching the "making of" is satisfying: the milk art takes shape before their eyes.

## 2. Fits which content
- Cafes, bakeries, bubble-tea shops, brunch spots: one hero item + one side item.
- A short message about freshness/craft + 1 practical piece of info (opening hours, address, a morning offer).
- Any "process of finishing something beautiful" seen from above: pouring sauce, sprinkling toppings, plating.
- Not a fit: content with lots of numbers, lists of many dishes, or a pushy discount tone.
- Not a fit: content that needs characters or faces.

## 3. Content slots
Examples only show the slot format; do not copy the examples into the video.
| Slot | Required | Limit | Example (neutral) |
|---|---|---|---|
| ten_quan | yes | ≤ 14 chars, capitalized words | <Shop Name> |
| dong_phu | yes | 2 uppercase phrases separated by "·" | COFFEE · PASTRY |
| mon_chinh | yes | a drink/dish seen from above, with an art design that completes gradually | a cappuccino cup |
| hinh_ve_1 | yes | a simple shape that appears first | a heart |
| hinh_ve_2 | yes | a detailed shape that replaces/completes it later | a fern leaf (rosetta) |
| mon_kem | yes | 1 item set on a paper liner | croissant |
| cau_chot | yes | ≤ 22 chars | Poured by hand |
| thong_tin | yes | ≤ 14 chars, uppercase | OPEN FROM 6:30 |

## 4. Visual style
- Semi-realistic vector illustration: soft gradient fills, soft drop shadows, no black outlines.
- Tabletop: vertical wooden planks each ~10% of the frame wide, alternating tones `#A8784C`, `#B98A5A`, `#9C6A48`, `#B07B62` (some planks lean toward reddish wood), thin wood grain 10% darker, a few elliptical knots; the gaps between planks are dark `#6E4A30`.
- Lighting: a diagonal beam from the top-left corner (a warm white streak at ~15% opacity); the bottom-right corner ~10% darker.
- Cup + saucer: cream white `#F6EEDC`, thin gold rim `#D9A93E` (1 ring on the cup mouth, 2 rings on the saucer); soft shadow falling down-right; the cup handle on the right.
- Coffee: espresso brown `#5A3420` at the edge → crema `#9A6038` in the middle, with faint lighter swirl patterns.
- Milk foam: cream white `#F8F0E2`, the edge has a light brown shadow; the rosetta has 10–14 stacked V-shaped ripples, with a "pull-through" line running down the middle.
- Pitcher: gray steel `#B9C1CA` with light `#EEF2F5` and dark `#7F8893` bands, the spout showing white milk inside.
- Dark brown coffee beans `#3E2416` scattered in 2 clusters (top-right, bottom-left); tiny golden-brown crumbs.
- Steam: 2–3 faint white wisps (opacity 0.2–0.35) curling up from the cup.
- Text: bold warm curved serif capitals (`'Playfair Display'` 700) in dark brown `#2E1A12`; the sub-line is uppercase sans with 0.3em letter-spacing (Montserrat 600) in orange-brown `#8A5A2B`.
- Name plate: a card with 12px rounded corners in cream `#FBF3E2`, soft drop shadow.
- Closing strip: a rounded card in chocolate brown `#3A2116` with a thin gold border `#C9A04A`, cream serif text + a small gold `#D9A93E` line.

## 5. Layout
| Zone (from top) | Span | Content |
|---|---|---|
| 8–17% | name plate | card ~57% wide, centered |
| 23–27% | coffee beans | cluster of 3 beans at x ~85% |
| 27–72% | cup + saucer | saucer diameter ~78% of the width, centered (48%, 50%); after 5.5s the center moves up to (42%, 43%) |
| 30–45% | pitcher | enters from the top-right corner, tilted ~40°, the spout aimed into the cup |
| 60–80% | croissant | paper liner tilted ~-10°, x 52–94% (end scene) |
| 78–88% | coffee beans | cluster of 4–5 beans bottom-left |
| 83–92% | closing strip | ~80% wide, centered |
Left/right margins 6%.

## 6. Timeline
| Second | What happens | Motion |
|---|---|---|
| 0.0 | Wooden table, name plate, a cup of coffee full of crema with steam; the pitcher is gliding in from the top-right edge | first frame already has the name + the hero object |
| 0.0–0.6 | The pitcher slides in, tilts, starts pouring a thin stream of milk | ease-out 500ms |
| 0.6–1.8 | A white dot appears at the center, growing into a round disc (diameter up to ~35% of the cup's interior); the pitcher moves lower | radius grows with ease-out |
| 1.8–2.5 | The pitcher drags through the white disc downward: the round disc turns into a heart | the heart's top gradually dips, the bottom gradually sharpens, 600ms |
| 2.5–3.0 | The heart is complete, the pitcher lifts and returns to the upper position | |
| 3.0–4.8 | Pouring layer 2: wiggling V ripples appear from bottom to top, pushing outward into a rosetta leaf, covering the heart; the pitcher gradually moves up | each new ripple ~0.12s, spreading with ease-out |
| 4.8–5.3 | Final pull-through: the pitcher drags 1 straight line down the middle of the leaf, creating the leaf spine and splitting the top into 2 lobes | 400ms |
| 5.3–5.7 | The pitcher withdraws out of frame to the top-right; the cup + saucer shift up-left and grow ~5% | 500ms ease-in-out |
| 5.5–6.0 | The croissant on its paper liner slides in from the right edge, stopping in the bottom-right corner, rotating slightly as it stops | slide 400ms ease-out, slight overshoot |
| 6.0–6.4 | The closing strip slides up from the bottom | slide up 20px + faded→solid, 350ms |
| 6.4–8.0 | End frame: steam rises, the cup and croissant rotate very slowly (~2° overall) | |

## 7. Motion rules
- A slow, steady rhythm: every ~0.6s the milk art visibly changes; nothing jerks or bounces hard.
- Steam always rises, curling and fading on a ~2s cycle, including the end frame.
- The milk art only grows, never disappears; shape 2 grows over shape 1.
- The coffee surface has swirl patterns drifting very slowly.
- The camera looks straight down and is static; there is only one layout shift at 5.3s (cup up, side item in).
- Easing: soft ease-out 300–600ms for things entering; the milk art grows with pour progress, no easing.

## 8. How to build in code
- Cup, saucer, pitcher, croissant, coffee beans, name plate: SVG with `radialGradient`/`linearGradient` + shadows as a brown `radialGradient` ellipse at alpha 0.25 offset down-right (do not use `filter: drop-shadow`/`feGaussianBlur` on moving objects, AUTHORING §10.8).
- The milk art is drawn on canvas2d clipped to the circle of the cup interior (`ctx.clip()`):
  - round disc: `arc` with radius r(t).
  - heart: interpolate between a circle and the parametric heart curve `x=16sin³θ, y=13cosθ−5cos2θ−2cos3θ−cos4θ` by progress.
  - rosetta: draw N ripples, ripple i is a V-shaped curve `y = y_i + a·|x|^1.3`, width decreasing toward the top; each ripple is a white band with a light brown edge (drawn twice: brown 6px thick then white 4px thick). Ripple i appears when progress > i/N; add a small horizontal sine wobble to look like a hand pour.
  - pull-through line: a thin light brown straight stroke down the middle, extending with progress.
- Crema: radial-gradient + 2–3 swirl patterns as curved paths at opacity 0.15, rotating slowly.
- Wood grain: each plank is a `rect` + 20–30 thin horizontal curves offset by a seeded sine; knots are concentric ellipses.
- Steam: each wisp is 3 stacked white curved paths (24px wide alpha 0.06 / 12px alpha 0.12 / 5px alpha 0.2) for a soft edge without blur, phase-shifted on a sine of t, opacity oscillating.
- Milk stream: a thin white line from the spout to the coffee surface.

## 9. Sound (suggested)
Light morning acoustic/lo-fi jazz music (guitar, piano). The gurgle of pouring milk from 0.6s to 5.3s, fading at the pull-through; a soft porcelain clink when the cup shifts (5.3s); a paper rustle when the croissant slides in (5.5s); a shop door-bell "ding" when the closing strip appears (6.0s). No narration; if added, a warm unhurried voice reads the closing line at 6.0s.

## 10. When content runs longer than 8 seconds
Keep the wooden tabletop, name plate and lighting throughout. Each item is a 5–7s "process of finishing" scene seen from above (pouring a latte, drizzling sauce on a cake, dusting powdered sugar). Transition: slide the whole tabletop left like pushing a tray, the new item sliding in from the right (500ms). The closing strip only shows in the last scene; side items can accumulate gradually in the corners of the table.

## 11. Don't
- Don't use real photos or a 3/4 angle; always look straight down, semi-realistic vector.
- Don't show the milk art complete at once; it must grow gradually with the pour.
- Don't use cool colors or neon; the palette is only wood, cream, brown, gold and steel.
- Don't add black outlines in a cartoon style.
- Don't let the closing text appear before the art is finished.

## 12. Self-check
- Does the 0.0s frame have the name plate, a cup of coffee on the wooden table and the pitcher entering?
- At 2.5s is there a complete white heart in the cup?
- At 5.0s is there a rosetta leaf with many V ripples and a spine in the middle?
- Is steam rising in every frame?
- Does the end frame have the cup shifted up, the croissant on its paper liner in the bottom-right and a brown gold-bordered closing strip?
- Are coffee beans scattered in 2 diagonal corners?

### Nhịp phát trong Library

Comp mẫu dài 6 giây. Các mốc dựng trong hướng dẫn trên dùng kịch bản gốc 8 giây. Khi đối chiếu bản Library, nhân những mốc đó với 0,75. Khung ảnh đại diện lấy tại 3,8 giây (frame 114 tại 30 fps).

### Lớp đồ họa của preview

Canvas 2D vẽ thớ gỗ và vệt nắng bàn. [Mã lớp đồ họa](preview/graphics.js)

## 13. AI Style & Reproduction Spec
### Visual Style & Art Direction
- **Aesthetic**: Warm overhead flat-lay cafe photography rendered in Canvas2D + SVG — rich walnut wood grain, morning window sunlight streak, ceramic latte cup, and flaky pastry.
- **Lighting & Texture**: Diagonal warm window light across wood grain, soft cup drop shadow, translucent rising steam wisps, and glossy crema-white microfoam ripples.
- **Typography**: Editorial serif (`Playfair Display`) with thin gold border accents for cafe nameplate and closing menu strip.

### Color Palette
- Wood & sunlight: `#6E472B` / `#4A2E1A` (oak/walnut grain), `#FFF0C8` (warm sun streak)
- Latte & foam: `#B57C4A` (crema), `#FBF7F0` (steamed milk foam), `#EAE3D7` (ceramic cup)
- Accents: `#C99E3F` (gold trim), `#2B1D14` (espresso beans & text)

### Layer & Composition Rules
- **Background**: Canvas2D (`960×540` 16:9; `1080×1920` 9:16) rendering wood planks, diagonal sunlight, and scattered coffee beans.
- **Midground**: Overhead ceramic cup with live procedural milk-foam pouring (heart → rosetta leaf) and sliding pastry on parchment liner.
- **Foreground**: Rising SVG/Canvas steam, top cafe nameplate, and bottom gold-bordered closing strip.

### Motion & Timing Grammar
- **Latte art pour**: Pitcher tilts in, pours white foam heart (`~2.5s`), then pulls through into a multi-ripple rosetta (`~5.0s`); steam rises continuously.
- **Plating shift**: Cup shifts slightly to make room as pastry slides in for the final composition.
- **Deterministic contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`.

### Customizable Slots & Invariants
- **Replaceable**: `ten_quan`, `hinh_ve_bot` (foam motif), `mon_kem` (side pastry), and closing menu/CTA.
- **Invariants**: Keep strict 90° top-down flat-lay perspective, warm wood grain with diagonal morning sun, live-drawn milk foam, and continuous steam.
