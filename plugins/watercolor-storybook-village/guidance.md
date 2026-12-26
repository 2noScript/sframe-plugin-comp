---
id: "253"
title: Watercolor Storybook Village
name_vi: Ngôi làng cổ tích màu nước
category: multi-style
genre: "illustrated storybook"
technique: [svg, dom, gsap]
difficulty: 3
duration_s: 6
narration: optional
description: "Làng đồi trên giấy kem, nét màu nước, nhân vật cử động theo nhịp và nốt nhạc dẫn từ toàn cảnh đến phiên chợ."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 253 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 253 · Ngôi làng cổ tích màu nước

Dùng cho đoạn mở đầu truyện thiếu nhi, giới thiệu một địa điểm, hoặc kể về thế giới trong đó cây cối, đồ vật và con vật có tính cách. Minh họa 2D trên nền giấy kem, với từng mảng màu nước có độ đậm khác nhau, nét bút chì tả chất liệu và chuyển động ít biên độ. Hướng dẫn dùng ngôi làng bên dòng nước, cú con và nhạc công làm ví dụ.

## Phân tích video tham chiếu từ 0 đến 18 giây

| Mốc | Chi tiết nhìn thấy | Cách chuyển thành quy tắc dựng |
| --- | --- | --- |
| 00:00–00:06,07 | Toàn cảnh làng núi trên nền giấy kem. Thác sáng chia hai sườn xanh lam và ô-liu. Mái nhà đất nung và mặt trời cam là điểm ấm. Chim nhỏ bay qua. Khuông nhạc uốn theo sườn đồi. | Mở bằng một khung rộng có một đường dẫn rõ từ chân đồi lên đỉnh. Giữ ba lớp cảnh và đẩy camera vào rất chậm. Đặt họa tiết sau khi bóng dáng nhà, cây và dòng nước đã đọc được. |
| 00:06,07–00:15,13 | Cắt gần vào thác có mắt, chuông và gà trống. Chuông lắc quanh điểm treo, mắt và miệng đổi nét. Hậu cảnh và nhóm nhân vật trượt ngang khác tốc độ. Nốt nhạc bay lên từ vùng hành động. | Đặt một nhân vật chính và tối đa hai điểm phản ứng. Dùng chuyển động riêng cho từng điểm. Cho camera trôi ngang để lần lượt chuyển sự chú ý giữa các chủ thể thay vì cho mọi bộ phận di chuyển đồng thời. |
| 00:15,13–00:18 | Cắt sang quảng trường. Nhà cao đóng khung hai bên, dây cờ phía trên, sạp vải sọc phía sau. Nhạc công, người lớn và trẻ em tạo ba độ sâu. Nốt nhạc liên kết hình ảnh với hành động. | Mở rộng quy mô ở cú cắt cuối. Giữ một chủ thể dẫn nhịp ở tầm giữa, một hành động đọc được ở tiền cảnh và vài chuyển động nhỏ ở hậu cảnh. |

Ở các khung có phụ đề, chữ sáng viền sẫm nằm thấp và giữ vị trí trong lúc camera trôi. Câu mở dài hiện thành hai dòng. Những đoạn phản ứng dùng câu ngắn để chừa chỗ cho nét mặt. Preview dùng một nền nâu mờ nhỏ sau chữ để tăng độ đọc trên tường sáng. Phần phân tích nhịp dựa trên khung hình, mốc cắt và phụ đề hiện trên video.

## Đầu vào và bố cục

| Thành phần | Cần xác định trước khi dựng |
| --- | --- |
| Địa điểm | Tên nơi chốn, một đường dẫn qua cảnh như dòng suối hoặc con đường, một dấu mốc trên đường chân trời. |
| Nhân vật | Một chủ thể chính, một đồ vật phản ứng được, một cử chỉ dễ đọc qua bóng dáng. Chọn điểm xoay ở cổ, vai hoặc bản lề theo cơ thể. |
| Cảnh đông người | Một người dẫn nhịp, hai chuyển động tiền cảnh có độ trễ khác nhau, phần còn lại tạo nền. |
| Phụ đề và âm thanh | Lời kể từng nhịp, câu ngắn hiện ở 8–10% phía trên mép dưới, tối đa hai dòng. Âm thanh là đầu vào tùy chọn. |

