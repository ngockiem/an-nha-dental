import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PricingPageClient } from '@/components/PricingPageClient';

export const metadata: Metadata = {
  title: 'AN NHA — Dịch vụ & Bảng giá Toàn diện',
  description:
    'Bảng giá niêm yết minh bạch tại Nha khoa AN NHA: Niềng răng, Răng sứ E.max, Implant Straumann và Nha khoa tổng quát kèm máy tính trả góp 0%.',
  openGraph: {
    title: 'AN NHA — Dịch vụ & Bảng giá Toàn diện',
    description:
      'Cam kết không phát sinh chi phí ngoài phác đồ. Hỗ trợ trả góp từ 0% lãi suất và bảo lãnh viện phí trực tiếp.',
    type: 'website',
  },
};

export default function PricingPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-light-surface" />}>
      <PricingPageClient />
    </Suspense>
  );
}
