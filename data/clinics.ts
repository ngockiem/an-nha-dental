import type { MediaAssetKey } from './media';

export interface ClinicContact {
  brand: string;
  subBrand: string;
  hours: string;
  hoursShort: string;
  hotlineDisplay: string;
  hotlineTel: string;
  email: string;
}

export interface ClinicBranch {
  id: 'q1' | 'bh';
  name: string;
  shortLabel: string;
  badge: string | null;
  address: string;
  shortAddress: string;
  mapAddress: string;
  hours: string;
  parkingNote: string;
  parkingShort: string;
  street: string;
  landmark: string;
  pinTitle: string;
  transit: string;
  mapUrl: string;
  heroImageKey: MediaAssetKey;
  homeMapImageKey: MediaAssetKey;
  contactMapImageKey: MediaAssetKey;
}

export const CLINIC_CONTACT: ClinicContact = {
  brand: 'AN NHA',
  subBrand: 'Nha khoa An Nha',
  hours: 'Thứ 2 – Chủ Nhật: 08:00 – 20:00 (Không nghỉ trưa)',
  hoursShort: '08:00 – 20:00 (Thứ 2 – CN)',
  hotlineDisplay: '0909 123 456',
  hotlineTel: 'tel:0909123456',
  email: 'cskh@annhadental.vn',
};

export const CLINICS: ClinicBranch[] = [
  {
    id: 'q1',
    name: 'Cơ sở 1 — Quận 1, TP.HCM',
    shortLabel: 'Quận 1',
    badge: 'Trung tâm',
    address: '45 Lê Thánh Tôn, P. Bến Nghé, Quận 1, TP.HCM',
    shortAddress: '45 Lê Thánh Tôn, P. Bến Nghé',
    mapAddress: '45 Lê Thánh Tôn, P. Bến Nghé, Quận 1',
    hours: 'Thứ 2 – Chủ Nhật: 08:00 – 20:00',
    parkingNote: 'Có chỗ đậu xe hơi & xe máy miễn phí ngay trước sảnh.',
    parkingShort: 'Đậu xe miễn phí',
    street: 'Đ. Lê Thánh Tôn',
    landmark: 'Nhà hát Thành phố',
    pinTitle: 'AN NHA • Quận 1',
    transit: 'Cách Nhà hát TP 3 phút đi bộ • Đậu xe miễn phí',
    mapUrl: 'https://maps.google.com/?q=45+Le+Thanh+Ton+Quan+1+TPHCM',
    heroImageKey: 'clinic_q1',
    homeMapImageKey: 'map_q1_home',
    contactMapImageKey: 'map_q1_contact',
  },
  {
    id: 'bh',
    name: 'Cơ sở 2 — Biên Hòa, Đồng Nai',
    shortLabel: 'Biên Hòa',
    badge: null,
    address: '186 Võ Thị Sáu, P. Thống Nhất, TP. Biên Hòa, Đồng Nai',
    shortAddress: '186 Võ Thị Sáu, P. Thống Nhất',
    mapAddress: '186 Võ Thị Sáu, P. Thống Nhất, Biên Hòa',
    hours: 'Thứ 2 – Chủ Nhật: 08:00 – 20:00',
    parkingNote: 'Bãi giữ xe rộng rãi, thuận tiện di chuyển từ khu vực lân cận.',
    parkingShort: 'Mặt tiền đường lớn',
    street: 'Đ. Võ Thị Sáu',
    landmark: 'Công viên Biên Hùng',
    pinTitle: 'AN NHA • Biên Hòa',
    transit: 'Mặt tiền đường lớn • Bãi giữ xe hơi rộng rãi',
    mapUrl: 'https://maps.google.com/?q=186+Vo+Thi+Sau+Bien+Hoa+Dong+Nai',
    heroImageKey: 'clinic_bh',
    homeMapImageKey: 'map_bh_home',
    contactMapImageKey: 'map_bh_contact',
  },
];
