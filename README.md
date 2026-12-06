# Databricks Learning Lab

Website tự học Databricks Data Engineering bằng tiếng Việt, giữ thuật ngữ tiếng Anh.

## Chạy local

```bash
git clone https://github.com/Khangkhang92/de_databrick.git
cd de_databrick
python3 -m http.server 8000
```

Mở http://localhost:8000/. Không cần npm, backend hay tài khoản Databricks để xem bài và mô phỏng.

## Bài học

- 01 — Data Engineering in Databricks
- 02 — Data Ingestion from Cloud Storage

## Quy ước cập nhật

- Mỗi bài mới có một HTML riêng trong `lessons/`; cập nhật mục lục trong `index.html` và `LEARNING_PROGRESS.md`.
- Dùng lại CSS và JS chung. Mô phỏng minh họa nguyên lý, không phải môi trường Spark thật.
- Ưu tiên hiểu bản chất, kiến trúc, lựa chọn giải pháp, ví dụ nghiệp vụ và quiz có giải thích.
- Bài viết là diễn giải độc lập từ nội dung người học cung cấp; không sao chép nguyên văn tài liệu Academy. Ví dụ mở rộng được đánh dấu.
- Website tĩnh, có thể bật GitHub Pages từ Settings → Pages → Deploy from a branch → main / (root).
- Tiến độ cá nhân lưu trên trình duyệt (localStorage), không đồng bộ tài khoản.

Đây là tài liệu học tập cá nhân, không phải giáo trình chính thức của Databricks.
