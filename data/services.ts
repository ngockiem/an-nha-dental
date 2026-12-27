import type { MediaAssetKey } from './media';
import type { IconName } from './navigation';

export const BOOKING_SERVICES = [
  'Khám tổng quát & Cạo vôi',
  'Niềng răng',
  'Bọc răng sứ',
  'Trồng Implant',
  'Đau răng / Khẩn cấp',
] as const;

export type BookingServiceName = (typeof BOOKING_SERVICES)[number];

export const BOOKING_TIME_SLOTS = ['08:30', '10:00', '14:00', '16:30', '18:30'] as const;

export interface DiagnosticItem {
  key: string;
  label: string;
  treatment: string;
  duration: string;
  price: string;
  bookingService: BookingServiceName;
}

export interface ServicePackagePreview {
  name: string;
  meta: string;
  price: string;
}

export interface ServiceMasterDetailItem {
  id: string;
  tabTitle: string;
  tabSub: string;
  imageKey: MediaAssetKey;
  badge: string;
  title: string;
  desc: string;
  detailHref: string;
  packages: ServicePackagePreview[];
}

export interface FeaturedHomePackage {
  id: string;
  category: string;
  badge: string;
  title: string;
  price: string;
  desc: string;
  href: string;
}

export interface ServiceDetailBenefit {
  icon: IconName;
  title: string;
  desc: string;
}

export interface ServiceDetailStep {
  number: string;
  title: string;
  desc: string;
}

export interface ServiceDetailPackage {
  id: string;
  kicker: string | null;
  title: string;
  price: string;
  highlighted: boolean;
  badge: string | null;
  secondaryBadge: string | null;
  features: Array<{ icon: IconName; text: string }>;
  ctaHref: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  defaultOpen: boolean;
}

export const DIAGNOSTICS: DiagnosticItem[] = [
  {
    key: 'nieng-rang',
    label: 'Răng lệch lạc / Niềng răng',
    treatment: 'Niềng răng trong suốt Invisalign / Mắc cài tự buộc',
    duration: '12 – 24 tháng',
    price: 'Từ 28.000.000 đ',
    bookingService: 'Niềng răng',
  },
  {
    key: 'rang-su',
    label: 'Bọc răng sứ thẩm mỹ',
    treatment: 'Dán sứ Veneer E.max / Bọc sứ nguyên khối thẩm mỹ',
    duration: '2 – 3 buổi hẹn (3 – 5 ngày)',
    price: 'Từ 6.500.000 đ / răng',
    bookingService: 'Bọc răng sứ',
  },
  {
    key: 'implant',
    label: 'Mất răng / Trồng Implant',
    treatment: 'Cấy ghép Implant chuẩn Thụy Sĩ + Máng hướng dẫn 3D',
    duration: '1 buổi đặt trụ (30 phút)',
    price: 'Từ 18.000.000 đ / trụ',
    bookingService: 'Trồng Implant',
  },
  {
    key: 'tong-quat',
    label: 'Cạo vôi / Tẩy trắng / Tổng quát',
    treatment: 'Cạo vôi sóng siêu âm & Tẩy trắng Laser dịu nhẹ',
    duration: '45 – 60 phút',
    price: 'Từ 500.000 đ',
    bookingService: 'Khám tổng quát & Cạo vôi',
  },
];

