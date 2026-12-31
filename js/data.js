/* VectorSpace — dữ liệu mock (seed). Nguồn: docs/screen-list.md */
window.VS_SEED = {
  meta: { version: "1.0.0", course: "CSE122", team: "Nhóm 3 sinh viên" },

  users: [
    { id: 1, name: "Vũ Ngọc Chinh", email: "student@vs.edu.vn", password: "123456", role: "student", status: "active", joinedAt: "2026-08-20", bio: "Sinh viên Khoa CNTT — thích học Đại số tuyến tính qua hình ảnh.", completedLessons: [1, 2, 3] },
    { id: 2, name: "Trần Thị Kim Ngân", email: "ngan@vs.edu.vn", password: "123456", role: "student", status: "active", joinedAt: "2026-08-21", bio: "", completedLessons: [1, 2] },
    { id: 3, name: "Lê Hoàng Phú", email: "phu@vs.edu.vn", password: "123456", role: "student", status: "active", joinedAt: "2026-08-21", bio: "", completedLessons: [1] },
    { id: 4, name: "Nguyễn Minh Thư", email: "thu@vs.edu.vn", password: "123456", role: "student", status: "pending", joinedAt: "2026-11-20", bio: "", completedLessons: [] },
    { id: 5, name: "Phạm Quốc Bảo", email: "bao@vs.edu.vn", password: "123456", role: "student", status: "locked", joinedAt: "2026-08-22", bio: "", completedLessons: [] },
    { id: 6, name: "Đỗ Thu Hà", email: "ha@vs.edu.vn", password: "123456", role: "student", status: "active", joinedAt: "2026-08-22", bio: "", completedLessons: [1, 2, 3, 4] },
    { id: 7, name: "Ngô Gia Huy", email: "huy@vs.edu.vn", password: "123456", role: "student", status: "active", joinedAt: "2026-08-25", bio: "", completedLessons: [1, 2] },
    { id: 8, name: "Bùi Anh Khoa", email: "khoa@vs.edu.vn", password: "123456", role: "student", status: "pending", joinedAt: "2026-11-21", bio: "", completedLessons: [] },
    { id: 9, name: "ThS. Vũ Ngọc Chinh", email: "teacher@vs.edu.vn", password: "123456", role: "teacher", status: "active", joinedAt: "2026-07-01", bio: "Giảng viên Bộ môn Toán ứng dụng, phụ trách CSE122.", completedLessons: [] },
    { id: 10, name: "ThS. Trần Xuân Hòa", email: "hoa@vs.edu.vn", password: "123456", role: "teacher", status: "active", joinedAt: "2026-07-01", bio: "", completedLessons: [] },
    { id: 11, name: "Quản trị viên", email: "admin@vs.edu.vn", password: "123456", role: "admin", status: "active", joinedAt: "2026-06-01", bio: "Quản trị hệ thống VectorSpace.", completedLessons: [] }
  ],

  courses: [
    { id: 1, code: "CSE122", title: "Đại số tuyến tính", semester: "HKI 2025-2026", credits: 3, status: "active", lecturerId: 9, students: 42, summary: "Ma trận, định thức, không gian vector, ánh xạ tuyến tính và chéo hoá — học qua mô phỏng 2D/3D trực quan.", accent: "brand" },
    { id: 2, code: "CSE223", title: "Đại số tuyến tính nâng cao", semester: "HKII 2025-2026", credits: 3, status: "draft", lecturerId: 10, students: 0, summary: "Không gian Euclid, dạng toàn phương, phân rã SVD và ứng dụng trong học máy.", accent: "accent" },
    { id: 3, code: "GE102", title: "Toán cao cấp B", semester: "HKI 2025-2026", credits: 2, status: "archived", lecturerId: 9, students: 130, summary: "Học phần đại cương: giới hạn, đạo hàm, tích phân, hệ phương trình tuyến tính.", accent: "warn" }
  ],

  chapters: [
    { id: 1, courseId: 1, title: "Ma trận & Định thức", order: 1 },
    { id: 2, courseId: 1, title: "Không gian vector", order: 2 },
    { id: 3, courseId: 1, title: "Ánh xạ tuyến tính", order: 3 },
    { id: 4, courseId: 1, title: "Trị riêng & chéo hoá", order: 4 },
    { id: 5, courseId: 2, title: "Không gian có tích vô hướng", order: 1 },
    { id: 6, courseId: 3, title: "Hệ phương trình tuyến tính", order: 1 }
  ],

  lessons: [
    {
      id: 1, courseId: 1, chapterId: 1, order: 1, title: "Ma trận và các phép toán", duration: 25, status: "published", hasSim: true,
      summary: "Khái niệm ma trận, cộng/nhân hai ma trận, ma trận chuyển vị và các tính chất cơ bản.",
      objectives: ["Nhận biết cấp của một ma trận", "Thực hiện cộng, nhân hai ma trận", "Hiểu vì sao AB thường khác BA"],
      content: `
        <h3>1. Định nghĩa</h3>
        <p>Một ma trận cấp <b>m x n</b> là một bảng số gồm m dòng, n cột. Phần tử ở dòng i, cột j ký hiệu là <span class="m">a<sub>ij</sub></span>.</p>
        <div class="formula">A = [ a<sub>ij</sub> ]<sub>mxn</sub> = [[2, 1], [3, 4]]</div>
        <h3>2. Phép cộng và nhân với số</h3>
        <p>Cộng hai ma trận cùng cấp: cộng từng vị trí tương ứng. Nhân ma trận với số: nhân mọi phần tử với số đó.</p>
        <div class="formula">(A + B)<sub>ij</sub> = a<sub>ij</sub> + b<sub>ij</sub> &nbsp;&nbsp;·&nbsp;&nbsp; (kA)<sub>ij</sub> = k · a<sub>ij</sub></div>
        <h3>3. Phép nhân hai ma trận</h3>
        <p><b>AB = C</b> với <span class="m">c<sub>ij</sub> = Σ<sub>k</sub> a<sub>ik</sub>b<sub>kj</sub></span>. Điều kiện: số cột của A bằng số dòng của B.</p>
        <div class="notice info">Lưu ý: <b>AB ≠ BA</b> nói chung — phép nhân ma trận không giao hoán. Đây là khác biệt lớn nhất so với số thực.</div>
        <h3>4. Chuyển vị</h3>
        <p>Ma trận chuyển vị Aᵀ thu được bằng cách đổi dòng thành cột. Luôn có (Aᵀ)ᵀ = A và (AB)ᵀ = BᵀAᵀ.</p>
      `
    },
    {
      id: 2, courseId: 1, chapterId: 1, order: 2, title: "Định thức: định nghĩa và tính chất", duration: 30, status: "published", hasSim: true,
      summary: "Định thức là đại lượng số học gắn với ma trận vuông, bằng hệ số co giãn diện tích/thể tích của phép biến đổi.",
      objectives: ["Tính định thức cấp 2, cấp 3", "Dùng định thức kiểm tra khả nghịch", "Hiểu định thức như hệ số thể tích"],
      content: `
        <h3>1. Định thức cấp 2</h3>
        <div class="formula">det [[a, b], [c, d]] = ad − bc</div>
        <p>Ví dụ: det [[2, 1], [3, 4]] = 2·4 − 1·3 = 5.</p>
        <h3>2. Định thức cấp 3 — khai triển theo hàng</h3>
        <div class="formula">det A = Σ (−1)<sup>1+j</sup> a<sub>1j</sub> M<sub>1j</sub></div>
        <p>với M<sub>1j</sub> là định thức con thu được khi bỏ dòng 1 và cột j.</p>
        <h3>3. Tính chất quan trọng</h3>
        <ul>
          <li>Đổi hai dòng: định thức đổi dấu.</li>
          <li>Nhân một dòng với k: định thức nhân k.</li>
          <li>Cộng bội một dòng vào dòng khác: định thức <b>không đổi</b> — nền tảng của khử Gauss.</li>
          <li>det(AB) = det(A)·det(B); det(Aᵀ) = det(A).</li>
          <li>A khả nghịch ⇔ det(A) ≠ 0.</li>
        </ul>
        <h3>4. Ý nghĩa hình học</h3>
        <p>Với ma trận 2×2, |det| là hệ số diện tích; với 3×3, |det| là hệ số thể tích. Nếu det = 0, phép biến đổi <b>làm dẹt</b> không gian xuống chiều thấp hơn. Hãy thử trong Phòng lab 3D ở tab “Biến đổi 3D”.</p>
      `
    },
    {
      id: 3, courseId: 1, chapterId: 1, order: 3, title: "Khử Gauss và hạng ma trận", duration: 35, status: "published", hasSim: true,
      summary: "Dùng phép biến đổi sơ cấp đưa ma trận về dạng bậc thang để giải hệ phương trình và tìm hạng.",
      objectives: ["Thực hiện 3 phép biến đổi sơ cấp trên dòng", "Đưa ma trận về dạng bậc thang", "Tìm hạng và giải hệ Ax = b"],
      content: `
        <h3>1. Ba phép biến đổi sơ cấp trên dòng</h3>
        <ol>
          <li>Đổi chỗ hai dòng: R<sub>i</sub> ↔ R<sub>j</sub>.</li>
          <li>Nhân một dòng với số khác 0: R<sub>i</sub> ← k·R<sub>i</sub>.</li>
          <li>Cộng bội một dòng vào dòng khác: R<sub>i</sub> ← R<sub>i</sub> + k·R<sub>j</sub>.</li>
        </ol>
        <p>Các phép này không làm đổi tập nghiệm của hệ, và không làm đổi hạng của ma trận.</p>
        <h3>2. Hạng của ma trận</h3>
        <p>Hạng rank(A) là số dòng khác 0 của dạng bậc thang — chính là số chiều của không gian dòng (và cũng bằng số chiều không gian cột).</p>
        <h3>3. Liên hệ với nghiệm của hệ Ax = b</h3>
        <ul>
          <li>rank(A) = rank(A|b) = số ẩn ⇒ nghiệm duy nhất.</li>
          <li>rank(A) = rank(A|b) &lt; số ẩn ⇒ vô số nghiệm (số chiều nghiệm = n − rank).</li>
          <li>rank(A) &lt; rank(A|b) ⇒ vô nghiệm.</li>
        </ul>
        <div class="notice">Mẹo: mọi phép khử đều có thể diễn giải hình học — mỗi bước là một phép biến đổi tuyến tính bảo toàn hạng. Xem từng bước tại trang “Luyện ma trận”.</div>
      `
    },
    {
      id: 4, courseId: 1, chapterId: 2, order: 1, title: "Không gian vector và tổ hợp tuyến tính", duration: 30, status: "published", hasSim: true,
      summary: "Không gian vector Rⁿ, tổ hợp tuyến tính, span và sự phụ thuộc tuyến tính — trực quan hoá bằng mô phỏng span.",
      objectives: ["Hiểu khái niệm không gian vector", "Tính tổ hợp tuyến tính", "Xác định span của một bộ vector"],
      content: `
        <h3>1. Không gian vector Rⁿ</h3>
        <p>Tập hợp các vector n thành phần với phép cộng và nhân vô hướng. Ví dụ R² là mặt phẳng, R³ là không gian ba chiều quen thuộc.</p>
        <h3>2. Tổ hợp tuyến tính & span</h3>
        <p>Cho các vector v₁, …, vₖ. Tổ hợp tuyến tính là α₁v₁ + … + αₖvₖ. Tập tất cả các tổ hợp như vậy gọi là <b>span</b> (bao tuyến tính) của bộ vector.</p>
        <div class="formula">span{(1,0,0), (0,1,0)} = { (x, y, 0) : x, y ∈ R } — mặt phẳng z = 0</div>
        <h3>3. Độc lập và phụ thuộc tuyến tính</h3>
        <p>Bộ vector độc lập tuyến tính nếu tổ hợp bằng 0 chỉ khi mọi hệ số bằng 0. Ví dụ (1,2) và (2,4) phụ thuộc vì (2,4) = 2·(1,2).</p>
        <div class="notice info">Kéo thanh trượt α, β trong mô phỏng bên dưới: bạn sẽ thấy đầu mút vector αu + βv quét toàn bộ span của {u, v}.</div>
      `
    },
    {
      id: 5, courseId: 1, chapterId: 2, order: 2, title: "Cơ sở, chiều và không gian con", duration: 35, status: "draft", hasSim: true,
      summary: "Cơ sở là bộ vector độc lập tuyến tính sinh ra toàn bộ không gian; số phần tử của cơ sở chính là số chiều.",
      objectives: ["Nhận biết cơ sở", "Tính số chiều của không gian con", "Định lý hạng – nullity"],
      content: `<h3>Nội dung đang được biên soạn…</h3>`
    },
    {
      id: 6, courseId: 1, chapterId: 3, order: 1, title: "Ánh xạ tuyến tính & ma trận biểu diễn", duration: 40, status: "published", hasSim: true,
      summary: "Mỗi ánh xạ tuyến tính tương ứng một ma trận; xoay, co giãn, chiếu đều là các phép biến đổi tuyến tính.",
      objectives: ["Định nghĩa ánh xạ tuyến tính", "Tìm ma trận biểu diễn", "Áp dụng xoay/co giãn trên đồ hoạ"],
      content: `
        <h3>1. Định nghĩa</h3>
        <p>T: V → W là tuyến tính nếu T(u + v) = T(u) + T(v) và T(αv) = αT(v) với mọi vector, mọi vô hướng.</p>
        <h3>2. Ma trận biểu diễn</h3>
        <p>Mọi ánh xạ tuyến tính từ R² đến R² có dạng T(x) = Mx, với M là ma trận 2×2. Cột thứ j của M là ảnh của vector đơn vị e<sub>j</sub>.</p>
        <div class="formula">Xoay góc θ quanh gốc: R(θ) = [[cos θ, −sin θ], [sin θ, cos θ]] — có det = 1</div>
        <h3>3. Ứng dụng cụ thể</h3>
        <p>Trong đồ hoạ máy tính, mọi thao tác quay/nghiêng/phóng đối tượng đều được thực thi bằng nhân ma trận với tọa độ điểm. Thử đổi ma trận trong Phòng lab 3D để thấy khối lập phương bị xoay, kéo giãn hay ép dẹt.</p>
      `
    },
    {
      id: 7, courseId: 1, chapterId: 4, order: 1, title: "Trị riêng và vector riêng", duration: 40, status: "draft", hasSim: false,
      summary: "Vector riêng là vector chỉ bị co giãn (không đổi hướng) dưới phép biến đổi tuyến tính; hệ số giãn là trị riêng.",
      objectives: ["Tính đa thức đặc trưng", "Tìm trị riêng, vector riêng"],
      content: `<h3>Nội dung đang được biên soạn…</h3>`
    },
    {
      id: 8, courseId: 1, chapterId: 4, order: 2, title: "Chéo hoá ma trận", duration: 45, status: "draft", hasSim: false,
      summary: "Ma trận chéo hoá được khi có đủ vector riêng độc lập tuyến tính: A = PDP⁻¹.",
      objectives: ["Hiểu điều kiện chéo hoá", "Tính Aⁿ qua chéo hoá"],
      content: `<h3>Nội dung đang được biên soạn…</h3>`
    }
  ],

  assignments: [
    { id: 1, lessonId: 3, title: "Khử Gauss nâng cao", type: "trac_nghiem", difficulty: "trung_binh", dueDate: "2026-12-05", status: "open", questionIds: [2, 6, 10], note: "Làm trên máy tính từng bước rồi đối chiếu đáp án." },
    { id: 2, lessonId: 2, title: "Tự luận: Định thức & ứng dụng", type: "tu_luan", difficulty: "kho", dueDate: "2026-12-10", status: "open", questionIds: [17, 18], note: "Trình bày biện luận đầy đủ, ghi rõ các trường hợp." },
    { id: 3, lessonId: 4, title: "Trắc nghiệm: Không gian vector", type: "trac_nghiem", difficulty: "de", dueDate: "2026-12-03", status: "open", questionIds: [5, 9, 12], note: "" },
    { id: 4, lessonId: 5, title: "Tự luận: Cơ sở & chiều", type: "tu_luan", difficulty: "kho", dueDate: "2026-12-15", status: "open", questionIds: [16, 20], note: "Chứng minh hoặc nêu phản ví dụ rõ ràng." },
    { id: 5, lessonId: 6, title: "Ôn tập: Ánh xạ tuyến tính", type: "trac_nghiem", difficulty: "trung_binh", dueDate: "2026-12-12", status: "open", questionIds: [7, 8, 11], note: "" },
    { id: 6, lessonId: 1, title: "Bài tập tổng hợp chương 1", type: "trac_nghiem", difficulty: "de", dueDate: "2026-11-30", status: "closed", questionIds: [1, 3, 4], note: "Đã đóng để chấm điểm." }
  ],

  exams: [
    { id: 1, courseId: 1, title: "Kiểm tra giữa kỳ — Đại số tuyến tính", description: "8 câu trắc nghiệm + 2 câu tự luận, làm trong 30 phút. Trắc nghiệm chấm tự động, tự luận chờ giảng viên chấm.", minutes: 30, status: "published", questionIds: [1, 2, 3, 4, 6, 7, 10, 12, 14, 19], createdAt: "2026-11-15" },
    { id: 2, courseId: 1, title: "Luyện đề cuối kỳ", description: "Bản nháp — giảng viên đang biên soạn.", minutes: 45, status: "draft", questionIds: [5, 8, 9, 11, 13, 15, 16], createdAt: "2026-11-22" }
  ],

  questions: [
    { id: 1, type: "mcq", topic: "Định thức", difficulty: "de", content: "Định thức của ma trận A = [[2, 1], [3, 4]] bằng bao nhiêu?", options: ["5", "11", "−5", "10"], answer: 0, explanation: "det A = 2·4 − 1·3 = 8 − 3 = 5." },
    { id: 2, type: "mcq", topic: "Hạng", difficulty: "trung_binh", content: "Hạng của ma trận [[1, 2, 3], [2, 4, 6], [1, 0, 1]] là?", options: ["1", "2", "3", "0"], answer: 1, explanation: "Dòng 2 = 2 × dòng 1 nên chỉ còn 2 dòng độc lập: rank = 2." },
    { id: 3, type: "mcq", topic: "Định thức", difficulty: "de", content: "Ma trận vuông A khả nghịch khi và chỉ khi:", options: ["det A = 0", "det A ≠ 0", "tr(A) ≠ 0", "A đối xứng"], answer: 1, explanation: "A khả nghịch ⇔ det A ≠ 0. Đây là tiêu chuẩn quan trọng nhất của ma trận vuông." },
    { id: 4, type: "mcq", topic: "Không gian vector", difficulty: "de", content: "Hai vector (1, 2) và (2, 4) trong R² là:", options: ["Độc lập tuyến tính", "Phụ thuộc tuyến tính", "Trực giao", "Cơ sở của R³"], answer: 1, explanation: "(2, 4) = 2·(1, 2) nên hai vector phụ thuộc tuyến tính." },
    { id: 5, type: "mcq", topic: "Định thức", difficulty: "de", content: "Định thức của ma trận tam giác trên bằng:", options: ["Tổng các phần tử đường chéo", "Tích các phần tử đường chéo chính", "0", "2ⁿ"], answer: 1, explanation: "Với ma trận tam giác, det = tích các phần tử trên đường chéo chính." },
    { id: 6, type: "mcq", topic: "Hệ phương trình", difficulty: "trung_binh", content: "A là ma trận 3×5 có rank(A) = 3. Số chiều không gian nghiệm của Ax = 0 là:", options: ["3", "5", "2", "0"], answer: 2, explanation: "Theo định lý hạng – nullity: nullity = n − rank = 5 − 3 = 2." },
    { id: 7, type: "mcq", topic: "Trị riêng", difficulty: "trung_binh", content: "Trị riêng của ma trận [[2, 1], [0, 3]] là:", options: ["2 và 3", "1 và 2", "0 và 5", "−2 và −3"], answer: 0, explanation: "Ma trận tam giác trên nên trị riêng là các phần tử đường chéo: 2 và 3." },
    { id: 8, type: "mcq", topic: "Ánh xạ", difficulty: "de", content: "Định thức của ma trận xoay góc θ là:", options: ["1", "−1", "0", "Phụ thuộc θ"], answer: 0, explanation: "det R(θ) = cos²θ + sin²θ = 1: phép xoay bảo toàn diện tích." },
    { id: 9, type: "mcq", topic: "Không gian vector", difficulty: "trung_binh", content: "span{(1,0,0), (0,1,0)} trong R³ là:", options: ["Mặt phẳng z = 0, chiều 2", "Toàn bộ R³", "Một đường thẳng, chiều 1", "Chỉ gồm gốc toạ độ"], answer: 0, explanation: "Hai vector độc lập sinh ra mặt phẳng z = 0 có số chiều 2." },
    { id: 10, type: "mcq", topic: "Hệ phương trình", difficulty: "trung_binh", content: "Cho A khả nghịch. Hệ Ax = b:", options: ["Luôn vô nghiệm", "Luôn vô số nghiệm", "Có nghiệm duy nhất với mọi b", "Chỉ có nghiệm x = 0"], answer: 2, explanation: "A khả nghịch nên x = A⁻¹b là nghiệm duy nhất, với mọi b." },
    { id: 11, type: "mcq", topic: "Không gian vector", difficulty: "de", content: "3·(1, 2, -1) bằng:", options: ["(3, 6, -3)", "(3, 6, 3)", "(1, 6, -3)", "(3, 2, −1)"], answer: 0, explanation: "Nhân từng thành phần với 3: (3, 6, −3)." },
    { id: 12, type: "mcq", topic: "Hạng", difficulty: "de", content: "Hạng của ma trận đơn vị I₄ là:", options: ["0", "1", "4", "16"], answer: 2, explanation: "I₄ có 4 dòng độc lập tuyến tính nên rank = 4." },

    { id: 13, type: "essay", topic: "Định thức", difficulty: "de", content: "Cho ma trận A = [[2, 1], [3, 4]]. Hãy tính det(A), cho biết A có khả nghịch không và tính A⁻¹ nếu có.", hints: ["det A = ad - bc.", "A khả nghịch khi det A ≠ 0.", "A⁻¹ = (1/det A) [[d, -b], [-c, a]]."], solution: `det A = 2·4 - 1·3 = 5 ≠ 0 ⇒ A khả nghịch.

A⁻¹ = (1/5) · [[4, -1], [-3, 2]] = [[4/5, -1/5], [-3/5, 2/5]].

Kiểm tra: A·A⁻¹ = I₂. Kết quả: det A = 5, khả nghịch, A⁻¹ = [[0.8, -0.2], [-0.6, 0.4]].` },
    { id: 14, type: "essay", topic: "Không gian vector", difficulty: "de", content: "Cho u = (1, 2, -1), v = (2, 0, 3). Tính 2u - v và tích vô hướng u·v.", hints: ["Nhân vô hướng: nhân từng thành phần.", "Tích vô hướng: cộng các tích thành phần tương ứng."], solution: `2u = (2, 4, -2) ⇒ 2u - v = (2 - 2, 4 - 0, -2 - 3) = (0, 4, -5).

u·v = 1·2 + 2·0 + (-1)·3 = 2 - 3 = -1.

Hai vector lệch nhau quá 90° vì tích vô hướng âm.` },
    { id: 15, type: "essay", topic: "Hệ phương trình", difficulty: "trung_binh", content: "Giải hệ phương trình bằng phương pháp khử Gauss:\n x + y + z = 6\n 2x - y + z = 3\n x + 2y - z = 2", hints: ["Trừ 2 lần dòng 1 khỏi dòng 2.", "Khử tiếp bằng dòng 1 cho dòng 3.", "Thế ngược để tìm nghiệm."], solution: `Ma trận mở rộng:
[1  1  1 | 6]
[2 -1  1 | 3]
[1  2 -1 | 2]

Bước 1: R2 ← R2 - 2R1 ⇒ [0 -3 -1 | -9]
Bước 2: R3 ← R3 - R1 ⇒ [0  1 -2 | -4]
Bước 3: đổi R2 ↔ R3 ⇒ [0  1 -2 | -4] / [0 -3 -1 | -9]
Bước 4: R3 ← R3 + 3R2 ⇒ [0 0 -7 | -21] ⇒ z = 3.
Thế ngược: y = -4 + 2z = 2; x = 6 - y - z = 1.

Nghiệm duy nhất: (x, y, z) = (1, 2, 3).
Kiểm tra lại cả 3 phương trình đều thoả.` },
    { id: 16, type: "essay", topic: "Hạng", difficulty: "trung_binh", content: "Cho A = [[1, 2, 3], [2, 4, 6], [0, 1, 1]]. Tìm rank(A) và một cơ sở cho không gian nghiệm của Ax = 0.", hints: ["Quan sát quan hệ giữa các dòng.", "rank + nullity = số cột.", "Giải hệ bằng cách thế."], solution: `Dòng 2 = 2 x dòng 1 nên có thể bỏ. Còn [1 2 3] và [0 1 1] độc lập ⇒ rank(A) = 2.

Số cột n = 3 ⇒ nullity = 3 - 2 = 1.

Giải Ax = 0:
x + 2y + 3z = 0
y + z = 0 ⇒ y = -z
x = -2y - 3z = 2z - 3z = -z

Nghiệm: (-z, -z, z) = z·(-1, -1, 1).
Cơ sở không gian nghiệm: { (-1, -1, 1) }.` },
    { id: 17, type: "essay", topic: "Hệ phương trình", difficulty: "kho", content: "Biện luận theo tham số m hệ phương trình:\n x + y + mz = 1\n x + my + z = 1\n mx + y + z = 1", hints: ["Tính định thức ma trận hệ số theo m.", "det = -(m − 1)²(m + 2).", "Xét m = 1 và m = -2 riêng, dùng rank."], solution: `Ma trận hệ số M = [[1, 1, m], [1, m, 1], [m, 1, 1]].
Khai triển: det M = -(m - 1)²(m + 2).

Trường hợp 1 — m ≠ 1 và m ≠ -2: det M ≠ 0 ⇒ hệ có nghiệm duy nhất.
Cộng 3 phương trình: (m + 2)(x + y + z) = 3 ⇒ x + y + z = 3/(m + 2).
Do hệ đối xứng, x = y = z = (m + 1)/((m + 2)(m - 1)).
(Thay vào phương trình 1 để kiểm chứng.)

Trường hợp 2 — m = 1: ba phương trình trùng nhau thành x + y + z = 1.
rank = 1 < 3 ⇒ vô số nghiệm, nghiệm tổng quát (1 - s - t, s, t).

Trường hợp 3 — m = -2: cộng 3 phương trình cho 0 = 3 (vô lý) ⇒ hệ vô nghiệm
(vì rank(M) = 2 < rank(M|b) = 3).

Kết luận: m ∉ {1, -2}: nghiệm duy nhất; m = 1: vô số nghiệm; m = -2: vô nghiệm.` },
    { id: 18, type: "essay", topic: "Định thức", difficulty: "kho", content: "Cho A, B là ma trận vuông cấp 3 với det(A) = 2, det(B) = -3. Tính det(2A·B⁻¹·Aᵀ).", hints: ["det(kA) = kⁿ·det A với n là cấp.", "det(B⁻¹) = 1/det B.", "det(Aᵀ) = det A."], solution: `Dùng các tính chất định thức:
det(2A·B⁻¹·Aᵀ) = det(2A) · det(B⁻¹) · det(Aᵀ)
= 2³·det(A) · (1/det B) · det A
= 8 · 2 · (-1/3) · 2
= -32/3.

Lưu ý: không được viết det(2A) = 2·det A — hệ số k mũ n (n = cấp ma trận).` },
    { id: 19, type: "essay", topic: "Ứng dụng", difficulty: "trung_binh", content: "Cân bằng phản ứng hoá học: a·CH₄ + b·O₂ → c·CO₂ + d·H₂O. Lập hệ phương trình tuyến tính cho a, b, c, d và giải.", hints: ["Cân bằng theo từng nguyên tố C, H, O.", "Cho a = 1 rồi giải các ẩn còn lại.", "Nghiệm nguyên dương nhỏ nhất là tỉ lệ cân bằng."], solution: `Cân bằng nguyên tố:
C: a = c
H: 4a = 2d ⇒ d = 2a
O: 2b = 2c + d

Chọn a = 1 (chuẩn hoá): c = 1, d = 2.
Từ O: 2b = 2·1 + 2 = 4 ⇒ b = 2.

Phương trình cân bằng: CH₄ + 2O₂ → CO₂ + 2H₂O.

Đây là ví dụ ứng dụng hệ phương trình tuyến tính thuần nhất trong hoá học:
nghiệm tổng quát là t·(1, 2, 1, 2), tỉ lệ tối giản ứng với t = 1.` },
    { id: 20, type: "essay", topic: "Trị riêng", difficulty: "kho", content: "Cho ánh xạ tuyến tính T(x, y) = (2x + y, x + 2y). Tìm trị riêng, vector riêng của T; T có chéo hoá được không? Nêu ý nghĩa hình học.", hints: ["Ma trận biểu diễn M = [[2, 1], [1, 2]].", "Giải det(M - λI) = 0.", "Với mỗi λ, giải (M - λI)v = 0."], solution: `Ma trận biểu diễn M = [[2, 1], [1, 2]] (đối xứng).

Đa thức đặc trưng: det(M - λI) = (2 - λ)² - 1 = 0
⇒ 2 - λ = ±1 ⇒ λ₁ = 3, λ₂ = 1.

Với λ₁ = 3: giải (M - 3I)v = 0 ⇒ -x + y = 0 ⇒ v₁ = (1, 1).
Với λ₂ = 1: giải (M - I)v = 0 ⇒ x + y = 0 ⇒ v₂ = (1, -1).

Hai vector riêng độc lập tuyến tính ⇒ M chéo hoá được:
M = P D P⁻¹ với P = [[1, 1], [1, -1]], D = diag(3, 1).

Ý nghĩa hình học: phép biến đổi giãn mọi vector dọc đường y = x lên 3 lần,
giữ nguyên các vector dọc đường y = -x. Đây là “phép kéo giãn theo hai trục riêng”.` },

{
  id: 21,
  type: "essay",
  topic: "Định thức",
  difficulty: "trung_binh",
  content: "Cho A = [[1, 2], [3, 4]]. Tính det(A) và ma trận nghịch đảo A⁻¹.",
  hints: [
    "det A = ad - bc.",
    "A khả nghịch khi det A ≠ 0.",
    "A⁻¹ = (1/det A) [[d, -b], [-c, a]]."
  ],
  solution: "det A = 1·4 - 2·3 = -2.\nVì det A ≠ 0 nên A khả nghịch.\nA⁻¹ = (1/-2) [[4, -2], [-3, 1]] = [[-2, 1], [1.5, -0.5]]."
}
  ],

  submissions: [
    { id: 1, studentId: 1, kind: "assignment", refId: 1, title: "Khử Gauss nâng cao", score: 8.5, maxScore: 10, status: "graded", submittedAt: "2026-11-10", feedback: "Trình bày tốt, chú ý bước chọn phần tử trụ để tránh chia cho 0.", essayText: "", answers: { 2: 1, 6: 2, 10: 2 } },
    { id: 2, studentId: 1, kind: "assignment", refId: 2, title: "Tự luận: Định thức & ứng dụng", score: 7, maxScore: 10, status: "graded", submittedAt: "2026-11-12", feedback: "Trường hợp m = 1 giải đúng, phần biện luận m = -2 cần chỉ rõ rank.", essayText: "Với m = 1 hệ thành x + y + z = 1 nên vô số nghiệm. Với m = -2 em thấy tổng ba phương trình vô lý nên vô nghiệm.", answers: {} },
    { id: 3, studentId: 2, kind: "assignment", refId: 1, title: "Khử Gauss nâng cao", score: 6.5, maxScore: 10, status: "graded", submittedAt: "2026-11-10", feedback: "Cần kiểm tra lại bước khử dòng 3.", essayText: "", answers: {} },
    { id: 4, studentId: 3, kind: "assignment", refId: 2, title: "Tự luận: Định thức & ứng dụng", score: null, maxScore: 10, status: "pending", submittedAt: "2026-11-19", feedback: "", essayText: "Câu 17: Em lập det M = -(m-1)²(m+2). Nếu m khác 1 và -2 thì nghiệm duy nhất x=y=z=(m+1)/((m+2)(m-1)). Khi m=1: các phương trình trùng nhau nên vô số nghiệm (1-s-t, s, t). Khi m=-2: em cộng ba phương trình được 0=3 nên vô nghiệm. Câu 18: det = 8·2·(-1/3)·2 = -32/3.", answers: {} },
    { id: 5, studentId: 6, kind: "assignment", refId: 1, title: "Khử Gauss nâng cao", score: 9, maxScore: 10, status: "graded", submittedAt: "2026-11-11", feedback: "Rất tốt, trình bày rõ ràng từng bước.", essayText: "", answers: {} },
    { id: 6, studentId: 1, kind: "exam", refId: 1, title: "Kiểm tra giữa kỳ — Đại số tuyến tính", score: 6, maxScore: 6, status: "graded", submittedAt: "2026-11-18", feedback: "Phần trắc nghiệm đạt 6/6. Tự luận đã chấm: 3/4. Tổng 9/10.", essayText: "Câu 14: 2u-v = (0,4,-5); u·v = -1. Câu 19: CH4 + 2O2 → CO2 + 2H2O.", answers: { 1: 0, 2: 1, 3: 1, 4: 1, 6: 2, 7: 0, 10: 2, 12: 2 } },
    { id: 7, studentId: 7, kind: "assignment", refId: 4, title: "Tự luận: Cơ sở & chiều", score: null, maxScore: 10, status: "pending", submittedAt: "2026-11-21", feedback: "", essayText: "Câu 16: rank bằng 2 do dòng 2 gấp đôi dòng 1, không gian nghiệm có cơ sở (-1, -1, 1). Câu 20: trị riêng 3 và 1, vector riêng (1,1) và (1,-1), chéo hoá được vì có 2 vector riêng độc lập. Ý nghĩa: giãn theo đường y=x.", answers: {} },
    { id: 8, studentId: 2, kind: "exam", refId: 1, title: "Kiểm tra giữa kỳ — Đại số tuyến tính", score: 5.25, maxScore: 6, status: "graded", submittedAt: "2026-11-18", feedback: "Trắc nghiệm 5.25/6 — xem lại câu hạng ma trận.", essayText: "Câu 14 em tính 2u−v=(0,4,−5).", answers: { 1: 0, 2: 1, 3: 1, 4: 0, 6: 3, 7: 0, 10: 2, 12: 2 } }
  ],

  enrollments: [],

  qa: [
    {
      id: 1, authorId: 2, title: "Vì sao det(AB) = det(A)·det(B)?", tags: ["Định thức", "Ma trận"], votes: 12, resolved: false, createdAt: "2026-11-14",
      body: "Mình hiểu định thức là hệ số thể tích, nhưng chưa thấy vì sao định thức của tích lại bằng tích các định thức. Bạn nào giải thích trực quan giúp mình với?",
      answers: [
        { id: 1, authorId: 9, votes: 8, best: false, createdAt: "2026-11-14", body: "Cách hiểu hình học: nếu B biến đổi mọi thể tích theo hệ số det(B), rồi A lại biến đổi tiếp theo hệ số det(A), thì hợp của hai phép biến đổi nhân thể tích với det(A)·det(B). Về đại số, có thể chứng minh bằng cách đưa A về dạng tam giác và dùng tính nhân của tích các phần tử chéo." },
        { id: 2, authorId: 1, votes: 3, best: false, createdAt: "2026-11-15", body: "Mình thấy thầy còn có một mẹo nhớ: det là 'thể tích có dấu', mà hai lần co giãn liên tiếp thì nhân hai hệ số lại. Còn chứng minh chặt chẽ thì dùng det(AB) qua phép khử về ma trận tam giác." }
      ]
    },
    {
      id: 2, authorId: 1, title: "Hạng ma trận và số nghiệm của hệ Ax = b liên hệ thế nào?", tags: ["Hạng", "Hệ phương trình"], votes: 9, resolved: true, createdAt: "2026-11-11",
      body: "Khi nào hệ vô nghiệm, vô số nghiệm hay nghiệm duy nhất? Mình hay bị nhầm giữa rank(A) và rank(A|b).",
      answers: [
        { id: 3, authorId: 9, votes: 11, best: true, createdAt: "2026-11-12", body: "So sánh rank(A) và rank(A|b): nếu rank(A) < rank(A|b) → vô nghiệm (cột b làm xuất hiện mâu thuẫn). Nếu bằng nhau và bằng số ẩn n → nghiệm duy nhất. Nếu bằng nhau nhưng nhỏ hơn n → vô số nghiệm với (n − rank) ẩn tự do." }
      ]
    },
    {
      id: 3, authorId: 6, title: "Cách chọn cơ sở cho không gian con sinh bởi 3 vector trong R⁴?", tags: ["Cơ sở", "Không gian con"], votes: 8, resolved: false, createdAt: "2026-11-16",
      body: "Cho ba vector trong R⁴, làm sao biết vector nào thừa để bỏ đi khi tìm cơ sở? Có cần đưa về dạng bậc thang không?",
      answers: []
    },
    {
      id: 4, authorId: 3, title: "Vector riêng có thể là vector 0 không?", tags: ["Trị riêng"], votes: 5, resolved: true, createdAt: "2026-11-09",
      body: "Trong định nghĩa Av = λv, nếu v = 0 thì phương trình luôn đúng với mọi λ. Vậy vector 0 có phải vector riêng không?",
      answers: [
        { id: 4, authorId: 9, votes: 6, best: true, createdAt: "2026-11-09", body: "Không. Vector 0 bị loại khỏi định nghĩa, vì nếu cho phép thì mọi λ đều 'thoả' và khái niệm mất ý nghĩa hướng bất biến. Vector riêng phải khác 0; tuy nhiên mọi vector riêng ứng với λ sẽ nằm trong không gian riêng Eλ (bao gồm cả vector 0)." }
      ]
    },
    {
      id: 5, authorId: 7, title: "Ứng dụng định thức trong đồ hoạ máy tính là gì?", tags: ["Định thức", "Ứng dụng"], votes: 15, resolved: false, createdAt: "2026-11-18",
      body: "Mình nghe nói ma trận và định thức được dùng nhiều trong game, đồ hoạ. Cụ thể định thức dùng để làm gì ạ?",
      answers: [
        { id: 5, authorId: 10, votes: 10, best: false, createdAt: "2026-11-19", body: "Định thức giúp phát hiện phép biến đổi có khả nghịch không (có thể hoàn tác không) và đo mức độ co giãn diện tích/thể tích. Ví dụ: khi dựng ma trận biến đổi đối tượng 3D, nếu det = 0 thì đối tượng bị 'dẹt' thành mặt phẳng và không thể khôi phục — lập trình viên dùng tiêu chí này để kiểm tra tính hợp lệ của ma trận camera." }
      ]
    }
  ],

  notifications: [
    { id: 1, type: "assignment", title: "Bài tập mới: Khử Gauss nâng cao", body: "Giảng viên vừa giao bài tập hạn nộp 05/12. Hãy hoàn thành đúng hạn.", time: "2026-11-22 09:15", read: false, href: "matrix-practice.html" },
    { id: 2, type: "grade", title: "Điểm tự luận đã được công bố", body: "Bài 'Tự luận: Định thức & ứng dụng' đã được chấm: 7.0/10.", time: "2026-11-20 16:40", read: false, href: "my-progress.html" },
    { id: 3, type: "qa", title: "Giảng viên trả lời câu hỏi của bạn", body: "ThS. Vũ Ngọc Chinh đã trả lời câu hỏi “Hạng ma trận và số nghiệm…”.", time: "2026-11-19 10:05", read: false, href: "qa.html#/2" },
    { id: 4, type: "system", title: "Chào mừng bạn đến với VectorSpace", body: "Học Đại số tuyến tính qua mô phỏng 3D: định thức, vector, ma trận và hệ tọa độ.", time: "2026-11-10 08:00", read: true, href: "vector-visual.html" }
  ],

  flashcards: [
    { id: 1, topic: "Định thức", term: "Định thức", def: "Đại lượng số gắn với ma trận vuông; |det| là hệ số co giãn thể tích của phép biến đổi. det = 0 ⇔ ma trận suy biến." },
    { id: 2, topic: "Hạng", term: "Hạng ma trận (rank)", def: "Số dòng (hoặc cột) độc lập tuyến tính; bằng số phần tử trụ khi đưa về dạng bậc thang." },
    { id: 3, topic: "Khả nghịch", term: "Ma trận khả nghịch", def: "Ma trận vuông A có ma trận nghịch đảo A⁻¹ thoả AA⁻¹ = A⁻¹A = I. Điều kiện: det A ≠ 0." },
    { id: 4, topic: "Không gian con", term: "Không gian con", def: "Tập con khác rỗng đóng kín với phép cộng vector và nhân vô hướng." },
    { id: 5, topic: "Cơ sở", term: "Cơ sở", def: "Bộ vector độc lập tuyến tính và sinh ra toàn bộ không gian. Mọi vector có biểu diễn duy nhất qua cơ sở." },
    { id: 6, topic: "Cơ sở", term: "Số chiều", def: "Số phần tử của một cơ sở bất kỳ của không gian vector. Mọi cơ sở của cùng không gian đều có cùng số phần tử." },
    { id: 7, topic: "Không gian vector", term: "Tổ hợp tuyến tính", def: "Biểu thức α₁v₁ + α₂v₂ + … + αₖvₖ với các hệ số αᵢ là số thực." },
    { id: 8, topic: "Không gian vector", term: "Độc lập tuyến tính", def: "Bộ vector mà α₁v₁ + … + αₖvₖ = 0 chỉ xảy ra khi mọi αᵢ = 0." },
    { id: 9, topic: "Ánh xạ", term: "Ánh xạ tuyến tính", def: "Ánh xạ T thoả T(u+v) = T(u)+T(v) và T(αv) = αT(v). Biểu diễn được bằng ma trận." },
    { id: 10, topic: "Ánh xạ", term: "Hạt nhân (kernel)", def: "Tập các vector v sao cho T(v) = 0. Số chiều hạt nhân = nullity." },
    { id: 11, topic: "Ánh xạ", term: "Ảnh (image)", def: "Tập các giá trị T(v) với mọi v; chính là không gian cột của ma trận biểu diễn." },
    { id: 12, topic: "Trị riêng", term: "Trị riêng (eigenvalue)", def: "Số λ sao cho tồn tại vector khác 0 thoả Av = λv. Là nghiệm của det(A − λI) = 0." },
    { id: 13, topic: "Trị riêng", term: "Vector riêng", def: "Vector khác 0 mà dưới phép biến đổi chỉ bị co giãn, không đổi hướng: Av = λv." },
    { id: 14, topic: "Trị riêng", term: "Chéo hoá", def: "Biểu diễn A = PDP⁻¹ với D chéo; thực hiện được khi A có đủ vector riêng độc lập tuyến tính." },
    { id: 15, topic: "Không gian vector & Không gian con", difficulty: "Khá", term: "Giao của hai không gian con có luôn là không gian con không?", def: "Có. Nếu x, y thuộc U ∩ W thì cả hai cùng thuộc U và W; vì mỗi không gian đóng dưới tổ hợp tuyến tính nên ax + by cũng thuộc cả hai. Bẫy: tính đúng với giao không suy ra hợp cũng là không gian con." },
    { id: 16, topic: "Không gian vector & Không gian con", difficulty: "Khá", term: "Khi nào hợp U ∪ W của hai không gian con là không gian con?", def: "Khi U ⊆ W hoặc W ⊆ U. Nếu không, chọn u thuộc U\\W và w thuộc W\\U; u + w không thuộc U cũng không thuộc W. Vì vậy hợp không đóng dưới phép cộng." },
    { id: 17, topic: "Không gian vector & Không gian con", difficulty: "Khó", term: "Các ma trận đối xứng trong Mₙ(ℝ) tạo thành không gian con có số chiều bao nhiêu?", def: "Có, số chiều là n(n + 1)/2. Có n phần tử đường chéo và n(n − 1)/2 cặp vị trí đối xứng độc lập. Bẫy: điều kiện Aᵀ = A là tuyến tính; điều kiện det(A) = 0 thì không." },
    { id: 18, topic: "Không gian vector & Không gian con", difficulty: "Khó", term: "Tập đa thức p thuộc Pₙ(ℝ) thỏa p(0) = 0 có số chiều nào?", def: "Là không gian con có cơ sở {x, x², …, xⁿ}, nên số chiều n. Mỗi phần tử có hệ số tự do bằng 0. Bẫy: điều kiện p(0) = 1 loại đa thức 0 nên không tạo không gian con." },
    { id: 19, topic: "Không gian vector & Không gian con", difficulty: "Khó", term: "Mặt phẳng x + y + z = 1 trong ℝ³ có là không gian con không?", def: "Không. Vector 0 không thuộc mặt phẳng vì 0 ≠ 1; phép cộng cũng không giữ mặt phẳng. Đây là mặt phẳng affine, song song với không gian con x + y + z = 0." },
    { id: 20, topic: "Không gian vector & Không gian con", difficulty: "Khó", term: "Nếu dim U = 4, dim W = 3 và dim(U ∩ W) = 2 thì dim(U + W) bằng bao nhiêu?", def: "5. Dùng dim(U + W) = dim U + dim W − dim(U ∩ W) = 4 + 3 − 2. Bẫy: không được cộng dim U và dim W nếu hai không gian giao nhau khác {0}." },
    { id: 21, topic: "Không gian vector & Không gian con", difficulty: "Khó", term: "Điều kiện nào tương đương U + W là tổng trực tiếp U ⊕ W trong không gian hữu hạn chiều?", def: "U ∩ W = {0}. Khi đó mỗi vector trong U + W có cách viết u + w duy nhất. Tương đương dim(U + W) = dim U + dim W." },
    { id: 22, topic: "Không gian vector & Không gian con", difficulty: "Rất khó", term: "Trong P₂(ℝ), U = span{1, x} và W = span{x, x²}. Tìm dim(U ∩ W) và dim(U + W).", def: "U ∩ W = span{x}, nên dim giao = 1; U + W = P₂, nên dim tổng = 3. So sánh hệ số theo cơ sở {1, x, x²}. Trực giác: vector x là phần trùng duy nhất." },
    { id: 23, topic: "Không gian vector & Không gian con", difficulty: "Rất khó", term: "Các đa thức có bậc đúng bằng 2 có tạo thành không gian con của P₂(ℝ) không?", def: "Không. Đa thức 0 không thuộc tập; hơn nữa tổng hai đa thức bậc 2 có thể triệt tiêu hệ số bậc cao và giảm bậc. Ví dụ x² + (−x² + x) = x. Bẫy: “bậc không quá 2” mới là không gian con." },
    { id: 24, topic: "Không gian vector & Không gian con", difficulty: "Rất khó", term: "Một tập con không rỗng S của không gian vector có thể kiểm tra là không gian con chỉ bằng một phép thử nào?", def: "Kiểm tra ax + by thuộc S với mọi x, y thuộc S và mọi a, b thuộc trường vô hướng. Phép thử gộp đóng dưới cộng và nhân vô hướng. Bẫy: phải yêu cầu S không rỗng; nếu không, điều kiện đúng một cách rỗng." },
    { id: 25, topic: "Tổ hợp tuyến tính, Tập sinh & Độc lập tuyến tính", difficulty: "Khá", term: "Ba đa thức 1, x, 1 + x trong P₁(ℝ) có độc lập tuyến tính không?", def: "Không. (1 + x) − 1 − x = 0 là quan hệ không tầm thường. Vì dim P₁ = 2, mọi bộ ba vector đều phụ thuộc tuyến tính." },
    { id: 26, topic: "Tổ hợp tuyến tính, Tập sinh & Độc lập tuyến tính", difficulty: "Khá", term: "Trong ℝ³, điều kiện nào để hai vector u, v sinh ra một mặt phẳng qua gốc?", def: "u và v phải độc lập tuyến tính; khi đó span{u, v} có số chiều 2. Nếu một vector là bội của vector kia (hoặc có vector 0), span chỉ có số chiều nhiều nhất 1." },
    { id: 27, topic: "Tổ hợp tuyến tính, Tập sinh & Độc lập tuyến tính", difficulty: "Khó", term: "Với v₁ = (1, 0, 1), v₂ = (0, 1, 1), v₃ = (1, 1, m), giá trị m nào làm bộ ba phụ thuộc?", def: "m = 2. Định thức ma trận có các cột v₁, v₂, v₃ bằng m − 2; bằng 0 đúng khi m = 2. Khi đó v₃ = v₁ + v₂." },
    { id: 28, topic: "Tổ hợp tuyến tính, Tập sinh & Độc lập tuyến tính", difficulty: "Khó", term: "Trong P₂(ℝ), ba đa thức 1 + x, x + x², 1 + x² có sinh P₂(ℝ) không?", def: "Có. Ma trận hệ số theo {1, x, x²} có định thức 2 ≠ 0, nên ba đa thức độc lập và tạo cơ sở P₂. Bẫy: nhìn các biểu thức có vẻ chồng lặp không thay cho kiểm tra hạng." },
    { id: 29, topic: "Tổ hợp tuyến tính, Tập sinh & Độc lập tuyến tính", difficulty: "Khó", term: "Trong ℝ⁴, một bộ gồm 5 vector có thể độc lập tuyến tính không?", def: "Không. Số vector lớn hơn số chiều nên bộ phụ thuộc tuyến tính, bất kể tọa độ cụ thể. Đây là tiêu chuẩn số lượng; với số vector không vượt quá 4 vẫn phải kiểm tra." },
    { id: 30, topic: "Tổ hợp tuyến tính, Tập sinh & Độc lập tuyến tính", difficulty: "Khó", term: "Khi nào vector thứ k không làm tăng span của v₁, …, vₖ₋₁?", def: "Khi vₖ thuộc span{v₁, …, vₖ₋₁}. Khi đó thêm vₖ không đổi không gian sinh; nó là vector thừa trong bộ. Kiểm tra bằng hạng trước và sau khi thêm cột." },
    { id: 31, topic: "Tổ hợp tuyến tính, Tập sinh & Độc lập tuyến tính", difficulty: "Khó", term: "Ba hàm eˣ, e⁻ˣ, 1 trên ℝ có độc lập tuyến tính không?", def: "Có. Nếu a eˣ + b e⁻ˣ + c = 0 với mọi x, nhân với eˣ rồi cho x tiến tới +∞ suy ra a = 0; tương tự x tiến tới −∞ suy ra b = 0, rồi c = 0. Đây là độc lập trong không gian hàm, không chỉ xét vài giá trị." },
    { id: 32, topic: "Tổ hợp tuyến tính, Tập sinh & Độc lập tuyến tính", difficulty: "Rất khó", term: "Trong không gian đa thức ℝ[x], bộ {1, x, x², …} có độc lập tuyến tính không?", def: "Có. Mọi quan hệ tuyến tính hữu hạn là một đa thức đồng nhất bằng 0; tính duy nhất của hệ số buộc mọi hệ số bằng 0. Tập này vô hạn và không phải cơ sở của Pₙ với n hữu hạn." },
    { id: 33, topic: "Tổ hợp tuyến tính, Tập sinh & Độc lập tuyến tính", difficulty: "Rất khó", term: "Trên ℝ, hai vector (1, i) và (i, −1) trong ℂ² có độc lập tuyến tính theo hệ số thực không?", def: "Có. Nếu a(1,i) + b(i,−1) = 0 với a,b thực thì a + bi = 0, nên a = b = 0. Trên ℂ thì chúng phụ thuộc vì vector thứ hai bằng i lần vector thứ nhất; kết luận phụ thuộc trường vô hướng." },
    { id: 34, topic: "Tổ hợp tuyến tính, Tập sinh & Độc lập tuyến tính", difficulty: "Rất khó", term: "Nếu v₁, …, vₖ độc lập trong không gian con U của V thì chúng có thể phụ thuộc trong V không?", def: "Không. Quan hệ tuyến tính trong V giữa các vᵢ cũng là quan hệ giữa các vector của U; tính độc lập không đổi khi nhúng không gian con vào không gian lớn hơn. Bẫy: chiều tổng thể lớn hơn không làm mất độc lập." },
    { id: 35, topic: "Cơ sở, Số chiều & Tọa độ", difficulty: "Khá", term: "Trong ℝ³, bộ {(1,0,0), (0,1,0), (1,1,0)} có là cơ sở không gian nào?", def: "Không là cơ sở của ℝ³ vì phụ thuộc tuyến tính; nó sinh mặt phẳng z = 0. Một cơ sở của mặt phẳng là {(1,0,0), (0,1,0)}." },
    { id: 36, topic: "Cơ sở, Số chiều & Tọa độ", difficulty: "Khá", term: "Cho dim U = 5, dim W = 4 trong V có dim 7. Số chiều nhỏ nhất có thể của U ∩ W là bao nhiêu?", def: "2. Công thức dim(U ∩ W) = dim U + dim W − dim(U + W), mà dim(U + W) ≤ 7; do đó dim giao ≥ 5 + 4 − 7 = 2. Cận này đạt được khi U + W = V." },
    { id: 37, topic: "Cơ sở, Số chiều & Tọa độ", difficulty: "Khá", term: "Với cơ sở B = {(1,1), (1,−1)} của ℝ², tọa độ của (4,2) là gì?", def: "[(4,2)]ᴮ = (3, 1). Giải a + b = 4, a − b = 2 được a = 3, b = 1. Tọa độ phụ thuộc cơ sở, không nhất thiết bằng tọa độ chuẩn." },
    { id: 38, topic: "Cơ sở, Số chiều & Tọa độ", difficulty: "Khó", term: "Trong ℝ³, U = span{e₁,e₂} và W = span{e₂,e₃}. Tìm cơ sở của U ∩ W và U + W.", def: "U ∩ W = span{e₂}, cơ sở {e₂}; U + W = ℝ³, cơ sở {e₁,e₂,e₃}. Vector chung là hướng trục y." },
    { id: 39, topic: "Cơ sở, Số chiều & Tọa độ", difficulty: "Khó", term: "Trong P₃(ℝ), tìm cơ sở và số chiều của tập đa thức p thỏa p′(0) = 0.", def: "Điều kiện hệ số của x bằng 0; cơ sở {1, x², x³}, số chiều 3. Đây là kernel của phiếm hàm tuyến tính p ↦ p′(0), nên là không gian con." },
    { id: 40, topic: "Cơ sở, Số chiều & Tọa độ", difficulty: "Khó", term: "Với dim U = 4, dim W = 5, dim(U ∩ W) = 3, tính dim(U + W) và kiểm tra tổng trực tiếp.", def: "dim(U + W) = 4 + 5 − 3 = 6. Tổng không trực tiếp vì U ∩ W có số chiều 3, khác {0}. Bẫy: tổng trực tiếp đòi giao tầm thường, không chỉ dim tổng lớn." },
    { id: 41, topic: "Cơ sở, Số chiều & Tọa độ", difficulty: "Khó", term: "Không gian thương ℝ³/U có số chiều bao nhiêu nếu dim U = 1?", def: "2. Trong không gian hữu hạn chiều, dim(V/U) = dim V − dim U. Mỗi vector của thương biểu diễn một lớp các vector sai khác nhau bởi phần tử U." },
    { id: 42, topic: "Cơ sở, Số chiều & Tọa độ", difficulty: "Khó", term: "Nếu B là ma trận 4×6 có rank 4, tập nghiệm Bx = 0 có số chiều bao nhiêu?", def: "2. Rank–nullity cho dim ker(B) = 6 − 4 = 2. Đây là số ẩn tự do của hệ thuần nhất." },
    { id: 43, topic: "Cơ sở, Số chiều & Tọa độ", difficulty: "Rất khó", term: "Có thể có 3 vector độc lập trong không gian con 2 chiều không?", def: "Không. Mọi bộ có nhiều hơn dim(U) vector trong U đều phụ thuộc. Nếu ba vector được gọi là cơ sở của không gian con thì không gian ấy phải có số chiều ít nhất 3." },
    { id: 44, topic: "Cơ sở, Số chiều & Tọa độ", difficulty: "Rất khó", term: "Một cơ sở của không gian các ma trận đối xứng 3×3 có bao nhiêu phần tử?", def: "6. Chọn ba ma trận có một phần tử đường chéo bằng 1 và ba ma trận có cặp phần tử đối xứng cùng bằng 1. Mọi ma trận đối xứng là tổ hợp duy nhất của chúng." },
    { id: 45, topic: "Ánh xạ tuyến tính, Kernel, Image & Hạng–Số chiều", difficulty: "Khá", term: "T: ℝ² → ℝ², T(x,y) = (x + 1, y) có tuyến tính không?", def: "Không. T(0,0) = (1,0) ≠ 0; mọi ánh xạ tuyến tính phải gửi vector 0 về vector 0. Phần tịnh tiến làm ánh xạ thành affine." },
    { id: 46, topic: "Ánh xạ tuyến tính, Kernel, Image & Hạng–Số chiều", difficulty: "Khá", term: "T: P₂(ℝ) → P₁(ℝ), T(p) = p′. Tìm kernel và image.", def: "ker(T) = span{1}, image(T) = P₁. Đạo hàm triệt tiêu hằng số và mọi đa thức bậc không quá 1 đều là đạo hàm của một đa thức bậc không quá 2." },
    { id: 47, topic: "Ánh xạ tuyến tính, Kernel, Image & Hạng–Số chiều", difficulty: "Khá", term: "Ánh xạ tuyến tính T: ℝ⁵ → ℝ³ có rank 3. T đơn ánh hay toàn ánh?", def: "Toàn ánh nhưng không đơn ánh. Nullity = 5 − 3 = 2 nên kernel không tầm thường; rank bằng dim đích nên ảnh là ℝ³." },
    { id: 48, topic: "Ánh xạ tuyến tính, Kernel, Image & Hạng–Số chiều", difficulty: "Khó", term: "T: ℝ³ → ℝ³ có kernel span{(1,1,0)}. Nếu rank T = 2, T có đơn ánh không?", def: "Không. Kernel có số chiều 1, nên chứa vector khác 0; theo tiêu chuẩn kernel, T không đơn ánh. Rank–nullity xác nhận 2 + 1 = 3." },
    { id: 49, topic: "Ánh xạ tuyến tính, Kernel, Image & Hạng–Số chiều", difficulty: "Khó", term: "T: ℝ³ → ℝ² có ma trận [[1,0,1],[0,1,1]]. Tìm kernel và rank.", def: "rank T = 2; ker(T) = span{(−1,−1,1)}. Hệ Tx = 0 cho x + z = 0, y + z = 0; số chiều kernel là 1." },
    { id: 50, topic: "Ánh xạ tuyến tính, Kernel, Image & Hạng–Số chiều", difficulty: "Khó", term: "Với T: ℝ⁴ → ℝ⁴ tuyến tính, đơn ánh có kéo theo toàn ánh không?", def: "Có, vì miền và đích cùng hữu hạn chiều 4. Đơn ánh cho nullity = 0; rank–nullity cho rank = 4 nên ảnh bằng toàn bộ đích. Không được bỏ điều kiện cùng số chiều hữu hạn." },
    { id: 51, topic: "Ánh xạ tuyến tính, Kernel, Image & Hạng–Số chiều", difficulty: "Khó", term: "T: ℝ² → ℝ³ có rank 2. Tìm dim ker(T) và kết luận về đơn ánh.", def: "dim ker(T) = 2 − 2 = 0 nên T đơn ánh. T không thể toàn ánh ℝ³ vì ảnh chỉ có số chiều 2." },
    { id: 52, topic: "Ánh xạ tuyến tính, Kernel, Image & Hạng–Số chiều", difficulty: "Khó", term: "Nếu S và T tuyến tính, quan hệ nào luôn đúng giữa ker(S∘T) và ker(T)?", def: "ker(T) ⊆ ker(S∘T), vì T(x) = 0 kéo theo S(T(x)) = 0. Chiều đảo không nhất thiết đúng: S có thể triệt tiêu vector T(x) khác 0." },
    { id: 53, topic: "Ánh xạ tuyến tính, Kernel, Image & Hạng–Số chiều", difficulty: "Khó", term: "Đạo hàm D: Pₙ(ℝ) → Pₙ(ℝ) có hạng và nullity nào?", def: "nullity = 1 vì kernel là các đa thức hằng; rank = n vì image là Pₙ₋₁. Tổng 1 + n bằng dim Pₙ = n + 1." },
    { id: 54, topic: "Ánh xạ tuyến tính, Kernel, Image & Hạng–Số chiều", difficulty: "Rất khó", term: "Trên không gian vector hữu hạn chiều, T đơn ánh khi và chỉ khi điều gì xảy ra với kernel?", def: "ker(T) = {0}. Nếu T(x) = T(y) thì T(x − y) = 0; kernel tầm thường buộc x = y. Chiều ngược lại, đơn ánh và T(x) = T(0) suy ra x = 0." },
    { id: 55, topic: "Ánh xạ tuyến tính, Kernel, Image & Hạng–Số chiều", difficulty: "Rất khó", term: "D: ℝ[x] → ℝ[x], D(p) = p′, có toàn ánh không?", def: "Có. Với mọi q(x) là đa thức, chọn nguyên hàm p(x) thì p′ = q. D không đơn ánh vì mọi đa thức hằng nằm trong kernel; đây là ví dụ trên không gian vô hạn chiều." },
    { id: 56, topic: "Ánh xạ tuyến tính, Kernel, Image & Hạng–Số chiều", difficulty: "Rất khó", term: "Trên không gian hữu hạn chiều cùng số chiều, vì sao toàn ánh tương đương đơn ánh?", def: "Rank–nullity: dim ker(T) + rank(T) = dim miền. Toàn ánh cho rank bằng dim đích = dim miền, nên kernel tầm thường; chiều ngược lại theo cùng công thức. Điều này có thể sai ở vô hạn chiều." },
    { id: 57, topic: "Ma trận biểu diễn, Đổi cơ sở & Hạng ma trận", difficulty: "Khá", term: "Đổi cơ sở trong miền và đích làm hạng của ma trận biểu diễn biến đổi không?", def: "Không. Ma trận mới có dạng Q⁻¹AP với P, Q khả nghịch; nhân trái/phải bởi ma trận khả nghịch bảo toàn hạng." },
    { id: 58, topic: "Ma trận biểu diễn, Đổi cơ sở & Hạng ma trận", difficulty: "Khá", term: "Nếu A là ma trận 3×5 có rank 2, rank(Aᵀ) bằng bao nhiêu?", def: "2. Hạng dòng bằng hạng cột; chuyển vị đổi vai trò dòng và cột nhưng không đổi số chiều của không gian hàng/cột." },
    { id: 59, topic: "Ma trận biểu diễn, Đổi cơ sở & Hạng ma trận", difficulty: "Khá", term: "Cho P = [[1,1],[0,1]] và vector tọa độ cũ x = (2,3). Nếu x = P x′, tìm x′.", def: "x′ = (−1, 3). Giải x′₂ = 3 và x′₁ + x′₂ = 2. Kiểm tra: P(−1,3) = (2,3)." },
    { id: 60, topic: "Ma trận biểu diễn, Đổi cơ sở & Hạng ma trận", difficulty: "Khó", term: "T: ℝ² → ℝ² có ma trận A theo cơ sở chuẩn và ma trận B theo cơ sở mới P của cùng miền, đích. Quan hệ nào đúng?", def: "B = P⁻¹AP. Cột của P là các vector cơ sở mới viết theo cơ sở cũ; đổi tọa độ sang cũ, áp dụng A, rồi đổi ngược về tọa độ mới." },
    { id: 61, topic: "Ma trận biểu diễn, Đổi cơ sở & Hạng ma trận", difficulty: "Khó", term: "Cho A = [[1,2],[0,3]] và P = [[1,1],[0,1]]. Tính P⁻¹AP.", def: "B = [[1,0],[0,3]]. P⁻¹ = [[1,−1],[0,1]], AP = [[1,3],[0,3]]; nhân P⁻¹AP được kết quả trên. Đây là đồng dạng, nên trị riêng vẫn 1 và 3." },
    { id: 62, topic: "Ma trận biểu diễn, Đổi cơ sở & Hạng ma trận", difficulty: "Khó", term: "Với A kích thước m×n và B kích thước n×p, cận nào đúng cho rank(AB)?", def: "rank(AB) ≤ min(rank(A), rank(B)). Phép nhân không thể tạo nhiều hướng độc lập hơn ảnh của A hoặc số hướng B đưa tới. Không có cận dưới dương nếu tích có thể bằng 0." },
    { id: 63, topic: "Ma trận biểu diễn, Đổi cơ sở & Hạng ma trận", difficulty: "Khó", term: "Mệnh đề AB = 0 có kéo theo BA = 0 với hai ma trận vuông cùng cấp không?", def: "Không. Lấy A = [[1,0],[0,0]], B = [[0,0],[1,0]] thì AB = 0 nhưng BA = [[0,0],[1,0]] ≠ 0. Phép nhân ma trận không giao hoán." },
    { id: 64, topic: "Ma trận biểu diễn, Đổi cơ sở & Hạng ma trận", difficulty: "Khó", term: "Nếu A, B là ma trận m×n, bất đẳng thức nào đúng cho rank(A + B)?", def: "rank(A + B) ≤ rank(A) + rank(B). Không gian cột của A + B nằm trong tổng không gian cột của A và B. Hạng của tổng có thể nhỏ hơn do triệt tiêu." },
    { id: 65, topic: "Ma trận biểu diễn, Đổi cơ sở & Hạng ma trận", difficulty: "Rất khó", term: "Hai ma trận vuông có cùng đa thức đặc trưng thì có nhất thiết đồng dạng không?", def: "Không. A = [[1,0],[0,1]] và B = [[1,1],[0,1]] cùng đa thức (λ − 1)² nhưng A = I còn B ≠ I; ma trận đồng dạng với I chỉ là I." },
    { id: 66, topic: "Ma trận biểu diễn, Đổi cơ sở & Hạng ma trận", difficulty: "Rất khó", term: "Ma trận khối [[I,I],[I,I]] với các khối I kích thước n×n có hạng bao nhiêu?", def: "n. Khối hàng thứ hai trùng khối hàng thứ nhất, còn n cột độc lập vì khối I. Bẫy: ma trận có kích thước 2n×2n không có nghĩa hạng 2n." },
    { id: 67, topic: "Định thức, Khả nghịch & Hệ phương trình tuyến tính", difficulty: "Khá", term: "Nếu A là ma trận 3×3 và det(A) = −2, det(2A) bằng bao nhiêu?", def: "−16. Với ma trận n×n, det(cA) = cⁿ det(A); ở đây 2³(−2) = −16. Không nhân định thức chỉ với một hệ số 2." },
    { id: 68, topic: "Định thức, Khả nghịch & Hệ phương trình tuyến tính", difficulty: "Khá", term: "Một hệ Ax = b vuông có ma trận hệ số det(A) ≠ 0 thì có bao nhiêu nghiệm?", def: "Đúng một nghiệm với mọi b. A khả nghịch và nghiệm là x = A⁻¹b; tính chất không phụ thuộc b." },
    { id: 69, topic: "Định thức, Khả nghịch & Hệ phương trình tuyến tính", difficulty: "Khó", term: "Cho A = [[1,2],[3,m]]. Giá trị m nào khiến A suy biến?", def: "m = 6. det(A) = m − 6, nên A suy biến đúng khi định thức bằng 0." },
    { id: 70, topic: "Định thức, Khả nghịch & Hệ phương trình tuyến tính", difficulty: "Khó", term: "Tìm số nghiệm của hệ x + y = 1, 2x + 2y = c theo c.", def: "Nếu c = 2 thì có vô số nghiệm; nếu c ≠ 2 thì vô nghiệm. Phương trình thứ hai có vế trái gấp đôi phương trình đầu nhưng vế phải chỉ tương thích khi c = 2." },
    { id: 71, topic: "Định thức, Khả nghịch & Hệ phương trình tuyến tính", difficulty: "Khó", term: "Với A khả nghịch 2×2, định thức ma trận phụ hợp adj(A) bằng bao nhiêu?", def: "det(adj(A)) = det(A). Tổng quát, det(adj(A)) = det(A)ⁿ⁻¹; với n = 2 số mũ bằng 1. Công thức A⁻¹ = adj(A)/det(A) chỉ dùng khi det(A) ≠ 0." },
    { id: 72, topic: "Định thức, Khả nghịch & Hệ phương trình tuyến tính", difficulty: "Khó", term: "Đổi chỗ hai dòng của ma trận vuông ảnh hưởng định thức thế nào?", def: "Định thức đổi dấu. Nhân một dòng với c làm định thức nhân c; cộng bội một dòng vào dòng khác thì định thức không đổi. Đây là các phép dùng khi khử Gauss." },
    { id: 73, topic: "Định thức, Khả nghịch & Hệ phương trình tuyến tính", difficulty: "Rất khó", term: "Nếu det(A) = 0, quy tắc Cramer có thể kết luận hệ Ax = b vô nghiệm không?", def: "Không. det(A) = 0 chỉ cho biết A không khả nghịch; hệ có thể vô nghiệm hoặc vô số nghiệm tùy b. Cần so sánh rank(A) với rank([A|b])." },
    { id: 74, topic: "Định thức, Khả nghịch & Hệ phương trình tuyến tính", difficulty: "Rất khó", term: "Trong phân tích A = LU không hoán vị dòng, điều kiện pivot nào cần để khử Gauss không phải đổi dòng?", def: "Các pivot cần khác 0 ở từng bước khử; tương đương các định thức con chính đầu cần khác 0 trong trường hợp chuẩn. Nếu pivot bằng 0, có thể cần hoán vị và dùng PA = LU." },
    { id: 75, topic: "Trị riêng, Vector riêng & Chéo hóa", difficulty: "Khá", term: "Ma trận tam giác [[2,1],[0,−1]] có những trị riêng nào?", def: "2 và −1, là các phần tử đường chéo. Đa thức đặc trưng của ma trận tam giác là tích của λ trừ từng phần tử đường chéo." },
    { id: 76, topic: "Trị riêng, Vector riêng & Chéo hóa", difficulty: "Khá", term: "Với ma trận 2×2 có hai trị riêng phân biệt, có chéo hóa được không?", def: "Có trên trường chứa cả hai trị riêng. Vector riêng ứng với các trị riêng phân biệt độc lập tuyến tính, tạo thành cơ sở. Trên ℝ, cần các trị riêng thực." },
    { id: 77, topic: "Trị riêng, Vector riêng & Chéo hóa", difficulty: "Khó", term: "A = [[1,1],[0,1]] có chéo hóa được trên ℝ không?", def: "Không. Trị riêng duy nhất λ = 1 có bội đại số 2 nhưng không gian riêng chỉ sinh bởi (1,0), có số chiều 1. Thiếu vector riêng độc lập." },
    { id: 78, topic: "Trị riêng, Vector riêng & Chéo hóa", difficulty: "Khó", term: "Ma trận 3×3 có đa thức đặc trưng (λ − 2)²(λ + 1). Điều kiện nào còn cần để kết luận chéo hóa?", def: "Cần dim E₂ = 2 và dim E₋₁ = 1. Tổng số chiều các không gian riêng phải bằng 3; biết nghiệm và bội đại số chưa đủ." },
    { id: 79, topic: "Trị riêng, Vector riêng & Chéo hóa", difficulty: "Khó", term: "Nếu A khả nghịch và λ là trị riêng của A, trị riêng tương ứng của A⁻¹ là gì?", def: "1/λ với cùng vector riêng. Từ Av = λv và λ ≠ 0, nhân A⁻¹ suy ra A⁻¹v = (1/λ)v." },
    { id: 80, topic: "Trị riêng, Vector riêng & Chéo hóa", difficulty: "Khó", term: "Nếu A có các trị riêng 2, −1 và chéo hóa được, các trị riêng của A³ là gì?", def: "8 và −1. Nếu Av = λv thì A³v = λ³v; cùng cơ sở riêng diagonal hóa A³. Nếu hai trị riêng sau trùng nhau thì số vector riêng vẫn phải xét." },
    { id: 81, topic: "Trị riêng, Vector riêng & Chéo hóa", difficulty: "Khó", term: "Ma trận thực [[0,−1],[1,0]] có chéo hóa trên ℝ không? Còn trên ℂ?", def: "Không trên ℝ vì trị riêng là ±i; có trên ℂ vì hai trị riêng phân biệt i và −i. Tính chéo hóa phụ thuộc trường vô hướng." },
    { id: 82, topic: "Trị riêng, Vector riêng & Chéo hóa", difficulty: "Khó", term: "Theo Cayley–Hamilton, nếu A thỏa A² − 3A + 2I = 0 thì A⁵ viết được thế nào?", def: "A⁵ = 31A − 30I. Từ A² = 3A − 2I suy ra A³ = 7A − 6I, A⁴ = 15A − 14I, rồi A⁵ = 31A − 30I." },
    { id: 83, topic: "Trị riêng, Vector riêng & Chéo hóa", difficulty: "Rất khó", term: "Hai vector riêng ứng với hai trị riêng phân biệt của cùng một ánh xạ có thể phụ thuộc tuyến tính không?", def: "Không. Với v₂ = c v₁ khác 0, áp dụng A cho hai vế cho λ₂c v₁ = λ₁c v₁, buộc λ₁ = λ₂. Tổng quát, các vector riêng ứng với các trị riêng đôi một phân biệt độc lập; chứng minh quy nạp bằng cách áp dụng A − λₖI." },
    { id: 84, topic: "Trị riêng, Vector riêng & Chéo hóa", difficulty: "Rất khó", term: "Bội hình học của trị riêng λ có thể lớn hơn bội đại số của λ không?", def: "Không. 1 ≤ dim Eλ ≤ bội đại số của λ. Bội hình học là nullity(A − λI), còn bội đại số là số lần λ xuất hiện trong đa thức đặc trưng." },
    { id: 85, topic: "Trị riêng, Vector riêng & Chéo hóa", difficulty: "Rất khó", term: "Nếu A và B có cùng trị riêng với cùng bội đại số, chúng có nhất thiết đồng dạng không?", def: "Không. Ví dụ I₂ và [[1,1],[0,1]] có cùng trị riêng 1, bội đại số 2 nhưng bội hình học lần lượt 2 và 1. Cấu trúc các khối Jordan có thể khác." },
    { id: 86, topic: "Trị riêng, Vector riêng & Chéo hóa", difficulty: "Rất khó", term: "Ma trận thực có đa thức đặc trưng phân tích thành nhân tử tuyến tính trên ℝ thì có chéo hóa được không?", def: "Không nhất thiết. A = [[1,1],[0,1]] có đa thức (λ − 1)² nhưng chỉ có một hướng riêng. Phân tích được đa thức chỉ bảo đảm trị riêng thực, không bảo đảm đủ vector riêng." },
    { id: 87, topic: "Tích vô hướng, Trực giao, Gram–Schmidt & Phép chiếu", difficulty: "Khá", term: "Trong tích vô hướng chuẩn ℝ², chiếu (3,1) lên đường thẳng span{(1,1)} được vector nào?", def: "Proj(3,1) = (2,2). Hệ số chiếu là ((3,1)·(1,1))/((1,1)·(1,1)) = 4/2 = 2." },
    { id: 88, topic: "Tích vô hướng, Trực giao, Gram–Schmidt & Phép chiếu", difficulty: "Khá", term: "Từ u = (1,1), v = (1,0), bước Gram–Schmidt đầu tiên tạo vector trực giao thứ hai nào?", def: "v₂ = v − projᵤ(v) = (1,0) − (1/2,1/2) = (1/2,−1/2). Có thể nhân với 2 để được (1,−1); chuẩn hóa nếu cần cơ sở trực chuẩn." },
    { id: 89, topic: "Tích vô hướng, Trực giao, Gram–Schmidt & Phép chiếu", difficulty: "Khó", term: "Với tích vô hướng trên P₁[−1,1] là tích phân p(x)q(x), hai đa thức 1 và x có trực giao không?", def: "Có. Tích vô hướng là ∫₋₁¹ x dx = 0 do hàm lẻ trên khoảng đối xứng. Chuẩn bình phương của mỗi đa thức đều dương." },
    { id: 90, topic: "Tích vô hướng, Trực giao, Gram–Schmidt & Phép chiếu", difficulty: "Khó", term: "Nếu W = span{(1,1,0)} trong ℝ³, mô tả W⊥.", def: "W⊥ = {(x,y,z): x + y = 0} = span{(1,−1,0), (0,0,1)}. Điều kiện trực giao là tích vô hướng với vector sinh bằng 0." },
    { id: 91, topic: "Tích vô hướng, Trực giao, Gram–Schmidt & Phép chiếu", difficulty: "Khó", term: "Vì sao ma trận Gram–Schmidt không được chia cho vector 0?", def: "Bước chiếu chia cho ⟨u,u⟩; với u = 0 mẫu số bằng 0. Điều đó xảy ra khi vector mới nằm trong span các vector trước; phải bỏ vector phụ thuộc thay vì chuẩn hóa." },
    { id: 92, topic: "Tích vô hướng, Trực giao, Gram–Schmidt & Phép chiếu", difficulty: "Khó", term: "Trong bình phương tối thiểu, nghiệm x̂ của min ||Ax − b||₂ có điều kiện chuẩn nào?", def: "AᵀA x̂ = Aᵀb. Sai số r = b − Ax̂ trực giao với mọi cột của A, nên Aᵀr = 0. Nếu các cột A độc lập thì nghiệm x̂ duy nhất." },
    { id: 93, topic: "Tích vô hướng, Trực giao, Gram–Schmidt & Phép chiếu", difficulty: "Rất khó", term: "Cauchy–Schwarz trong tích vô hướng thực cho biết gì và khi nào đạt đẳng thức?", def: "|⟨u,v⟩| ≤ ||u|| ||v||; đẳng thức khi u, v phụ thuộc tuyến tính. Có thể chứng minh từ ||u − tv||² ≥ 0 với mọi t; kết quả đúng cho mọi tích vô hướng." },
    { id: 94, topic: "Tích vô hướng, Trực giao, Gram–Schmidt & Phép chiếu", difficulty: "Rất khó", term: "Trong không gian tích vô hướng hữu hạn chiều V, với W là không gian con, phân rã trực giao nào đúng?", def: "V = W ⊕ W⊥. Mỗi v có duy nhất v = w + z với w thuộc W, z thuộc W⊥. Hữu hạn chiều bảo đảm phép chiếu trực giao tồn tại; trong không gian vô hạn chiều không đầy đủ, kết luận có thể thất bại." },
    { id: 95, topic: "Ứng dụng nâng cao & Phân rã ma trận", difficulty: "Khá", term: "Ma trận đối xứng thực 2×2 có thể chọn cơ sở vector riêng trực chuẩn không?", def: "Có, theo định lý phổ thực. Mọi trị riêng thực và các không gian riêng ứng với trị riêng khác nhau trực giao; trực chuẩn hóa từng không gian riêng cho cơ sở trực chuẩn." },
    { id: 96, topic: "Ứng dụng nâng cao & Phân rã ma trận", difficulty: "Khá", term: "Ma trận đối xứng [[2,1],[1,2]] xác định dương không?", def: "Có. Các trị riêng là 3 và 1, đều dương; tương đương mọi dạng xᵀAx dương với x khác 0." },
    { id: 97, topic: "Ứng dụng nâng cao & Phân rã ma trận", difficulty: "Khó", term: "AᵀA luôn nửa xác định dương vì sao?", def: "Với mọi x, xᵀAᵀAx = ||Ax||² ≥ 0. Kernel(AᵀA) = kernel(A), nên AᵀA xác định dương khi và chỉ khi các cột A độc lập." },
    { id: 98, topic: "Ứng dụng nâng cao & Phân rã ma trận", difficulty: "Khó", term: "Nếu A = UΣVᵀ là SVD và rank(A) = r, bao nhiêu giá trị kỳ dị dương?", def: "Có đúng r giá trị kỳ dị dương; các giá trị còn lại bằng 0. Cột U và V cho các hướng trực giao ở đầu ra/đầu vào; Σ cho hệ số co giãn." },
    { id: 99, topic: "Ứng dụng nâng cao & Phân rã ma trận", difficulty: "Khó", term: "Giá trị kỳ dị lớn nhất của A đo điều gì về phép biến đổi tuyến tính?", def: "Đó là hệ số co giãn lớn nhất: max với ||x|| = 1 của ||Ax||. Tương đương căn bậc hai của trị riêng lớn nhất của AᵀA; tỷ số kỳ dị lớn nhất/nhỏ nhất dương liên hệ điều kiện số." },
    { id: 100, topic: "Ứng dụng nâng cao & Phân rã ma trận", difficulty: "Rất khó", term: "Vì sao PCA lấy các vector riêng của ma trận hiệp phương sai ứng với trị riêng lớn nhất?", def: "Vector riêng chỉ hướng trực giao mà dữ liệu có phương sai; trị riêng là phương sai theo hướng đó. Chọn các trị riêng lớn nhất giữ lại nhiều biến thiên nhất trong phép chiếu tuyến tính có số chiều giới hạn." }
  ],

  activity: [
    { time: "2026-11-22 09:15", text: "ThS. Vũ Ngọc Chinh giao bài tập “Khử Gauss nâng cao”" },
    { time: "2026-11-21 14:02", text: "Ngô Gia Huy nộp bài “Tự luận: Cơ sở & chiều” (chờ chấm)" },
    { time: "2026-11-20 16:40", text: "Chấm xong bài tự luận của Vũ Ngọc Chinh — 7.0/10" },
    { time: "2026-11-19 10:05", text: "ThS. Vũ Ngọc Chinh trả lời câu hỏi Q&A #2" },
    { time: "2026-11-18 20:30", text: "Vũ Ngọc Chinh nộp đề kiểm tra giữa kỳ" },
    { time: "2026-11-16 08:12", text: "Đỗ Thu Hà hoàn thành bài giảng “Không gian vector”" }
  ]
};
