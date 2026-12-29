# Visual learning

**Ngày:** 2026-12-19 · **Phân loại:** AS-IS / GAP / PROPOSED tách riêng bên dưới.

## Mục đích và phạm vi
Tài liệu ghi nhận Visual learning dựa trên repository VectorSpace. Source/document review; không khẳng định hành vi browser chưa chạy.

## Nguồn và phương pháp
Đọc HTML/JS/CSS, đối chiếu README, docs/project-proposal.md, screen-list.md, sitemap.md, user-flows.md, states.md. VERIFIED = thấy trong source/docs; PARTIAL = cần runtime; UNKNOWN = thiếu nguồn; PROPOSED = tương lai.

## Kết quả AS-IS
sim2d.js, gl3d.js, banner.js; matrix.js step-by-step; lessons link simulations. Prompt cites 3Blue1Brown/Setosa as references.

## Trạng thái xác minh và evidence
Implementation source evidence; learning gain not measured.

## GAP / TO-BE / đề xuất
Add predict-interact-explain and concept checks.

## Hạn chế
Website URL trong prompt để placeholder. Không truy cập browser/site, không đăng nhập, không sửa code hoặc dữ liệu. O1-O7 và rubric gốc không có trong workspace.

## Tài liệu liên quan
[Index](00-INDEX.md) · ../project-proposal.md · ../screen-list.md · ../sitemap.md · ../user-flows.md · [Câu hỏi mở](40-OPEN-QUESTIONS-AND-LIMITATIONS.md)

## Tham khảo đã mở trong discovery

- [3Blue1Brown — Linear Algebra topic](https://www.3blue1brown.com/topics/linear-algebra): URL chuyển hướng đến trang topic. Nội dung crawl hiện không liệt kê lesson, nên không dùng làm bằng chứng cụ thể về bài học hiện hành.
- [Setosa — Eigenvectors and Eigenvalues, Explained Visually](https://setosa.io/ev/eigenvectors-and-eigenvalues/): giải thích điều kiện Av = λv, cho phép kéo vector/cột ma trận, rồi nối eigenvalue với chuỗi lặp, Fibonacci và steady state. Đây là tham khảo phương pháp, không phải kết luận VectorSpace đã đáp ứng nội dung này.

Link trong design/figma-link.txt là cổng Canvas thiết kế. Công cụ web không tải được trang đó; đây cũng không phải URL ứng dụng được chỉ định trong prompt.
