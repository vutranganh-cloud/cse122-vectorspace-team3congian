# Bảng kiểm kê màn hình — VectorSpace

Phiên bản bàn giao: **v1.2 · 20/12/2026**. Nguồn sự thật: 27 màn hình ứng dụng trong `pages/`. Mã màn hình `VS-xx` được dùng nhất quán cho Figma, Canvas và tài liệu kiểm thử.

## 1. Quy ước kiểm kê

| Ký hiệu | Ý nghĩa |
| --- | --- |
| `C` | Công khai; thao tác ghi dữ liệu có thể yêu cầu đăng nhập |
| `SV` | Sinh viên đã đăng nhập |
| `GV` | Giảng viên hoặc quản trị viên |
| `AD` | Quản trị viên |
| `ALL` | Mọi vai trò; trang lỗi/hệ thống |
| `LOGIN` | Đã đăng nhập, kiểm tra bằng JavaScript khi nạp trang |

Bảng trạng thái dùng các ký hiệu: **L** đang tải, **E** rỗng, **ERR** lỗi, **D** vô hiệu hoá, **P** đang chờ, **R** bị từ chối, **OK** hoàn thành/thành công, **X** đã huỷ, **—** không áp dụng.

## 2. Nhóm Khách / Công khai

| ID | Màn hình | File | Quyền | Nội dung chính | Component / trạng thái bắt buộc |
| --- | --- | --- | --- | --- | --- |
| VS-01 | Trang chủ | `pages/index.html` | C | Hero + lab 3D thu nhỏ, số liệu, 5 nhân vật, 3 cách học, ứng dụng, khóa nổi bật, Q&A, tài khoản demo | Hero canvas, crew card, course card, Q&A preview; E nếu danh sách trống; ERR toàn cục |
| VS-02 | Khóa học | `pages/courses.html` | C; yêu cầu ghi danh cần SV hoạt động | Tìm kiếm, lọc trạng thái, thẻ khóa, chương và bài giảng, gửi yêu cầu ghi danh, xem trạng thái duyệt | Search, filter, card, accordion, enrollment status; E không có kết quả; P/OK/R |
| VS-03 | Phòng lab 3D | `pages/vector-visual.html` | C | 2 không gian: vector/biến đổi 2×2 và thí nghiệm 3×3; xoay, zoom, preset, diện tích/thể tích | Canvas, toolbar, parameter panel, formula; L nạp engine; ERR dữ liệu không hợp lệ |
| VS-04 | Bài giảng | `pages/lesson-view.html?id=` | C; ghi tiến độ cần SV | Mục tiêu, nội dung HTML, mô phỏng nhúng, bài trước/sau, đánh dấu hoàn thành | Article, simulation, progress CTA; E bài không tồn tại; ERR bài bị lỗi |
| VS-05 | Máy tính ma trận | `pages/matrix-practice.html` | C | Nhập phân số, Gauss từng bước, hạng, det, nghịch đảo, giải hệ Ax = b | Matrix input, operation tabs, step timeline; ERR từng ô; L khi tính; D thao tác không hợp lệ |
| VS-06 | Làm đề kiểm tra | `pages/exam-taking.html` | C; lưu kết quả cần SV | Giới thiệu, đồng hồ, câu hỏi, bảng trả lời, nộp, huỷ, khôi phục nháp, kết quả | Intro, timer, question card, palette, result; L/P/ERR/D/OK/X |
| VS-07 | Tự luận luyện câu khó | `pages/essay-practice.html` | C; nộp cần SV | 8 câu tự luận, 3 mức độ, nháp, gợi ý, góp ý AI mô phỏng, đáp án mẫu, nộp bài | Filter, prompt, editor, AI input/validation/processing/result/decision/save, solution; L/P/ERR/D |
| VS-08 | Flashcards | `pages/flashcards.html` | C | 14 thẻ, lật thẻ, đánh dấu nhớ/ôn, lọc chủ đề, phím Space | Flashcard, filter, progress; E bộ lọc rỗng |
| VS-26 | Tháp giải đố | `pages/puzzle-tower.html` | C | Giải đố toán theo tầng, mở khóa và theo dõi tiến độ | Puzzle board, hint, progress; E khi chưa mở tầng |
| VS-27 | Tài liệu tham khảo | `pages/references.html` | C | Giới thiệu và liên kết học liệu Đại số tuyến tính của MIT OpenCourseWare và Trường Đại học Thủy Lợi | Thẻ trích dẫn, liên kết ngoài mở tab mới |
| VS-09 | Hỏi đáp | `pages/qa.html`, `pages/qa.html#/id` | C; hỏi/trả lời cần login | Danh sách, tìm kiếm, tag, chi tiết, vote, trả lời, chọn đáp án hay nhất | Q&A item, answer, composer; E chưa có câu hỏi; ERR bài bị xoá |
| VS-10 | Đăng nhập | `pages/login.html?next=&as=` | C | Email/mật khẩu, ghi nhớ, Supabase Auth khi cấu hình, tài khoản demo cục bộ, chuyển hướng theo vai trò | Auth split, field, demo account/local-vs-shared mode; L nút; ERR sai khoá/chờ duyệt/bị từ chối |
| VS-11 | Đăng ký | `pages/register.html` | C | Đăng ký sinh viên trên backend dùng chung hoặc tạo SV/GV chờ duyệt trong chế độ demo | Auth split, field row, role, checkbox; L/P/ERR/OK |
| VS-12 | Quên mật khẩu | `pages/forgot-password.html` | C | Gửi email khôi phục thật và đổi mật khẩu khi cấu hình Supabase; mô phỏng khi chạy local | Auth split, recovery form, reset form, success state; L/ERR/OK |
| VS-13 | 403 — thiếu quyền | `pages/403.html?need=` | ALL | Thông báo vai trò cần thiết, về trang chủ, đổi tài khoản | Error page, mascot, notice; R |
| VS-14 | 404 — không tìm thấy | `pages/404.html` | ALL | Thông báo đường dẫn không tồn tại, CTA khóa học/hỏi đáp | Error page, mascot, formula; ERR |