Khung ngang dùng toàn cảnh 16:9 cho thumbnail và preview Library. Nhân vật trọng tâm nằm khoảng 40–67% chiều ngang, cách biên trên ít nhất 8% khi có chuyển động. Đặt chi tiết phụ dọc theo đường dẫn vào chủ thể.

Nếu xuất dọc, bố trí lại theo trục dọc. Đặt tháp ở nửa trên, nhân vật và điểm phát âm ở nửa giữa, đường hoặc phố ở nửa dưới. Dịch món đồ và nốt nhạc về cùng phía để vẫn thấy quan hệ nguyên nhân và phản ứng. Kiểm tra lại vùng phụ đề theo khung đích.

## Lớp hình và bảng màu

| Lớp | Màu gợi ý | Xử lý |
| --- | --- | --- |
| Giấy và trời | `#F6E9D3`, `#C4CFCA`, `#E8B98D` | Mảng rửa sắc loãng, mép cong lệch nhẹ. Hạt sáng nhỏ xen chấm nâu, ổn định khi tua. |
| Núi xa | `#B4BFB9`, `#87A09A` | Màu nhạt, ít chi tiết. Cho lớp này dịch khoảng 38–42% quãng đường của lớp gần khi lia máy. |
| Đồi và cây | `#436771`, `#758660`, `#8B986E` | Nét xước chéo theo nhóm, luống đất và thân lá đọc được ở kích thước thumbnail. |
| Mái, đồ vật và nhân vật | `#AD6B57`, `#D9A658`, `#F0D4A6` | Viền nâu mảnh ở chi tiết cần nét. Dùng màu tối cho mắt, cửa và chân. Tả vật liệu bằng vài nét lặp, như ngói, lông hoặc vải. |
| Dấu hiệu âm thanh | Lam xám, nâu đỏ, vàng đất | Dùng nốt nhạc nhỏ gần nguồn. Trôi lên theo đường cong và giãn khoảng cách dần. |

Chọn một điểm sáng cho mỗi cảnh. Toàn cảnh dùng dòng nước. Cảnh gần dùng mặt cú và chuông đồng. Cảnh chợ dùng cử chỉ của nhạc công và trẻ em. Giữ họa tiết nhỏ hơn nét tạo hình để chữ và mắt vẫn rõ ở Library.

## Chuyển động và cue

