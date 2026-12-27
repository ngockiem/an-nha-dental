import type { IconName } from './navigation';

export type PricingCategoryId = 'nieng-rang' | 'rang-su' | 'implant' | 'tong-quat';

export interface PricingCategory {
  id: PricingCategoryId;
  icon: IconName;
  title: string;
  countLabel: string;
  filterLabel: string;
}

export interface PricingItem {
  id: string;
  category: PricingCategoryId;
  name: string;
  originDesc: string;
  drawerSubtitle: string;
  warranty: string;
  warrantyHighlight: boolean;
  priceDisplay: string;
  priceBadge: string;
  amount: number;
  installment: boolean;
  bookingService: string;
  searchKeywords: string;
  benefits: string[];
  steps: Array<{ label: string; text: string }>;
}

export const PRICING_CATEGORIES: PricingCategory[] = [
  {
    id: 'nieng-rang',
    icon: 'smile',
    title: 'Niềng răng chỉnh nha',
    countLabel: '5 gói dịch vụ',
    filterLabel: 'Niềng răng',
  },
  {
    id: 'rang-su',
    icon: 'sparkles',
    title: 'Răng sứ thẩm mỹ',
    countLabel: '6 dòng sứ chính hãng',
    filterLabel: 'Răng sứ',
  },
  {
    id: 'implant',
    icon: 'stethoscope',
    title: 'Cấy ghép Implant',
    countLabel: '4 dòng trụ chuẩn quốc tế',
    filterLabel: 'Implant',
  },
  {
    id: 'tong-quat',
    icon: 'shield-plus',
    title: 'Nha khoa tổng quát',
    countLabel: '8 dịch vụ chăm sóc',
    filterLabel: 'Tổng quát',
  },
];

