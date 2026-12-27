import type { MediaAssetKey } from './media';

export type NavKey = 'home' | 'dich-vu' | 'bang-gia' | 'bac-si' | 'lien-he';

export type IconName =
  | 'smile'
  | 'sparkles'
  | 'stethoscope'
  | 'shield-plus'
  | 'box'
  | 'shield-check'
  | 'credit-card'
  | 'shield'
  | 'utensils'
  | 'eye-off'
  | 'heart-pulse'
  | 'calendar-check'
  | 'clock'
  | 'layers'
  | 'badge-check';

export interface NavLink {
  key: NavKey;
  label: string;
  href: string;
  type: 'link' | 'mega';
}

export interface MegaServiceItem {
  icon: IconName;
  title: string;
  desc: string;
  href: string;
}

export interface MegaPriceRow {
  name: string;
  price: string;
  href: string;
}

export interface MegaPolicyItem {
  icon: IconName;
  title: string;
  desc: string;
}

export interface MegaDoctorItem {
  name: string;
  meta: string;
  imageKey: MediaAssetKey;
  href: string;
}

export interface MegaCaseLink {
  title: string;
  desc: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { key: 'home', label: 'Trang chủ', href: '/', type: 'link' },
  { key: 'dich-vu', label: 'Dịch vụ', href: '/dich-vu', type: 'mega' },
  { key: 'bang-gia', label: 'Bảng giá', href: '/bang-gia', type: 'mega' },
  { key: 'bac-si', label: 'Bác sĩ & Kết quả', href: '/bac-si', type: 'mega' },
  { key: 'lien-he', label: 'Liên hệ', href: '/lien-he', type: 'mega' },
];