- **Cảnh mở.** Đẩy khung vào vài phần trăm trong 1–2 giây. Mỗi lớp phản ứng theo độ sâu. Cho chim qua ở hậu cảnh và để vệt bọt đi xuống liên tục ngay trong cảnh tĩnh.
- **Cảnh gần.** Bắt đầu từ cụm thác và chuông. Lia sang phải để cú nổi lên, với lớp gần dịch khoảng 109 đơn vị trên khung thiết kế rộng 960. Chuông lắc tối đa khoảng 11°, có điểm xoay tại dây treo. Nghiêng đầu, chớp mắt và vỗ cánh ở các nhịp riêng. Giữ một khoảnh khắc đứng yên trước khi chuyển cảnh.
- **Cảnh chợ.** Dùng mái vòm và dây cờ để định hướng lúc cắt. Một cung kéo đàn, một đứa trẻ lắc người và một đứa trẻ nhún chân. Lệch pha các động tác để người xem đọc được từng nhân vật.
- **Khi thêm audio.** Lập cue cho lời kể và phụ đề theo nguồn cuối. Có thể phối nước chảy nhỏ, tiếng chuông ngắn và tiếng vĩ cầm tại các cử chỉ tương ứng. Đặt hồ sơ cue theo quy tắc [media của Comp](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-clips.md#place-media). Bản mẫu hiện dùng phụ đề và nốt nhạc minh họa bằng hình.

## Chọn thư viện

| Lựa chọn | Khi nên dùng trong biến thể của mẫu |
| --- | --- |
| **SVG + DOM + GSAP** | Dùng cho bản mẫu hiện tại. SVG vẽ cảnh, họa tiết và từng bộ phận. DOM giữ phụ đề cố định. Timeline GSAP đang pause điều khiển zoom, lia máy, chuông và độ nghiêng của cú. [GSAP Timeline](https://gsap.com/docs/v3/GSAP/Timeline/) |
| **PaperKit 2D** | Chọn khi cần mép giấy cắt, nếp gấp hoặc chất giấy làm điểm nhận diện. Dùng Canvas 2D với từng lớp minh họa. [Hướng dẫn Papercraft](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/papercraft.md) |
| **PixiJS** | Cân nhắc khi chợ có nhiều sprite, hoạt ảnh lặp hoặc cần atlas. Kiểm tra blend, mask và texture trong worker trước khi dùng cho bản chính thức. [PixiJS Scene Graph](https://pixijs.com/8.x/guides/basics/scene-graph/) |
| **Lottie** | Cân nhắc khi đã có animation vector xuất từ After Effects, chẳng hạn một cụm nhân vật hoặc biểu cảm. Tua theo frame đã xuất. [Bảng thư viện SFrame](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-graphics.md) |

Mẫu dùng [GSAP 3.13.0 từ jsDelivr](https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js), khai báo SRI `sha256-lsAbgfRKMpDitFMvVeLJU0sq3EMnOhnzdWsstB8P0LY=` trong `index.html`. Khi viết biến thể, dùng `sequence.totalTime(timeTicks / ticksPerSecond, true)` để tua timeline đang pause. Áp pose ra đúng lớp SVG trong `renderFrame`. Tọa độ hạt giấy tạo từ seed cố định ở `mount`. Xem [bảng so sánh thư viện và mức kiểm thử worker](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-graphics.md) để chọn cho scene khác.

## Preview 6 giây và các mốc kiểm

Nguồn preview gồm [index.html](preview/index.html), [style.css](preview/style.css) và [animation.js](preview/animation.js). Đổi câu kể trong `SHOTS`, đặt vật liệu trong các helper SVG và đổi nhịp trong timeline GSAP. Ví dụ giữ ba bố cục của video trong một bản mẫu ngắn có nhân vật và hình minh họa riêng.

| Mốc | Hình cần thấy |
| --- | --- |
| 0,50 giây | Làng, đỉnh tháp, dòng thác và mái ngói hiện rõ. Nền xa có độ tương phản thấp hơn tiền cảnh. |
| 1,80 giây | Sang cảnh gần tại cú cắt. Chuông nằm giữa cụm thác và cú con. Phụ đề đổi theo cảnh. |
| 3,80 giây | Khung bìa. Cú con, chuông và nốt nhạc có khoảng thở, mái ngói định vị điểm treo chuông. |
| 4,47 giây | Phiên chợ mở bằng hàng nhà, sạp vải và nhạc công. Chủ thể chính vẫn rõ giữa các nhân vật nền. |
| 5,80 giây | Vĩ đàn, tay và chân của trẻ tạo ba nhịp riêng. Nền và phụ đề giữ vị trí tương đối. |

Tạo Comp bằng `sframe comp init --template 253` sau khi bộ skill của project có mẫu này. Khi mở rộng bản mẫu thành đoạn dài, kéo dài từng nhịp theo cue lời kể và cập nhật cả timestamp lẫn timeline chuyển động trong `animation.js`. Tua trực tiếp tới hai bên điểm cắt và thử A → B → A trước khi xuất.

[Ảnh bìa của mẫu 253](thumb.webp) · [Hợp đồng Comp](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-clips.md)
