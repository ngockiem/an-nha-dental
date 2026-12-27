import type { Metadata } from 'next';
import { Suspense } from 'react';
import { DoctorsCasesClient } from '@/components/DoctorsCasesClient';

export const metadata: Metadata = {
  title: 'AN NHA — Đội ngũ Bác sĩ & Kết quả Thực tế',
  description:
    'Đội ngũ Bác sĩ Răng Hàm Mặt chính quy, điều dưỡng tận tâm và thư viện ca điều trị Trước – Sau thực tế tại Nha khoa AN NHA.',
  openGraph: {
    title: 'AN NHA — Đội ngũ Bác sĩ & Kết quả Thực tế',
    description:
      '100% bác sĩ tốt nghiệp chính quy Đại học Y Dược, đồng hành cùng hơn 2.400+ ca lâm sàng thành công tại Quận 1 và Biên Hòa.',
    type: 'website',
  },
};

export default function DoctorsCasesPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-light-surface" />}>
      <DoctorsCasesClient />
    </Suspense>
  );
}
