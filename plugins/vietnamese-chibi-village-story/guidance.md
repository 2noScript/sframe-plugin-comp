---
id: "289"
title: Vietnamese chibi village story
category: viet-nam
genre: "animated Vietnamese village dialogue / short folk story"
technique: [three, canvas2d, dom]
difficulty: 4
duration_s: 60
narration: true
name_vi: "Truyện chibi làng quê Việt Nam"
description: "Sân khấu diorama 3D có phối cảnh cùng nhân vật chibi cắt giấy viền kem trước chợ làng và bến sông; đối thoại nhanh, mưa đêm, đèn sáng và phụ đề Việt."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 289 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 289 · Truyện chibi làng quê Việt Nam

[Chuẩn tạo Comp của SFrame](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/SKILL.md) · [Hợp đồng Comp](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-clips.md)

## Nhận diện mẫu

Nhân vật nhỏ, đầu vuông bo tròn, thân ngắn, mắt và miệng thay đổi nhanh theo lời thoại. Mỗi nhân vật có **viền giấy trắng dày** và một nét viền nâu đậm phía trong, như hình cắt dán đặt trước sân khấu làng quê có phối cảnh. Mái ngói, quầy chợ, núi, cây, lối đất và mặt sông tạo nhiều lớp độ sâu. Lời kể và đối thoại được chia thành những cảnh ngắn; phụ đề trắng đậm có viền đen ở đáy khung. Cảnh ngày dùng nắng vàng và xanh lá, bão dùng lam xám, đêm dùng xanh chàm và một nguồn sáng vàng làm điểm nhìn.

Mẫu được phân tích từ video tham chiếu **1080 × 1920, 30 fps, 178,497 giây, có audio** do người dùng cung cấp. Phân tích hình dựa trên các mốc 6 giây trên toàn video và các cut được dò ở độ nhạy 0,32; vì vậy bảng dưới đây mô tả **nhịp và thủ pháp**, không phải lời thoại gốc hay bản chép lại từng frame. Preview và Comp ví dụ kể câu chuyện mới “Chiếc đèn qua sông”, không nhúng ảnh hay video nguồn.

MP4 chỉ ghi H.264/AAC và encoder `Lavf58.45.100`; nó không cho biết ứng dụng hay thư viện đã dựng các cảnh. Qua các khung 1–5 giây có thể quan sát nhân vật giống sprite cắt giấy đặt trước bối cảnh có phối cảnh, với các cú cắt và thay cỡ khung liên tiếp. Không gán nguồn gốc này cho Three.js, Unity, Blender hoặc bất kỳ thư viện cụ thể nào khi chưa có project gốc.

![Khung mẫu 289](thumb.webp)

| Mốc quan sát trong video tham chiếu | Dấu hiệu phong cách và chuyển động |
| --- | --- |
| 0–24 giây | Chợ làng nắng ấm, nhà mái ngói và quầy hàng có chiều sâu. Cắt giữa toàn cảnh và cận cảnh nhân vật; biển hiệu và đạo cụ là điểm neo để người xem hiểu bối cảnh. |
| 24–42 giây | Chuyển sang bến sông, mưa đêm rồi quay lại chợ. Sự đối lập sáng/tối làm nhịp câu chuyện nổi rõ. |
| 42–84 giây | Xen cảnh sông, nhân vật và nội thất; cận cảnh gương mặt hoặc vật được dùng đúng lúc lời thoại nhắc tới. |
| 84–138 giây | Sông đêm chiếm phần lớn khung; nước gợn, thuyền dao động, nhân vật lên xuống theo thuyền. Từ toàn cảnh cắt sang tay/chèo và những điểm sáng nhỏ. |
| 138–178 giây | Trở về ánh sáng ban ngày và chợ làng. Lặp lại địa điểm cũ để khép câu chuyện; nét mặt và sự sắp xếp nhân vật cho thấy kết quả. |

## Nội dung có thể thay

