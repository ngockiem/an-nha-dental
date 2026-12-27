import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ContactPageClient } from '@/components/ContactPageClient';

export const metadata: Metadata = {
  title: 'AN NHA — Đặt lịch Khám & Liên hệ',
  description:
    'Đặt lịch khám trực tuyến tại Nha khoa AN NHA — Cơ sở Quận 1 TP.HCM & Cơ sở Biên Hòa Đồng Nai. Xác nhận lịch trong 15 phút, miễn phí CT 3D.',
  openGraph: {
    title: 'AN NHA — Đặt lịch Khám & Liên hệ',
    description:
      'Chọn dịch vụ, cơ sở, khung giờ ưu tiên và xem bản đồ chỉ đường 2D chi tiết đến phòng khám Nha khoa AN NHA.',
    type: 'website',
  },
};

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-light-surface" />}>
      <ContactPageClient />
    </Suspense>
  );
}
