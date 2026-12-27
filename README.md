# AN NHA — Nha khoa An Nha • Chăm sóc nụ cười hiện đại

> **Lưu ý:** Đây là **trang web mẫu (demo)** thuộc bộ sản phẩm giao diện của [**NK làm web**](https://nklamweb.com), xem trực tiếp tại [https://an-nha.nklamweb.com](https://an-nha.nklamweb.com). Nội dung, hình ảnh bác sĩ, bảng giá và thông tin liên hệ trên website được dùng cho mục đích minh họa.

## Tổng quan dự án

Website giới thiệu hệ thống phòng khám **Nha khoa An Nha (AN NHA Dental Studio)** với phong cách y khoa hiện đại, bố cục rõ ràng, tối ưu trải nghiệm trên cả máy tính và thiết bị di động. Dự án hỗ trợ chuyển trang mượt, hiệu ứng cuộn có quán tính tự nhiên, tối ưu hình ảnh kèm xem trước mờ tức thì và sẵn sàng cho khả năng tìm kiếm (SEO) tiếng Việt.

## Các trang & tính năng chính

- **Trang chủ (`/`)**: Banner 2 cơ sở tự động chuyển slide mượt mà (tải sẵn ảnh chống chớp trắng), thanh chẩn đoán nhu cầu nhanh 30 giây, dịch vụ chuyên sâu dạng Master–Detail, khu vực công nghệ & vô trùng, thanh kéo so sánh Trước – Sau, đội ngũ bác sĩ, gói điều trị nổi bật và form đặt lịch 3 bước.
- **Chi tiết dịch vụ (`/dich-vu`)**: Phác đồ Niềng răng trong suốt Invisalign, mục lục bám đỉnh (sticky) kèm tự động đánh dấu theo vị trí cuộn, quy trình 5 bước, 3 gói điều trị và câu hỏi thường gặp (FAQ) đóng/mở mượt.
- **Dịch vụ & Bảng giá (`/bang-gia`)**: Bộ lọc danh mục, lọc dịch vụ hỗ trợ trả góp, tìm kiếm theo thời gian thực, khung chi tiết trên desktop / ngăn kéo trượt trên di động và công cụ ước tính trả góp 3 / 6 / 12 tháng.
- **Bác sĩ & Kết quả (`/bac-si`)**: Hồ sơ bác sĩ trưởng, danh sách bác sĩ chuyên khoa & điều dưỡng cùng thư viện ca điều trị Trước – Sau có bộ lọc theo nhóm dịch vụ.
- **Đặt lịch & Liên hệ (`/lien-he`)**: Form đặt lịch 3 bước với custom selectbox chọn cơ sở, kiểm tra số điện thoại Việt Nam, tự động chọn dịch vụ từ đường dẫn URL và bản đồ chỉ đường 2D tương tác cho 2 cơ sở.

## Công nghệ sử dụng

- **Framework & Ngôn ngữ:** Next.js (App Router), React, TypeScript
- **Giao diện & Styling:** Tailwind CSS v4, font `Plus Jakarta Sans` và `Be Vietnam Pro` (`next/font/google`)
- **Chuyển động & Trải nghiệm cuộn:** `motion/react`, `lenis`
- **Biểu tượng:** `lucide-react`
- **Tối ưu hình ảnh:** `next/image` kết hợp ảnh xem trước mờ LQIP sinh sẵn

## Cấu trúc thư mục

- `app/`: Các route Next.js App Router (`/`, `/dich-vu`, `/bang-gia`, `/bac-si`, `/lien-he`), layout gốc, cấu hình SEO metadata và `globals.css`.
- `components/`: Các thành phần giao diện dùng chung (`DemoNotice`, `SiteHeader`, `SiteFooter`, `SmoothScroll`, `BeforeAfterSlider`, `BookingForm`, `CustomSelect`, `FadeImage`, `PageTransition`) và các client view của từng trang.
- `data/`: Dữ liệu định kiểu TypeScript (`media.ts`, `mediaBlur.ts`, `clinics.ts`, `navigation.ts`, `services.ts`, `pricing.ts`, `team.ts`, `cases.ts`).
- `lib/`: Hàm tiện ích định dạng tiền tệ VNĐ, kiểm tra số điện thoại Việt Nam và bộ nạp hình ảnh.
- `public/`: Bộ favicon chuẩn (`favicon.ico`, `icon.png`, `apple-touch-icon.png`) và toàn bộ tài nguyên hình ảnh dưới `public/images/`.

## Hướng dẫn chạy local

Yêu cầu môi trường: **Node.js 20+** (khuyến nghị Node.js 22 LTS).

```bash
# 1. Cài đặt thư viện
npm install

# 2. Khởi chạy server phát triển (http://localhost:3000)
npm run dev

# 3. Kiểm tra kiểu dữ liệu TypeScript
npm run lint

# 4. Build phiên bản production
npm run build
```

---

Thiết kế & phát triển bản demo bởi [**NK làm web**](https://nklamweb.com) — Demo: [https://an-nha.nklamweb.com](https://an-nha.nklamweb.com).
