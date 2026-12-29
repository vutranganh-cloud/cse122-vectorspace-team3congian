# CRUD

**Ngày:** 2026-12-19 · **Phân loại:** AS-IS / GAP / PROPOSED tách riêng bên dưới.

## Mục đích và phạm vi
Tài liệu ghi nhận CRUD dựa trên repository VectorSpace. Source/document review; không khẳng định hành vi browser chưa chạy.

## Nguồn và phương pháp
Đọc HTML/JS/CSS, đối chiếu README, docs/project-proposal.md, screen-list.md, sitemap.md, user-flows.md, states.md. VERIFIED = thấy trong source/docs; PARTIAL = cần runtime; UNKNOWN = thiếu nguồn; PROPOSED = tương lai.

## Kết quả AS-IS
User admin; course/chapter admin; lesson teacher/admin; assignments/exams/questions teacher; submission student; grade teacher; Q&A authenticated; preferences local browser.

## Trạng thái xác minh và evidence
localStorage, không DB/API. Persistence sau reload chưa verify.

## GAP / TO-BE / đề xuất
Kiểm tra cascade, constraints, quota và filter per resource.

## Hạn chế
Website URL trong prompt để placeholder. Không truy cập browser/site, không đăng nhập, không sửa code hoặc dữ liệu. O1-O7 và rubric gốc không có trong workspace.

## Tài liệu liên quan
[Index](00-INDEX.md) · ../project-proposal.md · ../screen-list.md · ../sitemap.md · ../user-flows.md · [Câu hỏi mở](40-OPEN-QUESTIONS-AND-LIMITATIONS.md)
