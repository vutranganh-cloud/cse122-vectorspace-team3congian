# Mục tiêu CSE122 và mở rộng V3

- O1. Biến bài toán dạy–học Đại số tuyến tính thành sản phẩm Frontend có hành trình người dùng rõ ràng.
- O2. Cung cấp đầy đủ giao diện cho từng vai trò: Khách, Sinh viên, Giảng viên, Quản trị viên.
- O3. Thể hiện CRUD/trạng thái nghiệp vụ: chương, bài giảng, bài tập, đề, nộp bài, chấm điểm.
- O4. Dùng JavaScript/DOM để mô phỏng vector và phép biến đổi ma trận, tìm kiếm, lọc, kiểm tra hợp lệ, thẻ, trạng thái.
- O5. Xây dựng dữ liệu bằng mock API.
- O6. Thiết kế ít nhất 3 cách truyền đạt kiến thức trực quan (mục 11) đặc thù môn Đại số tuyến tính.
- O7. (Tùy chọn) Bổ sung AI hỗ trợ sinh đề, giải thích phép toán ma trận khi nhóm có hứng thú.

| Vấn đề | Cơ chế thiết kế | Vị trí trong hành trình | Minh chứng nghiệm thu |
|---|---|---|---|
| P1. Khó hình dung vector, phép cộng và ánh xạ 2D/3D | Kéo đầu mút vector, thay đổi cột ma trận, lưới trước/sau, thay tọa độ, xoay góc nhìn; công thức cập nhật tức thời | Gallery, bài học, lab | Thay giá trị thật → đồ thị, tọa độ, kết quả thay cùng lúc |
| P2. Phép toán ma trận thủ công nhiều bước, dễ sai và chán | Máy tính từng bước, pivot, highlight dòng, tự thực hiện, tiến/lùi, giải thích sai | Practice và bài học | Chấp nhận nhiều trình tự hàng hợp lệ, phát hiện bước không hợp lệ |
| P3. Học liệu không gian con/cơ sở/chiều rời rạc | Lộ trình 40 bài, đồ thị phụ thuộc, tìm kiếm, hệ thống ôn tập, flashcards | Lesson, progress, flashcards | Từ kết quả sai điều hướng đúng bài tiên quyết, có lịch ôn |
| P4. Giảng viên khó chấm và phát hiện hiểu sai | Ngân hàng câu hỏi, chấm xác định, rubric tự luận, phản hồi, thống kê lỗi | Assignment, grading, stats | Giao bài → nộp → chấm → phản hồi → biểu đồ cập nhật |
| P5. Lười đọc giáo trình nhiều chữ | Mỗi micro-lesson 3–7 phút, hình trước chữ, các tầng đọc, hoạt động thay vì cuộn dài | Lesson | Có thể tương tác trước khi đọc; vẫn phải hiểu nội dung cốt lõi để đạt mastery |
| P6. Thiếu động lực, không biết học làm gì | Tình huống đời sống, nhiệm vụ thực tế, dự án, tiến độ cá nhân | Mở bài, lab, cuối chương | Ví dụ chỉ rõ kiến thức nào và cách dùng; nhiệm vụ có đích và đánh giá |
| P7. Học thuộc công thức, không hiểu bản chất | Predict–Observe–Explain, lý giải điều kiện, chứng minh, phản ví dụ, Feynman | Các bước học sâu | Bài kiểm tra khái niệm, lý giải, phản ví dụ tách khỏi bài tính toán |
| P8. Mau quên, hổng kiến thức, khó vận dụng | Diagnostic, bản đồ năng lực, spaced repetition, gợi ý tăng dần, bài ôn liên chương | Trước/sau bài | Sai khái niệm → đề xuất học lại → thử lại → cập nhật dữ liệu |

|Vấn đề|Mục tiêu|Đường đi|Kiểm chứng|
|---|---|---|---|
|P1|O1 O4 O6|G03 S01 F02|SIM02, SIM06, SIM16|
|P2|O4 O6|S02 F02|SIM05, SIM08|
|P3|O1 O6|S01 S05 F07|QA-L25, E2E-F07|
|P4|O2 O3 O5|T01–T04 A01–A03|E2E-F01, F03–F06|
|P5|O1 O6|S01 T01|PDF07|
|P6|O1 O5|S04 Tháp|PDF06|
|P7|O4 O6 O7 tùy chọn|S01 S03|DTEST11, E2E-F05|
|P8|O1 O5|S04 S05|E2E-F07|

P1–P4 xuất phát từ học phần, P5–P8 mở rộng theo V3. O7 chỉ xét ở M7. Mỗi route nối qua ID trong CSV tới chủ trì, test và minh chứng. Hồ sơ thực tế cần link thẻ, nhánh, commit, PR, nhận xét chéo, OBS và khai báo AI.
