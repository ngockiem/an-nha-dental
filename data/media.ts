export interface MediaAssetEntry {
  folder: string;
  src: string;
  alt: string;
}

export const MEDIA_ASSETS = {
  clinic_q1: {
    folder: 'clinic',
    src: '/images/clinic/clinic-district-1-facade.webp',
    alt: 'Mặt tiền phòng khám nha khoa AN NHA Cơ sở 1 — Quận 1, TP.HCM',
  },
  clinic_bh: {
    folder: 'clinic',
    src: '/images/clinic/clinic-bien-hoa-facade.webp',
    alt: 'Mặt tiền phòng khám nha khoa AN NHA Cơ sở 2 — Biên Hòa, Đồng Nai',
  },
  map_q1_home: {
    folder: 'maps',
    src: '/images/maps/map-district-1-branch.webp',
    alt: 'Bản đồ 2D cơ sở AN NHA Quận 1 (45 Lê Thánh Tôn)',
  },
  map_bh_home: {
    folder: 'maps',
    src: '/images/maps/map-bien-hoa-branch.webp',
    alt: 'Bản đồ 2D cơ sở AN NHA Biên Hòa (186 Võ Thị Sáu)',
  },
  map_q1_contact: {
    folder: 'maps',
    src: '/images/maps/map-district-1-branch.webp',
    alt: 'Bản đồ 2D chỉ đường đến AN NHA Quận 1',
  },
  map_bh_contact: {
    folder: 'maps',
    src: '/images/maps/map-bien-hoa-branch.webp',
    alt: 'Bản đồ 2D chỉ đường đến AN NHA Biên Hòa',
  },
  svc_ortho_hero: {
    folder: 'services',
    src: '/images/services/service-clear-aligner-hero.webp',
    alt: 'Khách hàng AN NHA cầm khay niềng răng trong suốt với nụ cười tự nhiên',
  },
  svc_ortho: {
    folder: 'services',
    src: '/images/services/service-orthodontics-aligner.webp',
    alt: 'Khay niềng răng trong suốt và mẫu hàm 3D tại nha khoa AN NHA',
  },
  svc_veneer: {
    folder: 'services',
    src: '/images/services/service-porcelain-veneer.webp',
    alt: 'Mặt dán sứ Veneer E.max siêu mỏng và bảng so màu răng tự nhiên',
  },
  svc_implant: {
    folder: 'services',
    src: '/images/services/service-dental-implant.webp',
    alt: 'Trụ Implant Titanium và mão răng sứ phục hình chuẩn y khoa',
  },
  svc_general: {
    folder: 'services',
    src: '/images/services/service-general-dentistry.webp',
    alt: 'Thiết bị cạo vôi sóng siêu âm và đèn tẩy trắng răng dịu nhẹ tại AN NHA',
  },
  tech_itero: {
    folder: 'technology',
    src: '/images/technology/technology-itero-3d-scanner.webp',
    alt: 'Bác sĩ AN NHA trong đồng phục thương hiệu thực hiện quét dấu răng 3D iTero Element 5D',
  },
  tech_sterile: {
    folder: 'technology',
    src: '/images/technology/technology-sterilization-room.webp',
    alt: 'Phòng vô trùng dụng cụ nha khoa khép kín một chiều tại AN NHA',
  },
  doc_quan_home: {
    folder: 'doctors',
    src: '/images/doctors/doctor-nguyen-minh-quan.webp',
    alt: 'ThS. BS.CKI Nguyễn Minh Quân - Giám đốc Chuyên môn tại AN NHA',
  },
  doc_quan_feature: {
    folder: 'doctors',
    src: '/images/doctors/doctor-nguyen-minh-quan.webp',
    alt: 'ThS. BS.CKI Nguyễn Minh Quân tại phòng tư vấn 3D AN NHA',
  },
  doc_minh: {
    folder: 'doctors',
    src: '/images/doctors/doctor-tran-quang-minh.webp',
    alt: 'BS.CKII Trần Quang Minh - Chuyên khoa Cấy ghép Implant tại AN NHA',
  },
  doc_ngoc: {
    folder: 'doctors',
    src: '/images/doctors/doctor-le-bao-ngoc.webp',
    alt: 'BS. Lê Bảo Ngọc bên bảng so màu sứ tự nhiên tại AN NHA',
  },
  doc_chau_home: {
    folder: 'doctors',
    src: '/images/doctors/doctor-pham-minh-chau.webp',
    alt: 'BS. Phạm Minh Châu - Chuyên khoa Tổng quát & Trẻ em tại AN NHA',
  },
  doc_chau_card: {
    folder: 'doctors',
    src: '/images/doctors/doctor-pham-minh-chau.webp',
    alt: 'BS. Phạm Minh Châu tại không gian tư vấn AN NHA',
  },
  doc_vy: {
    folder: 'doctors',
    src: '/images/doctors/doctor-nguyen-thao-vy.webp',
    alt: 'BS. Nguyễn Thảo Vy tại chi nhánh AN NHA Biên Hòa',
  },
  nurse_anh: {
    folder: 'nurses',
    src: '/images/nurses/nurse-nguyen-ngoc-anh.webp',
    alt: 'ĐD. Nguyễn Ngọc Ánh tại sảnh tiếp đón cơ sở AN NHA Quận 1',
  },
  nurse_han: {
    folder: 'nurses',
    src: '/images/nurses/nurse-tran-gia-han.webp',
    alt: 'ĐD. Trần Gia Hân bên máy quét 3D iTero tại cơ sở AN NHA Quận 1',
  },
  nurse_linh: {
    folder: 'nurses',
    src: '/images/nurses/nurse-le-khanh-linh.webp',
    alt: 'ĐD. Lê Khánh Linh tại phòng vô trùng cơ sở AN NHA Biên Hòa',
  },
  nurse_truc: {
    folder: 'nurses',
    src: '/images/nurses/nurse-pham-thanh-truc.webp',
    alt: 'ĐD. Phạm Thanh Trúc tại khu vực nha khoa trẻ em cơ sở AN NHA Biên Hòa',
  },
  case_invisalign_before: {
    folder: 'cases',
    src: '/images/cases/case-invisalign-before.webp',
    alt: 'Trước điều trị niềng răng trong suốt Invisalign',
  },
  case_invisalign_after_home: {
    folder: 'cases',
    src: '/images/cases/case-invisalign-after.webp',
    alt: 'Sau điều trị niềng răng trong suốt Invisalign',
  },
  case_invisalign_after_gallery: {
    folder: 'cases',
    src: '/images/cases/case-invisalign-after.webp',
    alt: 'Sau điều trị niềng răng trong suốt Invisalign',
  },
  case_braces_before: {
    folder: 'cases',
    src: '/images/cases/case-braces-before.webp',
    alt: 'Trước điều trị niềng răng mắc cài sứ',
  },
  case_braces_after: {
    folder: 'cases',
    src: '/images/cases/case-braces-after.webp',
    alt: 'Sau điều trị niềng răng mắc cài sứ',
  },
  case_veneer_before: {
    folder: 'cases',
    src: '/images/cases/case-veneer-before.webp',
    alt: 'Trước dán sứ Veneer E.max',
  },
  case_veneer_after_home: {
    folder: 'cases',
    src: '/images/cases/case-veneer-after.webp',
    alt: 'Sau dán sứ Veneer E.max',
  },
  case_veneer_after_gallery: {
    folder: 'cases',
    src: '/images/cases/case-veneer-after.webp',
    alt: 'Sau dán sứ Veneer E.max',
  },
  case_implant_before: {
    folder: 'cases',
    src: '/images/cases/case-implant-before.webp',
    alt: 'Trước cấy ghép Implant Straumann',
  },
  case_implant_before_gallery: {
    folder: 'cases',
    src: '/images/cases/case-implant-before.webp',
    alt: 'Trước cấy ghép Implant Straumann',
  },
  case_implant_after: {
    folder: 'cases',
    src: '/images/cases/case-implant-after.webp',
    alt: 'Sau cấy ghép Implant Straumann',
  },
} as const satisfies Record<string, MediaAssetEntry>;

export type MediaAssetKey = keyof typeof MEDIA_ASSETS;

export function getMediaSrc(key: MediaAssetKey): string {
  return MEDIA_ASSETS[key].src;
}

export function getMediaAlt(key: MediaAssetKey, fallbackAlt?: string): string {
  return MEDIA_ASSETS[key].alt || fallbackAlt || 'Hình ảnh nha khoa AN NHA';
}
