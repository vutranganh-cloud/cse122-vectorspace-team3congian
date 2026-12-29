# Kế hoạch kế thừa M0

| Đợt | Kết quả và gate nghiệm thu |
|---|---|
| 0. Phân tích | Đọc DOCX/2 PDF (kể cả DSTT.pdf)/HTML, lập 14 bài nguồn và map phạm vi học thuật, audit repo và source HTML (baseline, 4 lab, lỗi cần sửa), đối chiếu từng hình PDF, traceability P1–P8/O1–O7, danh mục 23+ màn hình, ma trận RACI, user flows, mock schema, mockups desktop/mobile + states, backlog có mã và người phụ trách. Ghi trạng thái phê duyệt thật; hỏi giảng viên nếu thay phạm vi hoặc bắt buộc phê duyệt. |
| 1. Lát cắt dọc kỹ thuật | App shell, mock store/auth/guards, 4 role demo, route nền, theme/tokens, CRUD mẫu qua service, test persistence. Xây L02 + SIM02 và L24/L25 + SIM04/13 end-to-end với progress; kiểm hiệu quả UX (học thử). |
| 2. Nghiệp vụ P0 | Hoàn thiện 15+8 page, luồng F01–F06, editor, assignment/exam, grading & stats, public gallery; 4 phương pháp sáng tạo ít nhất: vector/transform 2D/3D, Gauss/matrix step, span/basis/dimension, flashcard. Kiểm từng role, states, mobile. P0 đạt mới gọi MVP học phần. |
| 3. Giáo trình và lab C1–C4 | Nội dung L01–L20 (đối chiếu §4.0/4.4), dự án C1–C4, các lab tương ứng (SIM01–11), math tests, câu hỏi/flashcards, link đúng. Không để title placeholder. |
| 4. Giáo trình và lab C5–C8 | L21–L40 và SIM12–24, tích hợp đủ 14 bài nguồn, 4 không gian con cơ bản, chuẩn ma trận, định lý phổ, xác định dương, Cholesky, Moore–Penrose và các mode tại §4.4, trọng tâm SIM16 bám tương tác Setosa và tích hợp 4 lab HTML (SIM18/22/23/24), bảng 2×2, regression test, các project, chứng minh và ví dụ nâng cao. Giải toán đúng, không vẽ giả. |
| 5. Learning engine | Chẩn đoán, DAG, mastery/XP, spaced review, hint/misconception, lớp/dashboard drill-down; F07 và kiểm toàn luồng. Hoàn thiện đánh giá sâu. |
| 6. QA/bàn giao | Unit/integration/E2E, responsive, a11y, performance, data integrity, math correctness, audit role guard, sửa bug, run build/start sạch. Xuất báo cáo pass/fail/not run, hướng dẫn setup/explain/rebuild. Chuẩn bị tài liệu và evidence templates để nhóm hoàn tất review/OBS thật. |
| 7. Nâng cao | Chỉ sau khi các gate trước đạt, AI tùy chọn hoặc theme sáng/PWA; không phá MVP không dùng AI. |

M1 bổ sung L32/SIM16 ngay sau hai lát cắt đầu. Mỗi mức cần người dùng xem demo rồi giao mức sau. Backlog trong trello-tasks.csv là đề xuất, cột evidence mô tả đầu ra phải nộp. Phụ thuộc L của SIM chỉ là đặc tả đầu vào. M1 có bản mẫu trước khi hoàn thiện toàn chương. M2 F02 dùng bản mẫu. M3 và M4 kiểm tra lại hồi quy. Các mode nâng cao SIM06, SIM08 và SIM10 liên quan C5–8 nghiệm thu lại tại M4.

## Kiểm thử theo mức

Từ gốc chạy python -m http.server 8000 --bind 127.0.0.1 và mở http://127.0.0.1:8000/. M1 dự kiến dùng node --test cho fixture thuần, integration store giả lập riêng với lỗi ghi, rollback và quyền. M2–6 chạy kịch bản trình duyệt dưới đây bằng hồ sơ demo tách biệt, ghi URL, role, input, expected, actual, console và ảnh trước/sau. Không reset kho người dùng. Unit xem academic-review.md, H và PDF xem hai báo cáo nguồn.

