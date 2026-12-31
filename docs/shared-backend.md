# Bật dữ liệu ghi danh dùng chung

VectorSpace vẫn chạy được ở chế độ demo không cần backend. Ở chế độ đó, dữ liệu ghi danh chỉ nằm trong `localStorage` của trình duyệt. Để sinh viên và giảng viên khác thiết bị cùng thấy một yêu cầu, hãy cấu hình Supabase theo các bước dưới đây.

## 1. Tạo cơ sở dữ liệu Supabase

1. Tạo một project trên Supabase.
2. Trong **SQL Editor**, chạy toàn bộ migration [`supabase/migrations/20261228224500_shared_enrollments.sql`](../supabase/migrations/20261228224500_shared_enrollments.sql).
3. Migration tạo profile, lớp dùng chung, phân công giảng viên, yêu cầu ghi danh, RLS và các RPC có kiểm tra quyền phía database.
4. Để tạo cấu trúc backend cho nội dung giảng dạy và bài nộp/chấm điểm, chạy tiếp migration [`supabase/migrations/20261229160000_shared_teaching_data.sql`](../supabase/migrations/20261229160000_shared_teaching_data.sql). Migration này thêm bảng JSONB có RLS cho nội dung theo lớp và bảng bài nộp riêng; RPC chỉ trả phần nội dung đã xuất bản, không trả `private_data` hoặc đáp án/lời giải câu hỏi. Migration chỉ tạo schema và RPC, **không tự chuyển dữ liệu trong `localStorage` và cũng chưa khiến các trang frontend tự đồng bộ**. Cần cập nhật ứng dụng để gọi các API này trước khi dùng làm dữ liệu chung.
5. Chạy migration [`supabase/migrations/20261230080000_pending_student_accounts.sql`](../supabase/migrations/20261230080000_pending_student_accounts.sql) để bật trạng thái `pending` cho tài khoản sinh viên mới và các RPC duyệt/từ chối tài khoản.
6. Chạy migration [`supabase/migrations/20261231095900_first_read_progress.sql`](../supabase/migrations/20261231095900_first_read_progress.sql) để bật lưu tiến độ đọc đầu tiên qua Supabase. Migration tạo bảng có khoá duy nhất `(student_id, lesson_id)` và RPC kiểm tra `first_visit_id`/`is_locked` ở phía server.
7. Chạy migration [`supabase/migrations/20261231120000_shared_signup_review.sql`](../supabase/migrations/20261231120000_shared_signup_review.sql) để tạo hàng chờ duyệt đăng ký dùng chung. Nếu đã có tài khoản mới nhưng chưa xuất hiện, chạy tiếp [`supabase/migrations/20261231180000_repair_missing_signup_review_requests.sql`](../supabase/migrations/20261231180000_repair_missing_signup_review_requests.sql) để bổ sung tài khoản pending bị bỏ sót trong 30 ngày gần nhất.
8. Chạy migration [`supabase/migrations/20261231200000_shared_account_review_sync.sql`](../supabase/migrations/20261231200000_shared_account_review_sync.sql) để đồng bộ quyết định duyệt/từ chối giữa quản lý người dùng và thống kê lớp. Tài khoản đăng ký vai trò giảng viên chỉ xuất hiện trong hàng chờ quản trị viên.

9. Chạy migration [`supabase/migrations/20261231212000_admin_reapprove_rejected_signup.sql`](../supabase/migrations/20261231212000_admin_reapprove_rejected_signup.sql) để hiển thị tài khoản sinh viên bị từ chối trong trang thống kê lớp và bật nút **Duyệt lại**. RPC cập nhật đồng thời `profiles` và `signup_review_requests` để các trang dùng chung cùng trạng thái.

## 2. Cấp tài khoản giảng viên/quản trị

Đăng ký sinh viên từ VectorSpace hoặc tạo tài khoản trong **Authentication → Users**. Tài khoản đăng ký mới phải được duyệt trước khi đăng nhập. Chỉ quản trị viên Supabase mới được nâng vai trò và phân công giảng viên; người dùng không thể tự cấp quyền từ trình duyệt.

Sau migration `20261230080000_pending_student_accounts.sql`, tài khoản sinh viên đăng ký qua VectorSpace ở trạng thái `pending`. Giảng viên phụ trách hoặc quản trị viên có thể duyệt/từ chối tài khoản tại mục **Tài khoản sinh viên chờ duyệt** trên trang Thống kê lớp. Tài khoản mới chỉ đăng nhập sau khi được duyệt.

