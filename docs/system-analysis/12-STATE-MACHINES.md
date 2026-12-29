# State machines

**Ngày:** 2026-12-19 · **Phân loại:** AS-IS / GAP / PROPOSED tách riêng bên dưới.

## Mục đích và phạm vi
Tài liệu ghi nhận State machines dựa trên repository VectorSpace. Source/document review; không khẳng định hành vi browser chưa chạy.

## Nguồn và phương pháp
Đọc HTML/JS/CSS, đối chiếu README, docs/project-proposal.md, screen-list.md, sitemap.md, user-flows.md, states.md. VERIFIED = thấy trong source/docs; PARTIAL = cần runtime; UNKNOWN = thiếu nguồn; PROPOSED = tương lai.

## Kết quả AS-IS
Seed/constants: user active/pending/locked/rejected; course active/draft/archived; lesson draft/published; exam/assignment open/closed; submission submitted/pendingGrade/graded/cancelled.

## Trạng thái xác minh và evidence
Enums có ở api.js; chuyển trạng thái page-level cần rà riêng.

## GAP / TO-BE / đề xuất
Không thêm trạng thái chỉ có trong tài liệu proposal.

## Hạn chế
Website URL trong prompt để placeholder. Không truy cập browser/site, không đăng nhập, không sửa code hoặc dữ liệu. O1-O7 và rubric gốc không có trong workspace.

## Tài liệu liên quan
[Index](00-INDEX.md) · ../project-proposal.md · ../screen-list.md · ../sitemap.md · ../user-flows.md · [Câu hỏi mở](40-OPEN-QUESTIONS-AND-LIMITATIONS.md)