export const MEGA_PANES = {
  'dich-vu': {
    servicesTitle: 'Dịch vụ chuyên sâu',
    services: [
      {
        icon: 'smile',
        title: 'Niềng răng chỉnh nha',
        desc: 'Invisalign & mắc cài tự buộc thẩm mỹ',
        href: '/dich-vu',
      },
      {
        icon: 'sparkles',
        title: 'Răng sứ thẩm mỹ',
        desc: 'Dán sứ Veneer E.max & Cercon HT Đức',
        href: '/bang-gia?cat=rang-su#bang-gia-chi-tiet',
      },
      {
        icon: 'stethoscope',
        title: 'Cấy ghép Implant',
        desc: 'Trụ Straumann Thụy Sĩ & Osstem Hàn Quốc',
        href: '/bang-gia?cat=implant#bang-gia-chi-tiet',
      },
      {
        icon: 'shield-plus',
        title: 'Nha khoa tổng quát',
        desc: 'Cạo vôi siêu âm, tẩy trắng Laser & điều trị tủy',
        href: '/bang-gia?cat=tong-quat#bang-gia-chi-tiet',
      },
    ] satisfies MegaServiceItem[],
    techTitle: 'Công nghệ & Tiêu chuẩn',
    techItems: [
      {
        icon: 'box',
        title: 'Quét dấu răng 3D iTero Element',
        desc: 'Xem trước mô phỏng nụ cười sau 15 phút',
        href: '/#cong-nghe',
      },
      {
        icon: 'shield-check',
        title: 'Quy trình vô trùng 8 bước khép kín',
        desc: 'Mỗi khách hàng 01 bộ dụng cụ tiệt trùng riêng',
        href: '/#cong-nghe',
      },
    ] satisfies MegaServiceItem[],
    promo: {
      badge: 'Ưu đãi lần đầu',
      title: 'Miễn phí quét 3D & Chụp phim CT',
      desc: 'Bác sĩ chuyên khoa trực tiếp thăm khám và lập phác đồ minh bạch.',
      ctaLabel: 'Đặt lịch ngay',
      ctaHref: '/lien-he#form-dat-lich',
    },
  },
  'bang-gia': {
    listTitle: 'Bảng giá niêm yết tiêu biểu',
    items: [
      { name: 'Niềng răng trong suốt Invisalign', price: 'Từ 45.000.000đ', href: '/bang-gia?service=invisalign#bang-gia-chi-tiet' },
      { name: 'Niềng răng mắc cài sứ tự buộc', price: '34.000.000đ', href: '/bang-gia?service=mac-cai#bang-gia-chi-tiet' },
      { name: 'Răng sứ toàn sứ E.max Press', price: '7.500.000đ / răng', href: '/bang-gia?service=emax#bang-gia-chi-tiet' },
      { name: 'Implant Straumann BLX (Thụy Sĩ)', price: '29.000.000đ / trụ', href: '/bang-gia?service=straumann#bang-gia-chi-tiet' },
    ] satisfies MegaPriceRow[],
    policyTitle: 'Chính sách trả góp & Bảo hiểm',
    policies: [
      {
        icon: 'credit-card',
        title: 'Trả góp từ 0% lãi suất',
        desc: '0% cho kỳ hạn 3 & 6 tháng; ưu đãi 0.75%/tháng kỳ hạn 12 tháng cho dịch vụ từ 3.000.000đ.',
      },
      {
        icon: 'shield',
        title: 'Bảo lãnh viện phí trực tiếp',
        desc: 'Liên kết Bảo Việt, PVI, Liberty, Prudential & 20+ ngân hàng.',
      },
    ] satisfies MegaPolicyItem[],
    promo: {
      badge: 'Minh bạch chi phí',
      title: 'Tra cứu & Ước tính trả góp',
      desc: 'Lọc theo nhóm dịch vụ và tính khoản thanh toán hàng tháng ngay trên bảng giá.',
      ctaLabel: 'Mở Bảng giá đầy đủ',
      ctaHref: '/bang-gia',
    },
  },
  'bac-si': {
    doctorsTitle: 'Đội ngũ Bác sĩ chuyên khoa',
    featuredDoctors: [
      {
        name: 'ThS. BS.CKI Nguyễn Minh Quân',
        meta: 'Giám đốc Chuyên môn • Chỉnh nha 14+ năm KN',
        imageKey: 'doc_quan_feature',
        href: '/bac-si#bs-nguyen-minh-quan',
      },
      {
        name: 'BS.CKII Trần Quang Minh',
        meta: 'Chuyên khoa Implant & Phẫu thuật • 12 năm KN',
        imageKey: 'doc_minh',
        href: '/bac-si#bs-tran-quang-minh',
      },
      {
        name: 'BS. Lê Bảo Ngọc',
        meta: 'Phục hình Răng sứ & Veneer • 9 năm KN',
        imageKey: 'doc_ngoc',
        href: '/bac-si#bs-le-bao-ngoc',
      },
    ] satisfies MegaDoctorItem[],
    casesTitle: 'Thư viện Ca điều trị thực tế',
    casesLinks: [
      {
        title: 'Niềng răng Invisalign & Mắc cài',
        desc: 'So sánh Trước – Sau trực quan từng góc răng',
        href: '/bac-si?cat=nieng-rang#thu-vien-case',
      },
      {
        title: 'Dán sứ Veneer & Implant',
        desc: 'Hơn 5.000+ ca phục hình thẩm mỹ thành công',
        href: '/bac-si?cat=rang-su#thu-vien-case',
      },
    ] satisfies MegaCaseLink[],
    promo: {
      stat: '5.000+',
      title: 'Ca điều trị thực tế',
      desc: '100% bác sĩ tốt nghiệp chính quy Răng Hàm Mặt trực tiếp điều trị.',
      ctaLabel: 'Xem hồ sơ & Kết quả',
      ctaHref: '/bac-si',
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
      ctaHref: '/lien-he#form-dat-lich',
    },
  },
} as const;

export const FOOTER_DATA = {
  description:
    'Nha khoa An Nha • Chăm sóc nụ cười hiện đại. Chúng tôi cam kết điều trị chuẩn y khoa, nhẹ nhàng và minh bạch chi phí.',
  links: [
    { label: 'Dịch vụ chuyên sâu', href: '/dich-vu' },
    { label: 'Bảng giá minh bạch', href: '/bang-gia#bang-gia-chi-tiet' },
    { label: 'Đội ngũ bác sĩ', href: '/bac-si#doi-ngu-bac-si' },
    { label: 'Kết quả thực tế', href: '/bac-si#thu-vien-case' },
    { label: 'Đặt lịch & Liên hệ', href: '/lien-he' },
  ],
  assuranceTitle: 'Cam kết & Bảo mật',
  assuranceDesc:
    'Chính sách bảo hành điện tử chính hãng và bảo mật hồ sơ bệnh án theo tiêu chuẩn Sở Y tế.',
  copyright: '© 2026 AN NHA Dental Studio.',
};
