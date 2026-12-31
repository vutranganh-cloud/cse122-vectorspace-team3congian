# Luồng người dùng — VectorSpace

Phiên bản: **v1.1 · 26/11/2026**. Mã `VS-xx` khớp với [bảng kiểm kê màn hình](screen-list.md) và [sơ đồ trang](sitemap.md). Luồng dưới đây mô tả hành vi thực tế của bản frontend dùng `localStorage`, không phải luồng backend giả định.

## 1. Quy ước chung

| Ký hiệu | Ý nghĩa |
| --- | --- |
| C | Khách hoặc người đã đăng nhập đều xem được |
| SV | Sinh viên đã đăng nhập |
| GV | Giảng viên hoặc quản trị viên |
| AD | Quản trị viên |
| LOGIN | Bất kỳ vai trò nào đã đăng nhập |
| L / E / ERR | Đang tải / rỗng / lỗi |
| P / OK / R / X | Chờ xử lý / thành công / bị từ chối / đã huỷ |

Nguyên tắc:

1. Trang `data-auth` chuyển khách về đăng nhập và chuyển sai vai trò về 403.
2. Trang tài khoản dùng chung hiển thị empty state “Cần đăng nhập”, không redirect cứng.
3. Thao tác ghi kiểm tra quyền lại tại thời điểm bấm nút.
4. Dữ liệu học tập lưu trong `vs_db_v1`; nháp bài làm trong `localStorage` hoặc `sessionStorage`.
5. URL `next` chỉ nhận tên tệp HTML an toàn, không nhận URL ngoài site.

## 2. Luồng Khách khám phá và học thử

**Mã:** UF-01 · **Vai trò:** C · **Màn hình:** VS-01 → VS-02 → VS-03/04/05/08/09.

```mermaid
flowchart LR
  A[VS-01 Trang chủ] --> B[VS-02 Khóa học]
  A --> C[VS-03 Lab 3D]
  A --> D[VS-05 Ma trận]
  A --> E[VS-08 Flashcards]
  A --> F[VS-09 Hỏi đáp]
  B --> G[VS-04 Bài giảng]
  G --> C
  G --> D
  F --> H{Xem chi tiết?}
  H -->|Có| I[VS-09 #/id]
  H -->|Không| F
```

| Bước | Hành động | Kết quả | Trạng thái biên |
| --- | --- | --- | --- |
| 1 | Mở trang chủ | Hero, lab thu nhỏ, nhóm bạn, khóa nổi bật | Danh sách trống → empty từng khu vực |
| 2 | Tìm/lọc khóa học | Cập nhật danh sách theo từ khoá/trạng thái | Không khớp → “Không tìm thấy khóa học phù hợp” |
| 3 | Mở bài giảng | Hiển thị mục tiêu, nội dung, mô phỏng, bài tập | ID không tồn tại → empty “Không tìm thấy bài giảng” |
| 4 | Dùng lab hoặc máy tính | Tương tác ngay, không cần tài khoản | Giá trị không hợp lệ → thông báo inline |
| 5 | Lật flashcard | Lật thẻ, đánh dấu nhớ/ôn | Khách không lưu tiến độ theo tài khoản |
| 6 | Xem Q&A | Đọc câu hỏi và câu trả lời | ID không tồn tại → empty “Không tìm thấy câu hỏi” |
| 7 | Hỏi/trả lời/vote | Yêu cầu đăng nhập | Khách → `pages/login.html?next=qa.html...` |

Điểm chuyển tiếp chính: CTA “Mở phòng lab”, “Xem khóa học”, breadcrumb khóa học, footer và menu Luyện tập.

## 3. Luồng đăng nhập và điều hướng theo vai trò

**Mã:** UF-02 · **Vai trò:** C → SV/GV/AD · **Màn hình:** VS-10.

```mermaid
flowchart TD
  A[Mở VS-10] --> B{Nhập email và mật khẩu}
  B -->|Thiếu dữ liệu| C[ERR trường nhập]
  C --> B
  B -->|Gửi| D[P: Đang kiểm tra]
  D --> E{Tài khoản hợp lệ?}
  E -->|Sai email/mật khẩu| F[ERR: Email hoặc mật khẩu không đúng]
  F --> B
  E -->|Chờ duyệt| G[R: Tài khoản đang chờ duyệt]
  E -->|Bị từ chối| H[R: Tài khoản đã bị từ chối]
  E -->|Bị khoá| I[R: Tài khoản đã bị khoá]
  E -->|Hợp lệ| J[OK: Lưu phiên]
  J --> K{Có next an toàn?}
  K -->|Có| L[Quay lại trang yêu cầu]
  K -->|Không| M{Vai trò}
  M -->|SV| N[VS-15 Tiến độ]
  M -->|GV| O[VS-16 Soạn bài]
  M -->|AD| P[VS-22 Dashboard]
```

