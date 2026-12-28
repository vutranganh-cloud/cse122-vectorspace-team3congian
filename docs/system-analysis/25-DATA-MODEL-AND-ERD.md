# Data model

**Ngày:** 2026-12-19 · **Phân loại:** AS-IS / GAP / PROPOSED tách riêng bên dưới.

## Mục đích và phạm vi
Tài liệu ghi nhận Data model dựa trên repository VectorSpace. Source/document review; không khẳng định hành vi browser chưa chạy.

## Nguồn và phương pháp
Đọc HTML/JS/CSS, đối chiếu README, docs/project-proposal.md, screen-list.md, sitemap.md, user-flows.md, states.md. VERIFIED = thấy trong source/docs; PARTIAL = cần runtime; UNKNOWN = thiếu nguồn; PROPOSED = tương lai.

## Kết quả AS-IS
Backup collections: users,courses,chapters,lessons,assignments,exams,questions,submissions,qa,notifications,flashcards,activity. FK-like IDs in course/chapter/lesson/submission records.

## Trạng thái xác minh và evidence
Local JSON, no transaction; partial validation.

## GAP / TO-BE / đề xuất
Add referential integrity/orphan tests.

## Hạn chế
Website URL trong prompt để placeholder. Không truy cập browser/site, không đăng nhập, không sửa code hoặc dữ liệu. O1-O7 và rubric gốc không có trong workspace.

## Tài liệu liên quan
[Index](00-INDEX.md) · ../project-proposal.md · ../screen-list.md · ../sitemap.md · ../user-flows.md · [Câu hỏi mở](40-OPEN-QUESTIONS-AND-LIMITATIONS.md)
