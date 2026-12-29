# Đối chiếu giáo trình • M0

Trang vật lý tính từ 1. Kiểm tra đầu bài bằng tiêu đề trên slide. Lịch theo cụm D, một tiết có thể dùng nhiều L. Các bảng trích V3 §4–5 là yêu cầu thiết kế, chưa phải kết quả chạy.

| Mã nguồn / tên bài | Trang PDF | Nội dung học thuật bắt buộc | Bài web tương ứng | Tiết đề xuất (giảng viên duyệt) |
|---|---|---|---|---:|
| D01. Hệ phương trình tuyến tính | 1–23 | Vector hình học/cột, phép cộng/nhân scalar/tổ hợp, tích vô hướng/chuẩn Euclid/vector đơn vị; biểu diễn phương trình/vector/ma trận, ma trận mở rộng, hệ tam giác, bậc thang, trụ, biến tự do, Gauss, thuần nhất, biện luận hệ tham số | L01–L05, L08, L11–L15, L36 | 5 |
| D02. Ma trận | 24–42 | Loại ma trận, phép cộng/scalar/nhân, tính chất, nghịch đảo/Gauss, chuyển vị, Hadamard, giới thiệu chuyển vị liên hợp trên C | L06–L10, L19 | 4 |
| D03. Định thức | 43–57 | Cấp 2/3, quy tắc Sarrus chỉ 3×3, đa tuyến tính/đổi hàng/row op, tổng quát n, minor/cofactor, khai triển theo hàng/cột, tam giác, det(Aᵀ), det(AB), det(tA), liên hệ nghịch đảo | L16–L17, L19–L20 | 3 |
| D04. Ứng dụng định thức | 58–62 | Phụ hợp A⁻¹, điều kiện det khác 0, Cramer với hệ vuông, tính và kiểm nghiệm | L19–L20 | 2 |
| D05. Không gian vector và không gian con | 63–73 | Tiên đề, Rⁿ, không gian ma trận, đa thức, điều kiện không gian con, toàn bộ loại subspace trong R³; C(A), N(A), C(Aᵀ), N(Aᵀ), b∈C(A) khi Ax=b có nghiệm | L21–L25, L15, L29–L30 | 3 |
| D06. Hạng và nghiệm đầy đủ | 74–88 | Rank, rank transpose, rank hàng/cột đầy, biện luận tham số, Kronecker–Capelli, nghiệm đặc biệt của Ax=0, nghiệm riêng và nghiệm đầy đủ Ax=b | L14–L15, L18, L20, L29–L30 | 4 |
| D07. Cơ sở và số chiều | 89–99 | Độc lập/phụ thuộc, các cách kiểm, tập sinh, cơ sở, dimension, cơ sở chuẩn của 4 không gian con, định lý cơ bản phần 1 | L05,L23–L26,L29–L30 | 3 |
| D08. Trực giao và ma trận trực giao | 100–113 | Tích vô hướng, trực giao hai subspace, phần bù trực giao, định lý cơ bản phần 2, Gram–Schmidt, chuẩn hóa, ma trận trực giao, quay/phản xạ | L09,L29–L30,L36–L38 | 4 |
| D09. Bình phương tối thiểu | 114–121 | Chiếu lên C(A), normal equations, projector, trường hợp hạng thiếu, fit đường thẳng **và parabol** theo số liệu | L38 | 3 |
| D10. Giá trị riêng/vector riêng | 122–133 | Trị riêng thực/phức, đa thức đặc trưng, eigenspace, vết/det, đa thức ma trận/giá trị riêng, nghịch đảo và lũy thừa, điều kiện chéo hóa | L32–L35 | 3 |
| D11. Đối xứng và xác định dương | 134–149 | Định lý phổ đối xứng thực; xác định dương/âm, bán xác định, tiêu chuẩn Sylvester, phân rã Cholesky, dạng toàn phương, Hessian và cực trị, ellipse, p-norm vector/chuẩn tương đương, chuẩn ma trận 1/2/∞/Frobenius/2,1/p,q | L06,L17,L19,L34,L36–L39 (các micro-section học thuật bắt buộc §4.4) | 4 |
| D12. Đồng dạng và SVD | 150–160 | B=M⁻¹AM, invariants/chiều eigenspace, SVD cho ma trận chữ nhật, giá trị suy biến, cách tìm, bốn cơ sở trực chuẩn từ U,V | L26,L34,L39 | 3 |
| D13. Phép biến đổi tuyến tính | 161–170 | T:Rⁿ→Rᵐ, bảo toàn cộng/scalar, ảnh và hạt nhân, ma trận chính tắc, phép khả nghịch | L27–L31 | 2 |
| D14. Chéo hóa và giả nghịch đảo | 171–184 | Tọa độ/chuyển cơ sở, biểu diễn UᵀAV=Σ trong hai cơ sở, giả nghịch đảo Moore–Penrose, 4 điều kiện, đặc biệt full rank/orthogonal/zero/rank-one, projector và nghiệm least squares chuẩn nhỏ nhất | L26,L34,L38–L39 | 2 |

## Nhật ký trang và khối học

Mỗi dòng là điểm neo để mở slide. Dùng ví dụ mới cùng dạng để kiểm tra, yêu cầu giải thích điều kiện áp dụng. Tất cả chờ giảng viên duyệt. Xem bảng L bên dưới để tra lab và đầu ra cụ thể.

