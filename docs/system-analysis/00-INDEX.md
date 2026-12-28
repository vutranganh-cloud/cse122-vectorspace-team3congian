# VectorSpace — Bộ tài liệu phân tích hệ thống

**Ngày khảo sát:** 2026-12-19 · **Đối tượng:** bản mã tĩnh trong workspace · **Phương pháp:** đọc HTML/JS/CSS, README và tài liệu bàn giao; chưa chạy trình duyệt trong phiên này.

## Phạm vi và kết luận discovery

Repository là VectorSpace, demo hỗ trợ dạy và học Đại số tuyến tính CSE122. Phần mềm có 26 trang HTML ứng dụng (trong đó `design-handoff.html` là cổng bàn giao thiết kế, không phải màn hình nghiệp vụ), JavaScript thuần, CSS và dữ liệu mô phỏng lưu trong trình duyệt. Đề xuất gốc nằm ở `docs/project-proposal.md`; mô tả triển khai ở `README.md`. Website URL và repository URL trong prompt vẫn là placeholder; URL công khai trong `design/figma-link.txt` là demo Canvas, không xác minh được đang chạy trong báo cáo này.

## Thứ tự đọc

1. [Tóm tắt điều hành](01-EXECUTIVE-SUMMARY.md), [bối cảnh](02-PROJECT-CONTEXT.md), [kiểm kê màn hình](03-WEBSITE-INVENTORY.md), [vai trò](04-STAKEHOLDERS-AND-ACTORS.md).
2. [Yêu cầu](05-REQUIREMENTS-ANALYSIS.md), [phân rã](06-FUNCTIONAL-DECOMPOSITION.md), [function catalog](07-FUNCTION-CATALOG.md), nghiệp vụ [08–13](08-BUSINESS-PROCESSES.md).
3. Đánh giá học tập [14–19](14-CURRICULUM-COVERAGE.md), UX [20–21](20-UX-UI-AUDIT.md), kỹ thuật [22–27](22-FRONTEND-ARCHITECTURE.md).
4. Xác minh [28–31](28-FUNCTIONAL-TEST-CASES.md), khoảng cách và kế hoạch [32–38](32-GAP-ANALYSIS.md), [39](39-FINAL-ASSESSMENT.md), [40](40-OPEN-QUESTIONS-AND-LIMITATIONS.md).

## Danh sách tài liệu

| Mã | Tài liệu | Nội dung |
|---|---|---|
| 00 | Index | Phạm vi, nguồn và cách đọc |
| 01–07 | Tóm tắt, bối cảnh, inventory, actors, requirements, FDD, function catalog | AS-IS và mục tiêu |
| 08–13 | Quy trình, business rules, use case, CRUD, state, RBAC | Phân tích nghiệp vụ |
| 14–19 | Curriculum, lộ trình, nội dung, phương pháp trực quan, mô phỏng toán, ví dụ | Đánh giá học liệu |
| 20–27 | UX, sitemap, kiến trúc, source trace, data/ERD, mock API, traceability | Phân tích kỹ thuật |
| 28–31 | Test case, toán học, NFR, bug report | Xác minh và hạn chế |
| 32–40 | Gap, MVP, backlog, roadmap, phân công, bàn giao, AI, kết luận, câu hỏi | Khuyến nghị |

## Nguồn evidence

- `README.md`; `docs/project-proposal.md`; `docs/screen-list.md`; `docs/sitemap.md`; `docs/user-flows.md`; `docs/states.md`; `docs/team-assignment.md`; `docs/ai-usage-report.md`.
- Mã nguồn: `js/data.js`, `js/api.js`, `js/main.js`, `js/matrix.js`, `js/sim2d.js`, `js/gl3d.js`, `js/banner.js`; HTML ứng dụng và CSS gốc.
- Tài liệu thiết kế: `design/figma-link.txt`, `design-handoff.html`, `assets/mockups/`.

## Quy ước bằng chứng

`VERIFIED` nghĩa là đã thấy trong mã nguồn hoặc tài liệu repository; không đồng nghĩa với thao tác runtime/browser. `PARTIAL` là hiện diện một phần hoặc mô tả thiết kế chưa được đối chiếu runtime. `UI ONLY` là có giao diện nhưng logic chưa chứng minh. `UNKNOWN` là thiếu bằng chứng. `PROPOSED` là khuyến nghị. Không có backend/API server; các endpoint được nhắc đến là không áp dụng, do mock API là lớp JavaScript trên localStorage.

## Tài liệu liên quan

Tài liệu bàn giao hiện có ở `../` (sitemap, screen-list, user-flows, states, component, proposal). Báo cáo này bổ sung phân tích, không ghi đè chúng. Những chỗ lệch số đếm và hạng mục chưa kiểm thử được nêu tại [40](40-OPEN-QUESTIONS-AND-LIMITATIONS.md).
