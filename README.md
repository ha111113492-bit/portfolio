# Portfolio — Nguyễn Văn Quân

Website portfolio cá nhân (HTML / CSS / JavaScript thuần, không cần build).

## Cấu trúc thư mục

```
vanquan-portfolio/
├── index.html              # Trang chính
├── css/
│   └── style.css           # Toàn bộ giao diện (có chế độ sáng/tối, responsive)
├── js/
│   └── main.js             # Menu mobile, dark mode, scroll-spy, hiệu ứng cuộn
├── assets/
│   └── images/
│       ├── favicon.svg     # Biểu tượng tab trình duyệt
│       └── avatar.svg      # Ảnh đại diện tạm — thay bằng ảnh thật
└── README.md
```

## Chạy thử

Mở `index.html` trực tiếp bằng trình duyệt, hoặc chạy server cục bộ:

```bash
python3 -m http.server 8000
```

## Tùy chỉnh

- **Ảnh đại diện:** đặt ảnh của bạn vào `assets/images/` (ví dụ `avatar.jpg`) rồi đổi `src` của thẻ `<img class="avatar">` trong `index.html`.
- **Màu sắc:** chỉnh các biến ở đầu `css/style.css` (`:root` và `[data-theme="dark"]`).
- **Dự án mới:** sao chép khối `.project-box` trong mục `#projects`.
- **Link dự án:** thêm `<a class="project-link" href="...">Xem dự án →</a>` (style đã có sẵn).

## Triển khai

Có thể đưa thẳng lên GitHub Pages, Netlify hoặc Vercel — chỉ cần trỏ thư mục gốc.