| Điều kiện | Hành vi |
| --- | --- |
| `?next=my-progress.html` | Sau đăng nhập quay lại đúng VS-15 |
| `?next=https://example.com` | Không dùng `next`; chuyển theo vai trò |
| `?as=student|teacher|admin` | Điền sẵn email demo và mật khẩu `123456` |
| Nút tài khoản demo | Chỉ điền form; người dùng vẫn bấm “Đăng nhập” |
| Đã đăng nhập | Hiển thị phiên hiện tại và liên kết đăng nhập tài khoản khác |
| Ghi nhớ đăng nhập | Hiện tại là lựa chọn giao diện; phiên vẫn lưu `localStorage` trong bản mock |

## 4. Luồng đăng ký và duyệt tài khoản

**Mã:** UF-03 · **Vai trò:** C → AD · **Màn hình:** VS-11 → VS-10 → VS-20.

```mermaid
flowchart LR
  A[VS-11 Nhập thông tin] --> B{Kiểm tra form}
  B -->|Lỗi| C[ERR từng trường]
  C --> A
  B -->|Hợp lệ| D[P: Đang tạo tài khoản]
  D --> E{Giảng viên hoặc bật duyệt thủ công?}
  E -->|Có| F[OK: Tạo user status=pending]
  E -->|Không, sinh viên| G[OK: Tạo user status=active]
  F --> H[VS-11 Success + Nene: chờ duyệt]
  G --> I[VS-11 Success: có thể đăng nhập]
  H --> J[VS-10: đăng nhập bị báo chờ duyệt]
  I[AD mở VS-20] --> M{Tìm user pending}
  M -->|Duyệt| N[OK: active]
  M -->|Từ chối| O[R: rejected]
  N --> P[VS-10: đăng nhập thành công]
```

Chi tiết:

- Họ tên tối thiểu 2 ký tự; email hợp lệ và chưa tồn tại.
- Mật khẩu tối thiểu 6 ký tự; hai lần nhập phải khớp.
- Bắt buộc đồng ý điều khoản.
- Vai trò đăng ký: sinh viên hoặc giảng viên.
- Khi bật duyệt thủ công, tài khoản mới ở trạng thái `pending`. Khi tắt, sinh viên được kích hoạt tự động; giảng viên luôn cần quản trị viên xác minh.
- Quản trị viên duyệt/từ chối trong VS-20; người dùng không thể tự kích hoạt.

## 5. Luồng quên mật khẩu

**Mã:** UF-04 · **Vai trò:** C · **Màn hình:** VS-12.

```mermaid
flowchart LR
  A[VS-12 Nhập email] --> B{Email hợp lệ?}
  B -->|Không| C[ERR trường email]
  C --> A
  B -->|Có| D[P: Đang gửi]
  D --> E[OK: Thông báo đã gửi]
  E --> F[Bút Chì + CTA đăng nhập]
```

Bản mock không gửi email thật và không tiết lộ email có tồn tại hay không. Nội dung thông báo phải trung lập để tránh liệt kê tài khoản.

## 6. Luồng học bài và lưu tiến độ

**Mã:** UF-05 · **Vai trò:** C; lưu tiến độ SV · **Màn hình:** VS-04 → VS-15.

```mermaid
flowchart TD
  A[VS-04 Mở bài] --> B{Người dùng?}
  B -->|Khách| C[Xem bài và mô phỏng]
  C --> D{Bấm đánh dấu đã học}
  D --> E[Yêu cầu đăng nhập]
  B -->|SV| F[Xem bài và mô phỏng]
  F --> G{Bấm đánh dấu đã học}
  G -->|Chưa học| H[OK: Thêm completedLessons]
  G -->|Đã học| I[OK: Bỏ đánh dấu]
  H --> J[VS-15 Cập nhật KPI và progress]
  I --> J
```

- Tiến độ tính trên các bài giảng `published`.
- Bài giảng có mô phỏng dùng iframe/chế độ nhúng nội bộ.
- Nút bài trước/sau chỉ điều hướng trong khóa học.
- Trạng thái hoàn thành thể hiện bằng biểu tượng, chữ và màu, không chỉ màu.

