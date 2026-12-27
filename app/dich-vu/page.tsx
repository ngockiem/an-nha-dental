import type { Metadata } from 'next';
import { ServiceDetailClient } from '@/components/ServiceDetailClient';

export const metadata: Metadata = {
  title: 'AN NHA — Niềng răng trong suốt chuẩn y khoa',
  description:
    'Niềng răng trong suốt Invisalign chuẩn y khoa tại AN NHA: xem trước nụ cười 3D iTero sau 15 phút, quy trình 5 bước minh bạch và trả góp 0%.',
  openGraph: {
    title: 'AN NHA — Niềng răng trong suốt chuẩn y khoa',
    description:
      'Khay niềng cá nhân hóa ôm sát thân răng, gần như vô hình khi giao tiếp cùng phác đồ 3D ClinCheck từ bác sĩ chuyên khoa.',
    type: 'website',
  },
};

export default function ServiceDetailPage() {
  return <ServiceDetailClient />;
}