Sau khi tạo tài khoản, chạy các lệnh sau trong **SQL Editor**, thay email bằng tài khoản giảng viên của bạn:

```sql
update public.profiles
set role = 'teacher'
where email = 'teacher@vs.edu.vn';

insert into public.course_instructors (course_id, user_id)
select 1, id
from public.profiles
where email = 'teacher@vs.edu.vn'
on conflict do nothing;
```

Để cấp quyền quản trị, chạy lệnh riêng bằng tài khoản Supabase đáng tin cậy:

```sql
update public.profiles
set role = 'admin'
where email = 'admin@vs.edu.vn';
```

Khóa `1` là CSE122 trong dữ liệu mẫu. Khóa 2 và 3 đang đóng ghi danh; trạng thái mở được quản lý trong `public.shared_courses`.

Để mở một khóa học dùng chung, quản trị viên có thể chạy ví dụ:

```sql
update public.shared_courses
set is_open = true
where course_id = 2;
```

Sau đó thêm phân công giảng viên cho khóa đó bằng cách dùng `course_id = 2` trong câu lệnh `insert` ở trên.

## 3. Cấu hình frontend

Mở [`js/shared-config.js`](../js/shared-config.js), điền **Project URL** và **anon/public key** trong **Project Settings → API**:

```js
window.VS_SHARED_CONFIG = {
  supabaseUrl: "https://<project-ref>.supabase.co",
  supabaseAnonKey: "<publishable-or-anon-key>"
};
```

Chỉ dùng khóa public/anon trong frontend. **Không bao giờ** điền `service_role` hoặc secret key vào file JavaScript, GitHub Pages hay tin nhắn. RLS và RPC trong migration là lớp kiểm tra quyền; không bỏ chúng để “sửa” lỗi kết nối.

Sau khi commit và deploy GitHub Pages, mọi người mở cùng địa chỉ trang web, đăng nhập/đăng ký bằng tài khoản Supabase và dùng chung yêu cầu ghi danh. Supabase Auth xác thực tài khoản; PostgreSQL lưu yêu cầu, quyết định, lý do từ chối và sĩ số lớp.

Trong **Authentication → URL Configuration**, thêm địa chỉ trang `pages/forgot-password.html` của GitHub Pages vào danh sách redirect được phép để email khôi phục mật khẩu quay về đúng website.

## Phạm vi và giới hạn

- Dữ liệu **tài khoản đăng nhập và ghi danh** được chia sẻ qua Supabase.
- Tiến độ đọc bài được chia sẻ giữa thiết bị khi đã chạy migration `20261231095900_first_read_progress.sql` và sinh viên đăng nhập bằng Supabase. Chỉ phiên đọc đầu được tăng phần trăm; chuyển tab chỉ lưu, còn rời bài/mở phiên mới sẽ khóa. Các request sau khi khóa chỉ nhận lại phần trăm đã chốt.
- Ở chế độ demo/khách, tiến độ dùng localStorage theo khóa `vectorspace_progress:${studentId}:${lessonId}`; chế độ này không đồng bộ giữa thiết bị. Giá trị cũ `vs_lesson_read_<lessonId>` được chuyển một lần thành bản ghi đã khóa cho sinh viên hợp lệ đầu tiên mở bài đó, sau đó khóa cũ bị xóa để không chia sẻ tiến độ giữa các tài khoản.
- Nội dung bài học, bài nộp, điểm, Q&A và các dữ liệu demo khác vẫn là dữ liệu cục bộ riêng cho đến khi được chuyển riêng sang backend.
- Các tài khoản mẫu trong `js/data.js` không tự trở thành tài khoản Supabase. Tạo chúng trong Supabase Authentication nếu muốn dùng lại email demo; mật khẩu demo cục bộ không được gửi sang backend.
- Đăng ký backend chỉ tạo sinh viên. Quản trị viên Supabase phải chủ động cấp vai trò giảng viên/quản trị và gán giảng viên vào lớp.
- Nếu để trống cấu hình, app vẫn chạy ở chế độ demo cục bộ và hiển thị cảnh báo; chế độ đó không chia sẻ dữ liệu giữa trình duyệt.