## 7. Luồng máy tính ma trận

**Mã:** UF-06 · **Vai trò:** C · **Màn hình:** VS-05.

```mermaid
flowchart TD
  A[Chọn kích thước và nhập A] --> B{Kèm cột b?}
  B -->|Có| C[Nhập b]
  B -->|Không| D[Bấm Tính toán]
  C --> D
  D --> E{Mọi ô hợp lệ?}
  E -->|Không| F[ERR: Đánh dấu ô lỗi]
  F --> A
  E -->|Có| G[OK: Tính rank/det/inverse/solve]
  G --> H{Chọn tab}
  H -->|Gauss| I[Stepper từng bước]
  H -->|Định thức| J[Stepper + tích đường chéo]
  H -->|Nghịch đảo| K[Gauss–Jordan hoặc cảnh báo suy biến]
  H -->|Giải hệ| L{Nghiệm}
  L -->|Duy nhất| M[Đọc nghiệm]
  L -->|Vô số| N[Hiển thị số ẩn tự do]
  L -->|Vô nghiệm| O[Cảnh báo rank A < rank A b]
```

Hỗ trợ phân thức chính xác như `1/3`, `-2/5`. Ô trụ màu xanh, dòng vừa thay đổi màu vàng. Stepper có Trước/Sau/Xem tất cả.

## 8. Luồng làm đề kiểm tra

**Mã:** UF-07 · **Vai trò:** C; lưu kết quả SV · **Màn hình:** VS-06.

```mermaid
flowchart TD
  A[VS-06 Danh sách đề] --> B{Có đề published?}
  B -->|Không| C[E: Chưa có đề nào được mở]
  B -->|Có| D[Chọn đề]
  D --> E{Có nháp còn hạn?}
  E -->|Có| F[Khôi phục nháp]
  E -->|Không| G[Bắt đầu + đặt endsAt]
  F --> H[Làm bài: chọn đáp án, viết tự luận, gắn cờ]
  G --> H
  H --> I[Lưu sessionStorage sau mỗi thay đổi]
  H --> J{Hết giờ?}
  J -->|Có| K[Tự nộp]
  J -->|Không| L{Bấm nộp?}
  L -->|Chưa| H
  L -->|Có| M[Xác nhận nộp]
  M -->|Huỷ| H
  M -->|Đồng ý| K
  K --> N{Đã đăng nhập SV?}
  N -->|Có| O[OK: Lưu submission]
  N -->|Không| P[Hiển thị kết quả, không lưu]
  O --> Q[Kết quả + xem lại từng câu]
  P --> Q
```

| Sự kiện | Dữ liệu lưu | Hậu quả |
| --- | --- | --- |
| Bắt đầu | `startedAt`, `endsAt`, câu trả lời rỗng | Đồng hồ bắt đầu chạy |
| Trả lời/viết/gắn cờ | `vs_exam_attempt_<id>` trong `sessionStorage` | Tải lại trang vẫn khôi phục nếu chưa hết hạn |
| Hết giờ | Thời điểm còn lại ≤ 0 | Tự nộp một lần |
| Nộp | `submissions` nếu là SV | MCQ tự chấm; tự luận chờ GV |
| Huỷ giữa bài | `status=cancelled` nếu là SV | Không tính điểm, có thể xem lại trạng thái |
| Nháp hết hạn | `endsAt <= Date.now()` | Bỏ nháp cũ, bắt đầu lượt mới |

## 9. Luồng tự luận

**Mã:** UF-08 · **Vai trò:** C; nộp SV · **Màn hình:** VS-07 → VS-18.

```mermaid
flowchart LR
  A[Chọn câu + lọc độ khó] --> B[Viết bài làm]
  B --> C[Tự động lưu nháp 700ms]
  C --> D{Mở gợi ý?}
  D -->|Có| E[Hiển thị gợi ý lần lượt]
  E --> B
  D -->|Không| F{Bấm nộp}
  B --> F
  F --> G{Ít nhất 40 ký tự?}
  G -->|Không| H[ERR: Bài làm quá ngắn]
  H --> B
  G -->|Có| I[Chấm sơ bộ theo ý chính]
  I --> J{SV?}
  J -->|Có| K[P: Lưu submission chờ chấm]
  J -->|Không| L[Chỉ hiển thị điểm gợi ý]
  K --> M[Xem đáp án mẫu]
  L --> M
```

