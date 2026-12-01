# AN NHA — Nha khoa An Nha • Chăm sóc nụ cười hiện đại

Website giới thiệu hệ thống phòng khám **Nha khoa An Nha (AN NHA Dental Studio)** được xây dựng thuần **HTML5, Tailwind CSS và Vanilla JavaScript** theo kiến trúc tách lớp **Data – Markup – Logic**, hỗ trợ đường dẫn tương đối (`./`) để triển khai trực tiếp lên **GitHub Pages** hoặc **Cloudflare Pages**, đồng thời sẵn sàng nâng cấp lên React / Next.js.

---

## Cấu trúc thư mục

```text
.
├── index.html                  # Trang chủ (Hero 2 chi nhánh, Chẩn đoán 30s, Dịch vụ, Công nghệ, Trước–Sau, Bác sĩ, Đặt lịch)
├── dich-vu.html                # Chi tiết dịch vụ Niềng răng trong suốt Invisalign (mục lục sticky, quy trình 5 bước, gói điều trị, FAQ)
├── bang-gia.html               # Bảng giá niêm yết & máy tính trả góp 0% (lọc danh mục, tìm kiếm realtime, drawer chi tiết)
├── bac-si.html                 # Đội ngũ bác sĩ, điều dưỡng & thư viện ca điều trị Trước – Sau
├── lien-he.html                # Đặt lịch khám 3 bước, bản đồ chỉ đường 2D & thông tin 2 cơ sở
├── images/                     # Toàn bộ tài nguyên ảnh đã tối ưu định dạng WebP & SVG theo nhóm
│   ├── favicon.svg
│   ├── nk-logo.svg
│   ├── clinic/                 # Mặt tiền 2 cơ sở Quận 1 & Biên Hòa
│   ├── maps/                   # Bản đồ 2D chi nhánh
│   ├── services/               # Ảnh minh họa các dịch vụ chuyên sâu
│   ├── technology/             # Công nghệ iTero 5D & phòng vô trùng 1 chiều
│   ├── doctors/                # Chân dung đội ngũ bác sĩ
│   ├── nurses/                 # Chân dung đội ngũ điều dưỡng
│   └── cases/                  # Ảnh ca lâm sàng Before / After
└── assets/
    ├── config/
    │   └── tailwind.config.js  # Token màu thương hiệu, font chữ, spacing & radius
    ├── css/
    │   └── main.css            # Style bổ sung (accordion FAQ, shadow, notice bar, drawer lock)
    ├── data/                   # Dữ liệu tập trung (dễ chuyển sang props/API cho React/Next.js)
    │   ├── media.js
    │   ├── clinics.js
    │   ├── navigation.js
    │   ├── services.js
    │   ├── pricing.js
    │   ├── team.js
    │   └── cases.js
    └── js/
        ├── components/layout.js        # Header, Mega Menu, Mobile Drawer, Footer, Page Top
        ├── modules/
        │   ├── headerMenu.js           # Điều hướng desktop/mobile, header cố định khi cuộn & nút lên đầu trang
        │   ├── beforeAfter.js          # Thanh kéo so sánh ảnh Trước – Sau
        │   ├── faqAccordion.js         # Accordion câu hỏi thường gặp
        │   └── bookingForm.js          # Form đặt lịch 3 bước & kiểm tra SĐT Việt Nam
        └── pages/                      # Controller riêng cho từng trang HTML
            ├── home.js
            ├── serviceDetail.js
            ├── pricing.js
            ├── doctorsCases.js
            └── contact.js
```

---

## Tính năng chính

- **Điều hướng & Mega Menu đa trang**: Liên kết trực tiếp giữa 5 trang, Mega Menu tương tác khi rê chuột trên máy tính, menu trượt trên di động và header tự động cố định khi cuộn trang.
- **Công cụ tương tác thực tế (Vanilla JS)**:
  - Chẩn đoán nhu cầu nhanh 30 giây & chuyển đổi dịch vụ Master–Detail.
  - Tra cứu bảng giá trực tuyến: lọc theo nhóm, lọc trả góp, tìm kiếm realtime, Slide-over Drawer chi tiết và ước tính trả góp 3 / 6 / 12 tháng.
  - Thanh kéo so sánh ca lâm sàng Trước – Sau hỗ trợ chuột, cảm ứng và bàn phím.
  - Chọn chi nhánh trên bản đồ 2D, form đặt lịch 3 bước tự động chọn dịch vụ từ query URL (`?service=`) và nút cuộn mượt lên đầu trang.
- **Tối ưu tài nguyên & hiển thị tiếng Việt**: Font `Plus Jakarta Sans` & `Be Vietnam Pro`, toàn bộ ảnh nội dung được tối ưu sang `.webp` theo từng thư mục.

---

## Hướng dẫn triển khai (Deploy)

Dự án sử dụng đường dẫn tương đối (`./`) và không yêu cầu bước build bắt buộc để chạy tĩnh.

### GitHub Pages
1. Push mã nguồn lên nhánh `main` của repository.
2. Vào **Settings → Pages** trên GitHub.
3. Ở mục **Build and deployment**, chọn **Deploy from a branch**, nhánh **`main`**, thư mục **`/ (root)`** rồi nhấn **Save**.

### Cloudflare Pages
1. Kết nối repository GitHub với Cloudflare Pages.
2. Để trống **Build command** (hoặc dùng thư mục gốc `/` làm **Build output directory**).
3. Nhấn **Save and Deploy**.
