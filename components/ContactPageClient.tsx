'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Box,
  CalendarCheck,
  Clock,
  ExternalLink,
  FileHeart,
  Map as MapIcon,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
  Scan,
} from 'lucide-react';
import { BookingForm } from './BookingForm';
import { FadeImage } from './FadeImage';
import { PageTransition } from './PageTransition';
import { CLINIC_CONTACT, CLINICS } from '@/data/clinics';
import { getMediaAlt, getMediaSrc } from '@/data/media';
import { cn } from '@/lib/utils';

export function ContactPageClient() {
  const searchParams = useSearchParams();
  const requestedService = searchParams.get('service');

  const [mapBranchId, setMapBranchId] = useState<'q1' | 'bh'>('q1');
  const activeBranch = CLINICS.find((c) => c.id === mapBranchId) ?? CLINICS[0];

  return (
    <PageTransition>
      {/* 1. Clean Page Header with Right Value Summary */}
      <section className="border-b border-light-outline-variant bg-surface-mint py-10 lg:py-12">
        <div className="mx-auto max-w-7xl px-gutter-lg lg:px-page-margin">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 font-body text-body-sm text-light-on-surface-variant"
          >
            <Link href="/" className="transition-colors duration-state-change hover:text-light-primary">
              Trang chủ
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-light-primary">Đặt lịch &amp; Liên hệ</span>
          </nav>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="flex flex-col gap-3 lg:col-span-7">
              <h1 className="text-balance font-display text-display-lg-mobile text-light-on-surface lg:text-headline-lg">
                Đặt lịch Hẹn Nhanh — Không Chờ Đợi
              </h1>
              <p className="max-w-2xl text-pretty font-body text-body-lg text-light-on-surface-variant">
                Đặt lịch trước giúp bạn được ưu tiên khung giờ khám riêng với bác sĩ chuyên khoa và
                miễn phí chụp phim CT 3D lần đầu.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-5">
              <div className="flex flex-col gap-2 rounded-xl border border-light-outline-variant bg-surface-card p-4 shadow-sm">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-champagne-gold-soft text-light-primary">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="font-headline text-label-lg leading-snug text-light-on-surface">
                  Xác nhận 15 phút
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Liên hệ qua Zalo hoặc điện thoại
                </p>
              </div>

              <div className="flex flex-col gap-2 rounded-xl border border-light-outline-variant bg-surface-card p-4 shadow-sm">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-champagne-gold-soft text-light-primary">
                  <Box className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="font-headline text-label-lg leading-snug text-light-on-surface">
                  Miễn phí CT 3D
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Chụp phim &amp; tư vấn bác sĩ 1:1
                </p>
              </div>

              <div className="flex flex-col gap-2 rounded-xl border border-light-outline-variant bg-surface-card p-4 shadow-sm">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-champagne-gold-soft text-light-primary">
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="font-headline text-label-lg leading-snug text-light-on-surface">
                  Đổi lịch miễn phí
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Linh hoạt dời hẹn trước 2 tiếng
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Two-Column Interactive Booking Workspace */}
      <section className="bg-light-surface py-section-md lg:py-section-lg">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-gutter-lg lg:grid-cols-12 lg:px-page-margin">
          {/* Left Column: Main Booking Card */}
          <div
            id="form-dat-lich"
            className="ambient-shadow scroll-mt-24 rounded-xl border border-light-outline-variant bg-surface-card p-6 lg:col-span-7 lg:p-8"
          >
            <BookingForm
              formId="full-booking-form"
              headingTag="h2"
              preselectedService={requestedService}
            />
          </div>

          {/* Right Column: Quick Contact & Clinic Info */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Urgent Support Card */}
            <div
              id="ho-tro-khan"
              className="ambient-shadow flex scroll-mt-24 flex-col gap-5 rounded-xl bg-light-primary p-6 text-light-on-primary"
            >
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm text-champagne-gold-soft">
                  Hỗ trợ nhanh 24/7
                </span>
                <h2 className="text-balance font-headline text-headline-sm">
                  Cần tư vấn gấp hoặc gửi ảnh răng để bác sĩ xem trước?
                </h2>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="#form-dat-lich"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-champagne-gold bg-champagne-gold-soft px-4 py-2.5 font-label text-label-md text-light-on-surface transition-colors duration-state-change hover:bg-surface-card"
                >
                  <MessageCircle className="h-4 w-4 text-light-primary" aria-hidden="true" />
                  <span>Chat Zalo ngay</span>
                </a>
                <a
                  href={CLINIC_CONTACT.hotlineTel}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-light-on-primary/30 bg-light-on-primary/10 px-4 py-2.5 font-label text-label-md tabular-nums text-light-on-primary transition-colors duration-state-change hover:bg-light-on-primary/20"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{CLINIC_CONTACT.hotlineDisplay}</span>
                </a>
              </div>
            </div>

            {/* Clinic Locations Card */}
            <div
              id="co-so"
              className="ambient-shadow flex scroll-mt-24 flex-col gap-5 rounded-xl border border-light-outline-variant bg-surface-card p-6"
            >
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Hệ thống Phòng khám AN NHA
              </h2>
              <div className="flex flex-col gap-4">
                {CLINICS.map((c) => (
                  <div key={c.id} className="flex flex-col gap-2 rounded-lg bg-surface-mint p-4">
                    <div className="flex flex-col-reverse items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2 lg:flex-col-reverse lg:items-start xl:flex-row xl:items-center xl:justify-between">
                      <h3 className="font-headline text-title-md text-light-primary">{c.name}</h3>
                      {c.badge && (
                        <span className="shrink-0 whitespace-nowrap rounded-full bg-surface-card px-2.5 py-0.5 font-label text-label-sm text-light-secondary">
                          {c.badge}
                        </span>
                      )}
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface">{c.address}</p>
                    <p className="font-body text-body-sm tabular-nums text-light-on-surface-variant">
                      {c.hours}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {c.parkingNote}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Map & Directions Card */}
            <div className="ambient-shadow overflow-hidden rounded-xl border border-light-outline-variant bg-surface-card">
              <div className="flex flex-col items-start gap-3 border-b border-light-outline-variant bg-surface-card px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-start xl:flex-row xl:items-center xl:justify-between">
                <div className="flex items-center gap-2">
                  <MapIcon className="h-4 w-4 text-light-primary" aria-hidden="true" />
                  <span className="whitespace-nowrap font-headline text-label-lg text-light-on-surface">
                    Bản đồ chỉ đường
                  </span>
                </div>
                <div
                  className="grid w-full grid-cols-2 items-center gap-1.5 rounded-full bg-surface-mint p-1 sm:flex sm:w-auto lg:grid lg:w-full xl:flex xl:w-auto"
                  role="tablist"
                  aria-label="Chọn chi nhánh trên bản đồ"
                >
                  {CLINICS.map((c) => {
                    const active = c.id === mapBranchId;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setMapBranchId(c.id)}
                        className={cn(
                          'whitespace-nowrap rounded-full px-3 py-1 text-center font-label text-label-sm transition-colors duration-state-change',
                          active
                            ? 'bg-light-primary text-light-on-primary'
                            : 'text-light-on-surface-variant hover:text-light-primary'
                        )}
                      >
                        {c.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2D Cartographic Map Canvas */}
              <div className="relative h-64 overflow-hidden bg-surface-mint">
                <FadeImage
                  src={getMediaSrc(activeBranch.contactMapImageKey)}
                  alt={getMediaAlt(activeBranch.contactMapImageKey)}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  wrapperClassName="h-full w-full"
                  className="object-cover object-center"
                />

                <span className="pointer-events-none absolute left-4 top-24 rounded bg-surface-card/95 px-2.5 py-1 font-label text-label-sm text-light-on-surface-variant shadow-sm">
                  {activeBranch.street}
                </span>
                <span className="pointer-events-none absolute bottom-4 right-4 rounded bg-surface-card/95 px-2.5 py-1 font-label text-label-sm text-light-primary shadow-sm">
                  {activeBranch.landmark}
                </span>

                <div className="absolute left-1/2 top-8 flex -translate-x-1/2 flex-col items-center">
                  <div className="flex items-center gap-2 rounded-full border border-champagne-gold bg-light-primary px-3.5 py-1.5 text-light-on-primary shadow-md">
                    <MapPin
                      className="h-4 w-4 fill-champagne-gold-soft text-champagne-gold-soft"
                      aria-hidden="true"
                    />
                    <span className="whitespace-nowrap font-headline text-label-md">
                      {activeBranch.pinTitle}
                    </span>
                  </div>
                  <div className="h-3 w-0.5 bg-light-primary" />
                  <div className="h-2.5 w-2.5 rounded-full border-2 border-surface-card bg-brand-teal shadow" />
                </div>
              </div>

              {/* Directions Footer */}
              <div className="flex flex-col gap-3 border-t border-light-outline-variant px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-headline text-label-md text-light-on-surface">
                    {activeBranch.mapAddress}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {activeBranch.transit}
                  </span>
                </div>
                <a
                  href={activeBranch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-light-secondary px-4 py-2 font-label text-label-sm text-light-on-primary transition-colors duration-state-change hover:bg-light-primary"
                >
                  <span>Mở Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Pre-Visit Preparation Tips */}
      <section className="border-t border-light-outline-variant bg-surface-mint py-12">
        <div className="mx-auto max-w-7xl px-gutter-lg lg:px-page-margin">
          <h2 className="mb-6 font-headline text-headline-sm text-light-on-surface">
            Lưu ý nhỏ trước khi đến khám
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <article className="flex items-start gap-4 rounded-xl border border-light-outline-variant bg-surface-card p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-mint text-light-primary">
                <Scan className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-headline text-title-md text-light-on-surface">
                  Đem theo phim chụp cũ nếu có
                </h3>
                <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">
                  Giúp bác sĩ đối chiếu tiến trình răng và hạn chế phải chụp lại không cần thiết.
                </p>
              </div>
            </article>

            <article className="flex items-start gap-4 rounded-xl border border-light-outline-variant bg-surface-card p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-champagne-gold-soft text-light-primary">
                <FileHeart className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-headline text-title-md text-light-on-surface">
                  Thông báo tiền sử dị ứng / bệnh nền
                </h3>
                <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">
                  Chia sẻ với bác sĩ nếu bạn có dị ứng thuốc tê hoặc đang điều trị bệnh lý nội khoa.
                </p>
              </div>
            </article>

            <article className="flex items-start gap-4 rounded-xl border border-light-outline-variant bg-surface-card p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-mint text-light-primary">
                <RefreshCw className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-headline text-title-md text-light-on-surface">
                  Đổi lịch miễn phí trước 2 tiếng
                </h3>
                <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">
                  Linh hoạt dời lịch hẹn qua Zalo hoặc Hotline mà không phát sinh bất kỳ khoản phí
                  nào.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
