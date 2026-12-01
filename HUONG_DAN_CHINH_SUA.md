# Hướng dẫn đưa web lên mạng miễn phí & chỉnh sửa nội dung

## 1. Cách đưa web lên mạng miễn phí (truy cập từ mọi thiết bị)

### Cách nhanh nhất (10 giây – Netlify Drop)
1. Mở [https://app.netlify.com/drop](https://app.netlify.com/drop) trên trình duyệt.
2. Kéo nguyên thư mục `D:\Ôn thi đại học\ĐGNL` thả vào khung trên web.
3. Chờ vài giây sẽ có đường link dạng `https://xxxx.netlify.app` để mở trên điện thoại, iPad, laptop bất kỳ.

### Cách tốc độ cao tại Việt Nam (Cloudflare Pages)
1. Vào [https://pages.cloudflare.com](https://pages.cloudflare.com) → đăng nhập miễn phí.
2. Chọn **Create a project → Direct Upload** → kéo thư mục `ĐGNL` vào → bấm **Deploy**.

### Cách dễ cập nhật lâu dài (GitHub Pages)
1. Tạo 1 repository mới trên GitHub (ví dụ `kho-de-on-thi`).
2. Tải toàn bộ file trong thư mục `ĐGNL` (kể cả thư mục `pdfs/`) lên repo.
3. Vào **Settings → Pages → Branch: main → Save**.

---

## 2. Cách thêm môn học, thêm đề & mở các mục "Sẽ mở sớm" (CHỈ SỬA FILE `data.js`)

Mở `data.js` bằng Notepad hoặc VS Code:

* **Thêm đề cho môn Toán / Vật Lý / Tiếng Anh / ĐGNL:**
  1. Copy file PDF vào thư mục `pdfs/`.
  2. Trong `data.js`, tìm mảng `EXAMS`, thêm 1 khối `{ ... }` với `subject` là `"dgnl"`, `"toan"`, `"vatly"` hoặc `"tienganh"`.
* **Thêm môn học mới (Hóa, Sinh, Văn...):**
  * Thêm 1 dòng vào mảng `SUBJECTS` trong `data.js` → nút chọn môn sẽ tự hiện.
* **Mở mục "Kiến thức & Mẹo" hoặc "Công cụ ôn thi":**
  * Hiện 2 mảng `KNOWLEDGE_ITEMS` và `TOOL_LINKS` đang để trống nên web hiện **"Sẽ mở sớm"**. Khi bạn thêm nội dung vào 2 mảng này trong `data.js`, trang web sẽ tự động hiển thị ngay.
* **Thêm hẳn 1 tab mới trên thanh menu:**
  * Thêm mục vào `CUSTOM_SECTIONS` ở cuối file `data.js`.