## 3. Nhóm Sinh viên

| ID | Màn hình | File | Quyền | Nội dung chính | Component / trạng thái bắt buộc |

| VS-15 | Tiến độ của tôi | `pages/my-progress.html` | SV | 4 KPI, biểu đồ điểm, tiến độ bài giảng, lịch sử nộp và phản hồi | KPI, chart, progress, filter, table; L/E/OK/P/X |

## 4. Nhóm Giảng viên / Quản trị

| ID | Màn hình | File | Quyền | Nội dung chính | Component / trạng thái bắt buộc |

| VS-16 | Soạn bài giảng | `pages/lesson-editor.html` | GV | CRUD bài giảng, chương, nháp/xuất bản, mô phỏng, xem trước | Split editor, form, preview, dialog; L/E/ERR/D/OK/P |
| VS-17 | Bài tập & ngân hàng đề | `pages/assignment-manager.html` | GV | CRUD bài tập/đề, trạng thái mở/đóng, câu hỏi MCQ/tự luận | Tabs, form, question editor, list; L/E/ERR/D/OK |
| VS-18 | Chấm bài & phản hồi | `pages/grading.html` | GV | Hàng chờ, tìm kiếm/lọc, điểm gợi ý, nhận xét, mở lại, bài huỷ | Filter, table, detail panel, score input; L/E/ERR/D/OK/P/X |
| VS-19 | Thống kê lớp học | `pages/class-stats.html` | GV | Duyệt/từ chối yêu cầu ghi danh trong lớp phụ trách, KPI lớp, phổ điểm, điểm trung bình theo bài, tiến độ sinh viên, câu hỏi khó nhất | Bộ lọc lớp/trạng thái, bảng yêu cầu, nút duyệt/từ chối, KPI, chart; L/E/ERR |

## 5. Nhóm Quản trị viên

| ID | Màn hình | File | Quyền | Nội dung chính | Component / trạng thái bắt buộc |