| ID | Kịch bản | Kết quả |
|---|---|---|
| E01 | Mở 23 route và link từ navigation, role đúng/sai | Route đúng 200, không broken links/JS exception; sai quyền 403; link sai/ID sai 404 rõ |
| E02 | Register pending, admin approve, login/enroll, email duplicate, disabled account | F01 trọn; validation đúng; state tồn tại sau refresh; không vượt role |
| E03 | L02 mở lab, kéo và nhập tay, trả lời sai/đúng, reload | Prediction, result, graph đồng bộ; feedback, XP không cộng trùng, resume/progress/review giữ được |
| E04 | L32 kéo v và cột A, presets, reset, mobile và keyboard; 3D chuyển camera | Toàn bộ test mục 5.3 E, không đổi sai cột/nhầm y, không NaN, không mất điều khiển |
| E05 | Gauss nhập hệ 3 dạng, tự swap/scale/add, undo, lời giải/hint | Mọi bước hợp lệ, lỗi scale 0, kết luận đúng; chấp nhận trình tự khác nhau |
| E06 | GV soạn nháp, validate thiếu field, preview lab, publish rồi đóng | SV thấy đúng khi published, không xem nháp, giữ lịch sử; editor thật CRUD |
| E07 | Tạo assignment/exam/question, filter, sửa, publish/close/archive; deadline sai | CRUD persisted và đúng quan hệ, validation, notification; archive không mất submission |
| E08 | SV nộp bài khách quan+tự luận, GV chấm/công bố | Submission đúng owner, idempotent, pending trước chấm, score cap; SV thấy feedback, T04/A03 cập nhật đúng |
| E09 | Thi, reload mid timer, hết giờ, double submit | Không reset duration; auto-submit đúng time, một kết quả, không reveal trước policy |
| E10 | Admin create/update/archive khóa, reorder chương, phân công, disable user | Trang tương quan cập nhật, guard/relation đúng, giữ lịch sử, admin cuối không tự khóa |
| E11 | Flashcard flip, quên/nhớ, mini quiz, due schedule, đánh dấu notification đọc | Lịch ôn/due/counts đúng, không chỉ animation |
| E12 | Loading/empty/error/disabled/pending/rejected/completed/archive | Dùng test fixtures/failure flag thấy từng trạng thái phù hợp; retry phục hồi, không spinner vô hạn |
| E13 | Search/filter/sort/pagination và form invalid | Kết quả theo điều kiện thật, reset/empty phù hợp, thông báo ngắn và giữ input |
| E14 | 360/390/768/1024/1440, keyboard, reduce motion, responsive table/3D | Không tràn/clipping, focus/label, thao tác được; fallback khi WebGL unavailable |
| E15 | Fresh install + seed, reload, data migration/reset demo, clean build | README đúng, data integrity pass, không cần secret, console sạch; reset có confirm |
| E16 | Tài khoản SV thử đọc/ghi điểm SV khác; GV truy cập lớp ngoài scope; truy cập URL trực tiếp | Mock guard/service từ chối; ghi rõ giới hạn frontend không phải security thật |
| E17 | Kiểm coverage tất cả 40 lesson/24 lab/8 projects; mọi tham chiếu | Nội dung khác nhau thực; launch sim đúng, prerequisite không cycle, công thức hiển thị, link trước/sau, ít nhất 3 câu/bài + card đạt mục tiêu, không TODO giả |
| E18 | AI tùy chọn: lỗi/không chắc, edit/reject/manual | Có đường bỏ qua, không auto-save/auto-grade chưa duyệt; nếu không làm AI ghi not applicable |

### 12.3. Nghiệm thu từng bài và lab

Bài: kiến thức đúng/đầy đủ phạm vi; tiên quyết; câu hỏi tò mò; tình huống gắn đời sống; sim hoạt động hoặc nhiệm vụ tương tác phù hợp; nguồn gốc/điều kiện định nghĩa; định lý/giả thiết/kết luận/chứng minh khi cần; ví dụ/phản ví dụ; bài tập từng bước; câu hỏi hiểu sâu; feedback/hint; nhiệm vụ vận dụng; liên kết trước/sau; kiểm học thuật bởi giảng viên (ghi pending nếu chưa); kiểm UX và độ chính xác sim. `docs/content-coverage.md` có 40 hàng, liên kết đủ D01–D14 và topic core §4.4, trạng thái từng tiêu chí, link, người rà soát, không đánh dấu duyệt giả.

Lab: input tác động đúng graph/công thức/result; presets biên; reset; phương án keyboard/touch; edge cases; task POE; engine test; destroy cleanup; mobile; ID link; giải thích học thuật; review thật. `docs/simulation-contracts.md` có 24 hàng, implementation path, test, screenshot nếu đã chạy.

### 12.4. Definition of done từng màn hình theo học phần

- [ ] Đúng tên tệp, bảng kiểm kê và owner, mockup Figma/Canva thật được duyệt (hoặc ghi chưa hoàn thành phần yêu cầu con người).
- [ ] HTML semantic + điều hướng, CSS đầy đủ, desktop/mobile, JS DOM có ý nghĩa, validation.
- [ ] Mock API/JSON CRUD hoặc R đúng nghiệp vụ, có data/empty/loading/error và trạng thái phù hợp, role guard.
- [ ] A11y cơ bản, thao tác nút/link thật; test case có kết quả, không placeholder.
- [ ] Nhánh Git/commit rõ, PR được người thật review và merge dev đúng quy trình; README/screen-list cập nhật. Nếu không có remote, đánh dấu cần nhóm làm.
- [ ] Video OBS thật của sinh viên phụ trách từng màn hình, giải thích và làm lại được. Agent không được đánh dấu mục này đạt chỉ vì code chạy.

---
