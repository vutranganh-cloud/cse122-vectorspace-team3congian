# Website inventory

**Ngày:** 2026-12-19 · **Phân loại:** AS-IS / GAP / PROPOSED tách riêng bên dưới.

## Mục đích và phạm vi
Tài liệu ghi nhận Website inventory dựa trên repository VectorSpace. Source/document review; không khẳng định hành vi browser chưa chạy.

## Nguồn và phương pháp
Đọc HTML/JS/CSS, đối chiếu README, docs/project-proposal.md, screen-list.md, sitemap.md, user-flows.md, states.md. VERIFIED = thấy trong source/docs; PARTIAL = cần runtime; UNKNOWN = thiếu nguồn; PROPOSED = tương lai.

## Kết quả AS-IS
26 trang app: 403,404, admin-courses, admin-dashboard, admin-users, assignment-manager, class-stats, courses, essay-practice, exam-taking, flashcards, forgot-password, grading, index, lesson-editor, lesson-view, login, matrix-practice, my-progress, notifications, profile, puzzle-tower, qa, register, settings, vector-visual. design-handoff là trang handoff.

## Trạng thái xác minh và evidence
Static routes; roles qua data-auth. puzzle-tower.html không có trong screen-list VS-01..25/sitemap, nhưng team-assignment ghi VS-26: tài liệu lệch.

## GAP / TO-BE / đề xuất
Source: root HTML, docs/screen-list.md, sitemap.md, team-assignment.md. Chưa runtime test.

## Hạn chế
Website URL trong prompt để placeholder. Không truy cập browser/site, không đăng nhập, không sửa code hoặc dữ liệu. O1-O7 và rubric gốc không có trong workspace.

## Tài liệu liên quan
[Index](00-INDEX.md) · ../project-proposal.md · ../screen-list.md · ../sitemap.md · ../user-flows.md · [Câu hỏi mở](40-OPEN-QUESTIONS-AND-LIMITATIONS.md)
