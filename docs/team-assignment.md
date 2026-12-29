# Phân công nhóm — VectorSpace

**Phiên bản:** v1.0 · 27/11/2026  

## 1. Thông tin nhóm

| Hạng mục | Nội dung |

| Tên nhóm | `Nhóm 3 con gián` |
| Lớp / môn học | `67TTNT1` · Đại số tuyến tính CSE122 |
| Nhóm trưởng | `Vũ Trang Anh · 2551260987` |
| Thành viên 1 | `Vũ Trang Anh · 2551260987 · SV1: Nhóm trưởng, Khách & Sinh viên, Thiết kế UI/UX & Responsive` |
| Thành viên 2 | `Vũ Ngọc Chinh · 2551260992 · SV2: Giảng viên, JavaScript / Dữ liệu / Mock API & Review PR` |
| Thành viên 3 | `Dương Thị Thảo · 2551261085 · SV3: Quản trị viên, Tích hợp điều hướng, Kiểm thử & Phát hành` |

| Khoảng thời gian thực hiện | `[Ngày bắt đầu] — [Ngày bàn giao]` |

## 2. Vai trò chính

| Vai trò | Người phụ trách | Trách nhiệm chính |
| --- | --- | --- |
| Nhóm trưởng / điều phối | `Vũ Trang Anh (SV1)` | Chốt phạm vi, chia việc, theo dõi tiến độ, tổng hợp tài liệu và kiểm tra bản bàn giao cuối |
| Thiết kế UI/UX & Responsive | `Vũ Trang Anh (SV1)` | Design system, màu sắc, nhân vật, layout 12 cột, responsive, dark mode và tài liệu Figma/Canvas |
| Frontend lõi & Tích hợp | `Dương Thị Thảo (SV3)` | Header/footer (`main.js`), routing, session, phân quyền (`data-auth`, 403/404), xác thực và thông báo |
| Dữ liệu & Công cụ học tập | `Vũ Ngọc Chinh (SV2)` | Mock API (`js/data.js`, `js/api.js`), thuật toán `js/modules/matrix.js`, sao lưu JSON, review PR; phối hợp `Vũ Trang Anh` mảng Lab 2D/3D |
| Chức năng theo vai trò | `Vũ Trang Anh` · `Vũ Ngọc Chinh` · `Dương Thị Thảo` | **SV1 (Vũ Trang Anh):** Khách & Sinh viên · **SV2 (Vũ Ngọc Chinh):** Giảng viên · **SV3 (Dương Thị Thảo):** Quản trị viên |
| Kiểm thử / phát hành | `Dương Thị Thảo (SV3)` | Kiểm tra nhất quán toàn dự án, chức năng, quyền, responsive, accessibility, tài liệu và đóng gói bàn giao |

## 3. Nguyên tắc phối hợp

1. Mọi thay đổi phải bám theo cấu trúc hiện có; không tạo nhánh tính năng ngoài phạm vi.
2. Dùng biến CSS và component chung, không hard-code màu hoặc bố cục riêng từng trang.
3. Người sửa `js/data.js` phải thông báo cho toàn nhóm vì dữ liệu ảnh hưởng nhiều màn hình.
4. Không ghi đè tệp đang được thành viên khác sửa; trao đổi trước khi thay đổi vùng mã dùng chung.
5. Mỗi tính năng phải kèm self-test và cập nhật tài liệu liên quan.
6. Thêm thay đổi cấu trúc trang thì cập nhật `docs/screen-list.md`, `docs/sitemap.md` và Canvas.
7. Bàn giao phải kiểm tra cả khách, sinh viên, giảng viên và quản trị viên.
8. Nút vô hiệu hóa phải có lý do rõ ràng; lỗi không chỉ báo bằng màu.

## 4. Phân công theo nhóm màn hình