| VS-20 | Quản lý tài khoản | `pages/admin-users.html` | AD | Duyệt/từ chối, khoá/mở, tạo/xoá tài khoản, lọc vai trò/trạng thái | Filter, table, dialog, confirm; L/E/ERR/D/OK/P/R |
| VS-21 | Khóa học & chương | `pages/admin-courses.html` | AD | CRUD khóa/chương, sắp xếp, lưu trữ, xoá cascade | Tabs, card list, reorder, dialog; L/E/ERR/D/OK |
| VS-22 | Tổng quan hệ thống | `pages/admin-dashboard.html` | AD | KPI toàn hệ thống, biểu đồ vai trò/bài nộp, nhật ký, công tắc hệ thống, reset dữ liệu | KPI, chart, activity, switch, danger action; L/E/ERR/D/OK |

## 6. Nhóm dùng chung

| ID | Màn hình | File | Quyền | Nội dung chính | Component / trạng thái bắt buộc |

| VS-23 | Hồ sơ cá nhân | `pages/profile.html` | LOGIN | Xem/sửa họ tên, email, tiểu sử, đổi mật khẩu | Profile header, form, avatar; L/E/ERR/OK |
| VS-24 | Cài đặt | `pages/settings.html` | LOGIN | Theme, giảm chuyển động, thông báo, xuất/nhập JSON, reset, đăng xuất | Settings row, switch, segmented, backup status; L/E/ERR/D/OK |
| VS-25 | Thông báo | `pages/notifications.html` | LOGIN | Danh sách, lọc loại, đánh dấu đã đọc/tất cả, badge chuông | Filter, notification item; L/E/OK |

## 7. Ma trận trạng thái theo màn hình

| ID | L | E | ERR | D | P | R | OK | X | Ghi chú triển khai |

| VS-01 | — | C | C | — | — | — | — | — | Dữ liệu mock nạp đồng bộ; lỗi JS toàn cục |
| VS-02 | — | C | C | — | — | — | — | — | Empty khi tìm/lọc không có kết quả |
| VS-03 | C | — | C | C | — | — | — | — | Lỗi ma trận/kích thước hiển thị inline |
| VS-04 | C | C | C | C | — | — | C | — | Đánh dấu hoàn thành chỉ khi đăng nhập |
| VS-05 | C | — | C | C | — | — | C | — | Sai dữ liệu từng ô, ma trận suy biến |
| VS-06 | C | C | C | C | C | — | C | C | Có intro, nháp, nộp, huỷ và kết quả |
| VS-07 | C | C | C | C | C | — | C | — | Nháp localStorage; nộp chờ chấm |
| VS-08 | — | C | — | C | — | — | C | — | Nhớ/ôn được lưu theo tài khoản |
| VS-09 | — | C | C | C | — | — | C | — | Câu hỏi không tồn tại dùng empty 404 |
| VS-10 | C | — | C | C | C | C | C | — | Nút loading và lỗi tài khoản |
| VS-11 | C | — | C | D | C | — | C | — | Thành công = tạo tài khoản chờ duyệt |
| VS-12 | C | — | C | D | — | — | C | — | Không tiết lộ email không tồn tại |
| VS-13 | — | — | C | — | — | C | — | — | Trạng thái bị từ chối quyền |
| VS-14 | — | — | C | — | — | — | — | — | Trang không tồn tại |
| VS-15 | C | C | C | — | C | — | C | C | Biểu đồ rỗng và lịch sử rỗng riêng |
| VS-16 | C | C | C | C | C | — | C | — | Nháp/xuất bản |
| VS-17 | C | C | C | C | C | — | C | — | Câu hỏi/đề mở hoặc đóng |
| VS-18 | C | C | C | C | C | — | C | C | Lọc mặc định ẩn bài huỷ; bộ lọc “Tất cả” hiện lại |
| VS-19 | C | C | C | — | — | — | — | — | Dữ liệu lớp rỗng |
| VS-20 | C | C | C | C | C | C | C | — | Không cho tự xoá tài khoản đang đăng nhập |
| VS-21 | C | C | C | C | — | — | C | — | Xoá khóa cascade chương/bài |
| VS-22 | C | C | C | C | — | — | C | — | Reset dữ liệu cần xác nhận |
| VS-23 | C | C | C | D | — | — | C | — | Guest thấy empty “Bạn chưa đăng nhập” |
| VS-24 | C | C | C | D | C | — | C | — | Nhập JSON: kiểm tra → xác nhận → lưu → đăng nhập lại |
| VS-25 | C | C | C | — | — | — | C | — | Guest thấy empty “Cần đăng nhập” |
| VS-26 | C | C | C | C | — | — | C | — | Tiến độ và trạng thái mở khóa tầng |
| VS-27 | — | — | — | — | — | — | — | — | Trang tĩnh, liên kết học liệu ngoài |

