# Sơ đồ trang — VectorSpace

Mã `VS-xx` khớp với [bảng kiểm kê màn hình](screen-list.md). Sơ đồ mô tả **route thực tế**, không phải menu ẩn hay màn hình chỉ có trong Figma.

## 1. Sơ đồ tổng thể

```mermaid
flowchart TB
  HOME["VS-01 · pages/index.html<br/>Trang chủ"]

  subgraph PUB["Công khai · Khám phá & Học tập"]
    COURSES["VS-02 · pages/courses.html<br/>Khóa học"]
    LESSON["VS-04 · pages/lesson-view.html?id=<br/>Bài giảng"]
    LAB["VS-03 · pages/vector-visual.html<br/>Lab 3D / 2D"]
    MATRIX["VS-05 · pages/matrix-practice.html<br/>Máy tính ma trận"]
    ESSAY["VS-07 · pages/essay-practice.html<br/>Tự luận"]
    EXAM["VS-06 · pages/exam-taking.html<br/>Đề kiểm tra"]
    FLASH["VS-08 · pages/flashcards.html<br/>Flashcards"]
    QA["VS-09 · pages/qa.html#/<id><br/>Hỏi đáp"]
    REFS["VS-27 · pages/references.html<br/>Tài liệu tham khảo"]
  end

  subgraph AUTH["Xác thực"]
    LOGIN["VS-10 · pages/login.html<br/>Đăng nhập"]
    REGISTER["VS-11 · pages/register.html<br/>Đăng ký"]
    FORGOT["VS-12 · pages/forgot-password.html<br/>Quên mật khẩu"]
  end

  subgraph SV["Sinh viên"]
    PROGRESS["VS-15 · pages/my-progress.html<br/>Tiến độ của tôi"]
  end

  subgraph GV["Giảng viên / Quản trị"]
    EDITOR["VS-16 · pages/lesson-editor.html<br/>Soạn bài giảng"]
    ASSIGN["VS-17 · pages/assignment-manager.html<br/>Bài tập & đề"]
    GRADING["VS-18 · pages/grading.html<br/>Chấm bài"]
    STATS["VS-19 · pages/class-stats.html<br/>Thống kê lớp"]
  end

  subgraph AD["Quản trị"]
    USERS["VS-20 · pages/admin-users.html<br/>Người dùng"]
    ADMINCOURSES["VS-21 · pages/admin-courses.html<br/>Khóa học & chương"]
    DASHBOARD["VS-22 · pages/admin-dashboard.html<br/>Dashboard"]
  end

  subgraph COMMON["Tài khoản · Cần đăng nhập"]
    PROFILE["VS-23 · pages/profile.html<br/>Hồ sơ"]
    SETTINGS["VS-24 · pages/settings.html<br/>Cài đặt & sao lưu"]
    NOTIF["VS-25 · pages/notifications.html<br/>Thông báo"]
  end

  ERROR403["VS-13 · pages/403.html?need=<br/>Thiếu quyền"]
  ERROR404["VS-14 · pages/404.html<br/>Không tìm thấy"]

  HOME --> COURSES
  HOME --> LAB
  HOME --> MATRIX
  HOME --> FLASH
  HOME --> QA
  HOME --> REFS
  HOME --> LOGIN
  HOME --> REGISTER
  COURSES --> LESSON
  COURSES --> LAB
  COURSES --> MATRIX
  LESSON --> LAB
  LESSON --> MATRIX
  LESSON --> ESSAY
  LESSON --> EXAM
  LESSON --> FLASH
  ESSAY --> PROGRESS
  EXAM --> PROGRESS
  QA --> LOGIN
  LOGIN --> FORGOT
  LOGIN --> REGISTER
  LOGIN --> PROGRESS
  LOGIN --> EDITOR
  LOGIN --> DASHBOARD
  REGISTER --> LOGIN
  REGISTER --> HOME
  PROGRESS --> LAB
  PROGRESS --> MATRIX
  PROGRESS --> EXAM
  PROGRESS --> SETTINGS
  EDITOR --> LESSON
  ASSIGN --> EXAM
  ASSIGN --> GRADING
  GRADING --> NOTIF
  DASHBOARD --> USERS
  DASHBOARD --> ADMINCOURSES
  DASHBOARD --> STATS
  ADMINCOURSES --> COURSES
  PROFILE --> SETTINGS
  SETTINGS --> NOTIF
  HOME -. thông báo .-> NOTIF
  PROGRESS -. không đúng vai trò .-> ERROR403
  EDITOR -. không đúng vai trò .-> ERROR403
  DASHBOARD -. không đúng vai trò .-> ERROR403
  LESSON -. id không tồn tại .-> EMPTYLESSON["Empty state trong VS-04"]
  QA -. id không tồn tại .-> EMPTYQA["Empty state trong VS-09"]
```

## 2. Cây route để nhập Figma / Canvas

