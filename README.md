# Ôn Luyện Trắc Nghiệm Trung Văn Học Phần I (Bài 2 – Bài 18)

Ứng dụng web trắc nghiệm tương tác chuẩn form đề thi *Trung văn học phần I*, bao gồm **150 câu hỏi** (5 đề × 30 câu) và **kho từ vựng theo 6 chủ đề**.

## Hướng dẫn Deploy lên Render (Miễn phí)

### Cách 1: Deploy qua GitHub (Khuyên dùng)
1. Tạo một repository mới trên GitHub và đẩy toàn bộ thư mục này lên.
2. Đăng nhập [Render.com](https://render.com) → chọn **New +** → **Web Service**.
3. Kết nối repository GitHub vừa tạo:
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free`
4. Bấm **Create Web Service** và đợi ~1-2 phút để nhận đường link ôn thi!

### Cách 2: Deploy dạng Static Site (Không cần chạy Node server)
1. Chọn **New +** → **Static Site** trên Render.
2. Đặt **Publish Directory** là `public`.
3. Bấm **Create Static Site**.