export const SERVICES_MASTER_DETAIL: ServiceMasterDetailItem[] = [
  {
    id: 'ortho',
    tabTitle: 'Niềng răng chỉnh nha',
    tabSub: 'Khay trong suốt & mắc cài thẩm mỹ',
    imageKey: 'svc_ortho',
    badge: 'Phác đồ 3D mô phỏng trước kết quả',
    title: 'Niềng răng chỉnh nha',
    desc: 'Điều chỉnh khớp cắn chuẩn xác, bảo tồn tối đa răng thật với khí cụ chính hãng và bác sĩ CKI trực tiếp theo dõi mỗi 4–6 tuần.',
    detailHref: '/dich-vu',
    packages: [
      {
        name: 'Niềng răng mắc cài sứ / tự buộc',
        meta: 'Bảo hành kết quả 5 năm • Trả góp 0%',
        price: '28.000.000 – 42.000.000 đ',
      },
      {
        name: 'Niềng răng trong suốt Invisalign',
        meta: 'Khay cá nhân hóa Mỹ • Quét iTero miễn phí',
        price: '45.000.000 – 95.000.000 đ',
      },
    ],
  },
  {
    id: 'veneer',
    tabTitle: 'Răng sứ thẩm mỹ',
    tabSub: 'Dán sứ Veneer & sứ nguyên khối E.max',
    imageKey: 'svc_veneer',
    badge: 'Bảo tồn men răng tối đa 0.3mm',
    title: 'Răng sứ thẩm mỹ & Veneer',
    desc: 'Thiết kế dáng răng hài hòa với đường nét gương mặt, màu sứ trong tự nhiên không đen viền nướu.',
    detailHref: '/bang-gia?cat=rang-su#bang-gia-chi-tiet',
    packages: [
      {
        name: 'Dán sứ Veneer E.max Press (Đức)',
        meta: 'Bảo hành chính hãng 10 năm',
        price: '7.500.000 – 9.000.000 đ / răng',
      },
      {
        name: 'Răng toàn sứ Cercon HT / Lava',
        meta: 'Bảo hành 10 – 15 năm • Thẻ điện tử',
        price: '6.500.000 – 8.500.000 đ / răng',
      },
    ],
  },
  {
    id: 'implant',
    tabTitle: 'Cấy ghép Implant',
    tabSub: 'Khôi phục răng mất chuẩn Thụy Sĩ & Hàn Quốc',
    imageKey: 'svc_implant',
    badge: 'Máng hướng dẫn phẫu thuật 3D không sưng đau',
    title: 'Cấy ghép Implant phục hình',
    desc: 'Khôi phục lực nhai như răng thật và ngăn tiêu xương hàm bằng trụ Titanium sinh học nhập khẩu chính hãng.',
    detailHref: '/bang-gia?cat=implant#bang-gia-chi-tiet',
    packages: [
      {
        name: 'Implant Osstem / Dentium (Hàn Quốc)',
        meta: 'Bảo hành 15 năm • Trọn gói trụ + mão',
        price: '18.000.000 – 22.000.000 đ',
      },
      {
        name: 'Implant Straumann BLX (Thụy Sĩ)',
        meta: 'Bảo hành trọn đời • Tích hợp xương nhanh',
        price: '29.000.000 – 36.000.000 đ',
      },
    ],
  },
  {
    id: 'general',
    tabTitle: 'Nha khoa tổng quát',
    tabSub: 'Cạo vôi sóng siêu âm, tẩy trắng & điều trị tủy',
    imageKey: 'svc_general',
    badge: 'Nhẹ nhàng, êm ái không ê buốt',
    title: 'Nha khoa tổng quát',
    desc: 'Làm sạch mảng bám bằng sóng siêu âm êm dịu, điều trị sâu răng và tẩy trắng an toàn cho men răng.',
    detailHref: '/bang-gia?cat=tong-quat#bang-gia-chi-tiet',
    packages: [
      {
        name: 'Cạo vôi siêu âm & Kiểm tra 3D',
        meta: 'Miễn phí tư vấn định kỳ 6 tháng',
        price: '400.000 – 600.000 đ',
      },
      {
        name: 'Tẩy trắng răng Laser Pola Office',
        meta: 'Thuốc tẩy trắng Úc • Hạn chế ê buốt',
        price: '1.800.000 – 2.500.000 đ',
      },
    ],
  },
];

