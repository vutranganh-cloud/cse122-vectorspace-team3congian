# Đường cơ sở • kiểm tra mã tĩnh

Bản HTML độc lập trong sources/ giống từng byte. Các nguồn còn lại tra theo tên tại Downloads hoặc system-analysis. SHA-256

- vectorspace_ph_ng_th_nghi_m_ch_ng_7_8.html • 87597 byte • 6de74d929c6dfe7a1f34ba10dcc5c0b85136b0d833c6ab3947e81b036d185d39
- Học-phần.docx • 41017 byte • b3e574e30555223bfc9d25211cb8811d30cb1855eeea67bfd785164696dfaeb0
- Kế-Hoạch-Tổng-Thể-Đặc-Tả-VectorSpace-Đại-Số-Tuyến-Tính-Trực-Quan (1).pdf • 12735305 byte • ae2e27ed0352158fe9e09c131bae882c4f0235426eecec49cc48eb1aa59c1d8b
- DSTT.pdf • 3477845 byte • c73909d1752bab4d855b6f5b2bd9fc675d33cb28016caa3f6289e643b0d8a37b
- MASTER_PROMPT_VECTORSPACE_CSE122_V3.md • 181779 byte • ccbeee07fac5a1259b246e095c741f123f2591c1bc735b6f1e025c04cb9bd613
- VectorSpace-System-Analysis.docx • 12003 byte • 1b8590dee47648970a70c34a49e925e9b78dc35258eb7eb0cb82e6c0aabf7e43

| Source hiện có | ID đích / bài / màn hình | Các hành vi cần giữ và phát triển |
|---|---|---|
| #gridFrame, .quad, #btnGlobalPlay, #btnScreenshotMode, setMaximized | Hub Chương 7–8 tại vector-visual.html?group=advanced | 4 quadrant 2×2 Markov trên trái, LS trên phải, SVD dưới trái, PCA dưới phải; expand từng panel/Esc quay về, global play/pause, chế độ trình chiếu ẩn controls có cách thoát; mobile 1 cột. |
| markovLab, #canvasMarkov, #markovPopover, #markovGrid, #btnMarkovEdit, #btnMarkovRandom, #btnMarkovReset, #markovReadout | SIM18 / L35 / Gallery & lesson | Đồ thị 3 nodes, cạnh có hướng/self-loop; popover slider P chuẩn hóa hàng, random/reset, nhấp node đặt 100% phân phối đầu, biểu đồ quỹ đạo và π; bổ sung numeric matrix, step/back và mode 2 trạng thái. |
| lsLab, #canvasLS, #btnLSSquares, #btnLSManual, #btnLSShuffle, #btnLSReset, #lsReadout | SIM22 / L38 | Kéo điểm, click thêm, dblclick/contextmenu xóa; tự fit/tự kéo đường; ô vuông residual; shuffle/reset; bổ sung input điểm/nút xóa accessible, phương trình/SSE/R² thật, so với nghiệm tối ưu. |
| svdLab, #canvasSVD, #svdRankSlider, #svdRankVal, #svdReadout, #btnSVDSweep, #btnSVDMode | SIM23 / L39 | Ảnh ma trận grayscale face/VS 20×20, 3 panel rank thấp→cao, k=1..20, sweep, đổi ảnh, tooltip; thêm ảnh gốc, năng lượng Frobenius, reconstruction error, số hệ số lưu, singular values, local image tùy chọn. |
| pcaLab, #canvasPCA, #btnPCAProject, #btnPCANew, #pcaReadout | SIM24 / L40 | Đám mây 3D tọa độ thật, orbit yaw/pitch, mặt chính tím, hai trục PC1/PC2 amber, đường chiếu, Project/Restore, tạo cloud; bổ sung sửa điểm/table/drag thật, PC scores scatter 2D, center/covariance/scree chart. |
| jacobiEigenSymmetric, attachCanvasResizer, showTooltip, loop(ts), CSS tokens | Math engine, render scheduler, canvas utils | Tách hàm toán thuần, utilities resize/dpr; tooltip accessible không chỉ hover; quản lý RAF/lifecycle. Jacobi cho symmetric, không dùng cho arbitrary matrix. |