| Màn hình | Nội dung | Phụ trách chính | Hỗ trợ / review |
| --- | --- | --- | --- |
| VS-01 | Trang chủ, hero 3D, nhân vật, khóa nổi bật (`index.html`) | `Vũ Trang Anh (SV1)` | `Dương Thị Thảo` |
| VS-02 | Khóa học, tìm kiếm, lọc, accordion (`courses.html`) | `Vũ Trang Anh (SV1)` | `Vũ Ngọc Chinh` |
| VS-03 | Lab 3D / 2D, preset, xoay, zoom (`vector-visual.html`) | `Vũ Trang Anh (SV1)` | `Vũ Ngọc Chinh` |
| VS-04 | Bài giảng, mô phỏng, hoàn thành (`lesson-view.html`) | `Vũ Trang Anh (SV1)` | `Vũ Ngọc Chinh` |
| VS-05 | Máy tính ma trận, Gauss, det, inverse, solve (`matrix-practice.html`) | `Vũ Trang Anh (SV1)` | `Vũ Ngọc Chinh` |
| VS-06 | Đề kiểm tra, đồng hồ, nháp, nộp, kết quả (`exam-taking.html`) | `Vũ Trang Anh (SV1)` | `Vũ Ngọc Chinh` |
| VS-07 | Tự luận, nháp, gợi ý, nộp bài (`essay-practice.html`) | `Vũ Ngọc Chinh (SV2)` | `Vũ Trang Anh` |
| VS-08 | Flashcards, lật thẻ, phím Space (`flashcards.html`) | `Vũ Trang Anh (SV1)` | `Dương Thị Thảo` |
| VS-09 | Hỏi đáp, vote, trả lời, đáp án hay nhất (`qa.html`) | `Vũ Ngọc Chinh (SV2)` | `Vũ Trang Anh` |
| VS-10 | Đăng nhập, demo, chuyển hướng theo vai trò (`login.html`) | `Dương Thị Thảo (SV3)` | `Vũ Trang Anh` |
| VS-11 | Đăng ký, kiểm tra trùng, tạo tài khoản chờ duyệt (`register.html`) | `Dương Thị Thảo (SV3)` | `Vũ Ngọc Chinh` |
| VS-12 | Quên mật khẩu, thông báo trung lập (`forgot-password.html`) | `Dương Thị Thảo (SV3)` | `Vũ Trang Anh` |
| VS-13 | Trang thiếu quyền (`403.html`) | `Dương Thị Thảo (SV3)` | `Vũ Ngọc Chinh` |
| VS-14 | Trang không tìm thấy (`404.html`) | `Dương Thị Thảo (SV3)` | `Vũ Trang Anh` |
| VS-15 | Tiến độ sinh viên, KPI, biểu đồ, lịch sử (`my-progress.html`) | `Vũ Trang Anh (SV1)` | `Vũ Ngọc Chinh` |
| VS-16 | Soạn bài giảng, nháp/xuất bản (`lesson-editor.html`) | `Vũ Ngọc Chinh (SV2)` | `Vũ Trang Anh` |
| VS-17 | Quản lý bài tập và ngân hàng đề (`assignment-manager.html`) | `Vũ Ngọc Chinh (SV2)` | `Dương Thị Thảo` |
| VS-18 | Chấm bài, nhận xét, mở lại, huỷ (`grading.html`) | `Vũ Ngọc Chinh (SV2)` | `Vũ Trang Anh` |
| VS-19 | Thống kê lớp (`class-stats.html`) | `Vũ Ngọc Chinh (SV2)` | `Dương Thị Thảo` |
| VS-20 | Quản lý người dùng (`admin-users.html`) | `Dương Thị Thảo (SV3)` | `Vũ Ngọc Chinh` |
| VS-21 | Quản lý khóa học và chương (`admin-courses.html`) | `Dương Thị Thảo (SV3)` | `Vũ Ngọc Chinh` |
| VS-22 | Dashboard và cấu hình hệ thống (`admin-dashboard.html`) | `Dương Thị Thảo (SV3)` | `Vũ Trang Anh` |
| VS-23 | Hồ sơ cá nhân (`profile.html`) | `Vũ Trang Anh (SV1)` | `Dương Thị Thảo` |
| VS-24 | Cài đặt và sao lưu JSON (`settings.html`) | `Vũ Ngọc Chinh (SV2)` | `Dương Thị Thảo` |
| VS-25 | Thông báo (`notifications.html`) | `Dương Thị Thảo (SV3)` | `Vũ Trang Anh` |
| VS-26 | Tháp giải đố và mở tầng (`puzzle-tower.html`) | `Vũ Ngọc Chinh (SV2)` | `Vũ Trang Anh` |

## 5. Phân công theo hạng mục kỹ thuật