export const FEATURED_HOME_PACKAGES: FeaturedHomePackage[] = [
  {
    id: 'invisalign',
    category: 'Niềng răng thẩm mỹ',
    badge: 'Phổ biến',
    title: 'Niềng răng trong suốt Invisalign',
    price: 'Từ 45.000.000 đ',
    desc: 'Trọn gói khay Mỹ, quét 3D iTero xem trước nụ cười, hàm duy trì và bảo hành 5 năm. Hỗ trợ trả góp 0% (3–6 tháng).',
    href: '/bang-gia?service=invisalign#bang-gia-chi-tiet',
  },
  {
    id: 'emax',
    category: 'Răng sứ thẩm mỹ',
    badge: 'Bảo hành 10 năm',
    title: 'Dán sứ Veneer E.max Press (Đức)',
    price: '7.500.000 đ / răng',
    desc: 'Mặt dán sứ siêu mỏng 0.3mm bảo tồn tối đa men răng thật, màu sắc tự nhiên có thẻ bảo hành chính hãng.',
    href: '/bang-gia?service=emax#bang-gia-chi-tiet',
  },
  {
    id: 'straumann',
    category: 'Cấy ghép Implant',
    badge: 'Bảo hành trọn đời',
    title: 'Implant Straumann BLX (Thụy Sĩ)',
    price: '29.000.000 đ / trụ',
    desc: 'Tích hợp xương nhanh bằng máng định vị 3D, đã bao gồm trụ Implant, Abutment chính hãng và mão răng sứ.',
    href: '/bang-gia?service=straumann#bang-gia-chi-tiet',
  },
];

