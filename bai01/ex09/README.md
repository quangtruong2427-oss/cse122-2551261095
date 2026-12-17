# Bài 09 — Hồ sơ cá nhân (CV)

## Giới thiệu
Bài thực hành số 09 môn CSE122 (Thiết kế Web).
Trang hồ sơ cá nhân (CV) của nhân vật Nguyễn Văn An, luyện bố cục
thẻ CV 2 cột bằng CSS Grid (`.the-cv`: cột trái 280px nền gradient
chứa avatar + thông tin liên hệ, cột phải chứa các mục Giới thiệu,
Kỹ năng, Học vấn) và các "chip" kỹ năng bằng flexbox.
Trên màn hình nhỏ, thẻ CV xếp thành 1 cột.

- HTML + CSS thuần, không dùng JavaScript.
- Bố cục: CSS Grid 2 cột + flexbox, có `@media (max-width: 700px)`.

## Cấu trúc thư mục
```
ex09/
├── index.html      # Nội dung trang CV
├── css/
│   └── style.css   # CSS thẻ CV 2 cột + media query mobile
└── README.md
```

## Cách chạy
1. Clone repo: `git clone https://github.com/quangtruong2427-oss/cse122-2551261095.git`
2. Mở tệp `ex09/index.html` bằng trình duyệt bất kỳ (Chrome, Edge, Firefox).
   Hoặc chạy server cục bộ:
   ```
   cd cse122-2551261095
   python -m http.server 8000
   ```
   rồi truy cập http://localhost:8000/ex09/

## Tác giả / Liên hệ
- GitHub: [quangtruong2427-oss](https://github.com/quangtruong2427-oss)
- MSSV: 2551261095
- Môn học: CSE122 — Thiết kế Web

## Ảnh demo
![Demo bài 09](demo.png)