- Có 8 câu tự luận, 3 mức độ: dễ, trung bình, khó.
- Điểm tự chấm chỉ là gợi ý; `score` chính thức vẫn `null` cho đến khi GV chấm.
- Bấm “Làm lại” cần xác nhận và xoá nháp.

### Góp ý AI mô phỏng trong VS-07

1. **Input:** SV nhập bài làm và bấm “Nhận góp ý”.
2. **Validation:** yêu cầu câu hỏi hợp lệ, bài làm tối thiểu 40 và tối đa 5.000 ký tự.
3. **Processing:** hiện trạng thái đang phân tích; nút bị khoá trong thời gian xử lý.
4. **Result / Explanation:** hiển thị ý được nhận diện, ý cần kiểm tra và gợi ý bước tiếp theo. Bản hiện tại chỉ so khớp từ khóa với gợi ý câu hỏi; UI nói rõ đây là mô phỏng, không phải AI hiểu ngữ nghĩa.
5. **Accept / Edit / Reject:** SV có thể chấp nhận góp ý, tự chỉnh sửa nháp hoặc từ chối. Khi bài làm đổi, kết quả cũ được đánh dấu không còn khớp.
6. **Save:** nội dung góp ý và lựa chọn được lưu riêng theo người dùng/câu hỏi trong `localStorage`; không thay đổi bài nộp hoặc điểm chính thức.

Chức năng này không gửi dữ liệu ra dịch vụ ngoài. Muốn dùng mô hình AI thật cần API backend an toàn; không đặt API key trong JavaScript trình duyệt.

## 10. Luồng flashcards

**Mã:** UF-09 · **Vai trò:** C; lưu trạng thái SV · **Màn hình:** VS-08.

```mermaid
flowchart LR
  A[Chọn chủ đề] --> B{Còn thẻ?}
  B -->|Không| C[E: Không có thẻ phù hợp]
  B -->|Có| D[Xem mặt trước]
  D -->|Click/Space| E[Lật thẻ]
  E --> F{Nhớ / Ôn}
  F -->|Nhớ| G[OK: Đánh dấu remembered]
  F -->|Ôn| H[OK: Đánh dấu review]
  G --> I[Thẻ tiếp theo]
  H --> I
  I --> B
```

Phím Space lật thẻ khi không đang ở trong ô nhập. Trạng thái thẻ lưu theo `vs_flash_v1_<userId>`.

## 11. Luồng hỏi đáp

**Mã:** UF-10 · **Vai trò:** C; ghi dữ liệu LOGIN · **Màn hình:** VS-09.

```mermaid
flowchart TD
  A[Danh sách Q&A] --> B[Tìm/lọc tag]
  B --> C{Kết quả?}
  C -->|Không| D[E: Không tìm thấy câu hỏi]
  D -->|Xoá bộ lọc| A
  C -->|Có| E[Mở chi tiết #/id]
  E --> F{Vote?}
  F -->|Có| G[Yêu cầu đăng nhập + cập nhật vote]
  E --> H{Trả lời?}
  H -->|Có| I[Yêu cầu đăng nhập + kiểm tra nội dung]
  I --> J[OK: Thêm answer]
  E --> K{Chọn đáp án hay nhất?}
  K -->|Có| L[Kiểm tra quyền tác giả/GV]
  L --> M[OK: Cập nhật best + resolved]
```

Câu hỏi mới mở dialog, kiểm tra tiêu đề/nội dung/tag. Vote và trả lời không cho khách ghi dữ liệu. Đáp án hay nhất được thể hiện bằng viền xanh và nhãn rõ ràng.

## 12. Luồng giảng viên soạn bài, giao bài và chấm

**Mã:** UF-11 · **Vai trò:** GV · **Màn hình:** VS-16 → VS-17 → VS-18 → VS-19.

```mermaid
flowchart TD
  A[VS-16 Chọn/tạo bài] --> B[Điền form + xem trước]
  B --> C{Kiểm tra hợp lệ?}
  C -->|Không| D[ERR từng trường]
  D --> B
  C -->|Nháp| E[OK: Lưu draft]
  C -->|Xuất bản| F[OK: Lưu published]
  F --> G[VS-17 Tạo bài tập/đề]
  G --> H[Chọn câu hỏi MCQ/tự luận]
  H --> I[Đóng/Mở bài tập hoặc Xuất bản/Thu hồi đề]
  I --> J[SV làm bài và nộp]
  J --> K[VS-18 Chọn bài chờ chấm]
  K --> L[Nhập điểm + nhận xét]
  L --> M[OK: graded + notification]
  M --> N[VS-19 Thống kê lớp cập nhật]
```