export const SERVICE_DETAIL_INVISALIGN = {
  candidates: [
    'Răng hô, móm mức độ nhẹ đến trung bình cần cân đối góc nghiêng.',
    'Răng thưa, kẽ hở hoặc chen chúc nhẹ gây khó vệ sinh.',
    'Người làm việc giao tiếp nhiều, cần sự kín đáo và tự tin.',
    'Khách hàng bận rộn hoặc ở xa, ít có thời gian tái khám hàng tháng.',
  ],
  benefits: [
    {
      icon: 'utensils',
      title: 'Tháo lắp linh hoạt khi ăn uống',
      desc: 'Thưởng thức trọn vẹn món ngon yêu thích và chải răng, dùng chỉ nha khoa dễ dàng như bình thường.',
    },
    {
      icon: 'eye-off',
      title: 'Gần như vô hình khi giao tiếp',
      desc: 'Vật liệu SmartTrack trong suốt ôm sát từng đường viền răng, khó nhận ra ngay cả ở khoảng cách gần.',
    },
    {
      icon: 'heart-pulse',
      title: 'Hạn chế đau nhức, không bung mắc cài',
      desc: 'Lực dịch chuyển được tính toán từng 0.25mm mỗi khay, không gây trầy xước má hay môi.',
    },
    {
      icon: 'calendar-check',
      title: 'Tái khám 6–8 tuần/lần',
      desc: 'Khách hàng được giao sẵn các bộ khay tiếp theo và theo dõi tiến độ từ xa cùng trợ lý bác sĩ.',
    },
  ] satisfies ServiceDetailBenefit[],
  steps: [
    {
      number: '01',
      title: 'Thăm khám & Chụp phim CT',
      desc: 'Đánh giá cấu trúc xương hàm, chân răng và khớp cắn tổng thể.',
    },
    {
      number: '02',
      title: 'Quét 3D iTero & Xem kết quả',
      desc: 'Mô phỏng nụ cười dự kiến ngay trên màn hình sau 15 phút.',
    },
    {
      number: '03',
      title: 'Duyệt phác đồ cá nhân',
      desc: 'Bác sĩ tinh chỉnh video ClinCheck 3D và chốt số lượng khay.',
    },
    {
      number: '04',
      title: 'Nhận khay & Hướng dẫn',
      desc: 'Gắn điểm đặt lực Attachment thẩm mỹ và bàn giao bộ khay.',
    },
    {
      number: '05',
      title: 'Tái khám & Hàm duy trì',
      desc: 'Kiểm tra khớp cắn định kỳ và bảo vệ kết quả ổn định lâu dài.',
    },
  ] satisfies ServiceDetailStep[],
  packages: [
    {
      id: 'tieu-chuan',
      kicker: 'Dành cho răng lệch lạc nhẹ',
      title: 'Gói Tiêu Chuẩn — Ca nhẹ',
      price: '45.000.000đ',
      highlighted: false,
      badge: null,
      secondaryBadge: null,
      features: [
        { icon: 'clock', text: 'Thời gian: 6 – 12 tháng' },
        { icon: 'layers', text: 'Tối đa 14 – 20 cặp khay' },
        { icon: 'badge-check', text: 'Kèm 01 bộ hàm duy trì Vivera' },
      ],
      ctaHref: '/lien-he?service=Ni%E1%BB%81ng+r%C4%83ng#form-dat-lich',
    },
    {
      id: 'toan-dien',
      kicker: null,
      title: 'Gói Toàn Diện — Phổ biến nhất',
      price: '68.000.000đ',
      highlighted: true,
      badge: 'Phổ biến nhất',
      secondaryBadge: 'Trả góp 0%',
      features: [
        { icon: 'clock', text: 'Thời gian: 12 – 18 tháng' },
        { icon: 'layers', text: 'Không giới hạn khay tinh chỉnh trong 3 năm' },
        { icon: 'badge-check', text: 'Kèm 02 bộ hàm duy trì & tẩy trắng sau niềng' },
      ],
      ctaHref: '/lien-he?service=Ni%E1%BB%81ng+r%C4%83ng#form-dat-lich',
    },
    {
      id: 'chuyen-sau',
      kicker: 'Hô/móm nặng, sai khớp cắn phức tạp',
      title: 'Gói Chuyên Sâu — Ca phức tạp',
      price: '92.000.000đ',
      highlighted: false,
      badge: null,
      secondaryBadge: null,
      features: [
        { icon: 'clock', text: 'Thời gian: 18 – 24 tháng' },
        { icon: 'layers', text: 'Không giới hạn khay trong 5 năm + Minivis nếu cần' },
        { icon: 'badge-check', text: 'Kèm 03 bộ hàm duy trì & bảo hành 5 năm' },
      ],
      ctaHref: '/lien-he?service=Ni%E1%BB%81ng+r%C4%83ng#form-dat-lich',
    },
  ] satisfies ServiceDetailPackage[],
  faqs: [
    {
      question: 'Niềng răng trong suốt có cần nhổ răng không?',
      answer:
        'Phần lớn trường hợp chen chúc nhẹ đến trung bình không cần nhổ răng nhờ kỹ thuật mài kẽ tinh chỉnh và nong hàm nhẹ nhàng. Chỉ các ca hô nặng thiếu khoảng nhiều mới cân nhắc nhổ răng sau khi đo đạc trên phim CT 3D.',
      defaultOpen: true,
    },
    {
      question: 'Mỗi ngày cần đeo khay bao nhiêu tiếng?',
      answer:
        'Để răng di chuyển đúng tiến độ trong mô phỏng 3D, bạn cần đeo khay 20–22 tiếng mỗi ngày và chỉ tháo ra khi ăn uống hoặc vệ sinh răng miệng.',
      defaultOpen: false,
    },
    {
      question: 'Đeo khay có bị nói ngọng hay khó chịu không?',
      answer:
        'Trong 2–3 ngày đầu tiên, bạn có thể cảm thấy hơi lạ miệng nhẹ, sau đó lưỡi sẽ thích nghi hoàn toàn và phát âm tự nhiên bình thường.',
      defaultOpen: false,
    },
    {
      question: 'Chính sách trả góp 0% áp dụng như thế nào?',
      answer:
        'Bạn chỉ cần thanh toán trước 30% khi duyệt phác đồ, phần còn lại được chia đều từ 6 đến 18 tháng với lãi suất 0% qua thẻ tín dụng hoặc hồ sơ trả góp tại phòng khám.',
      defaultOpen: false,
    },
  ] satisfies FaqItem[],
};
