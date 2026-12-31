# VectorSpace

Hệ thống hỗ trợ giảng dạy và học tập môn **Đại số tuyến tính** (CSE122) — bài tập lớn


Không cần cài đặt hay build. Dữ liệu mẫu được nạp tự động từ `js/data.js` vào key `vs_db_v1` ở lần mở đầu tiên. Vào **Cài đặt → Sao lưu & phục hồi** để xuất/nhập tệp JSON; dùng **Quản trị → Dashboard → Đặt lại dữ liệu** để khôi phục trạng thái ban đầu.

Mặc định dữ liệu học tập của bản demo dùng `localStorage`, không tự chia sẻ giữa thiết bị. Có thể cấu hình Supabase Auth + PostgreSQL để chia sẻ tài khoản, luồng ghi danh và tiến độ đọc đầu tiên; xem hướng dẫn [`docs/shared-backend.md`](docs/shared-backend.md). Trang thống kê lớp có thêm bảng dữ liệu giả từ MockAPI để minh hoạ gọi REST API; bảng này không phải hồ sơ hoặc điểm chính thức.

## Tài khoản demo

| Vai trò | Email | Mật khẩu | Ghi chú |
| --- | --- | --- | --- |
| Sinh viên | `student@vs.edu.vn` | `123456` | Có bài giảng đã học, bài nộp, điểm |
| Giảng viên | `teacher@vs.edu.vn` | `123456` | Quản lý bài giảng, bài tập, chấm bài |
| Quản trị viên | `admin@vs.edu.vn` | `123456` | Toàn quyền, dashboard hệ thống |

Một số tài khoản mẫu khác để thử trạng thái: `thu@vs.edu.vn` (chờ duyệt), `bao@vs.edu.vn` (bị khoá), `ngan@vs.edu.vn` (sinh viên). Khi bật **Duyệt thủ công**, tài khoản mới chờ admin duyệt; khi tắt, sinh viên được kích hoạt tự động nhưng giảng viên vẫn cần xác minh.

Các tài khoản này chỉ có sẵn trong chế độ demo cục bộ. Khi bật Supabase, hãy tạo tài khoản Auth tương ứng trong project; cấp quyền giảng viên/quản trị và gán lớp theo [hướng dẫn backend dùng chung](docs/shared-backend.md).

## Tính năng chính

**Khách / Sinh viên**
- Trang chủ, danh sách khóa học → chương → bài giảng; tìm kiếm, lọc trạng thái.
- **Lab 3D** (`pages/vector-visual.html`): mô phỏng ma trận 3×3, vector, hệ tọa độ, định thức — kéo xoay, cuộn zoom, preset biến đổi, đọc `det`.
- **Máy tính ma trận từng bước**: nhập phân số, Gauss, hạng, định thức, nghịch đảo, giải hệ — có kiểm tra từng ô nhập.
- **Luyện thi**: đề trắc nghiệm + tự luận có đồng hồ, bảng câu hỏi, đánh dấu xem lại, tự chấm trắc nghiệm, huỷ bài (lưu trạng thái *Đã huỷ*).
- **Tự luận câu khó**: lưu nháp, nộp bài chờ giảng viên chấm, tự chấm sơ bộ và nhận góp ý mô phỏng theo từ khóa (không phải AI thật, không quyết định điểm chính thức).
- **Flashcards**, **Hỏi đáp** (vote, trả lời, chọn câu trả lời hay nhất), **Tiến độ** (KPI, biểu đồ điểm, lịch sử nộp).

**Giảng viên**
- Soạn bài giảng (nháp/xuất bản, gắn mô phỏng 2D/3D).
- Quản lý bài tập & đề kiểm tra (mở/đóng, soạn câu hỏi trắc nghiệm/tự luận, validate).
- Chấm bài: hàng chờ, lọc theo loại/trạng thái, gợi ý điểm tự động, lưu nhận xét, chuyển về chờ chấm.
- Thống kê lớp: KPI, phân bố điểm, bảng theo sinh viên; duyệt/từ chối yêu cầu ghi danh vào lớp phụ trách.

**Quản trị viên**
- Duyệt/từ chối tài khoản, khoá/mở khoá, tạo và xoá người dùng (chặn tự xoá).
- CRUD khóa học & chương: thêm/sửa/xoá, sắp xếp thứ tự, lưu trữ; xoá khóa cascade chương + bài giảng.
- Dashboard: KPI toàn hệ thống, biểu đồ vai trò/bài nộp, nhật ký hoạt động, công tắc bảo trì/duyệt tự động, đặt lại dữ liệu mẫu.

