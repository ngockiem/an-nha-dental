import type { MediaAssetKey } from './media';

export interface LeadDoctor {
  id: string;
  name: string;
  role: string;
  primaryBadge: string;
  experienceBadge: string;
  bio: string;
  imageKey: MediaAssetKey;
  homeImageKey: MediaAssetKey;
  credentials: Array<{ label: string; value: string }>;
}

export interface HomeDoctorCard {
  id: string;
  name: string;
  meta: string;
  desc: string;
  imageKey: MediaAssetKey;
  href: string;
}

export interface SpecialistDoctor {
  id: string;
  specialty: string;
  exp: string;
  name: string;
  desc: string;
  branch: string;
  imageKey: MediaAssetKey;
}

export interface NurseMember {
  id: string;
  role: string;
  name: string;
  desc: string;
  branch: string;
  imageKey: MediaAssetKey;
}

export const LEAD_DOCTOR: LeadDoctor = {
  id: 'bs-nguyen-minh-quan',
  name: 'ThS. BS.CKI Nguyễn Minh Quân',
  role: 'Giám đốc Chuyên môn • Chỉnh nha & Implant',
  primaryBadge: 'Invisalign Platinum Provider',
  experienceBadge: '14+ năm kinh nghiệm',
  bio: 'Tốt nghiệp Thạc sĩ Răng Hàm Mặt Đại học Y Dược TP.HCM, tu nghiệp chuyên sâu tại Hàn Quốc & Thụy Sĩ. Bác sĩ Quân trực tiếp hội chẩn và lên phác đồ cho các ca chỉnh nha phức tạp và phục hình toàn hàm.',
  imageKey: 'doc_quan_feature',
  homeImageKey: 'doc_quan_home',
  credentials: [
    { label: 'Học vị', value: 'ThS. BS.CKI RHM' },
    { label: 'Tu nghiệp quốc tế', value: 'Hàn Quốc & Thụy Sĩ' },
    { label: 'Cơ sở công tác', value: 'Quận 1 & Hội chẩn hệ thống' },
  ],
};

export const HOME_DOCTORS: HomeDoctorCard[] = [
  {
    id: 'bs-nguyen-minh-quan',
    name: 'ThS. BS.CKI Nguyễn Minh Quân',
    meta: 'ThS. BS.CKI • 14+ năm KN',
    desc: 'Giám đốc Chuyên môn & Invisalign Platinum Provider. Tu nghiệp chuyên sâu tại Hàn Quốc & Thụy Sĩ.',
    imageKey: 'doc_quan_home',
    href: '/bac-si#bs-nguyen-minh-quan',
  },
  {
    id: 'bs-tran-quang-minh',
    name: 'BS.CKII Trần Quang Minh',
    meta: 'BS.CKII • 12 năm KN',
    desc: 'Chuyên khoa Phẫu thuật trong miệng & Cấy ghép Implant ít xâm lấn. Thành viên hiệp hội ITI Thụy Sĩ.',
    imageKey: 'doc_minh',
    href: '/bac-si#bs-tran-quang-minh',
  },
  {
    id: 'bs-le-bao-ngoc',
    name: 'BS. Lê Bảo Ngọc',
    meta: 'BS.RHM • 9 năm KN',
    desc: 'Chuyên gia Phục hình Răng sứ & Dán sứ Veneer bảo tồn men răng tối đa.',
    imageKey: 'doc_ngoc',
    href: '/bac-si#bs-le-bao-ngoc',
  },
  {
    id: 'bs-pham-minh-chau',
    name: 'BS. Phạm Minh Châu',
    meta: 'BS.RHM • 8 năm KN',
    desc: 'Chuyên gia điều trị nội nha, nha chu và chăm sóc răng miệng trẻ em nhẹ nhàng.',
    imageKey: 'doc_chau_home',
    href: '/bac-si#bs-pham-minh-chau',
  },
];

export const SPECIALIST_DOCTORS: SpecialistDoctor[] = [
  {
    id: 'bs-le-bao-ngoc',
    specialty: 'Phục hình sứ',
    exp: '9 năm KN',
    name: 'BS. Lê Bảo Ngọc',
    desc: 'Bác sĩ RHM — ĐH Y Dược TP.HCM. Chuyên thiết kế nụ cười & dán sứ Veneer bảo tồn men răng.',
    branch: 'Cơ sở Quận 1',
    imageKey: 'doc_ngoc',
  },
  {
    id: 'bs-tran-quang-minh',
    specialty: 'Implant',
    exp: '12 năm KN',
    name: 'BS.CKII Trần Quang Minh',
    desc: 'Bác sĩ CKII Phẫu thuật trong miệng. Thành viên Hiệp hội Implant quốc tế ITI Thụy Sĩ.',
    branch: 'Cơ sở Quận 1',
    imageKey: 'doc_minh',
  },
  {
    id: 'bs-pham-minh-chau',
    specialty: 'Tổng quát',
    exp: '8 năm KN',
    name: 'BS. Phạm Minh Châu',
    desc: 'Bác sĩ RHM — ĐH Y Hà Nội. Điều trị nội nha, nha chu và chăm sóc răng miệng trẻ em nhẹ nhàng.',
    branch: 'Cơ sở Biên Hòa',
    imageKey: 'doc_chau_card',
  },
  {
    id: 'bs-nguyen-thao-vy',
    specialty: 'Chỉnh nha',
    exp: '7 năm KN',
    name: 'BS. Nguyễn Thảo Vy',
    desc: 'Bác sĩ RHM — ĐH Y Dược TP.HCM. Chuyên niềng răng khay trong suốt & chỉnh nha thẩm mỹ nữ giới.',
    branch: 'Cơ sở Biên Hòa',
    imageKey: 'doc_vy',
  },
];

export const NURSES: NurseMember[] = [
  {
    id: 'dd-nguyen-ngoc-anh',
    role: 'Điều dưỡng Chăm sóc',
    name: 'ĐD. Nguyễn Ngọc Ánh',
    desc: 'Đón tiếp, hỗ trợ hồ sơ bệnh án điện tử và hướng dẫn khách hàng chăm sóc răng miệng sau điều trị.',
    branch: 'Cơ sở Quận 1',
    imageKey: 'nurse_anh',
  },
  {
    id: 'dd-tran-gia-han',
    role: 'Điều dưỡng Chỉnh nha',
    name: 'ĐD. Trần Gia Hân',
    desc: 'Phụ trách quét dấu răng 3D iTero, chụp ảnh lâm sàng và hướng dẫn vệ sinh khay niềng đúng cách.',
    branch: 'Cơ sở Quận 1',
    imageKey: 'nurse_han',
  },
  {
    id: 'dd-le-khanh-linh',
    role: 'Điều dưỡng Vô trùng',
    name: 'ĐD. Lê Khánh Linh',
    desc: 'Kiểm soát quy trình hấp tiệt trùng 8 bước Class B và chuẩn bị bộ dụng cụ riêng cho từng khách hàng.',
    branch: 'Cơ sở Biên Hòa',
    imageKey: 'nurse_linh',
  },
  {
    id: 'dd-pham-thanh-truc',
    role: 'Điều dưỡng Trẻ em',
    name: 'ĐD. Phạm Thanh Trúc',
    desc: 'Đồng hành cùng các bé trong buổi khám đầu tiên, giúp bé thoải mái và hết sợ phòng nha.',
    branch: 'Cơ sở Biên Hòa',
    imageKey: 'nurse_truc',
  },
];
