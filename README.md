# Website ôn luyện Trung văn – 15 đề, tài khoản và thống kê

## Cài đặt
- Node.js 18 trở lên
- `npm install`
- `npm start`

## Biến môi trường Render
- `SUPABASE_URL`: Project URL của Supabase
- `SUPABASE_SECRET_KEY`: Secret key mới của Supabase (chỉ dùng ở backend, không đưa lên GitHub)
- `JWT_SECRET`: chuỗi ngẫu nhiên dài tối thiểu 32 ký tự để ký phiên đăng nhập. Tạo bằng lệnh `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` và lưu trực tiếp trong Render Environment.

## Cơ sở dữ liệu
Chạy SQL tạo hai bảng `quiz_accounts` và `quiz_attempts` trong Supabase SQL Editor trước khi deploy. SQL đã chạy ở bước trước trong hướng dẫn. Backend dùng Secret key để truy cập bảng; không bật quyền đọc công khai cho các bảng này.

## Cách hoạt động
- Người học đăng ký/đăng nhập bằng tên (3–20 ký tự chữ/số/gạch dưới) và mật khẩu (6–72 ký tự). Mật khẩu được băm bằng bcrypt trước khi lưu.
- Chỉ bài thi đủ 30 câu thuộc Đề 1–15 được ghi nhận. Chế độ trộn ngẫu nhiên và làm lại câu sai không tính vào thống kê đề.
- Máy chủ tự chấm đáp án dựa trên `public/data.js`; trình duyệt không gửi điểm tự khai báo.
- Thống kê công khai chỉ hiển thị số lượt làm, số tài khoản khác nhau, điểm trung bình và số lượt đạt từ 8 điểm. Không hiển thị tên hoặc lịch sử cá nhân.
- Người dùng xem lịch sử riêng sau khi đăng nhập.

## Triển khai
Thay các file trong repository bằng nội dung của ZIP này, giữ nguyên cấu hình Render hiện có. Thêm `JWT_SECRET` vào Environment cùng hai biến Supabase, sau đó deploy.
