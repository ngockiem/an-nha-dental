/**
 * Dữ liệu Điều hướng Chính, Mega Menu & Footer (Dùng chung cho tất cả các trang)
 */
(function (global) {
  const AnNhaData = (global.AnNhaData = global.AnNhaData || {});

  AnNhaData.navigation = {
    links: [
      { key: 'home', label: 'Trang chủ', href: './index.html', type: 'link' },
      { key: 'dich-vu', label: 'Dịch vụ', href: './dich-vu.html', type: 'mega' },
      { key: 'bang-gia', label: 'Bảng giá', href: './bang-gia.html', type: 'mega' },
      { key: 'bac-si', label: 'Bác sĩ & Kết quả', href: './bac-si.html', type: 'mega' },
      { key: 'lien-he', label: 'Liên hệ', href: './lien-he.html', type: 'mega' },
    ],
    megaPanes: {
      'dich-vu': {
        servicesTitle: 'Dịch vụ chuyên sâu',
        services: [
          {
            icon: 'sentiment_satisfied',
            title: 'Niềng răng chỉnh nha',
            desc: 'Invisalign & mắc cài tự buộc thẩm mỹ',
            href: './dich-vu.html',
          },
          {
            icon: 'auto_awesome',
            title: 'Răng sứ thẩm mỹ',
            desc: 'Dán sứ Veneer E.max & Cercon HT Đức',
            href: './bang-gia.html?cat=rang-su#bang-gia-chi-tiet',
          },
          {
            icon: 'medical_services',
            title: 'Cấy ghép Implant',
            desc: 'Trụ Straumann Thụy Sĩ & Osstem Hàn Quốc',
            href: './bang-gia.html?cat=implant#bang-gia-chi-tiet',
          },
          {
            icon: 'health_and_safety',
            title: 'Nha khoa tổng quát',
            desc: 'Cạo vôi siêu âm, tẩy trắng Laser & điều trị tủy',
            href: './bang-gia.html?cat=tong-quat#bang-gia-chi-tiet',
          },
        ],
        techTitle: 'Công nghệ & Tiêu chuẩn',
        techItems: [
          {
            icon: 'view_in_ar',
            title: 'Quét dấu răng 3D iTero Element',
            desc: 'Xem trước mô phỏng nụ cười sau 15 phút',
            href: './index.html#cong-nghe',
          },
          {
            icon: 'verified_user',
            title: 'Quy trình vô trùng 8 bước khép kín',
            desc: 'Mỗi khách hàng 01 bộ dụng cụ tiệt trùng riêng',
            href: './index.html#cong-nghe',
          },
        ],
        promo: {
          badge: 'Ưu đãi lần đầu',
          title: 'Miễn phí quét 3D & Chụp phim CT',
          desc: 'Bác sĩ chuyên khoa trực tiếp thăm khám và lập phác đồ minh bạch.',
          ctaLabel: 'Đặt lịch ngay',
          ctaHref: './lien-he.html#form-dat-lich',
        },
      },
      'bang-gia': {
        listTitle: 'Bảng giá niêm yết tiêu biểu',
        items: [
          { name: 'Niềng răng trong suốt Invisalign', price: 'Từ 45.000.000đ', href: './bang-gia.html?service=invisalign#bang-gia-chi-tiet' },
          { name: 'Niềng răng mắc cài sứ tự buộc', price: '34.000.000đ', href: './bang-gia.html?service=mac-cai#bang-gia-chi-tiet' },
          { name: 'Răng sứ toàn sứ E.max Press', price: '7.500.000đ / răng', href: './bang-gia.html?service=emax#bang-gia-chi-tiet' },
          { name: 'Implant Straumann BLX (Thụy Sĩ)', price: '29.000.000đ / trụ', href: './bang-gia.html?service=straumann#bang-gia-chi-tiet' },
        ],
        policyTitle: 'Chính sách trả góp & Bảo hiểm',
        policies: [
          {
            icon: 'credit_score',
            title: 'Trả góp từ 0% lãi suất',
            desc: '0% cho kỳ hạn 3 & 6 tháng; ưu đãi 0.75%/tháng kỳ hạn 12 tháng cho dịch vụ từ 3.000.000đ.',
          },
          {
            icon: 'shield',
            title: 'Bảo lãnh viện phí trực tiếp',
            desc: 'Liên kết Bảo Việt, PVI, Liberty, Prudential & 20+ ngân hàng.',
          },
        ],
        promo: {
          badge: 'Minh bạch chi phí',
          title: 'Tra cứu & Ước tính trả góp',
          desc: 'Lọc theo nhóm dịch vụ và tính khoản thanh toán hàng tháng ngay trên bảng giá.',
          ctaLabel: 'Mở Bảng giá đầy đủ',
          ctaHref: './bang-gia.html',
        },
      },
      'bac-si': {
        doctorsTitle: 'Đội ngũ Bác sĩ chuyên khoa',
        featuredDoctors: [
          {
            name: 'ThS. BS.CKI Nguyễn Minh Quân',
            meta: 'Giám đốc Chuyên môn • Chỉnh nha 14+ năm KN',
            imageKey: 'doc_quan_feature',
            href: './bac-si.html#bs-nguyen-minh-quan',
          },
          {
            name: 'BS.CKII Trần Quang Minh',
            meta: 'Chuyên khoa Implant & Phẫu thuật • 12 năm KN',
            imageKey: 'doc_minh',
            href: './bac-si.html#bs-tran-quang-minh',
          },
          {
            name: 'BS. Lê Bảo Ngọc',
            meta: 'Phục hình Răng sứ & Veneer • 9 năm KN',
            imageKey: 'doc_ngoc',
            href: './bac-si.html#bs-le-bao-ngoc',
          },
        ],
        casesTitle: 'Thư viện Ca điều trị thực tế',
        casesLinks: [
          {
            title: 'Niềng răng Invisalign & Mắc cài',
            desc: 'So sánh Trước – Sau trực quan từng góc răng',
            href: './bac-si.html?cat=nieng-rang#thu-vien-case',
          },
          {
            title: 'Dán sứ Veneer & Implant',
            desc: 'Hơn 5.000+ ca phục hình thẩm mỹ thành công',
            href: './bac-si.html?cat=rang-su#thu-vien-case',
          },
        ],
        promo: {
          stat: '5.000+',
          title: 'Ca điều trị thực tế',
          desc: '100% bác sĩ tốt nghiệp chính quy Răng Hàm Mặt trực tiếp điều trị.',
          ctaLabel: 'Xem hồ sơ & Kết quả',
          ctaHref: './bac-si.html',
        },
      },
      'lien-he': {
        branchesTitle: 'Hệ thống 2 cơ sở AN NHA',
        supportTitle: 'Thời gian & Kênh hỗ trợ',
        promo: {
          badge: 'Đặt lịch & Chỉ đường',
          title: 'Xác nhận lịch trong 15 phút',
          desc: 'Chọn cơ sở, khung giờ và xem bản đồ chỉ đường 2D chi tiết.',
          ctaLabel: 'Đến trang Đặt lịch',
          ctaHref: './lien-he.html#form-dat-lich',
        },
      },
    },
    footer: {
      description: 'Nha khoa An Nha • Chăm sóc nụ cười hiện đại. Chúng tôi cam kết điều trị chuẩn y khoa, nhẹ nhàng và minh bạch chi phí.',
      links: [
        { label: 'Dịch vụ chuyên sâu', href: './dich-vu.html' },
        { label: 'Bảng giá minh bạch', href: './bang-gia.html#bang-gia-chi-tiet' },
        { label: 'Đội ngũ bác sĩ', href: './bac-si.html#doi-ngu-bac-si' },
        { label: 'Kết quả thực tế', href: './bac-si.html#thu-vien-case' },
        { label: 'Đặt lịch & Liên hệ', href: './lien-he.html' },
      ],
      assuranceTitle: 'Cam kết & Bảo mật',
      assuranceDesc: 'Chính sách bảo hành điện tử chính hãng và bảo mật hồ sơ bệnh án theo tiêu chuẩn Sở Y tế.',
      copyright: '© 2026 AN NHA Dental Studio.',
    },
  };
})(window);
