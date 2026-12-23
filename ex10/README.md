# Bài 10 — Liên hệ với chúng tôi

## Giới thiệu
Bài thực hành số 10 môn CSE122 (Thiết kế Web).
Trang biểu mẫu liên hệ, luyện các phần tử form HTML
(`input`, `select`, `textarea`, nút bấm) và bố cục form 2 cột
bằng CSS Grid (`.hang-2-cot` cho cặp họ tên / email, điện thoại / chủ đề).
Trên màn hình nhỏ, các cặp trường form xếp dọc thành 1 cột.

- HTML + CSS thuần, không dùng JavaScript.
- Bố cục: CSS Grid 2 cột cho form, có `@media (max-width: 700px)`.

## Cấu trúc thư mục
```
ex10/
├── index.html      # Nội dung trang liên hệ (biểu mẫu)
├── css/
│   └── style.css   # CSS form 2 cột + media query mobile
└── README.md
```

## Cách chạy
1. Clone repo: `git clone https://github.com/quangtruong2427-oss/cse122-2551261095.git`
2. Mở tệp `ex10/index.html` bằng trình duyệt bất kỳ (Chrome, Edge, Firefox).
   Hoặc chạy server cục bộ:
   ```
   cd cse122-2551261095
   python -m http.server 8000
   ```
   rồi truy cập http://localhost:8000/ex10/

## Tác giả / Liên hệ
- GitHub: [quangtruong2427-oss](https://github.com/quangtruong2427-oss)
- MSSV: 2551261095
- Môn học: CSE122 — Thiết kế Web

## Ảnh demo
![Demo bài 10](demo.png)