export const PRICING_ITEMS: PricingItem[] = [
  {
    id: 'emax',
    category: 'rang-su',
    name: 'Răng sứ toàn sứ E.max Press',
    originDesc: 'Ivoclar Vivadent (Đức) • Thẩm mỹ tự nhiên',
    drawerSubtitle: 'Ivoclar Vivadent (Đức) • Bảo hành 10 năm chính hãng',
    warranty: '10 năm',
    warrantyHighlight: true,
    priceDisplay: '7.500.000đ / răng',
    priceBadge: '7.500.000đ',
    amount: 7500000,
    installment: true,
    bookingService: 'Bọc răng sứ',
    searchKeywords: 'Răng sứ toàn sứ E.max Press Đức thẩm mỹ Veneer',
    benefits: [
      'Thiết kế dáng răng 3D cá nhân hóa theo khuôn mặt',
      'Miễn phí chụp phim & lấy dấu kỹ thuật số iTero',
      'Thẻ bảo hành điện tử chính hãng tra cứu trực tuyến',
    ],
    steps: [
      { label: 'Buổi 1', text: 'Khám & thiết kế dáng răng' },
      { label: 'Buổi 2', text: 'Xử lý bề mặt & gắn răng tạm' },
      { label: 'Buổi 3', text: 'Gắn sứ hoàn thiện & kiểm tra' },
    ],
  },
  {
    id: 'cercon',
    category: 'rang-su',
    name: 'Răng toàn sứ Cercon HT',
    originDesc: 'Dentsply Sirona (Đức) • Chịu lực cao',
    drawerSubtitle: 'Dentsply Sirona (Đức) • Bảo hành 10 năm chính hãng',
    warranty: '10 năm',
    warrantyHighlight: true,
    priceDisplay: '6.500.000đ / răng',
    priceBadge: '6.500.000đ',
    amount: 6500000,
    installment: true,
    bookingService: 'Bọc răng sứ',
    searchKeywords: 'Răng toàn sứ Cercon HT Đức chịu lực',
    benefits: [
      'Độ chịu lực lên tới 1200 MPa, ăn nhai thoải mái',
      'Không gây đen viền nướu, tương thích sinh học cao',
      'Miễn phí lấy dấu 3D & điều chỉnh khớp cắn định kỳ',
    ],
    steps: [
      { label: 'Buổi 1', text: 'Khám, chụp phim & tư vấn màu sứ' },
      { label: 'Buổi 2', text: 'Lấy dấu kỹ thuật số & gắn tạm' },
      { label: 'Buổi 3', text: 'Gắn sứ Cercon HT hoàn thiện' },
    ],
  },
  {
    id: 'invisalign',
    category: 'nieng-rang',
    name: 'Niềng răng trong suốt Invisalign',
    originDesc: 'Align Technology (Mỹ) • Quét 3D iTero',
    drawerSubtitle: 'Align Technology (Mỹ) • Bảo hành theo hãng',
    warranty: 'Theo hãng',
    warrantyHighlight: true,
    priceDisplay: '45.000.000đ / trọn gói',
    priceBadge: '45.000.000đ',
    amount: 45000000,
    installment: true,
    bookingService: 'Niềng răng',
    searchKeywords: 'Niềng răng trong suốt Invisalign Mỹ khay chỉnh nha',
    benefits: [
      'Xem trước kết quả dịch chuyển răng qua phần mềm ClinCheck 3D',
      'Khay niềng trong suốt tháo lắp dễ dàng khi ăn uống',
      'Tặng kèm hàm duy trì Vivera & tái khám định kỳ miễn phí',
    ],
    steps: [
      { label: 'Tuần 1', text: 'Quét 3D iTero & lập phác đồ' },
      { label: 'Tuần 3', text: 'Nhận khay niềng & gắn Attachment' },
      { label: '6 tuần/lần', text: 'Theo dõi tiến độ cùng BS.CKI' },
    ],
  },
  {
    id: 'mac-cai',
    category: 'nieng-rang',
    name: 'Niềng răng mắc cài sứ tự buộc',
    originDesc: '3M Unitek (Mỹ) • Giảm ma sát, êm ái',
    drawerSubtitle: '3M Unitek (Mỹ) • Bảo hành kết quả 5 năm',
    warranty: '5 năm',
    warrantyHighlight: true,
    priceDisplay: '34.000.000đ / trọn gói',
    priceBadge: '34.000.000đ',
    amount: 34000000,
    installment: true,
    bookingService: 'Niềng răng',
    searchKeywords: 'Niềng răng mắc cài sứ tự buộc 3M chỉnh nha',
    benefits: [
      'Mắc cài sứ đồng màu răng, thẩm mỹ khi giao tiếp',
      'Cơ chế tự buộc giảm ma sát và hạn chế đau nhức',
      'Bao gồm chụp phim, nhổ răng chỉnh nha đơn giản & hàm duy trì',
    ],
    steps: [
      { label: 'Buổi 1', text: 'Chụp phim & lấy dấu lên phác đồ' },
      { label: 'Buổi 2', text: 'Gắn mắc cài sứ tự buộc 2 hàm' },
      { label: '4 tuần/lần', text: 'Siết dây cung & tinh chỉnh khớp cắn' },
    ],
  },
  {
    id: 'straumann',
    category: 'implant',
    name: 'Implant Straumann BLX (Thụy Sĩ)',
    originDesc: 'Tích hợp xương nhanh • Kèm mão toàn sứ',
    drawerSubtitle: 'Straumann Group • Bảo hành trụ trọn đời',
    warranty: 'Trọn đời',
    warrantyHighlight: true,
    priceDisplay: '29.000.000đ / trụ',
    priceBadge: '29.000.000đ',
    amount: 29000000,
    installment: true,
    bookingService: 'Trồng Implant',
    searchKeywords: 'Cấy ghép Implant Straumann BLX Thụy Sĩ trụ răng',
    benefits: [
      'Bề mặt SLActive giúp tích hợp xương nhanh chỉ sau 4–6 tuần',
      'Phẫu thuật nhẹ nhàng với máng hướng dẫn 3D chính xác',
      'Giá đã bao gồm trụ Implant, Abutment & mão toàn sứ',
    ],
    steps: [
      { label: 'Buổi 1', text: 'Chụp CT ConeBeam & in máng 3D' },
      { label: 'Buổi 2', text: 'Đặt trụ Implant nhẹ nhàng 30 phút' },
      { label: 'Tuần 6', text: 'Phục hình mão răng sứ hoàn chỉnh' },
    ],
  },
  {
    id: 'osstem',
    category: 'implant',
    name: 'Implant Osstem TSIII (Hàn Quốc)',
    originDesc: 'Phổ biến tại châu Á • Độ bền ổn định',
    drawerSubtitle: 'Osstem Implant • Bảo hành 15 năm chính hãng',
    warranty: '15 năm',
    warrantyHighlight: true,
    priceDisplay: '18.000.000đ / trụ',
    priceBadge: '18.000.000đ',
    amount: 18000000,
    installment: true,
    bookingService: 'Trồng Implant',
    searchKeywords: 'Implant Osstem Hàn Quốc trụ răng cấy ghép',
    benefits: [
      'Thiết kế ren xoắn ổn định ban đầu cao trên xương hàm',
      'Giá trọn gói trụ Titanium, khớp nối & mão sứ Zirconia',
      'Hỗ trợ trả góp linh hoạt từ 0% và chăm sóc định kỳ 6 tháng/lần',
    ],
    steps: [
      { label: 'Buổi 1', text: 'Chụp CT ConeBeam đánh giá mật độ xương' },
      { label: 'Buổi 2', text: 'Cấy ghép trụ Implant vô trùng' },
      { label: 'Tháng 3', text: 'Gắn răng sứ trên trụ Implant' },
    ],
  },
  {
    id: 'tay-trang',
    category: 'tong-quat',
    name: 'Tẩy trắng răng Laser Pola Office',
    originDesc: 'Thuốc tẩy trắng Úc • Giảm ê buốt men răng',
    drawerSubtitle: 'SDI (Úc) • Bật tông tự nhiên sau 45 phút',
    warranty: 'Tái khám 6 tháng',
    warrantyHighlight: false,
    priceDisplay: '1.800.000đ / lần',
    priceBadge: '1.800.000đ',
    amount: 1800000,
    installment: false,
    bookingService: 'Khám tổng quát & Cạo vôi',
    searchKeywords: 'Tẩy trắng răng Laser Pola Office Úc tổng quát',
    benefits: [
      'Hoạt chất dịu nhẹ bảo vệ men răng, hạn chế ê buốt',
      'Cách ly nướu kỹ lưỡng trước khi chiếu đèn lạnh',
      'Kèm cạo vôi đánh bóng sạch mảng bám trước khi tẩy',
    ],
    steps: [
      { label: 'Bước 1', text: 'Làm sạch bề mặt & đo tông màu' },
      { label: 'Bước 2', text: 'Bôi gel bảo vệ nướu & thuốc tẩy' },
      { label: 'Bước 3', text: 'Chiếu đèn lạnh 3 chu kỳ 15 phút' },
    ],
  },
  {
    id: 'cao-voi',
    category: 'tong-quat',
    name: 'Cạo vôi sóng siêu âm & Đánh bóng',
    originDesc: 'Kèm khám tổng quát & kiểm tra sâu răng',
    drawerSubtitle: 'Chăm sóc nha chu định kỳ • Êm ái không chảy máu',
    warranty: 'Theo định kỳ',
    warrantyHighlight: false,
    priceDisplay: '450.000đ / lần',
    priceBadge: '450.000đ',
    amount: 450000,
    installment: false,
    bookingService: 'Khám tổng quát & Cạo vôi',
    searchKeywords: 'Cạo vôi đánh bóng siêu âm tổng quát khám răng',
    benefits: [
      'Đầu rung siêu âm tần số nhỏ làm sạch cả vôi dưới nướu',
      'Đánh bóng bề mặt răng giúp hạn chế bám màu thực phẩm',
      'Bác sĩ kiểm tra tổng quát sâu răng & khớp cắn miễn phí',
    ],
    steps: [
      { label: 'Bước 1', text: 'Kiểm tra nướu & tình trạng răng' },
      { label: 'Bước 2', text: 'Lấy cao răng bằng sóng siêu âm' },
      { label: 'Bước 3', text: 'Đánh bóng & hướng dẫn chăm sóc' },
    ],
  },
];
