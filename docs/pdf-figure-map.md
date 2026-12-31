# Kiểm tra hình theo vị trí in

[Ảnh thu nhỏ 10 trang theo thứ tự trái sang phải](m0-pages.jpg). Trang 2, 3 và 9 lần lượt có ma trận vấn đề, tiến trình 20 bước và danh mục lab. Ở trang 5–8, chú thích lệch nội dung. Dùng hình thực tế để gán đích, giữ số theo vị trí.

| PDF – vị trí | Nội dung ảnh thực tế | Đích triển khai / nghiệm thu |
|---|---|---|
| Trang 1, Hình 1 | Trái landing VectorSpace, vector/orb 3D và CTA; phải editor visual/học thuật, công thức | G01 index mini lab/CTA; T01 editor hai preview/publish; S01 renderer dùng chung |
| Trang 4, Hình 2 | 3 đồ thị x/3, x², x+3; bên phải tách 3 trục Mv | SIM01/03/06; §4.3.1; kéo, nhập và kiểm tổ hợp |
| Trang 5, trên (caption H3) | Matrix Pipeline, highlight hàng-cột, ô kết quả, tự khớp kích thước | SIM05 L09 §4.3.3; kiểm n=p, tránh cảnh báo sai |
| Trang 5, dưới (caption H4) | Gauss-Jordan, pivot, rank/det, step; độc lập/phụ thuộc | SIM08/10/13 §4.3.4; step thật, số cập nhật |
| Trang 6, trên (caption H5) | Tịnh tiến 2D vs 3D z=1, S(tx,ty), slider | SIM06 L27–28; §4.3.4; affine khác linear |
| Trang 6, dưới (caption H6) | Tháp Giải Đố 3 thẻ Lego, TN≠NT, Eigen | §4.3.5; nhiệm vụ, sao/XP dựa kết quả |
| Trang 7, H7 | Bốn quadrant Markov, LS, SVD, PCA | Hub + 4 lab tái sử dụng HTML nguồn theo §5.5 |
| Trang 8, trên (caption H8) | Quỹ tiệm bánh 4×3×(3×2), confusion matrix | SIM05 L06–09 §4.3.2, live output & accuracy |
| Trang 8, dưới (H9) | Switch Trực quan/Học thuật, code C++/Python, Av=λv, Chỗ tôi bị kẹt | S01/T01 §4.3.6, switch giữ state và review/dashboard |
| Trang 10, H10 | Dashboard GV (120 SV,78%,72%), phân tích điểm kẹt; 4 role ↔ 23 trang ↔ 4 lõi | T04/A03; KPI tính từ mock data, không hard-code số trên ảnh; kiến trúc frontend/mock đúng DOCX |

## Kịch bản dự kiến • NOT RUN

| ID | Kịch bản | Kết quả bắt buộc |
|---|---|---|
| PDF01 | 3 đồ thị x/3, x², x+3, kiểm T(0), cộng/nhân vô hướng; sửa v3D/M | Linear vs affine đúng; Mv=ΣMvᵢ, graph/input cùng state |
| PDF02 | Tiệm bánh & confusion matrix fixture §4.3.2; sửa đầu vào | B=[[1200,600],[950,1900],[1000,500],[150,0]], accuracy 85%; tổng 0 N/A |
| PDF03 | Pipeline 2×3·3×2, thử 2×3·2×2, auto-match | B=[[13,5],[3,6]], highlight đúng, cảnh báo chỉ khi sai; giữ/cắt/thêm ô có confirm |
| PDF04 | Gauss fixture trang 5, kéo 2 cột độc lập/phụ thuộc | det=-1, rank=3, nghiệm (1,2,3); pivot/step đúng; dim/dep cập nhật |
| PDF05 | Affine S(1.8,1.2), điểm (2,3,1), z=0, gốc R² | (3.8,4.2,1), z=0 cố định, affine R² không linear; hai view đồng bộ |
| PDF06 | Ba tầng Tháp, sai/đúng, reload/luyện lại | Engine kiểm thật, sao có tiêu chí, XP không trùng |
| PDF07 | Switch Trực quan/Học thuật, code snippet, mark “Chỗ tôi bị kẹt”, reload/review/resolve | Giữ lab/answer; marker đúng block, persisted, lịch ôn và GV aggregate cập nhật |
| PDF08 | H01–H06 §5.5e | 4 lab HTML regression pass theo test thật, giữ nguyên nguồn |