| Slot | Bắt buộc | Quy tắc |
| --- | --- | --- |
| `dia_diem` | Có | Một làng quê có ít nhất hai không gian khác nhau, ví dụ chợ và bến sông. Dấu hiệu kiến trúc cần lặp lại khi quay về. |
| `nhan_vat` | Có | 2–4 nhân vật, mỗi người có dáng đầu, màu áo, đạo cụ và vai trò thoại riêng; giữ thiết kế nhất quán qua tất cả cảnh. |
| `vat_dan_truyen` | Có | Một đạo cụ dẫn chuyện có hình dạng nhận ra được ở toàn cảnh lẫn cận cảnh, ví dụ đèn, thư, giỏ. |
| `bien_co` | Có | Một thay đổi nhìn thấy được, ví dụ mưa lớn, lạc đường hoặc thuyền trôi; đừng chỉ kể bằng phụ đề. |
| `ket` | Có | Đưa người xem trở về một mốc hình quen thuộc, nhưng thay đổi nét mặt, ánh sáng hoặc vị trí đạo cụ. |
| `thoai` | Có nếu phim có tiếng | Gán câu, người nói, thời điểm bắt đầu, thời lượng và profile giọng. Mỗi câu phải khớp miệng và phụ đề. |
| `phu_de` | Có nếu có thoại | Chỉ hiện câu đang nói; giữ trong vùng an toàn phía dưới và tránh che vật dẫn chuyện. |

## Thiết kế hình

| Lớp | Cách dựng |
| --- | --- |
| Trời | Gradient xanh phấn → kem lúc ban ngày; tím cam lúc hoàng hôn; lam chàm lúc đêm. Mây và mặt trời/trăng di chuyển rất chậm so với nhân vật. |
| Núi và cây xa | Dạng khối đơn giản, bớt bão hòa, ít nét. Tịnh tiến khi camera đi ngang để tạo parallax. |
| Kiến trúc giữa | Nhà vàng đất, mái ngói đỏ, cửa gỗ, biển chợ; đặt các cạnh chéo của mái và lối đi hướng về điểm tụ. Bóng mái và cửa cho thấy chiều sâu. |
| Sàn và nước gần | Đường gạch/đất nhỏ dần về xa. Mặt sông có nhiều vệt phản sáng trôi chậm; thuyền nhấp nhô và trượt ngang, nhân vật trên thuyền phải cùng dao động. |
| Nhân vật | Tỉ lệ đầu/thân khoảng 1:1; ngoài cùng là viền trắng kem, trong là nét nâu sẫm. Mắt, lông mày, miệng là các bộ phận đổi được. Nét mặt phải theo cú pháp câu và tình huống. |
| Đạo cụ | Có màu nổi bật và bóng/viền riêng, luôn ở cùng tọa độ tương đối so với tay hoặc thuyền khi vật được mang theo. |
| Không khí | Hạt bụi trong nắng, mưa xiên khi bão, đom đóm hoặc phản chiếu khi đêm. Vị trí hạt phải là hàm của `timeTicks`, không cộng dồn theo frame. |
| Phụ đề | Trắng, đậm, viền đen/nâu, một hoặc hai dòng; ưu tiên đáy khung nhưng kiểm tra không che mặt và hành động. |

Màu khởi đầu gợi ý: nền trời `#9ecff0`, nắng `#fff0bd`, cây `#8dc36b`, đất `#d9b181`, mái `#a94f34`, viền nhân vật `#fdf2df`, đêm `#0a153b`, nước đêm `#283f64`, đèn `#ffe4a6`. Đây là palette của mẫu, không phải mã màu bắt buộc cho mọi câu chuyện.

### Từ điển biểu cảm Chibi (`makeChibiTexture`)

Mỗi nhân vật phải có ít nhất bộ 8 biểu cảm rõ nét để đổi theo nhịp thoại và phản ứng (`quá Siêu` style), kết hợp lông mày, mắt, miệng, má hồng, giọt mồ hôi và icon cảm xúc bật ra quanh đầu:

| Biểu cảm (`expr`) | Lông mày | Mắt | Miệng | Chi tiết & icon bật quanh đầu |
| --- | --- | --- | --- | --- |
| `happy` | Cong nhẹ hướng lên | Mắt cười hình vòng cung (`^ ^`) | Miệng chữ D mở cười tươi | Má hồng tròn, sao lấp lánh (`✦`) nhỏ hai bên |
| `shock` | Nhướn cao dựng đứng | Tròng trắng mở to, đồng tử chấm nhỏ | Miệng chữ O rộng | Vạch tia giật mình + dấu `!?` đỏ/vàng bật góc trên |
| `panic` | Xếch chéo lên giữa (chữ bát `八`) | Tròng trắng rung, mắt lệch nhẹ | Miệng lượn sóng hé to | Giọt mồ hôi lớn bên thái dương + 3 vạch stress |
| `smug` | Một bên nhướn cao, một bên hạ | Mắt híp nửa mí nhìn xéo | Miệng nhếch cười lệch một bên | Ánh sáng lóe (`✦`) ở khóe mắt / kính |
| `annoyed` | Nhíu chặt hình chữ V gắt | Mắt dẹt nửa mí hoặc nhắm chéo `> <` | Miệng bĩu ngang hoặc ngoác nhăn | Cụm vạch gân tức (`💢` / 4 nét góc) trên đầu |
| `scheming` | Lông mày nhíu sát, xếch sâu | Mắt liếc sắc, con ngươi thu nhỏ | Miệng cười gian răng cưa/nhếch | Bóng râm nhẹ nửa trên trán + tia lóe nhỏ |
| `blush` | Cong mềm xuôi xuống | Mắt long lanh có điểm sáng trắng | Miệng chữ w / mím ngại ngùng | Má hồng đậm có gạch chéo (`///`) + tim/sao nhỏ |
| `speaking` | Nhướn lên hạ xuống theo nhịp nhấn âm tiết | Mắt mở tròn có điểm sáng, chớp nhẹ hoặc híp theo nhịp | Chu kỳ 4 dáng miệng (`closed` → `half-open` → `wide-open` → `cheeky grin`) ở nhịp 6–10 Hz | Đồng bộ tuyệt đối theo `timeTicks`, kèm nhún đầu nhẹ và độ trễ phản ứng 0,25–0,4 giây ở người nghe |

- **Diễn xuất khuôn mặt khi nói (`speaking` lip-sync + brow/eye acting)**: Khi nhân vật đang thoại, không giữ nguyên một texture tĩnh; xoay vòng 4 trạng thái miệng (`closed`, `half-open`, `wide-open`, `cheeky grin`) theo nhịp âm tiết tất định `6–10 Hz` từ `timeTicks`, kết hợp nhướn lông mày, híp mắt/chớp mắt nhẹ và nhún thân/đầu theo câu. Nhân vật đang nghe phản ứng chậm hơn người nói khoảng `0,25–0,4` giây (`blush`, `shock`, `smug`, `annoyed`...).
- **Diễn xuất tay chân (`pose` vocabulary)**: Vẽ tay, bàn tay và dáng chân trong cả 3 lớp (`rim`, `border`, `art`) để viền giấy kem `#fdf2df` ôm trọn cử chỉ. Các dáng chuẩn gồm: `idle` (thả lỏng), `point` (giơ tay chỉ/diễn giải khi nói), `handsUp` (giơ hai tay + co chân khi `shock`/`panic`), `hips` (chống nạnh khi `smug`/`annoyed`), `think` (đưa tay lên cằm khi `scheming`/`blush`), và `wave` (vẫy tay + đá chân vui khi `happy`/chào hỏi).

- **Icon cảm xúc bật ra (`pop-out icons`)**: vẽ trực tiếp trên lớp sprite/card quanh đầu nhân vật ở đúng nhịp phản ứng (`!?`, giọt mồ hôi xanh nhạt, vạch stress/gân, sao lấp lánh `✦`), có viền kem `#fdf2df` hoặc viền nâu `#3b2a26` để tách khỏi nền 3D.

### Ngữ pháp Camera 3D (`PerspectiveCamera`, phong cách `quá Siêu`)

Toàn bộ chuyển động camera tính trực tiếp từ `timeTicks` (không cộng dồn trạng thái), kết hợp thay cỡ khung nhanh để tạo nhịp hài/kịch tính:

| Góc máy | Thông số 3D gợi ý | Khi nào dùng |
| --- | --- | --- |
| Toàn cảnh góc cao (`high-angle wide`) | `y = 2.6–3.4`, `z = 4.8–5.8`, `lookAt` xuống trung tâm sân khấu | Mở cảnh, giới thiệu bối cảnh làng/chợ/sông và vị trí các nhân vật |
| Nghiêng máy (`Dutch tilt`) | `camera.rotation.z` nghiêng `±4°` đến `±10°` (`±0.07–0.175 rad`) | Nhịp hài hước, đối đáp gắt, nghi ngờ hoặc cảnh bão/biến cố |
| Đẩy cận mặt (`fast punch-in`) | Ease nhanh (0,2–0,35 giây) tới `z = 1.8–2.5`, `fov = 34–38`, `lookAt` ngang tầm mắt nhân vật | Câu đinh (punchline), biểu cảm `shock`, `smug`, `scheming`, `blush` |
| Góc thấp phản ứng (`low-angle tilt`) | `y = 0.75–1.05`, `lookAt` ngước lên đầu nhân vật (`y = 1.25–1.45`) | Nhân vật ra oai (`smug`), hoảng hốt hoặc kêu gọi giữa đêm |
| Rung nhẹ khi sốc (`shock micro-shake`) | Cộng nhiễu sin tần số cao biên độ nhỏ (`±0.025–0.045` theo `sin(s * 43)` / `cos(s * 57)`) | Khoảnh khắc giật mình, gió bão ập tới, mất đèn |

## Cấu trúc chuyển động

| Nhịp | Hành động cần vẽ | Kiểm tra khi tua |
| --- | --- | --- |
| Mở cảnh 0–1 giây | Địa điểm, nhân vật và đạo cụ đã hiện; camera trôi nhẹ để khung không đứng im. | Frame 0 nhận ra bối cảnh và điểm nhìn. |
| Đối thoại 1–3 giây | Người nói mở miệng theo nhịp, lông mày đổi; người nghe phản ứng sau một nhịp ngắn. | Tua đến giữa câu cho ra đúng người nói, không đổi nét mặt ngẫu nhiên. |
| Đổi cảnh | Cắt theo hành động hoặc nguồn sáng. Giữ đạo cụ/ánh nhìn liên tục; nếu dùng màn tối, chỉ dài khoảng 0,1–0,2 giây. | Hai frame kề cut không thành màn đen kéo dài. |
| Bến sông | Thuyền, người và đạo cụ dao động **cùng một hệ tọa độ**; nước và nền trôi với tốc độ khác nhau. | Seek trực tiếp và seek lui phải trả cùng một vị trí vật. |
| Mưa/đêm | Mưa xiên nhiều lớp, ánh đèn tách nhân vật khỏi nền tối; tránh phủ mưa đều lên mọi lớp. | Ở mốc đêm vẫn đọc được nhân vật và phụ đề. |
| Kết | Quay về bối cảnh đầu, thay đổi vị trí đạo cụ và biểu cảm; giữ vài nhịp để đọc thông điệp. | Frame cuối có kết quả rõ, không cắt mất câu thoại. |

Với phim **1 phút**, chia khoảng mười cảnh 5–7 giây. Trong mỗi cảnh có ít nhất một hành động nhân vật, một chuyển động camera hoặc môi trường và một bước tiến câu chuyện. Nhịp cắt của video tham chiếu nhanh hơn ở đoạn đối thoại; có thể chia cảnh thành hai cỡ khung trong cùng một Comp khi nội dung yêu cầu. Đừng kéo một hình tĩnh thành 6 giây chỉ bằng pan và caption.

## Khung hình