Quy tắc:

- Bài xuất bản cần nội dung ít nhất 40 ký tự; tiêu đề ít nhất 5 ký tự; tóm tắt ít nhất 10 ký tự.
- Thời lượng 5–180 phút.
- Xoá bài giảng cần xác nhận.
- Bài tập có trạng thái `open/closed`; đề có `draft/published`.
- Chấm bài có điểm gợi ý cho tự luận, nhưng GV nhập điểm chính thức.
- Mở lại bài chấm hoặc huỷ bài đều cần xác nhận và ghi nhận trạng thái.

## 13. Luồng quản trị hệ thống

**Mã:** UF-12 · **Vai trò:** AD · **Màn hình:** VS-20 → VS-21 → VS-22.

```mermaid
flowchart TD
  A[VS-22 Dashboard] --> B[VS-20 Người dùng]
  B --> C[Duyệt/Từ chối/Khoá/Mở/Tạo/Xoá]
  C --> D{Cập nhật dữ liệu}
  D --> E[OK: Lưu users]
  A --> F[VS-21 Khóa học và chương]
  F --> G[Tạo/Sửa/Lưu trữ/Xoá]
  G --> H{Xoá khóa?}
  H -->|Có| I[Xác nhận cascade chương/bài]
  H -->|Không| J[Lưu thay đổi]
  I --> J
  A --> K[Cấu hình maintenance/approve/email]
  K --> L[OK: Lưu settings]
  A --> M[Đặt lại dữ liệu]
  M --> N[Xác nhận]
  N -->|Đồng ý| O[OK: Khôi phục db mẫu]
```

Quản trị viên không thể tự xoá tài khoản đang đăng nhập. Reset dữ liệu là thao tác nguy hiểm, phải xác nhận rõ.

## 14. Luồng sao lưu và phục hồi JSON

**Mã:** UF-13 · **Vai trò:** LOGIN · **Màn hình:** VS-24.

```mermaid
flowchart TD
  A[VS-24 Sao lưu] --> B[Xuất JSON]
  B --> C[Blob + download vectorspace-backup-YYYY-MM-DD.json]
  D[Nhập tệp] --> E{Kiểm tra đuôi và kích thước?}
  E -->|Lỗi| F[ERR: Tệp không hợp lệ/quá 5MB]
  E -->|Hợp lệ| G[Parse + validate schema]
  G -->|Lỗi| H[ERR: Dữ liệu không hợp lệ]
  G -->|Hợp lệ| I[Xác nhận thay thế dữ liệu]
  I -->|Huỷ| J[Không ghi dữ liệu]
  I -->|Đồng ý| K[Ghi localStorage + cập nhật VS.store.db]
  K --> L[Xoá phiên + tải lại]
  L --> M[VS-10 Đăng nhập lại]
```

Sao lưu gồm 13 collection: `users`, `courses`, `chapters`, `lessons`, `assignments`, `exams`, `questions`, `submissions`, `enrollments`, `qa`, `notifications`, `flashcards`, `activity`. Bản sao lưu cũ chưa có `enrollments` được nhập với danh sách ghi danh rỗng. Không gồm phiên đăng nhập, theme, nháp chưa nộp và thiết lập giao diện.

## 15. Luồng lỗi và phân quyền

**Mã:** UF-14 · **Vai trò:** ALL · **Màn hình:** VS-13/14 và empty state.

| Tình huống | Kết quả | CTA |
| --- | --- | --- |
| Khách mở trang `data-auth` | Redirect VS-10 kèm `next` | Đăng nhập |
| Sai vai trò | Redirect VS-13 kèm `need` | Về trang chủ / đổi tài khoản |
| URL HTML không tồn tại | VS-14 | Xem khóa học / hỏi đáp |
| ID bài giảng không tồn tại | Empty state VS-04 | Xem danh sách khóa học |
| ID Q&A không tồn tại | Empty state VS-09 | Về danh sách |
| Lỗi JavaScript toàn cục | `data-js-error` trên `<html>` | Dùng thông báo lỗi thay vì trang trắng |
| Lỗi localStorage/quota | Thông báo lỗi tại thao tác | Không ghi một phần dữ liệu |

 feat/vu-ngoc-chinh
## 16. Luồng yêu cầu và duyệt ghi danh

**Vai trò:** SV → GV · **Màn hình:** VS-02 → VS-19.

