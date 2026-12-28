# Sổ kiểm chứng • PENDING giảng viên

Tra concept-index.csv theo block. Các mã Q là câu hỏi dự kiến. Trang giới thiệu chỉ dùng điều hướng. Đối chiếu lại ảnh PDF trước xuất bản từng công thức, nhất là dấu căn, chuyển vị liên hợp tr.40–42, phần bù trực giao tr.105–106, điều kiện chéo hóa tr.129, Cholesky tr.141 và giả nghịch đảo tr.179–184. Không suy công thức từ chuỗi ký tự bị vỡ.

- L02 tr.4. Vận tốc cùng hệ trục, cộng theo thành phần. (0,4)+(3,0)=(3,4), độ lớn 5. Hỏi vì sao không phải 7.
- L24–25 tr.90–99. Hai cột (1,0),(2,0) sinh đường, không là cơ sở R². Kéo cột hai đến (2,1) cho định thức 1. Yêu cầu phân biệt độc lập với sinh toàn không gian.
- L32 tr.123–127. A=diag(2,−1), v=(0,1) nên Av=−v. Loại vector không, thử quay 90° để bác bỏ khẳng định luôn có hướng riêng thực.
- So sánh số theo |a−b| ≤ 1e−9 + 1e−7 max(|a|,|b|). Với hạng dùng ngưỡng theo σ lớn nhất và kích thước, cảnh báo gần suy biến. So sánh không gian riêng qua residual, không so dấu từng vector. Không nghịch đảo trực tiếp hệ chuẩn thiếu hạng.

## Fixture dự kiến, chưa chạy engine

| ID | Input/hành động | Kết quả kỳ vọng |
|---|---|---|
| M01 | (0,4)+(3,0), norm | (3,4), norm=5; u+(-u)=0 |
| M02 | k=-2 với (1,2), k=0 | (-2,-4), (0,0); no NaN |
| M03 | A=[[2,1],[0,3]], v=(1,2) | Av=(4,6); cột A là (2,0),(1,3); tổ hợp cột khớp |
| M04 | R=[[0,-1],[1,0]], S=diag(2,1), v=(1,0) | RSv=(0,2), SRv=(0,1); không giao hoán |
| M05 | [[1,2],[3,4]], vector và matrix sai dimension | det=-2, inverse=[[-2,1],[1.5,-0.5]], A·inverse≈I; input sai từ chối |
| M06 | Ma trận mở rộng [[2,1,110],[1,1,70]] | RREF [[1,0,40],[0,1,30]]; đổi hàng khác thứ tự vẫn đúng; scale k=0 bị từ chối |
| M07 | Hệ x+y=2,2x+2y=5 | rank A=1, rank augmented=2, vô nghiệm |
| M08 | Hệ x+y=2,2x+2y=4 | rank hai ma trận=1<2, vô số nghiệm; x=2−t,y=t |
| M09 | [[1,2],[2,4]] và zero | rank=1, det=0, không inverse; zero rank=0; xác định gần singular có cảnh báo |
| M10 | u=(1,2), v=(2,4); w=(1,1), z=(0,1) | Hai vector đầu phụ thuộc; hai vector sau độc lập (không cần vuông góc) |
| M11 | B=[[1,1],[0,1]], v=(3,2) | [v]B=(1,2), B[v]B=(3,2). Basis singular → không tính inverse |
| M12 | A: R³→R² [[1,0,0],[0,1,0]] | rank=2, nullity=1, ker span(e₃), im=R²; 2+1=3 |
| M13 | A=diag(2,0.5) | eig 2,0.5; v=(1,0) riêng, (1,1) không; v=0 invalid; residual≈0 các hướng riêng |
| M14 | diag(-2,0); R90; I; Jordan [[1,1],[0,1]] | λ âm đảo chiều, λ=0 v≠0 hợp lệ; ±i, không vector riêng thực; I mọi hướng; Jordan không chéo hóa trên R |
| M15 | Markov p=.2,q=.1,v0=(1000,0) | sau bước1 (800,200), tổng 1000, dừng lý thuyết (333⅓,666⅔); p=q=0 unchanged, p=q=1 alternates |
| M16 | u=(1,0),v=(0,2); v=0 | dot=0, góc 90°; v=0 góc/cos không xác định |
| M17 | Gram–Schmidt (1,1),(1,0) | QᵀQ≈I, span giữ, phụ thuộc phát hiện zero residual |
| M18 | v=(3,4), u=(1,0) | project (3,0), residual (0,4), dot residual·u=0; u=0 invalid |
| M19 | Fit 3 điểm (0,1),(1,3),(2,5) | slope=2, intercept=1, SSE=0; với rank thiếu nêu non-unique/giải bằng QR/SVD phù hợp |
| M20 | QR/SVD ma trận nhỏ có rank biết | QR: QᵀQ≈I, QR≈A; SVD: UΣVᵀ≈A, singular values không âm giảm dần, error không tăng với k, exact rank-k fixture |
| M21 | PCA điểm (-1,0),(0,0),(1,0) | centered, PC1 đường ngang ±e₁, phương sai thứ 2=0, 100% variance ở PC1; total variance=0 hiển thị không xác định |