| Hạng mục | Phụ trách | Việc cần hoàn thành |
| --- | --- | --- |
| Design system | `Vũ Trang Anh (SV1)` | Màu, typography, spacing, radius, focus, dark mode |
| Layout 12 cột | `Vũ Trang Anh (SV1)` | Grid desktop/tablet/mobile, gutter 18, margin 22 |
| Header/footer | `Dương Thị Thảo (SV3)` | Nav theo vai trò, mobile menu, chuông, tài khoản |
| Session và phân quyền | `Dương Thị Thảo (SV3)` | `data-auth`, `next`, 403, kiểm tra lúc ghi dữ liệu |
| Dữ liệu mẫu & Mock API | `Vũ Ngọc Chinh (SV2)` | Collection (`js/data.js`, `js/api.js`), ID liên kết, reset, backup |
| Mô phỏng 2D/3D | `Vũ Trang Anh (SV1)` · `Vũ Ngọc Chinh (SV2)` | Canvas 2D (`js/modules/gl3d.js`, `js/modules/sim2d.js`), preset, tương tác |
| Máy tính ma trận | `Vũ Ngọc Chinh (SV2)` · `Vũ Trang Anh (SV1)` | Thuật toán Fraction, Gauss, hạng, det, inverse, solve (`js/modules/matrix.js`) & UI `VS-05` |
| Trạng thái giao diện | `Dương Thị Thảo (SV3)` · `Cả nhóm` | Loading, empty, error, disabled, success, pending |
| Accessibility | `Dương Thị Thảo (SV3)` | Focus, label, aria, keyboard, reduced motion |
| Tài liệu thiết kế | `Vũ Trang Anh (SV1)` | Sitemap, flow, screen list, wireframe, CSV, Canvas |
| Kiểm thử & Phát hành | `Dương Thị Thảo (SV3)` · `Vũ Ngọc Chinh (SV2)` | Ma trận vai trò × màn hình × viewport, review PR và chốt bản phát hành |

## 6. Trách nhiệm theo vai trò người dùng

### Khách — `Vũ Trang Anh (SV1)`

- Phụ trách kiểm tra mọi trang công khai không cần đăng nhập.
- Xác nhận thao tác ghi dữ liệu đều yêu cầu đăng nhập đúng lúc.
- Kiểm tra empty state khi tìm kiếm không có kết quả hoặc ID không tồn tại.

### Sinh viên — `Vũ Trang Anh (SV1)`

- Kiểm tra đăng nhập, hoàn thành bài, làm đề, nộp tự luận và lưu tiến độ.
- Xác nhận bài nháp và kết quả không bị mất khi tải lại trang.
- Kiểm tra hồ sơ, cài đặt, thông báo và xuất/nhập JSON (phối hợp `Vũ Ngọc Chinh` & `Dương Thị Thảo`).

### Giảng viên — `Vũ Ngọc Chinh (SV2)`

- Kiểm tra soạn bài, xuất bản, quản lý câu hỏi và giao bài.
- Chấm thử bài trắc nghiệm và tự luận.
- Xác nhận mở lại bài, huỷ bài và thống kê cập nhật đúng.

### Quản trị viên — `Dương Thị Thảo (SV3)`

- Kiểm tra duyệt/từ chối, khoá/mở khoá và tạo người dùng.
- Kiểm tra CRUD khóa/chương, sắp xếp, lưu trữ và xoá cascade.
- Xác nhận không thể tự xoá tài khoản đang đăng nhập; reset dữ liệu phải xác nhận.

## 7. Quy trình bàn giao một tính năng

1. **Nhận việc:** xác định màn hình `VS-xx`, tệp cần sửa và tiêu chí hoàn thành.
2. **Thiết kế trước:** kiểm tra component, trạng thái và hành vi trong Canvas.
3. **Triển khai:** sửa HTML/CSS/JS theo cấu trúc hiện có.
4. **Self-test:** chạy tài khoản phù hợp và kiểm tra ít nhất desktop/mobile.
5. **Rà soát:** focus, label, chữ tối, disabled, empty và lỗi.
6. **Cập nhật tài liệu:** đổi `screen-list`, `sitemap`, `user-flows` nếu hành vi thay đổi.
7. **Bàn giao:** ghi tệp đã đổi, kết quả kiểm thử và việc còn lại.

## 8. Ma trận kiểm thử tối thiểu

| Hạng mục | Kiểm tra | Người thực hiện |
| --- | --- | --- |
| Khách | Mở các trang công khai, lọc, tìm kiếm, học thử | `Vũ Trang Anh (SV1)` |
| Sinh viên | Đăng nhập, hoàn thành bài, làm đề, nộp bài, xem tiến độ | `Vũ Trang Anh (SV1)` |
| Giảng viên | Soạn bài, giao bài, chấm điểm, thống kê | `Vũ Ngọc Chinh (SV2)` |
| Quản trị | Quản lý user/course, duyệt, reset, backup | `Dương Thị Thảo (SV3)` |
| Desktop 1440px | Không tràn ngang, đủ nội dung, hover/focus | `Vũ Trang Anh (SV1)` |
| Tablet 768px | Grid và menu đúng, bảng cuộn trong khung | `Vũ Trang Anh (SV1)` |
| Mobile 390px | Không tràn ngang, chạm được, thứ tự nội dung hợp lý | `Vũ Trang Anh (SV1)` |
| Dark mode | Chữ, nền, border, form và biểu đồ đọc được | `Dương Thị Thảo (SV3)` |
| Keyboard | Tab, Enter, Space, Esc và focus quay lại | `Dương Thị Thảo (SV3)` |
| JSON | Xuất, nhập sai tệp, nhập đúng, xác nhận ghi đè | `Vũ Ngọc Chinh (SV2)` |