## 8. Checklist bàn giao mỗi frame

- [ ] Đúng mã `VS-xx`, tên frame và route.
- [ ] Có trạng thái mặc định và ít nhất một trạng thái biên.
- [ ] Header thể hiện đúng vai trò; nav active đúng mục.
- [ ] Banner có nhân vật, nút pause và bản tĩnh khi giảm chuyển động.
- [ ] Nội dung dài, tên dài, số lớn và bảng nhiều cột không làm vỡ layout.
- [ ] 390px không tràn ngang; bảng cuộn trong `.table-wrap`.
- [ ] Focus visible, nhãn trường, thông báo lỗi không chỉ dựa vào màu.
- [ ] Light/dark đều kiểm tra; màu chữ đạt độ tương phản sử dụng.
- [ ] Trạng thái nút loading/disabled có thông điệp rõ ràng.
- [ ] Ảnh chụp mockup được đặt tên theo quy ước trong `design-handoff.md`.

Tài liệu liên quan: [Sơ đồ trang](sitemap.md) · [Luồng người dùng](user-flows.md) · [Wireframe](wireframes.md) · [Component](components.md) · [Trạng thái](states.md) · [Figma/Canvas](figma-canvas-guide.md).

## Đối chiếu M0

23 route đích theo V3. Giữ ID VS cũ theo tên file. Ngoài bảng có essay-practice.html, qa.html và VS-26 puzzle-tower.html. design-handoff.html dùng riêng để bàn giao. Quyền và trạng thái xem api-contract.md.