| ID | Kiểm thử | Kỳ vọng |
|---|---|---|
| DTEST01 | A=[[1,2],[3,4]], B=[[2,3],[4,5]]; adjoint phức với A=[[1+i,2i],[3,4−i]] | A⊙B=[[2,6],[12,20]] khác AB=[[10,13],[22,29]]; A*=[[1−i,3],[−2i,4+i]]; (A*)*=A |
| DTEST02 | A=[[1,1,1],[2,2,2]], b=(3,6); b=(3,5) | rank=1, nullity=2; x=(3−s−t,s,t); b thứ hai inconsistent; kiểm Ax=b và A·null basis=0 |
| DTEST03 | A=[[1,2,0],[2,4,0]] | rank=1, col/row dim=1, null dim=2, left null dim=1; Row⊥Null, Col⊥LeftNull; pivot column lấy từ A gốc |
| DTEST04 | v=(3,4), A=diag(3,4) | vector norm1=7, norm2=5, norm∞=4; matrix norm1=norm∞=norm2=4, normF=5; invalid p<1 bị từ chối với norm p; kiểm zero |
| DTEST05 | u=e₁; H=I−2uuᵀ | H=diag(−1,1), HᵀH=I, H²=I, norm không đổi; kiểm QR reconstruction cho A full column rank |
| DTEST06 | x=−1,0,1; y=1,0,1; fit parabol y=a₀+a₁x+a₂x² | (a₀,a₁,a₂)=(0,0,1), SSE=0; phân biệt projection và residual |
| DTEST07 | A=[[4,2],[2,3]], B=diag(1,0), C=diag(1,−1) | A SPD; L=[[2,0],[1,√2]], LLᵀ=A; B PSD không SPD, C indefinite; không Cholesky SPD với B/C; kiểm QᵀQ=I và A=QΛQᵀ |
| DTEST08 | A=[[1,1,1],[1,1,1]], b=(2,4) | A⁺ mọi phần tử 1/6 kích thước 3×2; x⁺=(1,1,1), Ax⁺=(3,3), r=(-1,1); 4 phương trình Penrose, Aᵀr=0; với A=0 thì A⁺=0 đúng kích thước |
| DTEST09 | SVD A chữ nhật và thiếu hạng, kiểm cả full/thin | U, Σ, V đều đúng kích thước; reconstruction, orthogonality, thứ tự σ, cơ sở 4 không gian đúng với rank/tolerance |
| DTEST10 | Traceability/data integrity và syllabus | D01–D14 phủ 184 trang, thời lượng đề xuất cộng đúng 45; tất cả topic core có học liệu thật, câu hỏi/test, link tới đúng microblock và lab modes khi phù hợp; hai chế độ syllabus dùng chung tiến độ, không đếm trùng 40 bài/24 lab; phần mở rộng ghi nhãn đúng |
| DTEST11 | Kiểm định giao diện Học thuật | Điều kiện định nghĩa/định lý và phản ví dụ hiển thị thật; bài/Lab core §4.4 chỉnh được input, công thức và kết quả nhất quán; nguồn trang và trạng thái review hiển thị, không sao chép ảnh slide thay học liệu |
