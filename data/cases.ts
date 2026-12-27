import type { MediaAssetKey } from './media';

export type CaseCategory = 'nieng-rang' | 'rang-su' | 'implant';

export interface HomeCaseItem {
  tabLabel: string;
  beforeKey: MediaAssetKey;
  afterKey: MediaAssetKey;
  tag: string;
  duration: string;
  title: string;
  note: string;
  patient: string;
  doctor: string;
}

export interface GalleryCaseItem {
  id: string;
  category: CaseCategory;
  badge: string;
  beforeKey: MediaAssetKey;
  afterKey: MediaAssetKey;
  beforeAlt: string;
  afterAlt: string;
  ariaLabel: string;
  initialCondition: string;
  solution: string;
  quote: string;
  attribution: string;
}

export const HOME_CASES: HomeCaseItem[] = [
  {
    tabLabel: 'Niềng răng trong suốt',
    beforeKey: 'case_invisalign_before',
    afterKey: 'case_invisalign_after_home',
    tag: 'Case #AN-204 • Niềng răng trong suốt',
    duration: 'Thời gian: 14 tháng',
    title: 'Chỉnh chen chúc hàm trên & cân đối đường cười tự nhiên',
    note: '“Mình chọn niềng khay trong suốt vì công việc gặp gỡ khách hàng thường xuyên. Bác sĩ theo dõi sát sao nên răng di chuyển rất êm, hầu như không ê buốt.”',
    patient: 'Chị Minh Thư, 27 tuổi',
    doctor: 'Điều trị bởi ThS. BS.CKI Nguyễn Minh Quân',
  },
  {
    tabLabel: 'Răng sứ Veneer E.max',
    beforeKey: 'case_veneer_before',
    afterKey: 'case_veneer_after_home',
    tag: 'Case #AN-319 • Răng sứ Veneer E.max',
    duration: 'Thời gian: 4 ngày',
    title: 'Khắc phục răng thưa & xỉn màu nhẹ với 10 mặt dán Veneer',
    note: '“Màu sứ rất trong và tự nhiên chứ không trắng đục. Bác sĩ mài cực kỳ mỏng nên mình ăn nhai hoàn toàn bình thường ngay sau khi gắn.”',
    patient: 'Anh Hoàng Nam, 32 tuổi',
    doctor: 'Điều trị bởi BS. Lê Bảo Ngọc',
  },
  {
    tabLabel: 'Phục hình Implant',
    beforeKey: 'case_implant_before',
    afterKey: 'case_implant_after',
    tag: 'Case #AN-158 • Phục hình Implant',
    duration: 'Thời gian: 3 tháng',
    title: 'Cấy ghép 2 trụ Implant Straumann khôi phục vùng răng hàm',
    note: '“Lúc đầu mình khá sợ đau nhưng quá trình đặt trụ diễn ra chưa tới 30 phút nhờ máng định vị 3D. Giờ ăn nhai chắc chắn như răng thật.”',
    patient: 'Chú Văn Hùng, 54 tuổi',
    doctor: 'Điều trị bởi BS.CKII Trần Quang Minh',
  },
];

export const GALLERY_CASES: GalleryCaseItem[] = [
  {
    id: 'case-braces',
    category: 'nieng-rang',
    badge: 'Niềng răng mắc cài sứ • 18 tháng',
    beforeKey: 'case_braces_before',
    afterKey: 'case_braces_after',
    beforeAlt: 'Trước điều trị niềng răng mắc cài sứ',
    afterAlt: 'Sau điều trị niềng răng mắc cài sứ',
    ariaLabel: 'Kéo đường ngăn cách hoặc bấm một bên để xem ảnh trước và sau ca mắc cài sứ',
    initialCondition: 'Răng cửa hàm trên chen chúc, lệch đường giữa 2mm.',
    solution: 'Mắc cài sứ tự buộc không nhổ răng, cân đối cung hàm.',
    quote: '“Bác sĩ Quân giải thích từng mốc dịch chuyển rất kỹ nên mình hoàn toàn yên tâm suốt 18 tháng.”',
    attribution: 'Phụ trách: ThS. BS.CKI Nguyễn Minh Quân • Chị Thảo Ngân (26 tuổi)',
  },
  {
    id: 'case-veneer',
    category: 'rang-su',
    badge: 'Dán sứ Veneer E.max • 4 ngày',
    beforeKey: 'case_veneer_before',
    afterKey: 'case_veneer_after_gallery',
    beforeAlt: 'Trước dán sứ Veneer E.max',
    afterAlt: 'Sau dán sứ Veneer E.max',
    ariaLabel: 'Kéo đường ngăn cách hoặc bấm một bên để xem ảnh trước và sau ca dán sứ Veneer',
    initialCondition: 'Răng cửa thưa kẽ, men răng xỉn màu nhẹ.',
    solution: '10 mặt dán Veneer E.max 0.3mm màu tự nhiên.',
    quote: '“Màu sứ có độ trong như răng thật, không bị trắng giả và ăn nhai hoàn toàn thoải mái.”',
    attribution: 'Phụ trách: BS. Lê Bảo Ngọc • Anh Hoàng Nam (32 tuổi)',
  },
  {
    id: 'case-invisalign',
    category: 'nieng-rang',
    badge: 'Niềng răng trong suốt Invisalign • 14 tháng',
    beforeKey: 'case_invisalign_before',
    afterKey: 'case_invisalign_after_gallery',
    beforeAlt: 'Trước niềng răng trong suốt Invisalign',
    afterAlt: 'Sau niềng răng trong suốt Invisalign',
    ariaLabel: 'Kéo đường ngăn cách hoặc bấm một bên để xem ảnh trước và sau ca niềng răng trong suốt',
    initialCondition: 'Khớp cắn sâu, răng cửa hàm dưới khấp khểnh.',
    solution: '28 cặp khay Invisalign kết hợp đánh lún nhẹ.',
    quote: '“Đồng nghiệp hầu như không nhận ra mình đang niềng răng. Tái khám 6 tuần/lần rất tiện.”',
    attribution: 'Phụ trách: ThS. BS.CKI Nguyễn Minh Quân • Chị Minh Thư (27 tuổi)',
  },
  {
    id: 'case-implant',
    category: 'implant',
    badge: 'Cấy ghép Implant Straumann • 3 tháng',
    beforeKey: 'case_implant_before_gallery',
    afterKey: 'case_implant_after',
    beforeAlt: 'Trước cấy ghép Implant Straumann',
    afterAlt: 'Sau cấy ghép Implant Straumann',
    ariaLabel: 'Kéo đường ngăn cách hoặc bấm một bên để xem ảnh trước và sau ca cấy ghép Implant',
    initialCondition: 'Mất 2 răng hàm lâu năm, tiêu nhẹ mào xương.',
    solution: 'Đặt 2 trụ Implant Straumann BLX với máng 3D.',
    quote: '“Làm nhẹ nhàng hơn mình tưởng rất nhiều, ăn nhai chắc chắn lại như răng thật.”',
    attribution: 'Phụ trách: BS.CKII Trần Quang Minh • Chú Văn Hùng (54 tuổi)',
  },
];
