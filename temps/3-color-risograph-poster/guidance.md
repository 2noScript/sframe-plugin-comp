---
id: "062"
title: 3-color risograph poster
category: ads
genre: record shop / music event
technique: [svg, canvas2d, webgl-shader, dom]
difficulty: 3
duration_s: 8
narration: false
---

[Use this guide in an SFrame Comp](https://github.com/2noScript/sframe/blob/main/skills/sframe-comp/references/comp-style-guides.md)

## Xem thử mẫu 062 ở 16:9

**Đĩa Bên Hiên** là poster chuyển động dài 8 giây. Máy đĩa, hai loa, bìa đĩa và chữ dùng ba màu mực xanh, cam, vàng trên giấy kem. Khung ngang đặt chữ bên trái, máy đĩa bên phải và giữ chỗ cho kim đĩa, nốt nhạc và phần viền in lệch.

![Ảnh preview 062 tại 7,1 giây](thumb.webp)

| Chi tiết nhận diện | Cách kiểm trong preview |
| --- | --- |
| Ba màu mực | Xanh `#2A7AA8`, cam `#E8603A` và vàng `#F2E030` trên giấy `#F2EDE0`. Màu xanh đen ở đĩa mô phỏng phần mực chồng. |
| Chấm halftone | Dải nền xanh, nền vàng, mặt đĩa và thân máy có chấm tròn. Các vùng chấm có góc và mật độ riêng. Hạt bạc màu rải trên giấy. |
| Lệch bản in | Mép xanh lệch khỏi thân máy cam. Dòng **QUAY LẠI** có lớp cam lệch nhẹ và dòng **ĐĨA THAN** được đóng lên nền vàng nghiêng. |
| Chuyển động | Đĩa trượt lên mâm, kim xoay vào rãnh, đĩa quay trong khi nốt nhạc bay lên. Hai loa co giãn nhẹ theo nhịp. |

| Mốc | Kiểm tra |
| --- | --- |
| 0,2 giây | Tay đang nhấc đĩa khỏi bìa có chữ A. |
| 1,3 giây | Đĩa gần về đúng tâm mâm. Thấy vân rãnh và nhãn tròn. |
| 3,43 giây | Cận cảnh kim đĩa, rãnh và nốt nhạc. |
| 5,8 giây | Cụm chữ và nền vàng hiện ở bên trái khi góc nhìn lùi ra. |
| **7,1 giây** | **Khung Library.** Chữ, ba lớp mực, chấm, loa, máy đĩa và kim đều hiện rõ. |

Các lớp đồ họa và chữ nằm trong [index.html](preview/index.html). [animation.js](preview/animation.js) dựng chấm thành các đường SVG ngay khi nạp, sau đó tính trạng thái quay đĩa, ra chữ và lệch mực theo tick. Mẫu có [style.css](preview/style.css) để giữ nguyên khung 16:9.

## 1. One line
An ad in the style of a risograph-printed poster: three ink colors, red-orange, blue and yellow, overprinted out of register on cream paper, with halftone dots and speckle; a hand pulls a vinyl record out of a sleeve with a big letter, places it on the turntable, the needle drops, music notes fly out, then the camera pulls back to reveal 2 lines with the event name + date and time and the shop name. Viewers stop because of the rough, warm print quality and the spinning record in time with the music.

## 2. Fits which content
- Events with a specific date and time: record releases, music nights, grand openings, workshops.
- Indie shops/brands: vinyl, secondhand books, coffee, craft beer, print shops.
- Products with 1 round/simple signature object to be the "actor" (a record, a cup, a clock, a cake).
- Not a fit: glossy tech brands, or when real photos are needed.
- Not a fit: lots of information (price lists, long lists).

## 3. Content slots
Examples only show the slot format; do not copy the examples into the video.

| Slot | Required | Limit | Example (neutral) |
|---|---|---|---|
| vat_chinh | yes | 1 round object + the sleeve/cover holding it | a vinyl record in its sleeve |
| ky_tu_bia | yes | 1–2 big characters in a yellow circle | <first letter of the shop name> |
| thiet_bi | yes | the machine/base the main object is placed on | orange turntable, yellow tonearm, 2 round speakers |
| dong_1 | yes | ≤ 16 chars, ending with a period | Release night. |
| dong_2 | yes | date + time, ≤ 12 chars, with a period | FRI · 20:00. |
| ten_tiem | yes | ≤ 18 chars, in a blue pill | <shop name> |

## 4. Visual style
- Only 3 ink colors + paper: red-orange `#E8603A`, teal blue `#2A7AA8`, lemon yellow `#F2E030`, cream paper `#F2EDE0`. Where inks overlap they produce secondary colors: orange + blue = blue-black `#2A3A40` (the record face), yellow + orange = orange-yellow `#F0A030`.
- Every color area has halftone: round dots on a tilted grid (orange ~15°, blue ~75°, yellow ~0°), big dots in dark areas, small in light areas; tonal transitions use halftone instead of gradients.
- Misregistration: each color layer is offset from the others by 3–8px (usually blue shifted up-left, orange shifted down-right); the blue outline of a shape peeks out beside the orange area.
- Grain and flecks: tiny white specks where the ink didn't take (ink dropout), small ink specks on the paper, slightly smudged area edges.
- Outlines: no black outlines; outlines are blue or yellow areas.
- Vinyl record: concentric center rings in blue-orange-yellow with a yellow 5-point star on a blue ground; the grooves are thin orange/white rings on blue-black; 1 diagonal white sheen streak.
- Turntable: an orange square box with a yellow round platter rim dotted white, a yellow knob, a yellow tonearm with an orange head.
- Speakers: 2 round concentric orange-yellow-blue speakers in the 2 top corners.
- Hand: a striped blue sleeve arm, a yellow-orange halftone hand, white nails.
- Type: a bold rounded grotesque (`'Montserrat'` 900 or `'Nunito'` 800). `dong_1` is blue with an orange shadow offset 4px down-right; `dong_2` is larger blue on a slightly tilted rectangular yellow patch; the shop name is white text in a blue halftone pill.
- Music notes: yellow-white beamed/single eighth notes, with blue outlines.

## 5. Layout
| Zone (from top) | Span | Content |
|---|---|---|
| 0–15% | speakers | 2 speakers at 0–25% and 75–100% horizontally |
| 5–60% | turntable (opening scene) | orange box ~90% wide, record in the middle |
| 55–100% | record sleeve (opening scene) | orange box at 4–96% horizontally, the yellow ring holding `ky_tu_bia` at 20–80% horizontally |
| 0–100% | close-up (2.5–4s) | record fills the frame, center at 50% |
| 5–60% | turntable (end scene) | shrunk to ~90% of the width |
| 63–70% | dong_1 | centered |
| 73–82% | dong_2 | yellow patch ~78% wide |
| 87–91% | ten_tiem | pill ~50% wide |
Left/right margin 6%.

## 6. Timeline
| Second | What happens | Motion |
|---|---|---|
| 0.0–0.5 | Hook: a hand pulls the vinyl record up out of the sleeve with the big letter; the turntable is empty above | hand pulls up, ease-out |
| 0.5–1.5 | The record lifts to cover the turntable, the hand sets the record down on the platter; the sleeve stays still below | record slides up 25% of the frame in 0.6s |
| 1.5–2.0 | The record is on the platter and starts spinning; the hand withdraws out of the frame | steady spin |
| 2.0–2.5 | The scene slides up: the sleeve slides out the bottom of the frame, the turntable takes the middle | vertical pan ~40% of the frame, ease-in-out 0.5s |
| 2.5–3.0 | Zoom into the record filling the frame; the tonearm swings in, the needle tip touches the groove; 1 thin curve traces the needle's path | zoom 1→1.6, 0.4s ease-out |
| 3.0–4.5 | Close-up of the spinning record; music notes fly out from the needle tip one at a time, up-right | notes pop 150ms every ~0.3s, drift up then fade |
| 4.5–5.0 | Zoom back out to the whole turntable, showing the 2 speakers and the cable; the first letters of `dong_1` are typed out | zoom 1.6→1, 0.5s ease-in-out |
| 5.0–5.5 | `dong_1` complete | text character by character, color misregistration jumps slightly |
| 5.5–6.0 | The yellow patch sweeps across and `dong_2` stamps on top | yellow patch opens left→right 200ms |
| 6.0–6.5 | The shop-name pill pops up | scale 0.8→1, 150ms |
| 6.5–8.0 | End frame: the record spins, notes fly continuously, the speakers pulse lightly, the misregistered ink jitters | speaker scale ±3% to a ~120 BPM beat |

## 7. Motion rules
- All motion follows the beat of the music (suggested 120 BPM = 0.5s/beat): the record set down, the needle touch, the stamped text all land on the beat.
- The record always spins while on the platter (~33 rpm = 0.55 turns/s).
- Live print effect: the misregistration of each color layer shifts lightly by 1–2px every 2–3 frames, the paper grain changes pattern per frame (like stop-motion printing).
- Camera: vertical pan and zoom in/out, using ease-in-out; no hard cuts.
- Text appears by character typing or stamping, no soft fades.

## 8. How to build in code
- Draw each component in SVG but split into 3 layers by ink color (orange, blue, yellow). Each layer renders into its own canvas as a black-and-white mask (ink density 0–1).
- Halftone: ONE WebGL fragment shader pass for all 3 layers (the 3 layer masks drawn into the 3 R/G/B channels of 1 texture at half resolution, re-uploaded only when the image changes — AUTHORING §10.7): each channel rotates the grid by that ink's angle, grid cell 6–8px, round dot radius `r = cellSize·0.55·sqrt(density)`. Do not run a per-cell canvas2d halftone over the whole frame every frame.
- Combine the layers like overprinting: each layer multiplies onto the cream paper: `paper * mix(1, inkColor, coverage)`; shift each layer by its own misregistration offset (3–8px), plus 1px jitter by `floor(t·8)`.
- Ink dropout: multiply coverage by the threshold of 1 prebuilt 256×256 noise texture (instead of computing a `hash`/`sin` function in place — in an earlier trial a full-frame shader computing noise with sin was very slow on a busy machine) to get white specks; shift the texture offset by `floor(t·8)`; add a few random ink specks on the paper. At the end of the fragment add `#include <colorspace_fragment>` if using a `ShaderMaterial` (AUTHORING §10.1).
- Paper: cream `#F2EDE0` + fine fiber noise at opacity 0.05 (read from the existing noise texture).
- Spinning record: rotate the record's SVG group; the diagonal sheen streak stays fixed (does not rotate with it).
- Music notes: SVG paths, flying along a bezier up-right, opacity 1→0 over 1s.
- Text: SVG text; the orange shadow is an offset copy (4px, 4px) on the orange layer; the yellow patch is on the yellow layer.
- Text and music notes should also be drawn into the mask of the matching color layer so they get the same halftone + misregistration.

## 9. Sound (suggested)
Soul/funk or indie music with a clear ~120 BPM beat, a lo-fi feel with vinyl crackle. Paper rustling as the record is pulled at 0.0–0.5s, a "clack" as the record is set down at 1.5s, the needle crackling into the groove at 2.8s and then the music coming in clearer at exactly that moment; a "thud" stamp when the date/time line appears. No narration.

## 10. When content runs longer than 8 seconds
Keep the 3 ink colors, paper, halftone and misregistration throughout. Add close-up scenes: the record sleeve spinning, the artist's name printed on a circle, a crowd of halftone silhouettes, each scene 2s, exactly 4 beats. Transition by zooming into the center of the record and then pulling out into the new scene, or by a vertical pan like the sleeve → turntable scene. The date/time + shop name text block appears only at the end.

## 11. Don't
- Don't add a 4th color beyond orange, blue, yellow (and their overprint colors) on cream paper.
- Don't use smooth gradients or soft drop shadows; every tonal change is halftone.
- Don't align the color layers perfectly; the misregistration must be visible.
- Don't use comic-book black outlines.
- Don't let the record stand still once it is on the turntable.

## 12. Self-check
- Does the 0.0s frame have the hand, the vinyl record and the sleeve with the big letter in a yellow circle?
- Zooming in anywhere, are halftone dots and misaligned color layers visible?
- Are there white ink-dropout specks and cream paper showing through?
- Is there a close-up of the record filling the frame with the needle down and notes flying?
- Does the end frame have `dong_1` with the offset orange shadow, the date/time on a yellow patch, the shop-name pill?
- Is the record spinning and are the speakers pulsing in the end frame?

### Nhịp phát trong Library

Comp mẫu dài 6 giây. Các mốc dựng trong hướng dẫn trên dùng kịch bản gốc 8 giây. Khi đối chiếu bản Library, nhân những mốc đó với 0,75. Khung ảnh đại diện lấy tại 5,3 giây (frame 159 tại 30 fps).

### Lớp đồ họa của preview

Canvas 2D vẽ hạt in và vết sần giấy. Shader thêm lớp chấm halftone lệch góc vào ba dải mực trên giấy. [Mã lớp đồ họa](preview/graphics.js)