|Trang|Nguồn • tiết|Dấu hiệu trên slide|Khối / kiểm tra|Bài liên quan|
|---|---|---|---|---|
|1|D01 • 1–5|Bài 1: HỆ PHƯƠNG TRÌNH TUYẾN TÍNH Bộ môn Toán Khoa Công nghệ thông tin-ĐH Thủy lợi |Khái niệm → nhận diện|L01–L05, L08, L11–L15, L36|
|2|D01 • 1–5|Giới thiệu môn học-tài liệu Tên môn học: ĐẠI SỐ TUYẾN TÍNH Thời gian học: 45 tiết: |Ví dụ → tự giải|L01–L05, L08, L11–L15, L36|
|3|D01 • 1–5|I. GIỚI THIỆU VÉC TƠ 1. Khái niệm a. Véc tơ hình học Véc tơ hình học là một đoạn th|Khái niệm → nhận diện|L01–L05, L08, L11–L15, L36|
|4|D01 • 1–5|2. Các phép toán véc tơ  x1   y1  Cho u =   ... ;v =   ... .  xn yn a) |Khái niệm → nhận diện|L01–L05, L08, L11–L15, L36|
|5|D01 • 1–5|c) Tổ hợp tuyến tính của các véc tơ v1, v2, ....vn là: v = c1v1 + c2v2 + · · · + cn|Khái niệm → nhận diện|L01–L05, L08, L11–L15, L36|
|6|D01 • 1–5|VD:  1  0 1 Cho các véc tơ u =    2 0 ;  v = 1 2 và w = 00.|Ví dụ → tự giải|L01–L05, L08, L11–L15, L36|
|7|D01 • 1–5|Nhận xét: Trong không gian 3 chiều: Khi véc tơ v = 0, tập hợp tất cả các tổ hợp cv |Khái niệm → nhận diện|L01–L05, L08, L11–L15, L36|
|8|D01 • 1–5|II. HỆ PHƯƠNG TRÌNH TUYẾN TÍNH 1. Định nghĩa Một phương trình tuyến tính n ẩn là mộ|Khái niệm → nhận diện|L01–L05, L08, L11–L15, L36|
|9|D01 • 1–5|2. Những dạng khác của hệ phương trình tuyến tính a) Dạng phương trình véc tơ (dạng|Khái niệm → nhận diện|L01–L05, L08, L11–L15, L36|
|10|D01 • 1–5|b) Dạng phương trình ma trận (dạng ma trận)  a11 a12 ... a1n   x1  b1  Ma trậ|Khái niệm → nhận diện|L01–L05, L08, L11–L15, L36|
|11|D01 • 1–5|Chú ý: Ma trận mở rộng. Xét hệ phương trình tuyến tính Ax = b.  a11 a12 ... a1n b1|Ví dụ → tự giải|L01–L05, L08, L11–L15, L36|
|12|D01 • 1–5|III. Phương pháp giải: Phép khử Gauss 1. Một số hệ tuyến tính đặc biệt a) Hệ dạng t|Khái niệm → nhận diện|L01–L05, L08, L11–L15, L36|
|13|D01 • 1–5|VD: Giải hệ  3x1 + 2x2 + x3 = 1  x2 − x3 = 2   3x3 =6 Bộ môn Toán (Do not copy|Ví dụ → tự giải|L01–L05, L08, L11–L15, L36|
|14|D01 • 1–5|b) Hệ dạng bậc thang Ma trận bậc thang Định nghĩa Ma trận bậc thang là ma trận hệ s|Khái niệm → nhận diện|L01–L05, L08, L11–L15, L36|
|15|D01 • 1–5|VD: 4 2 3 0  −2 0 5 1 2 3 0  A = 0 3 1 −2 ; B =  0 0 1 ; C = 0 3 1 −2 0|Ví dụ → tự giải|L01–L05, L08, L11–L15, L36|
|16|D01 • 1–5|Hệ dạng bậc thang Hệ dạng bậc thang là hệ mà ma trận hệ số là ma trận bậc thang. Ẩn|Ví dụ → tự giải|L01–L05, L08, L11–L15, L36|
|17|D01 • 1–5|Cách giải: +) Nếu hệ chứa phương trình dạng 0 = bi = 0: hệ vô nghiệm. +) Trường hợp|Ví dụ → tự giải|L01–L05, L08, L11–L15, L36|
|18|D01 • 1–5|2. Giải hệ phương trình tuyến tính bất kỳ Xét hệ Ax = b. Biến đổi [A∣b] −K−hử−−Ga−u|Khái niệm → nhận diện|L01–L05, L08, L11–L15, L36|
|19|D01 • 1–5|VD: Giải hệ x1 + 2x2 − x3 − x4  −x1 − x3 + x4 2x2 − 5x3 + 2x4  2x1 − x2 + |Ví dụ → tự giải|L01–L05, L08, L11–L15, L36|
|20|D01 • 1–5|Chú ý: +) Hệ phương trình thuần nhất có dạng Ax = 0, tức b = 0, vì thế khi sử dụng |Khái niệm → nhận diện|L01–L05, L08, L11–L15, L36|
|21|D01 • 1–5|VD: a. Giải hệ phương trình  x1 − 3x2 + 2x3 = 0  −2x1 + 4x2 − 5x3 = 0 3x1 + x2|Ví dụ → tự giải|L01–L05, L08, L11–L15, L36|
|22|D01 • 1–5|ĐS: λ=0 HỆ VÔ NGHIỆM λ=3     λ=0   HỆ CÓ NGHIỆM DUY NHẤT λ=3      x1 = λ|Khái niệm → nhận diện|L01–L05, L08, L11–L15, L36|
|23|D01 • 1–5|Một số Ví dụ thêm a. Giải hệ phương trình sau  2x1 − x2 + x3 + 2x4 = 2  6x1 − 3x|Ví dụ → tự giải|L01–L05, L08, L11–L15, L36|
|24|D02 • 6–9|Bài 2: MA TRẬN Bộ môn Toán Khoa Công nghệ thông tin-ĐH Thủy lợi Ngày 11 tháng 5 năm|Khái niệm → nhận diện|L06–L10, L19|
|25|D02 • 6–9|I. MA TRẬN VÀ CÁC KHÁI NIỆM 1. Khái niệm ma trận Ma trận m × n là một bảng hình chữ|Khái niệm → nhận diện|L06–L10, L19|
|26|D02 • 6–9|2. Một số ma trận đặc biệt +) Ma trận vuông cấp n là ma trận cấp n × n, a11 a12 ..|Khái niệm → nhận diện|L06–L10, L19|
|27|D02 • 6–9|+) Ma trận tam giác dưới a11 0 · · · 0  A = a21   ... a22 ... ··· ... 0 ... |Khái niệm → nhận diện|L06–L10, L19|
|28|D02 • 6–9|+) Ma trận đơn vị cấp n 1 0 · · · 0 In = 0   ... 1 ... ··· ... 0 ...   0 0 |Ví dụ → tự giải|L06–L10, L19|
|29|D02 • 6–9|+) Ma trận không là ma trận có tất cả các phần tử bằng 0. Ma trận không thường ký h|Ví dụ → tự giải|L06–L10, L19|
|30|D02 • 6–9|II. CÁC PHÉP TOÁN MA TRẬN 1. Phép toán cộng ma trận Định nghĩa: A = (aij )m×n, B = |Ví dụ → tự giải|L06–L10, L19|
|31|D02 • 6–9|2. Phép nhân ma trận với một số Định nghĩa: Am×n = (aij )m ×n ⇒ c Am×n = c (aij )m×|Ví dụ → tự giải|L06–L10, L19|
|32|D02 • 6–9|3. Phép nhân 2 ma trận Định nghĩa: A = (aij ) m×n ; B = (bij ) n×p ⇒ AB =C = (cij )|Khái niệm → nhận diện|L06–L10, L19|
|33|D02 • 6–9|Ví dụ: Cho ma trận A = 2 −3 0 1 . a. Hãy tìm ma trận X thỏa mãn phương trình AX = X|Ví dụ → tự giải|L06–L10, L19|
|34|D02 • 6–9|Nhận xét: Hai ma trận chỉ nhân được với nhau nếu số cột của ma trận đứng trước bằng|Lập luận → nêu giả thiết|L06–L10, L19|
|35|D02 • 6–9|4. Tính chất của các phép toán ma trận Định lí: Với x, y ∈ R, A, B, C là các ma trậ|Lập luận → nêu giả thiết|L06–L10, L19|
|36|D02 • 6–9|III. MA TRẬN NGHỊCH ĐẢO 1. Định nghĩa Ma trận vuông A được gọi là ma trận khả nghịc|Ví dụ → tự giải|L06–L10, L19|
|37|D02 • 6–9|a11 0 · · · b.    0 ... a22 · · · ... . . . 0 0 ...    khả nghịch ⇔ aii = 0|Khái niệm → nhận diện|L06–L10, L19|
|38|D02 • 6–9|2. Tìm ma trận nghịch đảo bằng phương pháp Gauss Phương pháp: [A∣I ] −K−hử−−Ga−u→ss|Ví dụ → tự giải|L06–L10, L19|
|39|D02 • 6–9|Tính chất liên quan đến ma trận nghịch đảo Định lí: A, B là 2 ma trận vuông cấp n, |Lập luận → nêu giả thiết|L06–L10, L19|
|40|D02 • 6–9|V. MA TRẬN CHUYỂN VỊ 1. Định nghĩa: Giả sử A là ma trận cấp m × n. Ma trận chuyển v|Ví dụ → tự giải|L06–L10, L19|
|41|D02 • 6–9|2. Tính chất: 1 AT T = A 2 (cA)T = cAT ∀c ∈ R 3 (A + B)T = AT + BT 4 (AB)T = BT AT |Lập luận → nêu giả thiết|L06–L10, L19|
|42|D02 • 6–9|IV. Phép nhân Hadamard (hay element-wise). Tích Hadamard của hai ma trận cùng cỡ Đị|Ví dụ → tự giải|L06–L10, L19|
|43|D03 • 10–12|Bài 3: ĐỊNH THỨC Bộ môn Toán Khoa Công nghệ thông tin-ĐH Thủy lợi Ngày 25 tháng 3 n|Khái niệm → nhận diện|L16–L17, L19–L20|
|44|D03 • 10–12|ĐỊNH THỨC VÀ CÁC TÍNH CHẤT 1. Định thức cấp 2 a) Định nghĩa: Cho ma trận A = a11 a2|Ví dụ → tự giải|L16–L17, L19–L20|
|45|D03 • 10–12|2. Định thức cấp 3 a) Định nghĩa: Cho ma trận a11 a12 a13 A = a21 a22 a23 a31 a|Khái niệm → nhận diện|L16–L17, L19–L20|
|46|D03 • 10–12|b) Quy tắc tính: Định thức cấp 3 được tính bằng tổng 6 số hạng với 3 dấu cộng và 3 |Ví dụ → tự giải|L16–L17, L19–L20|
|47|D03 • 10–12|Ví dụ: Tính định thức 3 −4 0 −1 −3 5 10 −1 2 Bộ môn Toán (Do not copy!) Bài 3: ĐỊNH|Ví dụ → tự giải|L16–L17, L19–L20|
|48|D03 • 10–12|c) Tính chất 1. Đổi chỗ hai hàng, định thức đổi dấu a1 a2 a3 b1 b2 b3 b1 b2 b3 = − |Lập luận → nêu giả thiết|L16–L17, L19–L20|
|49|D03 • 10–12|c) Tính chất 3. Định thức có 2 hàng giống nhau thì bằng 0 a1 a2 a3 a1 a2 a3 = 0. c1|Lập luận → nêu giả thiết|L16–L17, L19–L20|
|50|D03 • 10–12|4. Định thức là hàm tuyến tính với mỗi hàng khi cố định các hàng còn lại. a1 + a 1 |Ví dụ → tự giải|L16–L17, L19–L20|
|51|D03 • 10–12|Hệ quả: Định thức không đổi khi cộng vào một hàng bởi bội của hàng khác. a1 a2 a3 a|Lập luận → nêu giả thiết|L16–L17, L19–L20|
|52|D03 • 10–12|3. Định thức cấp n a) Định nghĩa: Cho ma trận A = (aij )n×n Định thức của A, kí hiệ|Ví dụ → tự giải|L16–L17, L19–L20|
|53|D03 • 10–12|b) Công thức phần phụ đại số Định nghĩa: Cho ma trận A = (aij )n×n. Ma trận Mij cấp|Ví dụ → tự giải|L16–L17, L19–L20|
|54|D03 • 10–12|Tính định thức cấp n bằng “Công thức phần phụ đại số”: Cho ma trận A = (aij )n×n. K|Ví dụ → tự giải|L16–L17, L19–L20|
|55|D03 • 10–12|Hệ quả: a11 a12 ... a1n 0 a22 ... a2n ... ... . . . ... = a11.a22...ann 0 0 ... ann|Lập luận → nêu giả thiết|L16–L17, L19–L20|
|56|D03 • 10–12|Ví dụ: Tính Ví dụ: Tính Bộ môn Toán (Do not copy!) 2 −1 5 0 1 0 21 0 1 21 1 0 32 a3|Ví dụ → tự giải|L16–L17, L19–L20|
|57|D03 • 10–12|4. Liên hệ giữa ma trận và định thức ∣I ∣ = 1 ∣tA∣ = tn∣A∣ với A cấp n. ∣AB∣ = ∣A∣∣|Ví dụ → tự giải|L16–L17, L19–L20|
|58|D04 • 13–14|Bài 4: MỘT SỐ ỨNG DỤNG CỦA ĐỊNH THỨC Bộ môn Toán Khoa Công nghệ thông tin-ĐH Thủy l|Khái niệm → nhận diện|L19–L20|
|59|D04 • 13–14|1. Tìm ma trận nghịch đảo bằng phần phụ đại số Định lí: A là ma trận khả nghịch thì|Ví dụ → tự giải|L19–L20|
|60|D04 • 13–14|013 Giải: Có ∣A∣ = 1 0 1 = 0 + 3 − 3 − 0 − 0 − 2 = −2 = 0. 3 −1 2 Do đó tồn tại A−1|Khái niệm → nhận diện|L19–L20|
|61|D04 • 13–14|2. Giải hệ phương trình tuyến tính Quy tắc Cramer: Cho hệ phương trình Ax = b, An×n|Ví dụ → tự giải|L19–L20|
|62|D04 • 13–14|Giải: 3 −4 −4 4 3 −4 −4 Có A = 2 3 −1; b = 1. det A = 2 3 −1 = 92 = 0. 1 −1|Khái niệm → nhận diện|L19–L20|
|63|D05 • 15–17|Bài 5: KHÔNG GIAN VÉC TƠ VÀ KHÔNG GIAN CON Bộ môn Toán Khoa Công nghệ thông tin-ĐH |Khái niệm → nhận diện|L21–L25, L15, L29–L30|
|64|D05 • 15–17|I. KHÔNG GIAN VÉC TƠ 1. Định nghĩa Không gian véc tơ V là tập hợp các véc tơ với ha|Lập luận → nêu giả thiết|L21–L25, L15, L29–L30|
|65|D05 • 15–17|Ví dụ Ví dụ 1: Không gian véc tơ thực n chiều  x1  Rn =   v  = x2   ... |Ví dụ → tự giải|L21–L25, L15, L29–L30|
|66|D05 • 15–17|Ví dụ: Ví dụ 2: Tập hợp các ma trận thực cấp m × n Mat (m × n; R) = A = (aij )m×n ∣|Ví dụ → tự giải|L21–L25, L15, L29–L30|
|67|D05 • 15–17|Ví dụ: Ví dụ 3: Tập hợp các đa thức hệ số thực với bậc không vượt quá n Pn [x] = {f|Ví dụ → tự giải|L21–L25, L15, L29–L30|
|68|D05 • 15–17|II. KHÔNG GIAN CON 1. Định nghĩa Cho W là một tập con (chứa véc tơ không) của không|Khái niệm → nhận diện|L21–L25, L15, L29–L30|
|69|D05 • 15–17|2. Ví dụ a) Dưới đây liệt kê toàn bộ các không gian con của R3 - Đường thẳng bất kỳ|Ví dụ → tự giải|L21–L25, L15, L29–L30|
|70|D05 • 15–17|III. BỐN KHÔNG GIAN CON CỦA MA TRẬN A 1. Không gian cột của ma trận A Định nghĩa: C|Khái niệm → nhận diện|L21–L25, L15, L29–L30|
|71|D05 • 15–17|Chú ý: +) Ta có thể viết C (A) = {Ax ∣ x ∈ Rn} +) Hệ Ax = b có nghiệm ⇔ b ∈ C (A) +|Ví dụ → tự giải|L21–L25, L15, L29–L30|
|72|D05 • 15–17|2. Không gian nghiệm của ma trận A Định nghĩa: Cho ma trận A = (aij )m×n. Tập các n|Ví dụ → tự giải|L21–L25, L15, L29–L30|
|73|D05 • 15–17|3. Không gian hàng và không gian nghiệm trái của A Định nghĩa: Cho ma trận A = (aij|Ví dụ → tự giải|L21–L25, L15, L29–L30|
|74|D06 • 18–21|Bài 6 : HẠNG CỦA MA TRẬN VÀ NGHIỆM ĐẦY ĐỦ CỦA HỆ Ax = b Bộ môn Toán Khoa Công nghệ |Khái niệm → nhận diện|L14–L15, L18, L20, L29–L30|
|75|D06 • 18–21|I. HẠNG CỦA MA TRẬN 1. Định nghĩa Cho ma trận A ∈ Mat(m × n; R), A b−i−ế−n−đ−ổ−i−G−|Khái niệm → nhận diện|L14–L15, L18, L20, L29–L30|
|76|D06 • 18–21|Ví dụ 1 Cho 2 1 1 1 A = 1 1 0 2 2 2 3 0 1310 a) Tìm hạng của ma trận. b) Ma|Ví dụ → tự giải|L14–L15, L18, L20, L29–L30|
|77|D06 • 18–21|Ví dụ 2: Biện luận hạng của ma trận A theo a  1 −1 a  A = −2 −2a 1  a 1 a2 Bộ m|Ví dụ → tự giải|L14–L15, L18, L20, L29–L30|
|78|D06 • 18–21|2. Hạng hàng đầy, hạng cột đầy: Định nghĩa: A có hạng hàng đầy nếu mọi hàng của A đ|Khái niệm → nhận diện|L14–L15, L18, L20, L29–L30|
|79|D06 • 18–21|Ví dụ: Đâu là ma trận hạng hàng đầy? đâu là hạng cột đầy? A= 2 3 4 001 1 4  B = |Ví dụ → tự giải|L14–L15, L18, L20, L29–L30|
|80|D06 • 18–21|3. Tiêu chuẩn có nghiệm của hệ Ax = b Định lí Cronecker - Capelli: Hệ Ax = b có ngh|Khái niệm → nhận diện|L14–L15, L18, L20, L29–L30|
|81|D06 • 18–21|Ví dụ 1: Tìm điều kiện của a, b, c để hệ có nghiệm duy nhất, vô nghiệm, vô số nghiệ|Ví dụ → tự giải|L14–L15, L18, L20, L29–L30|
|82|D06 • 18–21|Chú ý : Mối liên hệ giữa hạng của ma trận và số nghiệm của hệ phương trình: r (A) =|Khái niệm → nhận diện|L14–L15, L18, L20, L29–L30|
|83|D06 • 18–21|II. NGHIỆM ĐẶC BIỆT, NGHIỆM ĐẦY ĐỦ CỦA HỆ Ax = 0 Ví dụ: Giải hệ phương trình   x1|Ví dụ → tự giải|L14–L15, L18, L20, L29–L30|
|84|D06 • 18–21|Ví dụ: Tìm các nghiệm đặc biệt, nghiệm đầy đủ của hệ   x1 − 2x2 − 2x3 + x4 = 0  |Ví dụ → tự giải|L14–L15, L18, L20, L29–L30|
|85|D06 • 18–21|III. NGHIỆM RIÊNG, NGHIỆM ĐẦY ĐỦ CỦA HỆ Ax = b 1. Nghiệm riêng: Một nghiệm bất kỳ c|Khái niệm → nhận diện|L14–L15, L18, L20, L29–L30|
|86|D06 • 18–21|3. Cách tìm nghiệm đầy đủ của Ax = b Bước 1: Biến đổi Gauss trên hàng đưa [A∣b] về |Khái niệm → nhận diện|L14–L15, L18, L20, L29–L30|
|87|D06 • 18–21|Ví dụ: Tìm nghiệm của hệ sau dưới dạng x = xp + xn   x1 − 2x2 + 3x3 − 4x4 = 4  |Ví dụ → tự giải|L14–L15, L18, L20, L29–L30|
|88|D06 • 18–21|4. Một số ví dụ: Ví dụ 1: Tìm ma trận A sao cho hệ Ax = 1 2 có nghiệm đầy đủ là x= |Ví dụ → tự giải|L14–L15, L18, L20, L29–L30|
|89|D07 • 22–24|Bài 7: CƠ SỞ VÀ SỐ CHIỀU CỦA KHÔNG GIAN VÉCTO Bộ môn Toán Khoa Công nghệ thông tin-|Khái niệm → nhận diện|L05,L23–L26,L29–L30|
|90|D07 • 22–24|I. ĐỘC LẬP TUYẾN TÍNH, CƠ SỞ, SỐ CHIỀU 1. Độc lập tuyến tính a) Định nghĩa: Hệ véc |Ví dụ → tự giải|L05,L23–L26,L29–L30|
|91|D07 • 22–24|b) Minh họa hình học c) Chú ý: 1 Các véc tơ cột của ma trận A là độc lập tuyến tính|Khái niệm → nhận diện|L05,L23–L26,L29–L30|
|92|D07 • 22–24|Các cách kiểm tra một hệ véc tơ là độc lập tuyến tính: Cách 1: Sử dụng định nghĩa C|Ví dụ → tự giải|L05,L23–L26,L29–L30|
|93|D07 • 22–24|2. Tập sinh a) Định lí: Tập tất cả các tổ hợp tuyến tính của các véc tơ v1, v2, ...|Khái niệm → nhận diện|L05,L23–L26,L29–L30|
|94|D07 • 22–24|Ví dụ: Chứng minh hệ véc tơ 1 0 , 1 −1 là tập sinh của R2. Tập các véc tơ cột của m|Ví dụ → tự giải|L05,L23–L26,L29–L30|
|95|D07 • 22–24|3. Cơ sở, số chiều của một không gian véc tơ a) Định nghĩa: Tập véc tơ {v1, v2, ...|Ví dụ → tự giải|L05,L23–L26,L29–L30|
|96|D07 • 22–24|Nhận xét Nếu không gian véc tơ V có 1 cơ sở là {v1, v2, . . . , vk}, khi đó vj = 0,|Ví dụ → tự giải|L05,L23–L26,L29–L30|
|97|D07 • 22–24|Chú ý: Tập {v1, v2, ..., vn} ⊂ Rn là cơ sở của Rn khi và chỉ khi nó độc lập tuyến t|Ví dụ → tự giải|L05,L23–L26,L29–L30|
|98|D07 • 22–24|II . Cơ sở, số chiều của bốn không gian con của ma trận 1. Định lí cơ bản của Đại s|Khái niệm → nhận diện|L05,L23–L26,L29–L30|
|99|D07 • 22–24|Ví dụ −1 3 −2 4 Ví dụ 1: Tìm cơ sở của 4 không gian của A = −2 −1 3 0 3 −2 1 4 |Ví dụ → tự giải|L05,L23–L26,L29–L30|
|100|D08 • 25–28|Bài 8: TÍNH TRỰC GIAO-MA TRẬN TRỰC GIAO Bộ môn Toán Khoa Công nghệ thông tin-ĐH Thủ|Khái niệm → nhận diện|L09,L29–L30,L36–L38|
|101|D08 • 25–28|I. TÍNH TRỰC GIAO CỦA BỐN KHÔNG GIAN CON CỦA MA TRẬN A x1 y1 Nhắc lại tích vô h|Khái niệm → nhận diện|L09,L29–L30,L36–L38|
|102|D08 • 25–28|1. Tính trực giao của hai không gian con trong Rn: Định nghĩa. Hai không gian con V|Khái niệm → nhận diện|L09,L29–L30,L36–L38|
|103|D08 • 25–28|VD: Kiểm tra xem V và W có trực giao với nhau không? Với V sinh bởi các véc tơ 2 |Ví dụ → tự giải|L09,L29–L30,L36–L38|
|104|D08 • 25–28|Tính trực giao của bốn không gian con của ma trận A cấp m × n: C (A) ⊥N AT trong Rm|Ví dụ → tự giải|L09,L29–L30,L36–L38|
|105|D08 • 25–28|2. Phần bù trực giao Định nghĩa: Cho V là không gian con của Rn, tập tất cả các véc|Ví dụ → tự giải|L09,L29–L30,L36–L38|
|106|D08 • 25–28|Định lí cơ bản của Đại Số Tuyến Tính (phần 2) Cho A là ma trận cấp m × n, thì N (A)|Ví dụ → tự giải|L09,L29–L30,L36–L38|
|107|D08 • 25–28|II. CƠ SỞ TRỰC GIAO VÀ PHƯƠNG PHÁP TRỰC GIAO HÓA GRAM SCHMIDT 1. Định nghĩa Tập véc|Khái niệm → nhận diện|L09,L29–L30,L36–L38|
|108|D08 • 25–28|Chú ý: Khi cho 1 tập trực giao {v1, v2, ..., vk} , vi = 0, ta có thể tạo ra một tập|Ví dụ → tự giải|L09,L29–L30,L36–L38|
|109|D08 • 25–28|2. Phương pháp trực giao hóa Gram-Schmidt Bài toán: Cho hệ véc tơ {v1, v2, ..., vk}|Khái niệm → nhận diện|L09,L29–L30,L36–L38|
|110|D08 • 25–28|Công thức trực giao hóa Gram-Schmidt: Cho {v1; v2; v3, . . . , vk } trong Rn  u1 =|Khái niệm → nhận diện|L09,L29–L30,L36–L38|
|111|D08 • 25–28|VD: Trực chuẩn hóa cơ sở  1 2 1   E = v1 = −1 , v2 = −1 , v3 = 1  |Ví dụ → tự giải|L09,L29–L30,L36–L38|
|112|D08 • 25–28|VD: Cho ma trận 1 2 1 0 A = 2 1 1 1 1 −1 0 1 Hãy tìm một cơ sở trực chuẩn của k|Ví dụ → tự giải|L09,L29–L30,L36–L38|
|113|D08 • 25–28|III. MA TRẬN TRỰC GIAO +) Định nghĩa: Ma trận A vuông cấp n gọi là ma trận trực gia|Lập luận → nêu giả thiết|L09,L29–L30,L36–L38|
|114|D09 • 29–31|Bài 9: PHƯƠNG PHÁP BÌNH PHƯƠNG TỐI THIỂU Bộ môn Toán Khoa Công nghệ thông tin-ĐH Th|Khái niệm → nhận diện|L38|
|115|D09 • 29–31|Đặt vấn đề: Trong thực tế, có rất nhiều công thức được rút ra từ số liệu thực nghiệ|Ví dụ → tự giải|L38|
|116|D09 • 29–31|I. Phép chiếu-Phương pháp bình phương tối thiểu Ta mở rộng khái niệm hình chiếu tro|Khái niệm → nhận diện|L38|
|117|D09 • 29–31|VD: 1 0  −2 Cho A = 2 −1 và b =  0 . Tìm hình chiếu của b lên C (A)? 03 −2 |Ví dụ → tự giải|L38|
|118|D09 • 29–31|Định lí Nếu ma trận AT A khả nghịch thì phương trình AT Axˆ = AT b có nghiệm duy nh|Khái niệm → nhận diện|L38|
|119|D09 • 29–31|VD: Cho ma trận  1 2 1 0 1  A =  0 1 1 1 , b =  11  .  −1 0 1 2 −3 Tìm cơ|Ví dụ → tự giải|L38|
|120|D09 • 29–31|II. Ứng dụng của phương pháp bình phương tối thiểu 1. Chọn một đường thẳng gần m đi|Ví dụ → tự giải|L38|
|121|D09 • 29–31|2. Chọn một đường parabol gần m điểm nhất (m > 2) Bài toán: Tìm đường parabol b = C|Ví dụ → tự giải|L38|
|122|D10 • 32–34|Bài 10: GIÁ TRỊ RIÊNG-VÉC TƠ RIÊNG Bộ môn Toán Khoa Công nghệ thông tin-ĐH Thủy lợi|Khái niệm → nhận diện|L32–L35|
|123|D10 • 32–34|I. KHÁI NIỆM VÉC TƠ RIÊNG, GIÁ TRỊ RIÊNG 1. Định nghĩa: Cho A là ma trận vuông cấp |Khái niệm → nhận diện|L32–L35|
|124|D10 • 32–34|2. Phương pháp tìm giá trị riêng, véc tơ riêng Bước 1: Tìm đa thức đặc trưng a11 − |Khái niệm → nhận diện|L32–L35|
|125|D10 • 32–34|VD 1: Tìm các giá trị riêng, véc tơ riêng của ma trận a) A = 2 1 01  2 0 −1 b) A |Ví dụ → tự giải|L32–L35|
|126|D10 • 32–34|Chú ý: Giả sử ma trận An×n có n giá trị riêng λ1, ..., λn. Vết của A là Tr (A) := a|Khái niệm → nhận diện|L32–L35|
|127|D10 • 32–34|Đặc biệt: aA + bI có giá trị riêng aλ + b, tương ứng véc tơ riêng v. A−1 có giá trị|Ví dụ → tự giải|L32–L35|
|128|D10 • 32–34|II. CHÉO HÓA MA TRẬN Tính thế nào Ak = A.A...A không phải đơn giản, trừ khi A là ma|Khái niệm → nhận diện|L32–L35|
|129|D10 • 32–34|Định lí (điều kiện cần và đủ để chéo hóa) Nếu ma trận An×n có n véc tơ riêng độc lậ|Khái niệm → nhận diện|L32–L35|
|130|D10 • 32–34|Lũy thừa ma trận Khi A chéo hóa được, ta có S−1AS = Λ ⇔ A = SΛS−1. Khi đó ⇒ Ak = S |Ví dụ → tự giải|L32–L35|
|131|D10 • 32–34|2. Các bước nhận biết ma trận chéo hóa được Bước 1: Tìm các giá trị riêng của ma tr|Ví dụ → tự giải|L32–L35|
|132|D10 • 32–34|VD 5: Ma trân sau có chéo hóa được không A= 2 −1 1 0 VD 6: Tính A2020, với A= 1 0 4|Ví dụ → tự giải|L32–L35|
|133|D10 • 32–34|VD 7: a) Hãy xác định hàng thứ hai của A = 0 a 1 b sao cho A có các giá trị riêng l|Ví dụ → tự giải|L32–L35|
|134|D11 • 35–38|Bài 11 : MA TRẬN ĐỐI XỨNG-MA TRẬN XÁC ĐỊNH DƯƠNG Bộ môn Toán Khoa Công nghệ thông t|Khái niệm → nhận diện|L06,L17,L19,L34,L36–L39|
|135|D11 • 35–38|Định nghĩa Định nghĩa (nhắc lại) Ma trận vuông A = (aij )n×n được gọi là đối xứng n|Ví dụ → tự giải|L06,L17,L19,L34,L36–L39|
|136|D11 • 35–38|Tính chất của ma trận đối xứng Cho A, B là hai ma trận thực đối xứng cùng cấp, khi |Lập luận → nêu giả thiết|L06,L17,L19,L34,L36–L39|
|137|D11 • 35–38|Ma trận xác định dương Định nghĩa Ma trận A vuông cấp n được gọi là: • xác định dươ|Ví dụ → tự giải|L06,L17,L19,L34,L36–L39|
|138|D11 • 35–38|VD a) Cho B = 14 29 . Chứng minh rằng B là ma trận nửa xác định dương. b) Tìm m để |Ví dụ → tự giải|L06,L17,L19,L34,L36–L39|
|139|D11 • 35–38|Tính chất cơ bản Nếu A là ma trận đối xứng cấp n thì các mệnh đề sau tương đương: (|Ví dụ → tự giải|L06,L17,L19,L34,L36–L39|
|140|D11 • 35–38|VD CMR các ma trận sau là xác định dương A= 12 2 15 ; B= 2 −2 −2 5 VD 1 1 3  Tìm |Ví dụ → tự giải|L06,L17,L19,L34,L36–L39|
|141|D11 • 35–38|Phân tích Cholesky Cho A là ma trận đối xứng xác định dương, khi đó có thể biểu diễ|Ví dụ → tự giải|L06,L17,L19,L34,L36–L39|
|142|D11 • 35–38|Ứng dụng Cho f (x, y ) là hàm hai biến thỏa mãn các tính chất thông thường ở ∂2f ∂2|Lập luận → nêu giả thiết|L06,L17,L19,L34,L36–L39|
|143|D11 • 35–38|Ứng dụng Ứng dụng 2 Cho elip ax2 + 2bxy + cy 2 = 1 với a > 0, ac > b2, hãy chuyển v|Khái niệm → nhận diện|L06,L17,L19,L34,L36–L39|
|144|D11 • 35–38|Ứng dụng Dạng toàn phương nn Đa thức n biến f (x) = f (x1, ..., xn) = aij xi xj với|Ví dụ → tự giải|L06,L17,L19,L34,L36–L39|
|145|D11 • 35–38|Định nghĩa Dạng toàn phương f (x) là xác định dương nếu f (x) > 0, ∀x = 0. Dạng toà|Ví dụ → tự giải|L06,L17,L19,L34,L36–L39|
|146|D11 • 35–38|Chuẩn của vector Định nghĩa Cho kgvt V trên R, một chuẩn p : V → [0, +∞) là hàm nhậ|Khái niệm → nhận diện|L06,L17,L19,L34,L36–L39|
|147|D11 • 35–38|Với 3 chuẩn: Euclid, maximum, Manhattan, dễ CM được: x ∞≤ x 2≤ x 1 √ ≤n x 2 ≤n x ∞ |Khái niệm → nhận diện|L06,L17,L19,L34,L36–L39|
|148|D11 • 35–38|Chuẩn của ma trận Định nghĩa Cho kgvt M(m × n, R), một chuẩn ma trận . : Rm×n → [0,|Khái niệm → nhận diện|L06,L17,L19,L34,L36–L39|
|149|D11 • 35–38|CHÚ Ý: • Cách viết khác: A 1 = max 1≤ j≤n m ∣aij ∣ ; i =1 A ∞ = max 1≤i ≤m n ∣aij ∣|Khái niệm → nhận diện|L06,L17,L19,L34,L36–L39|
|150|D12 • 39–41|Bài 12: MA TRẬN ĐỒNG DẠNG-PHÂN TÍCH SVD Bộ môn Toán Khoa Công nghệ thông tin-ĐH Thủ|Ví dụ → tự giải|L26,L34,L39|
|151|D12 • 39–41|I. Ma trận đồng dạng 1. Định nghĩa Hai ma trận vuông cùng cấp A, B được gọi là đồng|Ví dụ → tự giải|L26,L34,L39|
|152|D12 • 39–41|Ngoài ra, ta còn chứng minh được: A, B đồng dạng thì chúng sẽ giống nhau ở: • giá t|Ví dụ → tự giải|L26,L34,L39|
|153|D12 • 39–41|Bài toán chứng minh hai ma trận đồng dạng Từ định nghĩa, ta có: A = M−1BM ⇐⇒ MA = B|Ví dụ → tự giải|L26,L34,L39|
|154|D12 • 39–41|VD VD1 Kiểm tra tính đồng dạng của A = 12 34 và B = −2 −4 37 VD2 Kiểm tra tính đồng|Ví dụ → tự giải|L26,L34,L39|
|155|D12 • 39–41|Đặt vấn đề Nếu A là ma trận chéo hóa được, thì có thể phân tích A = SΛS−1 (Eigen De|Ví dụ → tự giải|L26,L34,L39|
|156|D12 • 39–41|II. Phân tích SVD (Singular-value decomposition) Phát biểu SVD Cho ma trận Am×n, kh|Ví dụ → tự giải|L26,L34,L39|
|157|D12 • 39–41|Tính chất Tính chất Ma trận Am×n có phân tích SVD: A = UΣV T , khi đó: r cột đầu ti|Ví dụ → tự giải|L26,L34,L39|
|158|D12 • 39–41|Tại sao lại gọi là SVD: Phân tích giá trị suy biến Cho A = (aij )m×n. Giả sử A = UΣ|Ví dụ → tự giải|L26,L34,L39|
|159|D12 • 39–41|Cách tìm phân tích SVD Cho A = (aij )m×n, có r (A) = r . Khi đó A = UΣV T , với: σ|Ví dụ → tự giải|L26,L34,L39|
|160|D12 • 39–41|Các bước giải bài toán: Phân tích SVD Bước 1: Tính AT A Bước 2: Tìm các giá trị riê|Ví dụ → tự giải|L26,L34,L39|
|161|D13 • 42–43|Bài 13: PHÉP BIẾN ĐỔI TUYẾN TÍNH Bộ môn Toán Khoa Công nghệ thông tin-ĐH Thủy lợi N|Khái niệm → nhận diện|L27–L31|
|162|D13 • 42–43|PHÉP BIẾN ĐỔI TUYẾN TÍNH T : Rn → Rm 1. Định nghĩa Một ánh xạ T từ không gian véc t|Khái niệm → nhận diện|L27–L31|
|163|D13 • 42–43|Tính chất: Nếu T : Rn → Rm là phép biến đổi tuyến tính thì +) T (0) = 0 ∈ Rm +) ∀x1|Lập luận → nêu giả thiết|L27–L31|
|164|D13 • 42–43|2. Ví dụ VD1: Trong R2, phép đối xứng qua trục Ox là phép biến đổi tuyến tính: T : |Ví dụ → tự giải|L27–L31|
|165|D13 • 42–43|VD2: Chứng minh T : R2 → R3 v= x1 x2 x1 + x2 → T (v ) =  2x2  x1 − x2 là phép b|Ví dụ → tự giải|L27–L31|
|166|D13 • 42–43|3. Ảnh và hạt nhân của biến đổi tuyến tính a) Định nghĩa: Cho T : Rn → Rm là phép b|Ví dụ → tự giải|L27–L31|
|167|D13 • 42–43|4. Ma trận chính tắc của phép biến đổi tuyến tính Cho phép biến đổi tuyến tính T : |Khái niệm → nhận diện|L27–L31|
|168|D13 • 42–43|Chú ý: Nếu T : Rn → Rm là biến đổi tuyến tính có ma trận chính tắc là A. Khi đó: Im|Ví dụ → tự giải|L27–L31|
|169|D13 • 42–43|Chú ý: T : Rn → Rn là biến đổi tuyến tính có ma trận chính tắc A. T khả nghịch khi |Khái niệm → nhận diện|L27–L31|
|170|D13 • 42–43|Một số ví dụ Ví dụ 1: Cho phép biến đổi tuyến tính: R2 → R2 sao cho T (v1) = 1 2 ; |Ví dụ → tự giải|L27–L31|
|171|D14 • 44–45|Bài 14: CHÉO HÓA-GIẢ NGHỊCH ĐẢO Bộ môn Toán Khoa Công nghệ thông tin-ĐH Thủy lợi Ng|Khái niệm → nhận diện|L26,L34,L38–L39|
|172|D14 • 44–45|I. MA TRẬN CHUYỂN CƠ SỞ. 1. Tọa độ của một véc tơ Định nghĩa: Cho cơ sở E = {v1, v2|Khái niệm → nhận diện|L26,L34,L38–L39|
|173|D14 • 44–45|Ví dụ: Tìm tọa độ của v= 2 1 trong cơ sở E = v1 = −2 0 , v2 = 1 1 . Nếu u = −2v1 + |Ví dụ → tự giải|L26,L34,L38–L39|
|174|D14 • 44–45|2. Ma trận chuyển cơ sở: Trong không gian véc tơ Rn, cho hai cơ sở E = {u1, u2, ...|Khái niệm → nhận diện|L26,L34,L38–L39|
|175|D14 • 44–45|Chú ý: +) Ma trận chuyển sơ sở từ E sang F có thể tính theo công thức C = [u1u2...u|Ví dụ → tự giải|L26,L34,L38–L39|
|176|D14 • 44–45|3. Tọa độ của một véc tơ trong hai cơ sở khác nhau Trong Rn, cho hai cơ sở E = {u1,|Khái niệm → nhận diện|L26,L34,L38–L39|
|177|D14 • 44–45|VD Quay lại ví dụ ở mục 1, với E= u1 = −2 2 , u2 = 1 −3 , F= v1 = 1 −2 , v2 = 2 −5 |Ví dụ → tự giải|L26,L34,L38–L39|
|178|D14 • 44–45|II. Chéo hóa ma trận Ma trận Am×n, có phân tích SVD: A = UΣV T với Um×m, Vn×n đều l|Ví dụ → tự giải|L26,L34,L38–L39|
|179|D14 • 44–45|III. Ma trận giả nghịch đảo 1. Định nghĩa Ma trận Am×n, có phân tích SVD: A = UΣV T|Ví dụ → tự giải|L26,L34,L38–L39|
|180|D14 • 44–45|CHÚ Ý Ma trận giả nghịch đảo được định nghĩa ở trên là ma trận giả nghịch đảo Moore|Lập luận → nêu giả thiết|L26,L34,L38–L39|
|181|D14 • 44–45|2. Tính chất • Mọi ma trận A cỡ m × n đều có ma trận giả nghịch đảo, và ma trận giả|Lập luận → nêu giả thiết|L26,L34,L38–L39|
|182|D14 • 44–45|Một số trường hợp đặc biệt khi tìm A+ của Am×n: • r (A) = 1 ⇒ A có phân tích SVD: A|Ví dụ → tự giải|L26,L34,L38–L39|
|183|D14 • 44–45|Nếu A rơi vào các trường hợp đặc biệt đã nêu có thể tính nhanh theo các công thức đ|Ví dụ → tự giải|L26,L34,L38–L39|
|184|D14 • 44–45|VD2: Tìm A+ của A = 1 4 2 8 . Cách 1: dễ thấy ∣A∣ = 0 ⇒ A−1, √phân tích SVD: A = UΣ|Ví dụ → tự giải|L26,L34,L38–L39|

## Khối theo bài

Mỗi bài dùng chu trình dưới đây. Cột ví dụ là tình huống và bài kiểm tra chuyển giao. D là phạm vi nguồn, chi tiết trang theo bảng trên. Mô hình thực tế, Markov và PCA là mở rộng từ nền tảng D, không quy toàn bộ ứng dụng cho slide.

| Giai đoạn | Các bước chuẩn | UI và hành vi bắt buộc |
|---|---|---|
| Khơi gợi | 1. Câu hỏi tò mò; 2. Tình huống đời sống; 3. Nhiệm vụ khám phá | Hero gọn có câu hỏi có đích, thao tác đầu tiên dễ; ví dụ “Vì sao ép hình thành đường thẳng lại mất thông tin?” |
| Hình thành trực giác | 4. Kiểm tra tiên quyết; 5. Dự đoán; 6. Thao tác; 7. Quan sát quy luật | Câu hỏi dự đoán trước khi hiện đáp án, lab có preset, tham số sống, câu hỏi quan sát |
| Hiểu sâu | 8. Định nghĩa; 9. Phân tích từng điều kiện; 10. Nhiều biểu diễn; 11. Tính chất/định lý; 12. Chứng minh; 13. Ví dụ/phản ví dụ/trường hợp đặc biệt | Công thức chuẩn, bảng/đồ thị đồng bộ, panel chứng minh từng bước, cảnh báo ngộ nhận; không dùng ảnh thay cho chứng minh |
| Thực hành | 14. Tính từng bước; 15. Tìm/sửa lỗi; 16. Bài tập và gợi ý; 17. Nhiệm vụ đời sống | Bài thực hành tương tác, nút kiểm tra bước, giải thích sai, hint tăng dần, kết quả có đơn vị |
| Củng cố | 18. Tự giải thích & đánh giá hiểu sâu; 19. Cập nhật năng lực/lịch ôn; 20. Kết nối bài sau | Exit ticket, câu hỏi Feynman, rubric khi cần, bản đồ tiến độ và CTA bài tiếp theo |

|Bài|Khối học|Ví dụ và kiểm tra|Tiên quyết|Nguồn|Lab|Chủ trì|
|---|---|---|---|---|---|---|
| L01. Vector là gì? | Vô hướng, vector, độ lớn, phương/chiều, tọa độ, vector không, bằng nhau, R²/R³/Rⁿ; một số không đủ mô tả trạng thái nhiều thành phần | Vận tốc xe 60 km/h về Bắc, drone (x,y,z), màu RGB, vector thuộc tính sản phẩm; kéo vector và đổi tọa độ. Hai vector dài bằng nhau có bằng nhau? Vector dữ liệu không phải mũi tên vật lý | Đầu vào | D01 | SIM01 | SV1 |
| L02. Cộng và trừ vector | Cộng tọa độ, tam giác/hình bình hành, vector đối; giao hoán, kết hợp, phần tử không/đối | Thuyền chạy (0,4) m/s, dòng nước (3,0) m/s → (3,4), tốc độ 5 m/s. Dự đoán hướng thuyền; tổng độ dài không luôn bằng tổng hai độ dài | L01 | D01 | SIM02 | SV2 |
| L03. Nhân vector với số | Co giãn/đảo chiều; phân phối, kết hợp; k=2, 0.5, -1, 0 | Tăng/giảm vận tốc, lực hoặc cường độ màu trong mô hình tuyến tính (RGB có clipping khi hiển thị); kéo slider k. Phân biệt k âm và k=0 | L01–L02 | D01 | SIM01, SIM03 | SV3 |
| L04. Tổ hợp tuyến tính | Tổng có trọng số, tạo vector mới từ hệ có sẵn | Robot tổ hợp hướng điều khiển, tổng hợp lực, ánh sáng hay tín hiệu; slider a,b,c. Có phải 2 vector bất kỳ sinh mọi điểm 2D? | L02–L03 | D01 | SIM02, SIM03 | SV1 |
| L05. Span | Tập toàn bộ tổ hợp tuyến tính, số hướng độc lập, 0/đường/mặt phẳng/không gian | Robot lý tưởng một hướng chỉ đi trên đường; hai hướng độc lập phủ mặt phẳng khi hệ số tự do; kéo hai vector để trùng phương, ba vector 3D phụ thuộc/độc lập | L04 | D01, D07 | SIM04 | SV2 |
| L06. Khái niệm và loại ma trận | Hàng/cột, kích thước, phần tử; vuông, không, đơn vị, chéo, tam giác, đối xứng; chỉ số có ngữ nghĩa | Bảng điểm, doanh thu, ảnh xám 8-bit; sửa phần tử và điểm ảnh cùng lúc | L01 | D02, D11 | SIM05 | SV3 |
| L07. Cộng, trừ, nhân ma trận với số | Điều kiện cùng kích thước, phép toán theo phần tử, phân phối; tích Hadamard theo phần tử, khác AB (§4.4) | Cộng doanh thu cùng cấu trúc/điều chỉnh sáng ảnh. Thử kích thước sai; giải thích vì sao không cộng được | L03,L06 | D02 | SIM05 | SV1 |
| L08. Nhân ma trận với vector | Ax = x₁a₁+…+xₙaₙ; cột là ảnh hướng cơ sở | Ma trận định mức nguyên liệu × số sản phẩm → tổng nhu cầu. Highlight tổ hợp cột và đường tính từng hàng | L04,L06–L07 | D01, D02 | SIM05 | SV2 |
| L09. Nhân hai ma trận | Điều kiện kích thước, hàng nhân cột, kết hợp, phân phối, không giao hoán nói chung ; ma trận không phân phối theo phép nhân phần tử thay cho tích hợp thành; lũy thừa ma trận vuông | Xoay rồi co giãn nhân vật khác co giãn rồi xoay; so AB và BA theo quy ước vector cột (AB áp B trước) | L08 | D02, D08 | SIM05, SIM06 | SV3 |
| L10. Chuyển vị | Đổi hàng/cột, đối xứng; (Aᵀ)ᵀ=A, (A+B)ᵀ=Aᵀ+Bᵀ, (AB)ᵀ=BᵀAᵀ ; chuyển vị liên hợp trên C và Hermitian trong tầng học thuật bổ sung | Bảng SV×môn thành môn×SV; chuyển vị ma trận ảnh; hỏi vì sao tích đổi thứ tự | L06,L09 | D02 | SIM05 | SV1 |
| L11. Hệ phương trình | Ẩn, hệ số, nghiệm, ràng buộc đồng thời, Ax=b | 100 vé, giá 50/80 nghìn, tổng 6.500 nghìn → x=y=50. Sửa dữ liệu và kiểm tra nghiệm | L06,L08 | D01 | SIM07 | SV2 |
| L12. Hình học nghiệm | Duy nhất, vô nghiệm, vô số; giao đường/mặt phẳng | Hai thiết bị đo cung cấp thông tin đủ, mâu thuẫn hoặc trùng nhau; kéo hệ số hai đường. Không suy số nghiệm chỉ từ số phương trình | L11 | D01 | SIM07 | SV3 |
| L13. Ma trận mở rộng & biến đổi sơ cấp | Đổi hàng, nhân hàng với k≠0, cộng bội hàng khác; bảo toàn tập nghiệm | Viết lại ràng buộc phân bổ nguồn lực; thử thao tác nhân hàng với 0 và giải thích tại sao không hợp lệ | L11–L12 | D01 | SIM08 | SV1 |
| L14. Khử Gauss/Gauss–Jordan | Pivot, REF/RREF, thế ngược, biến tự do; nhiều chuỗi thao tác hợp lệ ; biểu diễn nghiệm tham số theo pivot/free-variable, hệ tổng quát | Hai hóa đơn 2x+y=110, x+y=70 (nghìn) → x=40,y=30. Tiến/lùi, tự chọn phép hàng, xem giải thích | L13 | D01, D06 | SIM08 | SV2 |
| L15. Thuần nhất/không thuần nhất | Ax=0, Ax=b, nghiệm riêng xₚ + nghiệm thuần nhất xₕ khi có nghiệm; tham số tự do ; cơ sở không gian nghiệm thuần nhất, nghiệm tổng quát và nghiệm riêng | Nhiều cách phối nguồn lực cho cùng đầu ra; slider biến tự do, kiểm Ax=b | L14 | D01, D05, D06 | SIM07, SIM08 | SV3 |
| L16. Định thức | det cấp 2/3/n; det 2×2=ad−bc, trị tuyệt đối là hệ số diện tích/thể tích, dấu định hướng | Biến dạng hình/ảnh; kéo cột để diện tích tăng, đảo hướng, bằng 0; tách det âm và độ lớn | L08,L09 | D03 | SIM09 | SV1 |
| L17. Tính chất & phương pháp tính det | Laplace, phần bù, row operations, tam giác, det(AB)=det(A)det(B) ; khai triển định thức theo hàng/cột, tính chất chuyển vị, ma trận con và phần bù | Hai biến đổi diện tích ×2 rồi ×3 cho ×6; đổi hai hàng đổi dấu, hàng tỉ lệ → det=0 | L13,L16 | D03, D11 | SIM09 | SV2 |
| L18. Hạng | Số pivot, số chiều ảnh, số cột/hàng độc lập cực đại, minor ; hạng hàng/hạng cột, full row/full column rank, cơ sở từ cột pivot của A gốc | Dữ liệu có cột dư thừa; kéo ma trận 3D → mặt phẳng/đường/điểm, quan sát rank 3/2/1/0 | L14,L16 | D06 | SIM08, SIM10 | SV3 |
| L19. Nghịch đảo | AA⁻¹=A⁻¹A=I, Gauss–Jordan [A\|I], phụ hợp; mất thông tin thì không đảo | Xoay rồi xoay ngược, thử ép 2D thành đường rồi khôi phục; hiển thị điều kiện khả nghịch | L14,L16,L18 | D02, D03, D04, D11 | SIM11 | SV1 |
| L20. Quan hệ tổng hợp | Kronecker–Capelli, quy tắc Cramer với det≠0, tương đương khả nghịch ma trận vuông ; điều kiện đầy đủ theo hạng với hệ chữ nhật và các tương đương theo đúng giả thiết | Kiểm tra cấu hình hệ/ma trận; rank(A), rank([A\|b]), det, inverse, số nghiệm; phân biệt điều kiện vuông và chữ nhật | L14–L19 | D03, D04, D06 | SIM10, SIM11 | SV2 |
| L21. Không gian vector | Không gian trên R, các tiên đề; vector tổng quát, đóng, 0, phần tử đối | Tọa độ, đa thức, ma trận, tín hiệu, ảnh cùng kích thước biểu diễn bằng số thực; tập tọa độ dương không phải không gian vector | L03–L05 | D05 | SIM12 | SV3 |
| L22. Không gian con | Tiêu chuẩn không rỗng, đóng với cộng và nhân vô hướng; chứa 0 ; không gian con sinh bởi tập và kiểm tập nghiệm thuần nhất, không đồng nhất với affine | Dịch chuyển trên đường qua gốc; kéo đường tịnh tiến không qua gốc, đoạn thẳng qua 0 nhưng không đóng; phản ví dụ bằng dữ liệu | L21 | D05 | SIM12 | SV1 |
| L23. Hệ sinh | Span tổng quát, biểu diễn bằng tổ hợp, hệ sinh có thể dư thừa | 1,x,x² sinh đa thức bậc ≤2; tổng hợp tín hiệu; thay hệ số trực tiếp | L04–L05,L21–L22 | D05, D07 | SIM03, SIM04, SIM13 | SV2 |
| L24. Độc lập/phụ thuộc | Σaᵢvᵢ=0 chỉ có nghiệm tầm thường; dư thừa | Robot hai hướng; u=(1,2), v=(2,4) khác nhau mà phụ thuộc; độc lập không đồng nghĩa vuông góc; thử kéo khi gần song song | L14,L18,L23 | D05, D07 | SIM04, SIM13 | SV3 |
| L25. Cơ sở và số chiều | Sinh + độc lập; tồn tại, duy nhất tọa độ; mọi cơ sở hữu hạn có cùng số phần tử; n vector độc lập trong không gian n chiều là cơ sở ; trích cơ sở từ hệ sinh dư thừa, kiểm số chiều và tính duy nhất tọa độ | Bộ hướng tối thiểu robot; chứng minh tính duy nhất; thêm hướng thứ 3 trong R² tạo dư thừa | L23–L24 | D05, D07 | SIM13 | SV1 |
| L26. Tọa độ & đổi cơ sở | Tọa độ [v]B, ma trận đổi cơ sở, công thức B[v]B=v ; ma trận đổi cơ sở hai chiều, phân biệt tọa độ với vector | Cùng vị trí trong hệ tọa độ bản đồ và robot (cùng gốc); kéo cơ sở và nhìn số tọa độ đổi nhưng vector giữ nguyên | L19,L25 | D07, D12, D14 | SIM14 | SV2 |
| L27. Ánh xạ tuyến tính | T(u+v)=T(u)+T(v), T(ku)=kT(u), bảo toàn tổ hợp & T(0)=0 | Xoay quanh gốc, co, phản chiếu vs tịnh tiến T(x)=x+b (b≠0) không tuyến tính; kiểm tra hai đẳng thức | L04,L21–L25 | D13 | SIM06 | SV3 |
| L28. Ma trận biểu diễn | Cột là ảnh vector cơ sở (cơ sở chuẩn); xác định toàn bộ T từ cơ sở | Kéo ảnh e₁,e₂, toàn lưới biến đổi, sửa ma trận 2 chiều; kiểm Av bằng cả tổ hợp cột | L08,L26–L27 | D13 | SIM06, SIM14 | SV1 |
| L29. Hạt nhân & ảnh | ker(T)={v:T(v)=0}; im(T)={T(v)}; đều là không gian con ; cả bốn không gian con cơ bản Col(A), Row(A), N(A), N(Aᵀ), kích thước và trực giao (§4.4) | Chiếu (x,y,z)→(x,y) làm mất z, các điểm có cùng x,y cho cùng ảnh; trực quan vector triệt tiêu | L15,L22,L27–L28 | D05, D06, D07, D08, D13 | SIM15 | SV2 |
| L30. Rank–nullity | dim V=dim ker T+dim im T với V hữu hạn chiều; chứng minh mở rộng cơ sở hạt nhân rồi ảnh các vector bổ sung ; hai cặp không gian bù trực giao, rank-nullity cho A và Aᵀ | Chiếu R³→R²: 3=1+2. Thay ma trận để thay rank và nullity, giữ tổng bằng chiều nguồn | L18,L25,L29 | D05, D06, D07, D08, D13 | SIM10, SIM15 | SV3 |
| L31. Hợp thành, đơn/toàn ánh, đẳng cấu | Composition, injective/surjective/bijective, inverse; liên hệ kernel/image và dimension | Biến đổi dữ liệu hồi phục chính xác hoặc thất thoát; phân biệt injective và surjective với các chiều nguồn/đích khác nhau | L19,L27–L30 | D13 | SIM15 | SV1 |
| L32. Trị riêng & vector riêng | Av=λv, v≠0; phương riêng và hệ số tác động; λ âm, 0, 1, lớn/nhỏ về trị tuyệt đối | Vật liệu co giãn theo hướng đặc biệt, diag(2,0.5); kéo v và cột A, tìm hướng riêng. v=0 không là vector riêng | L08,L27–L28 | D10 | SIM16 | SV2 |
| L33. Tìm trị riêng/vector riêng | (A−λI)v=0, det(A−λI)=0; bội đại số/hình học, không gian riêng ; trace, det, đa thức đặc trưng và đa thức ma trận, không suy chéo hóa chỉ từ bội đại số | Dao động tuyến tính đơn giản; xoay 90° không có vector riêng thực khác 0; hiển thị nghiệm phức ở tọa độ phức, giải hệ thuần nhất | L14,L16,L29,L32 | D10 | SIM16 | SV3 |
| L34. Chéo hóa | A=PDP⁻¹ khi có đủ cơ sở vector riêng trên trường đang xét; tương tự, lũy thừa ; định lý phổ ma trận đối xứng thực, chéo hóa trực giao, ma trận xác định và dạng toàn phương (§4.4) | Tách thành phần động học; so phép biến đổi trong hai hệ tọa độ, Jordan block không chéo hóa được | L19,L25–L26,L33 | D10, D11, D12, D14 | SIM14, SIM17 | SV1 |
| L35. Ứng dụng | Aⁿ, hệ rời rạc, Markov, trạng thái ổn định và điều kiện hội tụ | Di dân giả lập Hà Nội ↔ TP.HCM, mô hình khách hàng, Fibonacci; nút step/play, thông số chuyển trạng thái và đồ thị; dữ liệu giả định | L32–L34 | D10 | SIM18 | SV2 |
| L36. Tích vô hướng, chuẩn & khoảng cách | u·v, độ dài, góc, Cauchy–Schwarz, trực giao ; chuẩn vector p, chuẩn ma trận 1/∞/F/2 và chuẩn hỗn hợp theo định nghĩa, bất đẳng thức tam giác | Độ tương đồng vector sở thích khác 0; kéo góc; cos chỉ xác định khi cả hai chuẩn khác 0, trực giao không cần cùng độ dài | L03,L21 | D01, D08, D11 | SIM19 | SV3 |
| L37. Trực giao/trực chuẩn & Gram–Schmidt | Chuẩn hóa, loại hình chiếu từng bước, giữ span ; ma trận trực giao, phép phản xạ Householder và QR | Tách thành phần tín hiệu, xây dựng hệ hướng trực chuẩn; phát hiện đầu vào phụ thuộc, không chuẩn hóa 0 | L24–L25,L36 | D08, D11 | SIM20 | SV1 |
| L38. Phép chiếu & bình phương tối thiểu | Chiếu lên đường/không gian con, phần dư trực giao, min ‖Ax−b‖², AᵀAx=Aᵀb ; hồi quy parabol, nghiệm xấp xỉ, chuẩn phần dư, nghiệm chuẩn nhỏ nhất với giả nghịch đảo | Ước lượng giá nhà từ diện tích bằng dữ liệu giả định; kéo đường fit và xem SSE, phần dư; phân biệt khoảng cách theo giá trị đầu ra với khoảng cách hình học đến đường fit | L09–L10,L18,L36–L37 | D08, D09, D11, D14 | SIM21, SIM22 | SV2 |
| L39. QR & SVD | A=QR, A=UΣVᵀ; trực chuẩn, trị kỳ dị, xấp xỉ hạng thấp ; phân rã Cholesky của SPD, SVD đầy đủ và rút gọn, Moore–Penrose (4 điều kiện) và ứng dụng hệ thiếu hạng (§4.4) | Nén ảnh, xử lý nhiễu; slider k và ảnh tái tạo, sai số, số hệ số lưu; mô phỏng xoay/phản chiếu–co–xoay/phản chiếu theo SVD | L25,L33,L37–L38 | D11, D12, D14 | SIM23 | SV3 |
| L40. PCA & tổng hợp | Tâm hóa, covariance, phương sai, phương thành phần chính, giảm chiều và tái tạo | Dữ liệu nhiều thuộc tính giả định, chiếu điểm lên PC1/PC2, tỷ lệ phương sai; kết nối vector→ma trận→hạng→trị riêng/SVD→chiếu | L33,L36,L38–L39 | Mở rộng D08, D12 | SIM24 | SV1 |

## Lab • phụ thuộc bài và hành vi nghiệm thu

| ID / Lab | Bài liên kết | Thao tác và đầu ra thật, trường hợp kiểm thử tối thiểu |
|---|---|---|
| SIM01 Vector Playground | L01,L03 | Kéo đầu mút 2D/3D, x/y/z, tọa độ, ‖v‖, hướng, slider k; vector 0, k âm, k=0; dữ liệu nhiều chiều bằng bảng |
| SIM02 Vector Addition | L02,L04 | Kéo u,v, cộng/trừ, hình bình hành/đầu-đuôi, tổng, vận tốc thuyền; u+(-u)=0 |
| SIM03 Linear Combination | L03,L04,L23 | Kéo các vector gốc, slider hệ số âm/dương/0, công thức tổng có trọng số, target vector và residual |
| SIM04 Span Visualizer | L05,L23,L24 | Chọn 1–3 generator ở 2D/3D; rank thật, đường/mặt/không gian, trường hợp tất cả 0 và phụ thuộc; vẽ vùng mẫu có nhãn |
| SIM05 Matrix Calculator | L06–L10 | Nhập ma trận có kích thước chọn được; cộng/trừ/scalar/Ax/AB/chuyển vị; highlight cặp hàng-cột, từng tích, điều kiện kích thước và ảnh điểm ảnh ; mode Hadamard, adjoint, matrix norms (SIM19). |
| SIM06 Matrix Transformation | L09,L27–L28 | Kéo cột A, vector v, lưới gốc/ảnh, hình học, presets identity, rotate, scale, shear, reflection, projection, composition; 2D/3D thật, phân biệt translation affine và ánh xạ tuyến tính ; mode orthogonal transformations/Householder reflection; kiểm HᵀH=I. |
| SIM07 Linear System Visualizer | L11–L12,L15 | Sửa hệ số A,b, giao đường 2D và mặt 3D (hệ nhỏ), rank, loại nghiệm, tham số nghiệm; zero row, mâu thuẫn, trùng nhau |
| SIM08 Gaussian Elimination | L13–L15,L18 | Nhập A hoặc [A\|b], tự thao tác đổi/nhân/cộng bội hàng, bước tiến/lùi, pivot, REF/RREF, phép kiểm tra, tham số nghiệm; kiểm tra nhiều lộ trình hợp lệ ; hiển thị nghiệm riêng + cơ sở N(A), rank và tham số theo biến tự do. |
| SIM09 Determinant | L16–L17 | det 2D/3D, hình bình hành/hộp, dấu, diện tích/thể tích \|det\|; đổi hàng, scaling, det=0; mở rộng tính n×n từng bước ; mode kiểm Sylvester/chính phụ và liên kết SPD (SIM17). |
| SIM10 Rank Visualizer | L18,L20,L30 | Ma trận 2×2 và 3×3, từ không gian xuống mặt/đường/điểm; RREF, pivots, rank/chiều ảnh, gần suy biến ; hiển thị full-row/full-column rank, cơ sở theo pivot của A gốc. |
| SIM11 Inverse Matrix | L19–L20 | [A\|I] → [I\|A⁻¹] từng bước, A·A⁻¹≈I, khôi phục vector/hình; từ chối ma trận chữ nhật/singular, cảnh báo gần suy biến ; mode Cholesky SPD và giả nghịch đảo rectangular/singular theo §4.4, tách rõ khỏi phép inverse thường. |
| SIM12 Subspace Explorer | L21–L22 | Preset đường/mặt qua gốc, tịnh tiến, đoạn, quadrant, đa thức; thử cộng/nhân vô hướng, chỉ ra phản ví dụ không đóng; kết luận theo tiêu chí đại số, không dựa chỉ trên một mẫu |
| SIM13 Basis Explorer | L23–L25 | Chọn/kéo hệ vector, rank, independence/span theo không gian đích, tọa độ duy nhất; tìm vector dư thừa và quan hệ; target ngoài span báo đúng ; tạo cơ sở tối giản bằng RREF/pivot với hệ sinh dư. |
| SIM14 Change of Basis | L26,L28,L34 | Giữ v cố định, kéo các vector B (và C nếu cần), tính [v]B=B⁻¹v, C⁻¹B, cùng điểm khác tọa độ; không tính nghịch đảo nếu không phải cơ sở ; đổi cơ sở hai chiều, kiểm B[v]B=C[v]C=v. |
| SIM15 Kernel and Image | L29–L31 | A từ R²/R³ tới R²/R³, cơ sở ker/im, rank/nullity, chiếu, kiểm Av=0, nhiều điểm có cùng ảnh; phân biệt nguồn và đích ; mode 4 fundamental subspaces, dim & orthogonal complements, dùng A và Aᵀ. |
| SIM16 Eigenvector Explorer | L32–L33 | Kéo v và từng ảnh eᵢ/nhập A, tìm phương riêng, λ, residual, đường riêng, trị riêng phức/tổ hợp đặc biệt; xem mục 5.3 ; mode eigen trace/det và đa thức đặc trưng, kiểm residual. |
| SIM17 Diagonalization | L34 | A, P, D, kiểm Avᵢ=λᵢvᵢ, AP≈PD, rank(P); so biến đổi trong cơ sở riêng với cơ sở chuẩn, Aⁿ; Jordan/complex/λ lặp và không đủ cơ sở ; mode symmetric spectral theorem và quadratic forms/PD–PSD–ND–NSD–indefinite, Sylvester, link Cholesky. |
| SIM18 Markov Simulator | L35 | Kế thừa HTML: 3 trạng thái, ma trận P chuẩn hóa hàng, node injection, đồ thị và animation. Mở rộng preset 2 trạng thái p,q (ma trận cột, chuyển quy ước Pᵀ rõ ràng), step/back/play, steady state và edge cases |
| SIM19 Orthogonality | L36 | Kéo u,v, dot, norms, góc, cos similarity, chiếu sơ bộ, kiểm u⊥v; vector 0 không có góc và cos ; mode vector p-norm/unit ball, matrix norms và khoảng cách. |
| SIM20 Gram–Schmidt | L37 | Từng bước trừ hình chiếu và chuẩn hóa, highlight, QᵀQ≈I; phát hiện phụ thuộc/zero residual; giữ span ; mode QR/Householder so reconstruction và orthogonality. |
| SIM21 Projection | L38 | Kéo v và hướng, trục/hệ trực chuẩn, p=proj(v), residual r⊥subspace, công thức; vector hướng 0 báo lỗi ; mode project onto Col(A) và liên kết bốn không gian con; projector idempotent/symmetric. |
| SIM22 Least Squares | L38 | Kế thừa HTML draggable scatter/line, squares, reset. Dataset diện tích/giá mẫu hoặc nhập điểm, kéo slope/intercept, tính SSE và nghiệm fit, phần dư thẳng đứng trên scatter, residual trực giao cột A; rank thiếu giải thích nghiệm không duy nhất ; mode hồi quy parabol và rank-deficient minimum-norm solver (link SIM23). |
| SIM23 SVD Image Compressor | L39 | Kế thừa HTML face/VS, slider rank, sweep và 3 panel. Ảnh ma trận grayscale nhỏ tự tạo/chọn local (không upload), SVD thật, slider k, ảnh gốc–tái tạo, singular values, sai số, số hệ số k(m+n+1) so mn (nêu overhead/không luôn nén có lợi); QR minh họa/trích step Q,R; kiểm reconstruction ; mode full/thin SVD, four subspaces, Moore–Penrose và kiểm 4 phương trình Penrose. |
| SIM24 PCA Explorer | L40 | Kế thừa HTML point cloud 3D, orbit và chiếu PC1–PC2. Kéo/chọn dataset điểm, center, covariance, eigenpairs hoặc SVD, trục PC, projection và reconstructed points, explained variance; trường hợp variance tổng 0 và n<2 xử lý đúng |

Chủ trì và mã kiểm thử tra theo SIM trong trello-tasks.csv. Lab dùng dữ liệu của bài liên kết, độc lập với việc xuất bản bài.
