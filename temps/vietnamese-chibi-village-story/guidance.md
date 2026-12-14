---
id: "150"
title: Vietnamese chibi village story
category: viet-nam
genre: animated Vietnamese village dialogue / short folk story
technique: [three, canvas2d, dom]
difficulty: 4
duration_s: 60
narration: true
---

# 150 · Truyện chibi làng quê Việt Nam

[Chuẩn tạo Comp của SFrame](https://github.com/2noScript/sframe/blob/main/skills/sframe-comp/SKILL.md) · [Hợp đồng Comp](https://github.com/2noScript/sframe/blob/main/skills/sframe-comp/references/comp-clips.md)

## Nhận diện mẫu

Nhân vật nhỏ, đầu vuông bo tròn, thân ngắn, mắt và miệng thay đổi nhanh theo lời thoại. Mỗi nhân vật có **viền giấy trắng dày** và một nét viền nâu đậm phía trong, như hình cắt dán đặt trước sân khấu làng quê có phối cảnh. Mái ngói, quầy chợ, núi, cây, lối đất và mặt sông tạo nhiều lớp độ sâu. Lời kể và đối thoại được chia thành những cảnh ngắn; phụ đề trắng đậm có viền đen ở đáy khung. Cảnh ngày dùng nắng vàng và xanh lá, bão dùng lam xám, đêm dùng xanh chàm và một nguồn sáng vàng làm điểm nhìn.

Mẫu được phân tích từ video tham chiếu **1080 × 1920, 30 fps, 178,497 giây, có audio** do người dùng cung cấp. Phân tích hình dựa trên các mốc 6 giây trên toàn video và các cut được dò ở độ nhạy 0,32; vì vậy bảng dưới đây mô tả **nhịp và thủ pháp**, không phải lời thoại gốc hay bản chép lại từng frame. Preview và Comp ví dụ kể câu chuyện mới “Chiếc đèn qua sông”, không nhúng ảnh hay video nguồn.

MP4 chỉ ghi H.264/AAC và encoder `Lavf58.45.100`; nó không cho biết ứng dụng hay thư viện đã dựng các cảnh. Qua các khung 1–5 giây có thể quan sát nhân vật giống sprite cắt giấy đặt trước bối cảnh có phối cảnh, với các cú cắt và thay cỡ khung liên tiếp. Không gán nguồn gốc này cho Three.js, Unity, Blender hoặc bất kỳ thư viện cụ thể nào khi chưa có project gốc.

![Khung mẫu 150](thumb.webp)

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

Comp có thể chứa nhiều `<audio>` cue. Cho mỗi câu thoại một file và một cue với `id`, `data-start`, `data-duration`. Có thể dùng các profile TTS khác nhau cho từng nhân vật, nhưng giọng của người dùng phải nằm trong **project riêng**, không đóng gói vào plugin công khai. Foley có thể gồm tiếng bước chân, nước, gió, mưa, tiếng chợ; ambience đổi theo địa điểm. Video nằm trong Comp chỉ dùng hình và phải `muted` theo [quy tắc media](https://github.com/2noScript/sframe/blob/main/skills/sframe-comp/references/comp-clips.md#place-media). Bản preview của plugin không dùng profile giọng riêng của người dùng.

## Công nghệ và file

`technique: [three, canvas2d, dom]` là kiến trúc chính thức của mẫu:
- **Three.js + `paperkit-3d`**: dựng sân khấu diorama 3D thật với `PerspectiveCamera` (có nghiêng máy Dutch tilt, pan, dolly punch-in), mặt đất/sàn gỗ hoặc mặt sông kéo sâu theo trục Z, kiến trúc làng quê 3D (quầy chợ, mái ngói, nhà gỗ, thuyền, đồi giấy gập `makeCard`), tia nắng xiên và đổ bóng mềm (`PCFSoftShadowMap`).
- **Canvas 2D (`THREE.CanvasTexture`)**: vẽ hệ thống sprite nhân vật chibi cắt giấy dạng standee đặt trên các lớp Z khác nhau — đầu vuông bo tròn, viền giấy kem `#fdf2df` dày bên ngoài và nét nâu đậm `#3b2a26` bên trong, đổi tư thế và biểu cảm nhanh theo nhịp thoại 1,5–3 giây.
- **DOM**: hiển thị phụ đề tiếng Việt trắng đậm viền đen ở đáy khung hình, đồng bộ tuyệt đối theo `timeTicks`.

- [Preview 6 giây](preview/index.html) · [CSS](preview/style.css) · [chuyển động](preview/animation.js)
- [Comp ví dụ 60 giây](sample/index.html) · [CSS](sample/style.css) · [chuyển động](sample/animation.js)
- Mỗi `renderFrame({ timeTicks })` tính toàn bộ hình từ tick nguồn. Không dùng `requestAnimationFrame`, timer, `play()` hoặc random không seed. Dấu cắt, caption và nét mặt phải đúng khi tua bất kỳ.
- `index.html`, `style.css`, `animation.js` và media của một Comp nằm trong đúng một package. Đổi canvas, nhân vật, thoại và thời lượng theo yêu cầu của phim mới; đừng chỉ thay câu chữ trên bản mẫu.

## Nghiệm thu

1. `sframe fingerprint <package>` rồi `sframe validate-comp <package> --json`.
2. Chụp các mốc đầu, trước/sau mỗi cut, ở giữa lời thoại, bão và frame cuối bằng `sframe snapshot` qua worker; kiểm tra thêm cùng mốc trong WebView.
3. So sánh A → B → A cho vài tick ở chợ, thuyền và mưa; yêu cầu pixel ổn định.
4. Nghe từng cue, kiểm tra sai người nói, âm thanh trễ hoặc kéo qua cut. Phụ đề phải đổi cùng câu.
5. Xem ở đúng tỉ lệ 9:16 và 16:9. Nếu nền, nhân vật hoặc font không giống giữa Preview và worker, sửa và chụp lại trước khi sử dụng template.
