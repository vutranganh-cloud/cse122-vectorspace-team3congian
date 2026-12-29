# M0 • 20/12/2026

Chạy từ gốc bằng Python 3 với lệnh `python docs/check_m0.py`. Kết quả thực tế

    PASS M0 133 concepts 114 tasks 23 routes 14 lectures, 184 pages, 45 periods, 10 figures, SHA256, PNG

|Kiểm tra|Mong đợi|Thực tế|Kết quả|
|---|---|---|---|
|Chỉ mục|Trang 1–184 liên tiếp, tổng 45 tiết|14 đầu bài trùng mốc V3, 45 tiết|PASS|
|CSV|ID đủ, reviewer khác owner|40 L, 24 SIM, 7 F, 8 PRJ, 23 route có file|PASS|
|Nguồn|Bản sao HTML không thay đổi|So byte khi sao lưu và hash khi chạy lại|PASS|
|Kế hoạch|10 hình|10 vị trí trong [bản xem](m0-pages.jpg)|PASS|
|Ảnh mobile lần đầu|Không cắt nội dung|Chrome cắt cạnh phải khi đặt kích thước cửa sổ|FAIL đã khắc phục|
|Chrome headless qua DevTools, 16 thẻ mẫu|scrollWidth ≤ innerWidth|360/360, 390/390, 753/768, 1009/1024, 1425/1440|PASS|
|git diff --check|Không báo lỗi|Không có đầu ra|PASS|
|M01–21, DTEST, E, PDF, H trên ứng dụng|Theo từng mức sau|Chưa thử hành vi thật|NOT RUN|

Ảnh sau khi đặt viewport qua Emulation.setDeviceMetricsOverride [390](../design/mockups/390.png) và [1440](../design/mockups/1440.png). Phép đo trình duyệt độc lập với script Python. Script kiểm cấu trúc, không xác nhận tính đúng của nội dung học thuật.
