'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Building2,
  Calculator,
  ChevronRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Microscope,
  Phone,
  QrCode,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { BookingForm } from './BookingForm';
import { FadeImage } from './FadeImage';
import { PageTransition } from './PageTransition';
import { HOME_CASES } from '@/data/cases';
import { CLINIC_CONTACT, CLINICS } from '@/data/clinics';
import { getMediaAlt, getMediaSrc } from '@/data/media';
import {
  DIAGNOSTICS,
  FEATURED_HOME_PACKAGES,
  SERVICES_MASTER_DETAIL,
} from '@/data/services';
import { HOME_DOCTORS } from '@/data/team';
import { cn } from '@/lib/utils';

export function HomePageClient() {
  // 1. Hero Slider
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  useEffect(() => {
    if (heroPaused) return;
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % CLINICS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [heroPaused]);

  const activeClinic = CLINICS[heroIdx] ?? CLINICS[0];

  // 2. Quick 30-Second Needs Diagnostic Bar
  const [diagKey, setDiagKey] = useState(DIAGNOSTICS[0].key);
  const activeDiag = DIAGNOSTICS.find((d) => d.key === diagKey) ?? DIAGNOSTICS[0];

  // 3. Booking preselected service sync from diagnostic bar
  const [bookingService, setBookingService] = useState<string | null>(null);

  // 4. Interactive Services Split-View
  const [activeServiceId, setActiveServiceId] = useState(SERVICES_MASTER_DETAIL[0].id);
  const activeService =
    SERVICES_MASTER_DETAIL.find((s) => s.id === activeServiceId) ?? SERVICES_MASTER_DETAIL[0];

  // 5. Home Before/After Case Tabs
  const [caseIdx, setCaseIdx] = useState(0);
  const activeCase = HOME_CASES[caseIdx] ?? HOME_CASES[0];

  return (
    <PageTransition>
      {/* 1. Asymmetric Hero Section */}
      <section id="trang-chu" className="relative overflow-hidden bg-light-surface py-12 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-gutter-lg lg:grid-cols-12 lg:gap-12 lg:px-page-margin">
          {/* Left Column */}
          <div className="flex flex-col items-start gap-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-champagne-gold bg-surface-card px-4 py-1.5 text-light-primary">
              <BadgeCheck className="h-4 w-4 text-light-primary" aria-hidden="true" />
              <span className="font-label text-label-md">
                Chuẩn y khoa hiện đại • Bảo hành rõ ràng
              </span>
            </div>

            <h1 className="text-balance font-display text-display-lg-mobile text-light-on-surface lg:text-display-lg">
              Nụ cười tự nhiên, an tâm từ những chi tiết nhỏ nhất.
            </h1>

            <p className="max-w-xl text-pretty font-body text-body-lg text-light-on-surface-variant">
              Trải nghiệm điều trị nhẹ nhàng không đau với công nghệ chẩn đoán kỹ thuật số 3D iTero
              và phác đồ minh bạch ngay từ buổi thăm khám đầu tiên tại AN NHA.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#dat-lich"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary px-6 py-3 text-light-on-primary shadow-sm transition-colors duration-state-change hover:bg-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="font-label text-label-lg">Đặt lịch khám miễn phí</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/bang-gia"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-surface-card px-6 py-3 text-light-primary transition-colors duration-state-change hover:bg-surface-mint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="font-label text-label-lg">Xem bảng giá</span>
              </Link>
            </div>

            {/* 3 Compact Trust Metrics */}
            <div className="mt-4 grid w-full grid-cols-3 gap-4 border-t border-light-outline-variant pt-6">
              <div className="flex flex-col gap-1">
                <span className="font-headline text-headline-sm tabular-nums text-light-primary">
                  10+
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Năm kinh nghiệm
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-headline text-headline-sm tabular-nums text-light-primary">
                  5.000+
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Khách hàng
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-headline text-headline-sm tabular-nums text-light-primary">
                  100%
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Vô trùng 1 chiều
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Auto-Advancing 2-Branch Clinic Facade Slider + Floating Slogans */}
          <div className="relative lg:col-span-6">
            <div
              onMouseEnter={() => setHeroPaused(true)}
              onMouseLeave={() => setHeroPaused(false)}
              className="ambient-shadow-lg overflow-hidden rounded-xl border border-light-outline-variant bg-surface-card"
            >
              <div className="relative h-[320px] w-full overflow-hidden bg-surface-mint sm:h-[380px] lg:h-[440px]">
                {CLINICS.map((clinic, idx) => {
                  const isActive = idx === heroIdx;
                  return (
                    <motion.div
                      key={clinic.id}
                      initial={false}
                      animate={{
                        opacity: isActive ? 1 : 0,
                        scale: isActive ? 1 : 1.02,
                      }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      aria-hidden={!isActive}
                      className={cn(
                        'absolute inset-0 h-full w-full',
                        isActive ? 'z-[1]' : 'pointer-events-none z-0'
                      )}
                    >
                      <FadeImage
                        src={getMediaSrc(clinic.heroImageKey)}
                        alt={getMediaAlt(clinic.heroImageKey)}
                        fill
                        priority={idx === 0}
                        loading={idx === 0 ? undefined : 'eager'}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        wrapperClassName="h-full w-full"
                        className="object-cover"
                      />
                    </motion.div>
                  );
                })}

                {/* Floating Card 1: Clinical Standard Slogan */}
                <div className="ambient-shadow absolute left-3 top-3 z-10 flex items-center gap-2.5 rounded-lg border border-light-outline-variant bg-surface-card/95 px-3 py-2 backdrop-blur-sm sm:left-6 sm:top-6 sm:gap-3 sm:px-4 sm:py-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-champagne-gold-soft text-light-primary sm:h-10 sm:w-10">
                    <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-headline text-label-md text-light-on-surface sm:text-title-md">
                      Không gian chuẩn y khoa
                    </span>
                    <span className="font-body text-label-sm text-light-on-surface-variant sm:text-body-sm">
                      Riêng tư, thư giãn &amp; vô trùng
                    </span>
                  </div>
                </div>

                {/* Floating Card 2: Free 3D Consultation Slogan */}
                <div className="ambient-shadow absolute bottom-3 right-3 z-10 flex items-center gap-2.5 rounded-lg border border-champagne-gold bg-surface-card/95 px-3 py-2 backdrop-blur-sm sm:bottom-6 sm:right-6 sm:gap-3 sm:px-4 sm:py-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-mint text-light-secondary sm:h-10 sm:w-10">
                    <Microscope className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-headline text-label-md text-light-primary sm:text-title-md">
                      Thăm khám &amp; Chụp CT 3D
                    </span>
                    <span className="font-body text-label-sm text-light-on-surface-variant sm:text-body-sm">
                      Miễn phí tư vấn phác đồ 1:1
                    </span>
                  </div>
                </div>
              </div>

              {/* Branch Slide Switcher Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-light-outline-variant bg-surface-card px-4 py-3.5 sm:px-5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <Building2 className="h-4 w-4 shrink-0 text-light-primary" aria-hidden="true" />
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate font-headline text-label-lg text-light-on-surface">
                      {activeClinic.name}
                    </span>
                    <span className="truncate font-body text-body-sm text-light-on-surface-variant">
                      {activeClinic.shortAddress}
                    </span>
                  </div>
                </div>
                <div
                  className="flex items-center gap-1.5 rounded-full bg-surface-mint p-1"
                  role="tablist"
                  aria-label="Xem ảnh 2 cơ sở AN NHA"
                >
                  {CLINICS.map((c, idx) => {
                    const active = idx === heroIdx;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setHeroIdx(idx)}
                        className={cn(
                          'whitespace-nowrap rounded-full px-3 py-1 font-label text-label-sm transition-colors',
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
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick 30-Second Needs Diagnostic Bar */}
      <section
        aria-label="Chẩn đoán nhu cầu nhanh"
        className="border-y border-light-outline-variant bg-surface-mint py-10"
      >
        <div className="mx-auto max-w-7xl px-gutter-lg lg:px-page-margin">
          <div className="ambient-shadow flex flex-col gap-6 rounded-xl border border-light-outline-variant bg-surface-card p-6 lg:p-8">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-secondary">
                  Chẩn đoán nhu cầu nhanh trong 30 giây
                </span>
                <h2 className="text-balance font-headline text-headline-sm text-light-on-surface">
                  Bạn đang quan tâm đến vấn đề nào?
                </h2>
              </div>
              <div
                className="flex flex-wrap items-center gap-2.5"
                role="tablist"
                aria-label="Chọn nhu cầu nha khoa"
              >
                {DIAGNOSTICS.map((d) => {
                  const active = d.key === activeDiag.key;
                  return (
                    <button
                      key={d.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setDiagKey(d.key)}
                      className={cn(
                        'inline-flex items-center gap-2 rounded-full px-4 py-2 font-label text-label-md transition-colors duration-state-change',
                        active
                          ? 'bg-light-primary text-light-on-primary'
                          : 'border border-light-outline-variant bg-surface-card text-light-on-surface-variant hover:border-brand-teal hover:bg-surface-mint hover:text-light-on-surface'
                      )}
                    >
                      {d.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Preview Strip */}
            <div className="grid grid-cols-1 items-center gap-6 rounded-lg border border-light-outline-variant bg-surface-mint p-5 md:grid-cols-12">
              <div className="flex flex-col gap-4 md:col-span-9">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Giải pháp gợi ý từ bác sĩ AN NHA
                  </span>
                  <p className="line-clamp-2 font-headline text-title-lg leading-snug text-light-primary">
                    {activeDiag.treatment}
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-4 border-t border-light-outline-variant/70 pt-3.5 sm:grid-cols-2">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Thời gian dự kiến
                    </span>
                    <p className="font-headline text-title-md tabular-nums text-light-on-surface">
                      {activeDiag.duration}
                    </p>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Chi phí tham khảo
                    </span>
                    <p className="font-headline text-title-md tabular-nums text-light-secondary">
                      {activeDiag.price}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex md:col-span-3 md:justify-end">
                <a
                  href="#dat-lich"
                  onClick={() => setBookingService(activeDiag.bookingService)}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-light-secondary px-5 py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-primary"
                >
                  <span>Tư vấn gói này</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Services Split-View (Master-Detail Section) */}
      <section id="dich-vu" className="bg-light-surface py-section-md lg:py-section-lg">
        <div className="mx-auto max-w-7xl px-gutter-lg lg:px-page-margin">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg">
              Dịch vụ chuyên sâu
            </h2>
            <p className="mt-3 text-pretty font-body text-body-lg text-light-on-surface-variant">
              Chọn nhóm dịch vụ bên trái để xem chi tiết gói điều trị và chi phí dự kiến.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Vertical Tabs */}
            <div
              className="flex flex-col gap-3 lg:col-span-4"
              role="tablist"
              aria-label="Nhóm dịch vụ chuyên sâu"
            >
              {SERVICES_MASTER_DETAIL.map((svc) => {
                const active = svc.id === activeService.id;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveServiceId(svc.id)}
                    className={cn(
                      'flex items-center justify-between rounded-lg px-5 py-4 text-left transition-colors duration-state-change',
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'border border-light-outline-variant bg-surface-card text-light-on-surface hover:border-brand-teal hover:bg-surface-mint'
                    )}
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="font-headline text-title-md">{svc.tabTitle}</span>
                      <span
                        className={cn(
                          'font-body text-body-sm',
                          active ? 'text-light-on-primary/90' : 'text-light-on-surface-variant'
                        )}
                      >
                        {svc.tabSub}
                      </span>
                    </div>
                    <ChevronRight
                      className={cn(
                        'h-5 w-5 shrink-0',
                        active ? 'text-light-on-primary' : 'text-light-on-surface-variant'
                      )}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Column: Dynamic Detail Panel */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0.4, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0.4, y: -4 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="ambient-shadow flex flex-col gap-6 rounded-xl border border-light-outline-variant bg-surface-card p-6 lg:p-8"
                >
                  <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                    <div className="md:col-span-5">
                      <FadeImage
                        src={getMediaSrc(activeService.imageKey)}
                        alt={getMediaAlt(activeService.imageKey)}
                        fill
                        sizes="(max-width: 768px) 100vw, 28vw"
                        wrapperClassName="h-52 w-full rounded-lg"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col gap-3 md:col-span-7">
                      <span className="inline-flex w-fit items-center rounded-full border border-champagne-gold bg-champagne-gold-soft px-3 py-1 font-label text-label-sm text-light-primary">
                        {activeService.badge}
                      </span>
                      <h3 className="text-balance font-headline text-headline-sm text-light-on-surface">
                        {activeService.title}
                      </h3>
                      <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
                        {activeService.desc}
                      </p>
                    </div>
                  </div>

                  {/* Sub-packages */}
                  <div className="grid grid-cols-1 gap-4 border-t border-light-outline-variant pt-6 sm:grid-cols-2">
                    {activeService.packages.map((pkg) => (
                      <div
                        key={pkg.name}
                        className="flex flex-col justify-between gap-2 rounded-lg bg-surface-mint p-4"
                      >
                        <div className="flex flex-col gap-1">
                          <span className="font-headline text-title-md text-light-on-surface">
                            {pkg.name}
                          </span>
                          <span className="font-body text-body-sm text-light-on-surface-variant">
                            {pkg.meta}
                          </span>
                        </div>
                        <span className="font-headline text-title-lg tabular-nums text-light-primary">
                          {pkg.price}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      Đã bao gồm chụp phim X-quang Panorex &amp; tư vấn phác đồ 1:1
                    </span>
                    <Link
                      href={activeService.detailHref}
                      className="inline-flex items-center gap-2 rounded-full bg-light-secondary px-6 py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-primary"
                    >
                      <span>Xem chi tiết dịch vụ</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bento Grid — Technology & Sterilization Standards */}
      <section
        id="cong-nghe"
        className="border-y border-light-outline-variant bg-surface-mint py-section-md lg:py-section-lg"
      >
        <div className="mx-auto max-w-7xl px-gutter-lg lg:px-page-margin">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg">
              Công nghệ &amp; Vô trùng
            </h2>
            <p className="mt-3 text-pretty font-body text-body-lg text-light-on-surface-variant">
              Đầu tư đồng bộ thiết bị chẩn đoán kỹ thuật số và quy trình kiểm soát nhiễm khuẩn khép
              kín, mang lại sự nhẹ nhàng và an toàn tuyệt đối.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {/* Large Card: iTero Element 3D */}
            <article className="ambient-shadow flex flex-col justify-between overflow-hidden rounded-xl border border-light-outline-variant bg-surface-card md:col-span-7">
              <div className="flex flex-col gap-3 p-6 lg:p-8">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-champagne-gold bg-champagne-gold-soft px-3 py-1 font-label text-label-sm text-light-primary">
                  Chẩn đoán kỹ thuật số
                </span>
                <h3 className="text-balance font-headline text-headline-md text-light-on-surface">
                  Quét dấu răng 3D iTero Element
                </h3>
                <p className="max-w-xl text-pretty font-body text-body-md text-light-on-surface-variant">
                  Thay thế hoàn toàn lấy dấu cao su truyền thống gây khó chịu. Chỉ 60 giây quét
                  quang học cho hình ảnh 3D sắc nét và mô phỏng trước nụ cười sau điều trị.
                </p>
              </div>
              <div className="px-6 pb-6 lg:px-8 lg:pb-8">
                <FadeImage
                  src={getMediaSrc('tech_itero')}
                  alt={getMediaAlt('tech_itero')}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  wrapperClassName="h-64 w-full rounded-lg"
                  className="object-cover"
                />
              </div>
            </article>

            {/* Right Column Stack */}
            <div className="flex flex-col gap-6 md:col-span-5">
              {/* Medium Card: Sterilization */}
              <article className="ambient-shadow flex flex-col gap-4 rounded-xl border border-light-outline-variant bg-surface-card p-6">
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-balance font-headline text-title-lg text-light-on-surface">
                    Quy trình vô trùng 8 bước khép kín
                  </h3>
                  <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
                    Mỗi khách hàng sử dụng 01 bộ dụng cụ riêng biệt, hấp tiệt trùng Class B và đóng
                    gói niêm phong chỉ thị màu.
                  </p>
                </div>
                <FadeImage
                  src={getMediaSrc('tech_sterile')}
                  alt={getMediaAlt('tech_sterile')}
                  fill
                  sizes="(max-width: 768px) 100vw, 38vw"
                  wrapperClassName="h-44 w-full rounded-lg"
                  className="object-cover"
                />
              </article>

              {/* Two Smaller Cards */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <article className="ambient-shadow flex flex-col gap-3 rounded-xl border border-light-outline-variant bg-surface-card p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-mint text-light-primary">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-balance font-headline text-title-md text-light-on-surface">
                    Phòng điều trị riêng tư
                  </h3>
                  <p className="text-pretty font-body text-body-sm text-light-on-surface-variant">
                    Cách âm êm ái, ánh sáng dịu nhẹ và tinh dầu thảo mộc giúp giảm lo âu.
                  </p>
                </article>

                <article className="ambient-shadow flex flex-col gap-3 rounded-xl border border-light-outline-variant bg-surface-card p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-champagne-gold-soft text-light-primary">
                    <QrCode className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-balance font-headline text-title-md text-light-on-surface">
                    Bảo hành điện tử
                  </h3>
                  <p className="text-pretty font-body text-body-sm text-light-on-surface-variant">
                    Tra cứu mã phôi sứ, trụ Implant và lịch tái khám minh bạch theo số điện thoại.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Real Results — Before & After Comparison Section */}
      <section id="ket-qua" className="bg-light-surface py-section-md lg:py-section-lg">
        <div className="mx-auto max-w-7xl px-gutter-lg lg:px-page-margin">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg">
                Kết quả điều trị thực tế
              </h2>
              <p className="mt-3 text-pretty font-body text-body-lg text-light-on-surface-variant">
                Kéo thanh trượt để quan sát sự thay đổi trước và sau khi điều trị tại AN NHA.
              </p>
            </div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Chọn ca điều trị">
              {HOME_CASES.map((c, idx) => {
                const active = idx === caseIdx;
                return (
                  <button
                    key={c.tag}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCaseIdx(idx)}
                    className={cn(
                      'rounded-full px-4 py-2 font-label text-label-md transition-colors duration-state-change',
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'border border-light-outline-variant bg-surface-card text-light-on-surface-variant hover:border-brand-teal'
                    )}
                  >
                    {c.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ambient-shadow grid grid-cols-1 items-center gap-8 rounded-xl border border-light-outline-variant bg-surface-card p-6 lg:grid-cols-12 lg:p-8">
            <div className="lg:col-span-7">
              <BeforeAfterSlider
                beforeSrc={getMediaSrc(activeCase.beforeKey)}
                afterSrc={getMediaSrc(activeCase.afterKey)}
                beforeAlt={getMediaAlt(activeCase.beforeKey, 'Hình ảnh răng trước điều trị')}
                afterAlt={getMediaAlt(activeCase.afterKey, 'Hình ảnh nụ cười sau điều trị')}
                resetKey={caseIdx}
              />
            </div>

            <div className="flex flex-col gap-5 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-champagne-gold bg-champagne-gold-soft px-3 py-1 font-label text-label-sm text-light-primary">
                  {activeCase.tag}
                </span>
                <span className="rounded-full bg-surface-mint px-3 py-1 font-label text-label-sm tabular-nums text-light-on-surface">
                  {activeCase.duration}
                </span>
              </div>

              <h3 className="text-balance font-headline text-headline-sm text-light-on-surface">
                {activeCase.title}
              </h3>

              <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
                {activeCase.note}
              </p>

              <div className="flex items-center justify-between border-t border-light-outline-variant pt-4">
                <div className="flex flex-col">
                  <span className="font-headline text-title-md text-light-on-surface">
                    {activeCase.patient}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {activeCase.doctor}
                  </span>
                </div>
                <Link
                  href="/bac-si#thu-vien-case"
                  className="shrink-0 whitespace-nowrap font-label text-label-lg text-light-secondary transition-colors duration-state-change hover:text-light-primary"
                >
                  Xem thư viện ca →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Specialist Doctors Section */}
      <section
        id="bac-si"
        className="border-y border-light-outline-variant bg-surface-mint py-section-md lg:py-section-lg"
      >
        <div className="mx-auto max-w-7xl px-gutter-lg lg:px-page-margin">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg">
                Đội ngũ Bác sĩ chuyên khoa
              </h2>
              <p className="mt-3 text-pretty font-body text-body-lg text-light-on-surface-variant">
                100% bác sĩ tốt nghiệp chính quy Răng Hàm Mặt, có chứng chỉ hành nghề chuyên sâu và
                trực tiếp điều trị xuyên suốt lộ trình.
              </p>
            </div>
            <Link
              href="/bac-si#doi-ngu-bac-si"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3 font-label text-label-lg text-light-on-primary shadow-sm transition-colors duration-state-change hover:bg-light-secondary"
            >
              <span>Xem đội ngũ bác sĩ</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-4">
            {HOME_DOCTORS.map((doc) => (
              <article
                key={doc.id}
                className="ambient-shadow group flex h-full flex-col overflow-hidden rounded-xl border border-light-outline-variant bg-surface-card transition-colors hover:border-light-primary"
              >
                <Link href={doc.href} className="block overflow-hidden bg-light-surface">
                  <FadeImage
                    src={getMediaSrc(doc.imageKey)}
                    alt={getMediaAlt(doc.imageKey, doc.name)}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    wrapperClassName="h-72 w-full"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <span className="font-label text-label-sm text-light-secondary">{doc.meta}</span>
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    <Link href={doc.href} className="transition-colors hover:text-light-primary">
                      {doc.name}
                    </Link>
                  </h3>
                  <p className="text-pretty font-body text-body-sm text-light-on-surface-variant">
                    {doc.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Featured Packages & Link to Full Pricing Page */}
      <section id="bang-gia" className="bg-light-surface py-section-md lg:py-section-lg">
        <div className="mx-auto max-w-7xl px-gutter-lg lg:px-page-margin">
          <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-champagne-gold bg-champagne-gold-soft px-3.5 py-1 font-label text-label-sm text-light-primary">
                <Banknote className="h-4 w-4" aria-hidden="true" />
                <span>Niêm yết minh bạch • Không phát sinh</span>
              </span>
              <h2 className="mt-3 text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg">
                Gói điều trị nổi bật &amp; Chi phí tham khảo
              </h2>
              <p className="mt-2 text-pretty font-body text-body-lg text-light-on-surface-variant">
                Mọi phác đồ đều được báo giá trọn gói trước khi thực hiện. Xem bảng giá chi tiết
                từng hạng mục và công cụ ước tính trả góp tại trang Bảng giá.
              </p>
            </div>

            <Link
              href="/bang-gia#bang-gia-chi-tiet"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3 font-label text-label-lg text-light-on-primary shadow-sm transition-colors duration-state-change hover:bg-light-secondary"
            >
              <span>Xem toàn bộ bảng giá</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {FEATURED_HOME_PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className="ambient-shadow flex h-full flex-col justify-between rounded-xl border border-light-outline-variant bg-surface-card p-6 transition-colors hover:border-light-primary"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-surface-mint px-3 py-1 font-label text-label-sm text-light-primary">
                      {pkg.category}
                    </span>
                    <span className="rounded-full border border-champagne-gold bg-champagne-gold-soft px-2.5 py-0.5 font-label text-label-sm text-light-primary">
                      {pkg.badge}
                    </span>
                  </div>
                  <h3 className="mt-1 font-headline text-title-lg text-light-on-surface">
                    {pkg.title}
                  </h3>
                  <p className="font-headline text-headline-sm tabular-nums text-light-primary">
                    {pkg.price}
                  </p>
                  <p className="text-pretty font-body text-body-sm text-light-on-surface-variant">
                    {pkg.desc}
                  </p>
                </div>
                <div className="mt-6 border-t border-light-outline-variant pt-4">
                  <Link
                    href={pkg.href}
                    className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary transition-colors hover:text-light-secondary"
                  >
                    <span>Xem chi tiết &amp; tính trả góp</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-light-outline-variant bg-surface-mint px-6 py-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-light-outline-variant bg-surface-card text-light-primary">
                <Calculator className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="font-body text-body-md text-light-on-surface">
                Cần xem đầy đủ hơn 20 hạng mục dịch vụ tổng quát, niềng răng, răng sứ và ước tính
                trả góp hàng tháng?
              </p>
            </div>
            <Link
              href="/bang-gia"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-label text-label-lg text-light-primary transition-colors hover:text-light-secondary"
            >
              <span>Mở trang Bảng giá đầy đủ</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Booking & Consultation Section */}
      <section
        id="dat-lich"
        className="border-t border-light-outline-variant bg-surface-mint py-section-md lg:py-section-lg"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-gutter-lg lg:grid-cols-12 lg:px-page-margin">
          {/* Left: 3-Step Appointment Booking Form */}
          <div className="ambient-shadow rounded-xl border border-light-outline-variant bg-surface-card p-6 lg:col-span-7 lg:p-8">
            <BookingForm
              formId="booking-form"
              headingTag="h3"
              showTitle
              preselectedService={bookingService}
            />
          </div>

          {/* Right: Clinic Info (2 Branches), Hours, Hotline & Mini Maps */}
          <div
            id="lien-he"
            className="ambient-shadow flex flex-col justify-between gap-5 rounded-xl bg-light-primary p-6 text-light-on-primary lg:col-span-5 lg:p-8"
          >
            <div className="flex flex-1 flex-col gap-5">
              <div>
                <span className="font-label text-label-sm text-champagne-gold-soft">
                  Hệ thống 2 cơ sở AN NHA
                </span>
                <h3 className="mt-1 font-headline text-headline-md">Thông tin liên hệ</h3>
              </div>

              <div className="flex flex-col gap-3.5 border-t border-light-on-primary/15 pt-5">
                {CLINICS.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-start gap-3 rounded-lg bg-light-on-primary/10 p-4"
                  >
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-champagne-gold"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-headline text-title-md">{c.name}</p>
                        {c.badge && (
                          <span className="rounded-full bg-champagne-gold-soft px-2 py-0.5 font-label text-label-sm text-light-primary">
                            {c.badge}
                          </span>
                        )}
                      </div>
                      <p className="font-body text-body-sm opacity-90">{c.address}</p>
                      <p className="font-body text-body-sm opacity-80">{c.parkingNote}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Hours, Hotline & Email */}
              <div className="grid grid-cols-1 gap-3.5 border-t border-light-on-primary/15 pt-4 sm:grid-cols-2 lg:grid-cols-1">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-champagne-gold" aria-hidden="true" />
                  <div>
                    <p className="font-headline text-title-md">Giờ làm việc toàn hệ thống</p>
                    <p className="font-body text-body-sm tabular-nums opacity-90">
                      {CLINIC_CONTACT.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-champagne-gold"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-headline text-title-md">Hotline đặt lịch &amp; CSKH</p>
                      <p className="font-body text-body-md font-semibold tabular-nums">
                        {CLINIC_CONTACT.hotlineDisplay}
                      </p>
                    </div>
                  </div>
                  <a
                    href={CLINIC_CONTACT.hotlineTel}
                    className="shrink-0 rounded-full border border-light-on-primary/30 bg-light-on-primary/10 px-3.5 py-1.5 font-label text-label-sm text-light-on-primary transition-colors duration-state-change hover:bg-light-on-primary/20"
                  >
                    Gọi ngay
                  </a>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-champagne-gold" aria-hidden="true" />
                  <div>
                    <p className="font-headline text-title-md">Email hỗ trợ hồ sơ</p>
                    <p className="font-body text-body-sm opacity-90">{CLINIC_CONTACT.email}</p>
                  </div>
                </div>
              </div>

              {/* 2-Column Branch Mini Maps */}
              <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
                {CLINICS.map((c) => (
                  <div
                    key={c.id}
                    className="relative h-full min-h-[11rem] overflow-hidden rounded-lg border border-light-on-primary/20 bg-surface-mint"
                  >
                    <FadeImage
                      src={getMediaSrc(c.homeMapImageKey)}
                      alt={getMediaAlt(c.homeMapImageKey)}
                      fill
                      sizes="(max-width: 640px) 100vw, 22vw"
                      wrapperClassName="h-full w-full min-h-[11rem]"
                      className="object-cover object-center"
                    />
                    <div className="pointer-events-none absolute left-2.5 top-2.5 flex items-center gap-1 rounded-full border border-champagne-gold bg-light-primary px-2.5 py-1 text-light-on-primary shadow-sm">
                      <MapPin
                        className="h-3.5 w-3.5 fill-champagne-gold-soft text-champagne-gold-soft"
                        aria-hidden="true"
                      />
                      <span className="whitespace-nowrap font-headline text-label-sm">
                        {c.pinTitle}
                      </span>
                    </div>
                    <a
                      href={c.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-light-primary px-2.5 py-1 font-label text-label-sm text-light-on-primary shadow-sm transition-colors duration-state-change hover:bg-light-secondary"
                    >
                      <span>Link map</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-lg bg-light-on-primary/10 p-4">
              <div className="flex flex-col">
                <span className="font-headline text-title-md">Zalo Official AN NHA</span>
                <span className="font-body text-body-sm opacity-90">
                  Gửi ảnh phim chụp để bác sĩ xem trước
                </span>
              </div>
              <Link
                href="/lien-he#ho-tro-khan"
                className="shrink-0 rounded-full border border-champagne-gold bg-champagne-gold-soft px-4 py-2 font-label text-label-md text-light-on-surface transition-colors duration-state-change hover:bg-surface-card"
              >
                Nhắn Zalo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