```text
VectorSpace
├── Công khai
│   ├── VS-01 Trang chủ
│   ├── VS-02 Khóa học
│   │   └── VS-04 Bài giảng ?id
│   ├── VS-03 Lab 3D
│   ├── VS-05 Máy tính ma trận
│   ├── VS-06 Đề kiểm tra
│   ├── VS-07 Tự luận
│   ├── VS-08 Flashcards
│   ├── VS-09 Hỏi đáp / chi tiết #/id
│   └── VS-27 Tài liệu tham khảo
├── Xác thực
│   ├── VS-10 Đăng nhập ?next ?as
│   ├── VS-11 Đăng ký
│   └── VS-12 Quên mật khẩu
├── Sinh viên
│   └── VS-15 Tiến độ của tôi
├── Giảng viên / Quản trị
│   ├── VS-16 Soạn bài giảng
│   ├── VS-17 Bài tập & đề
│   ├── VS-18 Chấm bài
│   └── VS-19 Thống kê lớp
├── Quản trị
│   ├── VS-20 Người dùng
│   ├── VS-21 Khóa học & chương
│   └── VS-22 Dashboard
├── Tài khoản
│   ├── VS-23 Hồ sơ
│   ├── VS-24 Cài đặt
│   └── VS-25 Thông báo
└── Lỗi
    ├── VS-13 403 ?need
    └── VS-14 404
```

## 3. Header theo vai trò

| Vai trò | Nhóm điều hướng chính | Khu vực tài khoản |
| --- | --- | --- |
| Khách | Trang chủ · Khóa học · Lab 3D · Luyện tập · Flashcards · Hỏi đáp · Tài liệu | Đăng nhập · Đăng ký |
| Sinh viên | Nhóm công khai + Tiến độ | Avatar, tên, vai trò; Hồ sơ, Bảng điểm, Cài đặt, Đăng xuất |
| Giảng viên | Nhóm công khai + Bài giảng, Bài tập, Chấm bài, Thống kê | Avatar, tên, vai trò; Hồ sơ, Cài đặt, Đăng xuất |
| Quản trị | Trang chủ · Lab 3D · Luyện tập · Flashcards · Hỏi đáp · Tài liệu + Người dùng, Quản lý khóa, Dashboard | Avatar, tên, vai trò; Hồ sơ, Cài đặt, Đăng xuất |

Chuông thông báo hiển thị trên mọi vai trò, kể cả khách; trang thông báo sẽ yêu cầu đăng nhập khi mở.

## 4. Query, hash và deep link

| Route | Tham số | Hành vi |
| --- | --- | --- |
| `pages/lesson-view.html` | `?id=1` | Nạp bài giảng theo ID; không có bài → empty state trong trang |
| `pages/login.html` | `?next=my-progress.html` | Quay lại đúng trang sau khi đăng nhập; chỉ nhận tên HTML an toàn |
| `pages/login.html` | `?as=student|teacher|admin` | Điền sẵn email demo và mật khẩu `123456` |
| `pages/403.html` | `?need=teacher,admin` | Hiển thị vai trò được phép |
| `pages/qa.html` | `#/12` | Mở chi tiết câu hỏi ID 12; không tồn tại → empty state “Không tìm thấy câu hỏi” |
| `pages/vector-visual.html` | `#mod-2d`, `#mod-3d` | Neo đến khu vực mô phỏng tương ứng |
| `pages/exam-taking.html` | Không có query bắt buộc | Chọn đề mở; nháp đang làm nằm trong `sessionStorage` |

## 5. Quy tắc chuyển hướng và phân quyền

1. Trang có `data-auth` kiểm tra phiên khi `DOMContentLoaded`.
2. Chưa đăng nhập → `pages/login.html?next=<trang hiện tại>`.
3. Đăng nhập nhưng sai vai trò → `pages/403.html?need=<vai trò hợp lệ>`.
4. `pages/profile.html`, `pages/settings.html`, `pages/notifications.html` không dùng redirect cứng; hiển thị **empty state “Cần đăng nhập”** kèm CTA.
5. Thao tác ghi trên trang công khai kiểm tra quyền tại thời điểm bấm nút, ví dụ nộp bài, hỏi đáp, hoàn thành bài giảng.
6. URL `next` được kiểm tra allowlist để không mở đường dẫn ngoài site.

## 6. Footer và điểm truy cập chéo

Footer có 4 nhóm: **Học tập**, **Công cụ**, **Tài khoản**, thương hiệu. Nhóm bạn Shin–Kazama–Nene–Bo–Bút Chì xuất hiện ở chân trang. Mục **Tài liệu tham khảo** nằm trong nhóm Học tập. Các CTA chính:

- Trang chủ → Lab 3D, Khóa học, Flashcards, Hỏi đáp, Tự luận.
- Khóa học → Bài giảng → Lab/Ma trận/Đề/Flashcards.
- Tiến độ → Luyện ma trận, Làm đề, xem chi tiết bài nộp.
- Bài tập → Đề kiểm tra và Chấm bài.
- Chấm bài → Thông báo kết quả cho sinh viên.
- Dashboard → Người dùng, Khóa học, Thống kê lớp.
- Cài đặt → Hồ sơ, Thông báo, Sao lưu & phục hồi.

## Đối chiếu M0

G01 → G02 → G03 / S01 học thử → C01–03. Sinh viên từ S01 đến S02–05, tự luận, hỏi đáp và Tháp. Giảng viên từ T04 đến T01–03. Admin từ A03 đến A01–02. Thanh tài khoản C04–06. C07 từ chối quyền, C08 thiếu tài nguyên. Tên tệp và quyền theo [23 mã đích](screen-list.md).