**Dùng chung**: đăng nhập/đăng ký/quên mật khẩu, hồ sơ, cài đặt (sáng/tối, giảm chuyển động), thông báo, trang 403/404, phân quyền theo vai trò, trạng thái tải/rỗng/lỗi/thành công/đang chờ/bị từ chối/hoàn thành/đã huỷ.

**Sao lưu dữ liệu**: tại **Cài đặt → Sao lưu & phục hồi**, xuất toàn bộ cơ sở dữ liệu mock ra tệp JSON hoặc nhập lại tệp đã xuất. Tệp được kiểm tra định dạng, dung lượng và cấu trúc trước khi thay thế; dữ liệu cũ chỉ bị ghi đè sau khi xác nhận. Phiên đăng nhập, cài đặt giao diện và bản nháp chưa nộp không được đưa vào tệp sao lưu.

## Cấu trúc

```
vectorspace/
├── index.html             # chuyển tiếp đến pages/index.html
├── pages/                 # 26 màn hình ứng dụng
├── css/style.css          # design system and shared components
├── css/responsive.css     # responsive breakpoints
├── css/pages/             # CSS riêng cho màn hình cần quy tắc đặc thù
├── js/
│   ├── data.js            # dữ liệu mock (VS_SEED)
│   ├── api.js             # VS.store / session / trạng thái
│   ├── shared-config.js   # URL + public anon key Supabase và URL MockAPI (tuỳ chọn)
│   ├── main.js            # header, nav, guard, tiện ích UI
│   └── modules/
│       ├── shared-auth.js # Supabase Auth + REST/RPC client
│       ├── lesson-progress.js # First-read-only progress storage adapter
│       ├── enrollments.js # Yêu cầu ghi danh cục bộ hoặc dùng chung
│       ├── matrix.js      # Fraction + Gauss/det/nghịch đảo từng bước
│       ├── gl3d.js        # mô phỏng 3D chiếu trên Canvas 2D
│       └── sim2d.js       # mô phỏng 2D trên canvas
├── assets/
│   ├── data/db.json       # bản xuất dữ liệu seed (tham khảo)
│   ├── brand/*.svg        # logo và 5 nhân vật SVG
│   └── mockups/           # desktop, mobile, dark và state board
├── supabase/migrations/   # Schema, RLS và RPC cho ghi danh/tiến độ đọc dùng chung
├── design-handoff.html    # cổng xem gói bàn giao thiết kế
└── docs/
    ├── sitemap.md         # sơ đồ trang và phân quyền
    ├── user-flows.md      # 14 luồng người dùng
    ├── screen-list.md     # danh mục màn hình + trạng thái
    ├── wireframes.md      # wireframe và hệ thống 12 cột
    ├── components.md      # component và design token
    ├── states.md          # tải/rỗng/lỗi/chờ/thành công
    ├── figma-canvas-guide.md
    ├── tables/*.csv       # bảng import Figma/Canvas
    └── ai-usage-report.md # báo cáo sử dụng AI
```

## Ghi chú kỹ thuật

- Không framework, không bundler; các trang dùng `<script>` cổ điển nên chạy được cả qua `file://`.
- Header/footer dựng bằng JS (`VS.ui.renderChrome`), phân quyền qua `data-auth` trên `<body>`.
- Dữ liệu demo lưu ở `localStorage` (`vs_db_v1`, `vs_session_v1`, cài đặt, flashcards, bản nháp…). Tiến độ đọc dùng khoá riêng theo sinh viên/bài; Supabase lưu tiến độ dùng chung nếu đã chạy migration tương ứng. Bảng MockAPI ở trang thống kê là dữ liệu công khai minh hoạ, không chứa thông tin sinh viên thật. Khi cấu hình Supabase, đăng nhập, ghi danh và tiến độ đọc đầu tiên dùng backend PostgreSQL; không lưu `service_role` key trong frontend. Hướng dẫn cấu hình: [`docs/shared-backend.md`](docs/shared-backend.md).
- Mô phỏng 3D tự viết bằng phép chiếu trên Canvas 2D; mô phỏng 2D cũng dùng Canvas API.
- Các trang ứng dụng nằm trong `pages/`; CSS responsive dùng chung được tách tại `css/responsive.css`.
- Mở `index.html` ở thư mục gốc để tự chuyển đến ứng dụng trong `pages/`.
- Layout chính dùng CSS grid 12 cột thật (`--grid-columns: 12`), gutter 18px, max-width 1180px; các split 6/6, 8/4, 9/3, 3/9 đều nằm trên lưới này.
- Trang chủ có hero 3D tương tác với bốn preset ma trận, thẻ tính năng minh họa bằng hình toán, typography Be Vietnam Pro và các trạng thái chuyển động tôn trọng cài đặt giảm chuyển động.
- Mở `design-handoff.html` để xem toàn bộ mockup, wireframe, component, trạng thái và bảng CSV bàn giao.
