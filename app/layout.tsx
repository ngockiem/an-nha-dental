import type { Metadata } from 'next';
import { Be_Vietnam_Pro, Plus_Jakarta_Sans } from 'next/font/google';
import { DemoNotice } from '@/components/DemoNotice';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { SmoothScroll } from '@/components/SmoothScroll';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin', 'vietnamese'],
  weight: ['500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-be-vietnam',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://an-nha.nklamweb.com'),
  title: {
    default: 'AN NHA — Nha khoa An Nha • Chăm sóc nụ cười hiện đại',
    template: '%s',
  },
  description:
    'Hệ thống Nha khoa An Nha — Chăm sóc nụ cười hiện đại, chuẩn y khoa, minh bạch chi phí và đặt lịch trực tuyến tại Quận 1 và Biên Hòa.',
  openGraph: {
    title: 'AN NHA — Nha khoa An Nha • Chăm sóc nụ cười hiện đại',
    description:
      'Trải nghiệm điều trị nhẹ nhàng không đau với công nghệ chẩn đoán kỹ thuật số 3D iTero và phác đồ minh bạch ngay từ buổi thăm khám đầu tiên tại AN NHA.',
    type: 'website',
    locale: 'vi_VN',
    siteName: 'AN NHA Dental Studio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AN NHA — Nha khoa An Nha • Chăm sóc nụ cười hiện đại',
    description:
      'Hệ thống Nha khoa An Nha — Chăm sóc nụ cười hiện đại, chuẩn y khoa, minh bạch chi phí và đặt lịch trực tuyến tại Quận 1 và Biên Hòa.',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [{ url: '/apple-touch-icon.png', type: 'image/png', sizes: '180x180' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${plusJakartaSans.variable} ${beVietnamPro.variable}`}
    >
      <body className="overflow-x-clip bg-light-surface font-body text-light-on-surface antialiased selection:bg-light-primary-container selection:text-light-on-surface">
        <SmoothScroll />
        <div className="flex min-h-screen flex-col">
          <DemoNotice />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
