# RBAC

**Ngày:** 2026-12-19 · **Phân loại:** AS-IS / GAP / PROPOSED tách riêng bên dưới.

## Mục đích và phạm vi
Tài liệu ghi nhận RBAC dựa trên repository VectorSpace. Source/document review; không khẳng định hành vi browser chưa chạy.

## Nguồn và phương pháp
Đọc HTML/JS/CSS, đối chiếu README, docs/project-proposal.md, screen-list.md, sitemap.md, user-flows.md, states.md. VERIFIED = thấy trong source/docs; PARTIAL = cần runtime; UNKNOWN = thiếu nguồn; PROPOSED = tương lai.

## Kết quả AS-IS
Guest public; Student my-progress; Teacher/Admin editor/assignment/grading/stats; Admin users/courses/dashboard; logged-in profile/settings/notifications.

## Trạng thái xác minh và evidence
Client guard main.js, không phải security boundary.

## GAP / TO-BE / đề xuất
Test route × role × mutation; production enforce server-side.

## Hạn chế
Website URL trong prompt để placeholder. Không truy cập browser/site, không đăng nhập, không sửa code hoặc dữ liệu. O1-O7 và rubric gốc không có trong workspace.

## Tài liệu liên quan
[Index](00-INDEX.md) · ../project-proposal.md · ../screen-list.md · ../sitemap.md · ../user-flows.md · [Câu hỏi mở](40-OPEN-QUESTIONS-AND-LIMITATIONS.md)