## 9. Minh chứng bắt buộc theo học phần CSE122 (OBS & Git)

Mỗi thành viên tự hoàn thành ít nhất 1 luồng end-to-end (**Figma/Canva → HTML → CSS → JS → Mock API → Responsive → Git branch/PR → Video OBS giảng giải + làm lại được**):

| Thành viên | Mã SV | Mảng chính & Chéo | Quy ước tên video OBS | Nhánh Git gợi ý |
| --- | --- | --- | --- | --- |
| `Vũ Trang Anh` | `2551260987` | **SV1:** Khách + Sinh viên (`VS-01..06, 08, 15, 23`); Design system, Responsive, Tài liệu thiết kế | `SV1-01-ten-man-hinh.mp4` | `feature/sv1-*` |
| `Vũ Ngọc Chinh` | `2551260992` | **SV2:** Giảng viên (`VS-16..19`) + Mở rộng & JS/Dữ liệu (`VS-07, 09, 24, 26`); Mock API, Review PR | `SV2-01-ten-man-hinh.mp4` | `feature/sv2-*` |
| `Dương Thị Thảo` | `2551261085` | **SV3:** Quản trị viên (`VS-20..22`) + Tích hợp & Dùng chung (`VS-10..14, 25`); Điều hướng, Phân quyền, Kiểm thử | `SV3-01-ten-man-hinh.mp4` | `feature/sv3-*` |

## 10. Checklist bàn giao cuối

- [ ] Đủ 26 màn hình và 14 luồng người dùng.
- [ ] Mỗi màn hình có trạng thái mặc định và ít nhất một trạng thái biên.
- [ ] Cả bốn vai trò đăng nhập và truy cập đúng khu vực.
- [ ] Không còn lỗi JavaScript trên luồng chính.
- [ ] Responsive 390/768/1440px không tràn ngang.
- [ ] Dark mode không có chữ mất tương phản.
- [ ] Nút vô hiệu hóa có thông điệp và điều kiện mở.
- [x] Tài liệu phân công đã điền đủ tên và người phụ trách.
- [ ] Đủ video OBS giảng giải cho từng màn hình đã duyệt và cập nhật khai báo AI (`docs/ai-usage-report.md`).

## 11. Tài liệu liên quan

- [Đề xuất dự án](project-proposal.md)
- [Bảng kiểm kê màn hình](screen-list.md)
- [Sơ đồ trang](sitemap.md)
- [Luồng người dùng](user-flows.md)
- [Hướng dẫn Figma/Canvas](figma-canvas-guide.md)

## Đối chiếu M0

Phân công dự kiến theo V3 §11.1. Trong CSV owner chịu trách nhiệm thực hiện (R), reviewer tư vấn và kiểm chéo (C), thành viên còn lại nhận thông báo (I), giảng viên duyệt học thuật và chủ dự án duyệt chuyển mức (A theo phạm vi). Chưa có chữ ký.

- **SV1:** Khách + Sinh viên: G01–G03; S01–S05; C01–C03; chia sẻ responsive và gallery/layout. Lát cắt minh chứng đề xuất L02: mockup→HTML→CSS→JS kéo vector→mock data→progress→mobile→Git/PR→OBS; hoặc F02 hoàn chỉnh. Phải tự giải thích mathematical coordinate transformation.
- **SV2:** Giảng viên, T01–T04, C06; chéo review PR, JS/mock/data engine. Lát cắt F04: tạo/giao bài, chấm, phản hồi, thống kê; có HTML/CSS/JS và data scope. Phải giải thích rule kiểm phép hàng/chấm/rubric.
- **SV3:** Admin A01–A03, C04/C05/C07/C08; chéo design system/navigation/integration/release. Lát cắt F06: CRUD khóa/tài khoản, role guard, archive, dashboard update; có HTML/CSS/JS và data. Phải giải thích trạng thái và guard plus responsive.

Cả 3 cùng chịu trách nhiệm về design/điều hướng/accessibility, JS/data/interaction, responsive/integration/release/QA; bảng owner có ít nhất một reviewer khác owner. Mỗi người phải tự làm và hiểu HTML + CSS + JS + dữ liệu + Git + OBS; agent không được giả là SV1/SV2/SV3 hay ký review thay.