- **9:16:** dựng trực tiếp 1080 × 1920 hoặc tỉ lệ tương đương. Đặt mặt, đạo cụ và hành động chính trong 60% chiều ngang giữa. Dùng toàn chiều cao cho trời, biển hiệu, thân người, mặt sông và phụ đề. Không thêm viền đen.
- Canvas 2D của Comp 9:16 phải có bộ đệm nội tại 1080 × 1920 khi xuất Full HD. Không vẽ vào 540 × 960 rồi phóng CSS lên gấp đôi: nét nhân vật và chi tiết mái, nước sẽ bị làm mềm trước khi mã hóa video.
- **16:9 Library preview:** dựng lại bố cục 960 × 540: nhân vật ở khoảng 40% và 60% chiều ngang, bối cảnh trải sang hai bên. Không giãn ảnh dọc thành ngang. Preview 6 giây chuyển từ chợ nắng sang sông mưa, đủ để thấy hai trạng thái ánh sáng.
- Giữ vùng phụ đề ngoài mặt nhân vật và đạo cụ. Kiểm tra ở kích thước Library, không chỉ ở canvas lớn.

## Âm thanh

Comp có thể chứa nhiều `<audio>` cue. Cho mỗi câu thoại một file và một cue với `id`, `data-start`, `data-duration`. Có thể dùng các profile TTS khác nhau cho từng nhân vật, nhưng giọng của người dùng phải nằm trong **project riêng**, không đóng gói vào plugin công khai. Foley có thể gồm tiếng bước chân, nước, gió, mưa, tiếng chợ; ambience đổi theo địa điểm. Video nằm trong Comp chỉ dùng hình và phải `muted` theo [quy tắc media](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-clips.md#place-media). Bản preview của plugin không dùng profile giọng riêng của người dùng.

## Công nghệ và file

`technique: [three, canvas2d, dom]` là kiến trúc chính thức của mẫu:
- **Three.js + `paperkit-3d`**: dựng sân khấu diorama 3D thật với `PerspectiveCamera` (có nghiêng máy Dutch tilt, pan, dolly punch-in), mặt đất/sàn gỗ hoặc mặt sông kéo sâu theo trục Z, kiến trúc làng quê 3D (quầy chợ, mái ngói, nhà gỗ, thuyền, đồi giấy gập `makeCard`), tia nắng xiên và đổ bóng mềm (`PCFSoftShadowMap`).
- **Canvas 2D (`THREE.CanvasTexture`)**: vẽ hệ thống sprite nhân vật chibi cắt giấy dạng standee đặt trên các lớp Z khác nhau — đầu vuông bo tròn, viền giấy kem `#fdf2df` dày bên ngoài và nét nâu đậm `#3b2a26` bên trong, đổi tư thế và biểu cảm nhanh theo nhịp thoại 1,5–3 giây.
- **DOM**: hiển thị phụ đề tiếng Việt trắng đậm viền đen ở đáy khung hình, đồng bộ tuyệt đối theo `timeTicks`.

- [Preview 6 giây](preview/index.html) · [CSS](preview/style.css) · [chuyển động](preview/animation.js)
- [Comp ví dụ 60 giây](sample/index.html) · [CSS](sample/style.css) · [chuyển động](sample/animation.js)
- Mỗi `renderFrame({ state, timeTicks, params })` tính toàn bộ hình từ tick nguồn. Không dùng `requestAnimationFrame`, timer, `play()` hoặc random không seed. Dấu cắt, caption và nét mặt phải đúng khi tua bất kỳ.
- `index.html`, `style.css`, `animation.js` và media của một Comp nằm trong đúng một package. Đổi canvas, nhân vật, thoại và thời lượng theo yêu cầu của phim mới; đừng chỉ thay câu chữ trên bản mẫu.

## Nghiệm thu

1. `sframe fingerprint <package>` rồi `sframe validate-comp <package> --json`.
2. Chụp các mốc đầu, trước/sau mỗi cut, ở giữa lời thoại, bão và frame cuối bằng `sframe snapshot` qua worker; kiểm tra thêm cùng mốc trong WebView.
3. So sánh A → B → A cho vài tick ở chợ, thuyền và mưa; yêu cầu pixel ổn định.
4. Nghe từng cue, kiểm tra sai người nói, âm thanh trễ hoặc kéo qua cut. Phụ đề phải đổi cùng câu.
5. Xem ở đúng tỉ lệ 9:16 và 16:9. Nếu nền, nhân vật hoặc font không giống giữa Preview và worker, sửa và chụp lại trước khi sử dụng template.
