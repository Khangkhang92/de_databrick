# Databricks Learning Lab — Astro edition (v0.2)

Website học Databricks Data Engineering bằng tiếng Việt. Astro 5, TypeScript cho danh mục và component, CSS, JavaScript cho quiz và mô phỏng. Không cần backend.

## Chạy local

Node.js 22.12+.

```bash
npm install
npm run dev
```

Mở URL do Astro in ra (mặc định http://localhost:4321/de_databrick/).

```bash
npm run verify
npm run preview
```

`verify` build và kiểm tra các trang đầu ra; không thay thế kiểm thử tương tác trên trình duyệt. Commit package-lock.json sau lần cài thành công để khóa dependency.

## Cấu trúc

- `src/layouts/`: layout, sidebar, điều hướng, tiến độ.
- `src/data/lessons.ts`: danh mục tập trung.
- `src/pages/`: trang chủ và route bài học.
- `src/lessons/`: nội dung bài học.
- `src/components/`: quiz, mô phỏng và component tái sử dụng.
- `src/scripts/`: logic tương tác phía trình duyệt.
- `src/styles/`: giao diện chung.

## Cập nhật kiến thức

1. Thêm component .astro vào src/lessons/ (HTML + component).
2. Thêm import và metadata vào src/data/lessons.ts; mục lục, route và tiến độ tự cập nhật.
3. Dùng lại Quiz.astro, bổ sung mô phỏng độc lập nếu cần.
4. Giữ bài cũ, thuật ngữ gốc và phân biệt nội dung Academy với ví dụ mở rộng.
5. Cập nhật LEARNING_PROGRESS.md, chạy npm run verify và commit.

## GitHub Pages

Astro build xuất static HTML vào dist/ với base /de_databrick/. Khi chuyển sang Astro, phải deploy thư mục build thay vì chọn root source. Tham khảo https://docs.astro.build/en/guides/deploy/github/ và chọn GitHub Actions trong Settings → Pages nếu dùng workflow deploy. Nhánh này chưa kích hoạt Pages hoặc workflow tự động.

Hai bài 01 và 02 được chuyển từ website HTML ban đầu, giữ ví dụ và quiz. Bài 03 bổ sung metadata khi ingestion, mô phỏng và quiz. Các mô phỏng không phải Spark runtime. Tiến độ lưu localStorage trên trình duyệt. Đây không phải giáo trình chính thức của Databricks.