| ID | Vai trò | Tệp / màn hình | Nghiệp vụ và thao tác bắt buộc | CRUD/trạng thái | Chủ trì |
|---|---|---|---|---|---|
| G01 | Khách | `index.html` — Trang chủ | Giới thiệu giá trị giáo dục, CTA khám phá khóa, xem mẫu L02/L32, link Gallery, lộ trình 8 chương; mini lab chạy thật | R | SV1 |
| G02 | Khách | `courses.html` — Khóa học | Danh sách/lọc học kỳ, tìm khóa, chi tiết syllabus qua panel/query, trạng thái ghi danh, đăng ký khóa hoặc dẫn login rồi quay về | R/C (enrollment) | SV1 |
| G03 | Khách | `vector-visual.html` — Gallery vector/lab | Lọc theo chủ đề/dimension, chọn lab, 2D/3D tương tác trực tiếp, preset, bảng 2×2 Chương 7–8 với mã HTML kế thừa, mở rộng panel, bài mẫu, link học tiếp | R | SV1 |
| S01 | SV | `lesson-view.html` — Học tương tác | Sidebar chương/bài, kiến thức nền, 5 giai đoạn, nút Trực quan/Học thuật giữ state, mô phỏng nhúng, bài tập, note/bookmark/nút Chỗ tôi bị kẹt, Tháp Giải Đố, đánh dấu đã học, resume, liên kết bài trước/sau, prerequisite/mini-map | R/C/U (progress, attempts, notes) | SV1 |
| S02 | SV | `matrix-practice.html` — Thực hành | Chọn chủ đề/độ khó/bài được giao, nhập ma trận, SIM05/08/09/10/11, bài kiểm tra, hint, undo, lưu nháp, nộp bài; lời giải sau kiểm tra | R/C/U | SV1 |
| S03 | SV | `exam-taking.html` — Đề kiểm tra | Danh sách, chi tiết/thời gian/quy định, bắt đầu, đếm thời gian, tự lưu, tiếp tục sau reload, nộp 1 lần, kết quả tùy chính sách công bố; khách quan/tự luận | R/C/U nháp; C submission | SV1 |
| S04 | SV | `my-progress.html` — Tiến độ và điểm | Học tiếp, xem điểm/histories, đã đọc vs mastered, chart tiến độ, concept map, năng lực, lỗi, lịch ôn, thành tựu, phản hồi giảng viên | R | SV1 |
| S05 | SV | `flashcards.html` — Ôn tập | Chọn chương/chủ đề, flip card bằng click/phím, tự nhớ rồi xem đáp án, confidence, trắc nghiệm nhanh, due reviews, lịch ôn lưu | R/C/U (review history) | SV1 |
| T01 | GV | `lesson-editor.html` — Soạn bài | Danh sách/tìm/lọc bài, tạo/sửa/nháp/xem trước/xuất bản/đóng bài, soạn bằng block editor, hai preview Trực quan/Học thuật có field LaTeX, code minh họa Python/C++ tùy bài và chọn sim từ registry, reorder block; kiểm tra dữ liệu trước publish | C/R/U/D (đóng/lưu trữ) | SV2 |
| T02 | GV | `assignment-manager.html` — Bài tập & đề | Tab assignment, exam, question bank; CRUD, filter, difficulty, chọn câu/rubric, tạo đề, thời hạn, giao lớp, publish/close/cancel; preview | C/R/U/D | SV2 |
| T03 | GV | `grading.html` — Chấm bài | Danh sách chờ chấm/lớp/bài, đọc bài và bước tính, điểm khách quan/điểm rubric, nhận xét, lưu nháp, công bố phản hồi, kiểm max điểm | R/U | SV2 |
| T04 | GV | `class-stats.html` — Thống kê lớp | Chọn lớp/khóa/khoảng thời gian, phân bố điểm, mastery, completion, điểm kẹt, độ khó câu = tỷ lệ sai trong mẫu, nhóm ngộ nhận, drill-down đến bài nộp thuộc lớp, gợi ý bổ trợ | R | SV2 |
| A01 | Admin | `admin-users.html` — Tài khoản | Search/filter/sort, thêm/sửa/mock approve/reject, gán role, vô hiệu hóa/khôi phục, ngăn tự khóa admin cuối cùng; confirm trước hành động phá hủy | C/R/U/D mềm | SV3 |
| A02 | Admin | `admin-courses.html` — Khóa/chương | Tạo/sửa/chi tiết/archive khóa, chương/thứ tự, gán giảng viên, quản lý trạng thái/ghi danh, xem liên kết lesson; không xóa dây chuyền mất dữ liệu điểm | C/R/U/D mềm | SV3 |
| A03 | Admin | `admin-dashboard.html` — Tổng quan | Số user/khóa/bài/submissions tính thật từ mock store, chart, filter, báo cáo và settings sản phẩm, điều hướng tới đối tượng cần xử lý | R/U | SV3 |

| ID | Tệp | Yêu cầu | Chủ trì đề xuất |
|---|---|---|---|
| C01 | `login.html` | Form email/mật khẩu mock, validation, người dùng bị pending/rejected/disabled, điều hướng về route được phép, tài khoản demo theo role | SV1 |
| C02 | `register.html` | Tạo hồ sơ sinh viên pending, chống email trùng, consent demo, chờ admin duyệt, không cho tự chọn admin/lecturer | SV1 |
| C03 | `forgot-password.html` | Validate email, thông báo chung không lộ tài khoản, mô phỏng quy trình reset bằng token/time limit trong demo, ghi rõ không gửi email thật | SV1 |
| C04 | `profile.html` | Xem/sửa thông tin hiển thị được phép, validate, không sửa role/điểm; đổi mật khẩu mô phỏng nếu có | SV3 |
| C05 | `settings.html` | Cỡ chữ/giảm chuyển động, tùy chọn nhắc học, theme nếu có, lưu và áp dụng thật | SV3 |
| C06 | `notifications.html` | Xem/thành đã đọc, lọc, liên kết đúng bài được giao/điểm/phản hồi/duyệt; trạng thái rỗng | SV2 |
| C07 | `403.html` | Giải thích không có quyền, CTA về trang phù hợp/đăng nhập, không lộ nội dung restricted | SV3 |
| C08 | `404.html` | Trang hoặc ID không tồn tại, tìm kiếm/quay lại trang hợp lệ; cấu hình host nếu cần | SV3 |
