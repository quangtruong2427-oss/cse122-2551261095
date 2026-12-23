# Bài 11 — Thư viện ảnh danh thắng Việt Nam

## Giới thiệu
Bài thực hành số 11 môn CSE122 (Thiết kế Web).
Trang thư viện ảnh các danh thắng Việt Nam (Vịnh Hạ Long, Sơn Đoòng,
Thác Bản Giốc, Fansipan, Mekong, Phong Nha), luyện lưới ảnh 3 cột
bằng CSS Grid (`.luoi-anh`: `repeat(3, 1fr)`) với `<figure>` /
`<figcaption>` trên nền tối. Trên màn hình nhỏ, lưới ảnh xếp thành 1 cột.

- HTML + CSS thuần, không dùng JavaScript.
- Bố cục: CSS Grid 3 cột, có `@media (max-width: 700px)`.

## Cấu trúc thư mục
```
ex11/
├── index.html                # Nội dung trang thư viện ảnh
├── css/
│   └── style.css             # CSS lưới ảnh 3 cột + media query mobile
├── images/                   # 6 ảnh danh thắng
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
└── README.md
```

## Cách chạy
1. Clone repo: `git clone https://github.com/quangtruong2427-oss/cse122-2551261095.git`
2. Mở tệp `ex11/index.html` bằng trình duyệt bất kỳ (Chrome, Edge, Firefox).
   Hoặc chạy server cục bộ:
   ```
   cd cse122-2551261095
   python -m http.server 8000
   ```
   rồi truy cập http://localhost:8000/ex11/

## Tác giả / Liên hệ
- GitHub: [quangtruong2427-oss](https://github.com/quangtruong2427-oss)
- MSSV: 2551261095
- Môn học: CSE122 — Thiết kế Web

## Ảnh demo
![Demo bài 11](demo.png)
