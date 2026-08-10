# Cây Lịch Sử · Tư tưởng Hồ Chí Minh

Web tĩnh tra cứu tương tác: dòng thời gian lịch sử Việt Nam dạng "cây" (bấm để mở rộng
sự kiện/phong trào) + tra cứu tóm lược 6 bài học tư tưởng Hồ Chí Minh. Nội dung có thể
đồng bộ từ Google Sheet, lượt tương tác được ghi log về Google Sheet.

## 1. Chạy thử ngay (chưa cần Google Sheet)

Mở thẳng `index.html` bằng trình duyệt, hoặc dùng server tĩnh bất kỳ, ví dụ:

```bash
python3 -m http.server 8000
```

rồi vào `http://localhost:8000`. Ở bước này web dùng dữ liệu có sẵn trong
`assets/data.js`, chưa ghi log — hoạt động đầy đủ tính năng tra cứu + cây lịch sử.

## 2. Đưa lên GitHub Pages

```bash
git init
git add .
git commit -m "init"
git branch -M main
git remote add origin <URL_REPO_CUA_MAY>
git push -u origin main
```

Vào **Settings > Pages** của repo → chọn branch `main`, thư mục `/ (root)` → Save.
Sau vài phút web sẽ chạy ở `https://<username>.github.io/<repo>/`.

## 3. Nối với Google Sheet (tùy chọn — để ghi log + chỉnh nội dung không cần deploy lại)

### 3.1. Tạo Sheet
Tạo 1 Google Sheet mới, đặt 2 tab:

**Tab `NoiDung`** (nội dung bài học, web sẽ đọc từ đây) — hàng đầu là tiêu đề:

| id | code | title | points |
|----|------|-------|--------|
| bai1 | Bài 1 | Nguồn gốc... | Ý 1 \|\| Ý 2 \|\| Ý 3 |

> Cột `points`: các ý cách nhau bởi `||` (hai gạch đứng).

**Tab `Log`** — chỉ cần hàng tiêu đề, code sẽ tự ghi:

| Timestamp | Action | Detail | Page |
|-----------|--------|--------|------|

### 3.2. Publish tab NoiDung ra CSV
`Tệp > Chia sẻ > Xuất bản lên web` (File > Share > Publish to web) → chọn tab `NoiDung`,
định dạng **CSV** → Xuất bản → copy URL.

Dán URL đó vào `assets/app.js`:
```js
CONTENT_CSV_URL: "URL_VUA_COPY",
```

### 3.3. Deploy Apps Script để ghi log
Mở Sheet → **Tiện ích mở rộng > Apps Script** → xóa code mặc định, dán toàn bộ nội dung
file `apps-script.gs` trong repo này vào → **Triển khai > Triển khai mới**:
- Loại: **Web app**
- Execute as: **Me**
- Who has access: **Anyone**

Copy URL sau khi deploy, dán vào `assets/app.js`:
```js
LOG_WEBHOOK_URL: "URL_WEB_APP_VUA_DEPLOY",
```

Commit + push lại — vậy là xong.

## Lưu ý về nội dung & bản quyền

Nội dung trong `assets/data.js` là **bản tóm lược tự biên soạn lại** để phục vụ ôn tập,
không sao chép nguyên văn giáo trình gốc (Học viện Chính trị quốc gia Hồ Chí Minh).
Vì repo để **public**, nên tiếp tục giữ nguyên tắc này khi bổ sung nội dung — tóm lược,
diễn giải lại bằng lời riêng, tránh copy y nguyên đoạn dài từ giáo trình hoặc văn kiện,
kể cả khi thêm qua Google Sheet.

## Cấu trúc thư mục

```
index.html          # trang chính
assets/style.css    # giao diện
assets/app.js        # logic: cây lịch sử, tra cứu, đồng bộ + log Google Sheet
assets/data.js       # dữ liệu mặc định (cây lịch sử + tóm lược bài học)
apps-script.gs       # code dán vào Google Apps Script để nhận log
```

## Mở rộng thêm (gợi ý cho lần sau)

- Quiz tự kiểm tra theo từng bài (trắc nghiệm, chấm điểm, ghi kết quả vào tab riêng trong Sheet).
- Flashcard ôn nhanh các mốc thời gian.
- Đánh dấu "đã học" lưu vào `localStorage` hoặc Sheet theo từng người dùng.
