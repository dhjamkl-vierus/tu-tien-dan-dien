# Tu Tiên · Đan Điền

Mã nguồn HTML, CSS, JavaScript nằm trong `index.html`. 822 ảnh gốc nằm trong năm tệp images-1.zip đến images-5.zip. Dữ liệu nhân vật lưu trong trình duyệt. Không đưa tệp lưu cá nhân lên Git.

## Chạy trên máy

Chạy `python offline.py` để tạo thư mục game và bản offline. Từ thư mục gốc, chạy `python -m http.server 8000 --bind 127.0.0.1 --directory game` và mở http://127.0.0.1:8000.

## Tạo bản offline

Chạy `python offline.py` với Python 3.9 trở lên. Công cụ kiểm tra các ảnh rồi nhúng vào một tệp HTML. Chỉnh sửa index.html trước khi tạo lại.

## V2.3.1 · Định tâm

- T đổi mục tiêu, X bỏ khóa hoặc hủy ngắm. Trên màn hình cảm ứng kéo về tâm nút rồi thả để hủy.
- Khi giữ khóa, chiêu tầm ngắn sẽ dừng nếu mục tiêu ở quá xa. Kéo chọn hướng khác để chủ động đổi mục tiêu.
- Thanh mục tiêu hiển thị tên, phần trăm máu và khoảng cách theo đơn vị game.

## Cập nhật

Kiểm tra trên cả màn hình dọc và ngang. Chạy lại công cụ offline trước khi tạo phiên bản mới. Đẩy mã lên GitHub không tự cập nhật trang chơi công khai.