| Hạng mục | Hiện trạng trong source | Yêu cầu đích |
|---|---|---|
| Markov convention | DEFAULT_WEIGHTS=[[.58,.28,.14],[.28,.58,.14],[.28,.28,.44]], chuẩn hóa hàng; recurrence p(t)=p(0)P^t vector hàng nhưng một comment viết theo cột | Giữ mode hàng rõ ràng, nếu engine vector cột dùng A=Pᵀ. π=(.4,.4,.2); e₀ sau 1 bước (.58,.28,.14), tổng 1. |
| Markov convergence | Slider nguồn luôn dương, 80 vòng power iteration từ phân phối đều; không đủ để kết luận mọi P hội tụ | Mode nâng cao cho 0/1, validate hàng tổng 0 và xác suất âm, không “chuẩn hóa” invalid. Kiểm π qua residual, phân biệt multiple stationary/periodic/nonconvergent. Trajectory/graph/readout thống nhất; step/back thật. |
| LS metrics | computeOLS kẹp R² ≥0 và SST gần 0 cho 1; x đồng nhất cho slope=0 | Manual R² có thể âm, không clamp; SST=0 ghi N/A/quy ước rõ; hạng thiếu không gán nghiệm duy nhất. OLS kiểm rᵀA≈0. |
| LS direct | Drag point/line, thêm/xóa bằng click/dblclick/contextmenu và hover tooltip | Tách mode, thêm input/bảng/nút xóa rõ, Undo, touch/keyboard và pointer capture. Phần dư dọc theo y; ô vuông eᵢ² theo dữ liệu, không suy diện tích số học từ tỷ lệ pixel khác trục. |
| SVD math | computeSVD từ AᵀA qua Jacobi; U=Av/σ cho σ đủ lớn, U zero columns khi σ=0, N=20 | Chỉ tuyên bố thin compact/rank-k nếu U chưa đủ cơ sở trực chuẩn; full SVD cần hoàn thiện nullspace basis. Jacobi kiểm hội tụ/symmetry/residual, chỉ clamp eigen âm rất nhỏ do sai số PSD; không clamp eigen âm của ma trận đối xứng tổng quát. AᵀA không ổn định nhất với ill-conditioned; dùng thư viện tốt/giới hạn nếu cần. |
| SVD UI truth | Tooltip k2 round(targetK*0.4) và cap12 khác draw *0.36 cap10; readout ghi % thông tin | Một state panelRanks dùng cả draw và tooltip, k thật; original vs reconstruction. % năng lượng Frobenius Σσᵢ²/Σσ² không phải % thông tin ngữ nghĩa, zero-energy N/A. Số hệ số k(m+n+1), ratio có thể <1, không nói luôn nén lợi. Tính lỗi trên ma trận chưa clipping. |
| PCA math | covariance chia n−1 và Jacobi, currV nội suy từng phần tử không đảm bảo trực chuẩn; dùng trực tiếp nVec nội suy để chiếu | Toán dùng basis đã kiểm trực chuẩn, animation chỉ nội suy vị trí render hoặc re-orthonormalize. Scores Wᵀ(p−μ), reconstruction μ+Wscore, residual vuông góc; eigen sign lặp xử lý đúng không áp hướng duy nhất. |
| PCA edit / edges | 20 điểm random, total fallback 1; drag hiện chỉ xoay camera | Tách edit-point/orbit, kéo và nhập điểm thật qua axis/plane, covariance và PC cập nhật. n<2/variance=0 báo N/A; eigen lặp có nhiều basis hợp lệ; dùng fixture seed reproducible. |
| Lifecycle | attachCanvasResizer không trả disposer, listeners window, RAF vĩnh viễn, SVD rebuild mỗi frame; global Pause vẫn có interpolation/inertia | Cache reconstruction theo image,k, compute khi dirty; dispose observer/listeners/RAF; pause & reduced motion đúng, test mount/unmount nhiều lần. Numeric không phụ thuộc FPS. |

## Điểm đối chiếu trực tiếp trong bản lưu

- Dòng 694 • function attachCanvasResizer(canvas, onResize) {
- Dòng 776 • function jacobiEigenSymmetric(A_in, maxSweeps = 40) {
- Dòng 885 • function normalizeP() {
- Dòng 904 • function recomputeTrajectories() {
- Dòng 1413 • function computeOLS() {
- Dòng 1433 • r2 = ssTot > 1e-8 ? Math.max(0, 1 - ssRes / ssTot) : 1;
- Dòng 1805 • function computeSVD(A) {
- Dòng 1842 • function reconstruct(k) {
- Dòng 1906 • const ks = [2, Math.max(2, Math.min(12, Math.round(targetK * 0.4))), targetK];
- Dòng 2039 • const k2 = Math.max(2, Math.min(10, Math.round(targetK * 0.36)));
- Dòng 2144 • function computePCA() {
- Dòng 2440 • function loop(ts) {

## Ca nghiệm thu M4 • NOT RUN

| ID | Hành động/fixture | Kết quả kỳ vọng |
|---|---|---|
| H01 | Hub 4 lab; expand/collapse từng panel, Esc, play/pause, trình chiếu/thoát | Không nút chết/tràn canvas; pause thật, lesson mount độc lập; rời trang dispose. |
| H02 | P mặc định, click S0, step 1; sửa slider/random/reset | p1=(.58,.28,.14), π=(.4,.4,.2) với mặc định; tổng p=1, graph/input/readout sync; zero-row invalid, identity/cycle không báo hội tụ vô điều kiện. |
| H03 | LS (0,1),(1,3),(2,5); fit, manual slope=0 intercept=0 | OLS slope=2, intercept=1, SSE=0; manual SSE=35, SST=8, R²=−3.375; x đồng nhất cảnh báo hạng thiếu, y hằng N/A theo policy. |
| H04 | SVD rank tăng, face/VS, sweep, hover k panel 2; fixture rank thiếu | Error không tăng theo k, năng lượng và reconstruction đúng, tooltip đúng rank, không báo nén lợi nếu số hệ số vượt mn, zero matrix xử lý. |
| H05 | PCA (-1,0,0),(0,0,0),(1,0,0), kéo điểm và orbit, Project/Restore | PC1 ±e₁, covariance eigenvalues (1,0,0), variance 100% ở PC1; PC2 không duy nhất. Orbit không sửa data; edit cập nhật covariance; plane residual đúng. n<2/variance=0 báo N/A. |
| H06 | Mobile/desktop, touch/numeric, resize expanded, mount/destroy 20 lần, reduced motion | Không console lỗi/rò listeners/RAF, không bẫy scroll, data fallback, nguồn HTML hash không đổi. |