```mermaid
flowchart TD
  A[SV hoạt động chọn lớp đang mở] --> B[Gửi yêu cầu ghi danh]
  B --> C{Yêu cầu đã tồn tại?}
  C -->|Đang chờ/đã duyệt| D[Không tạo bản ghi trùng]
  C -->|Chưa có hoặc bị từ chối| E[Lưu trạng thái pending]
  E --> F[GV mở VS-19]
  F --> G{Lớp do GV phụ trách?}
  G -->|Không| H[Chặn thao tác]
  G -->|Có| I[Duyệt hoặc từ chối]
  I --> J[ Lưu người duyệt, thời gian và lý do nếu từ chối ]
  J --> K[SV thấy trạng thái trong VS-02]
```

Yêu cầu ghi danh được lưu riêng với trạng thái tài khoản. Chỉ tài khoản sinh viên đang hoạt động được gửi yêu cầu; chỉ giảng viên phụ trách khóa học hoặc quản trị viên được xử lý. Duyệt sẽ tăng sĩ số khóa học một lần; yêu cầu bị từ chối có thể được gửi lại.


## Đối chiếu M0

Các luồng đích dưới đây bổ sung cho hành vi cũ. Mã phụ thuộc và người phụ trách xem CSV.

**F01 Guest → đăng ký → admin duyệt → đăng nhập → ghi danh:** Khách xem syllabus và lab mẫu → register tạo `user.pending` → admin thấy pending, approve/reject kèm lý do → user có notification/trạng thái thật → active login → chọn khóa và enroll, hiển thị banner/hồ sơ/lesson đúng. Khóa đóng/lưu trữ không nhận đăng ký mới; không thêm trùng. Nút đăng nhập demo có nhãn minh bạch, không bypass permission guard.

**F02 Học và tiến độ:** SV mở khóa, lộ trình/diagnostic → chọn L02 → dự đoán, drag lab, kiểm câu hỏi, đánh dấu đã học (khác với mastered) → ghi `progress`, `attempt`, `review`, `xpEvent` → my-progress và flashcards cập nhật ngay và sau reload. Link bổ trợ đúng prerequisite, có quyền xem trước; resume không mất step.

**F03 Quản lý nội dung:** GV tạo bài nháp gắn chương, thêm content blocks, formula, lab preset, câu hỏi và prerequisite → preview → validate → publish → sinh viên thuộc khóa thấy bài → đóng bài/ngưng publish và giữ lịch sử đã học; chỉnh sửa có version/snapshot hợp lý, không làm thay đổi lịch sử đã nộp. Admin quản lý khóa/chương/giảng viên; GV chỉ thao tác khóa được giao.

**F04 Bài tập tự luyện & giao bài:** GV tạo question (MCQ, numeric/matrix, thao tác hoặc tự luận), assignment, rubric, gán lớp, publish → SV nhận thông báo, xem deadline, practice, lưu nháp, nộp → tự chấm phần khách quan; tự luận/giải thích chờ GV → GV review và nhập rubric/feedback → publish grades → SV xem điểm, lời giải/phản hồi tùy policy → class stats tính lại. Một bài có deadline, trạng thái late hoặc đóng; nếu cho nộp muộn phải khai báo, không mất bài cũ. Dữ liệu thống nhất xuyên vai trò.

**F05 Thi:** GV tạo ngân hàng, đề có duration/start/end/maxAttempts/visibility; start attempt tạo startedAt/deadlineAt và snapshot đề; đếm thời gian theo mốc tuyệt đối, auto-save, reload không reset timer; auto-submit khi hết giờ (kiểm khi page được mở lại) và nút nộp có confirm, idempotent; chấm khách quan, tự luận pending, giáo viên publish; chỉ xem kết quả theo policy. Mô phỏng không phải hệ chống gian lận thật.

**F06 Admin vận hành:** admin tạo khóa/học kỳ, chương/reorder, gán GV, duyệt tài khoản, filter, disable/archive với confirm; thay đổi trạng thái phản ánh navigation/courses/report. Bảo toàn khóa đã có submissions, không cho archive mất data, không để admin cuối cùng tự vô hiệu hóa. Dashboard có empty/loading/error và dữ liệu tính thật.

**F07 Ôn tập & khắc phục:** SV chọn sai khái niệm basis → feedback chỉ ra misconception, prerequisite suggestion L23/L24, tạo lịch ôn và thẻ due → tự ôn lại và thử câu mới → cập nhật mastery/tiến độ; GV thấy tổng hợp số lỗi đúng phạm vi (không suy ra chẩn đoán tâm lý).
 dev
