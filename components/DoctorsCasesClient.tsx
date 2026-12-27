'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Award,
  ClipboardCheck,
  Heart,
  MapPin,
  ScanLine,
  ShieldCheck,
} from 'lucide-react';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { FadeImage } from './FadeImage';
import { PageTransition } from './PageTransition';
import { GALLERY_CASES } from '@/data/cases';
import { getMediaAlt, getMediaSrc } from '@/data/media';
import { LEAD_DOCTOR, NURSES, SPECIALIST_DOCTORS } from '@/data/team';
import { cn } from '@/lib/utils';

const CASE_FILTERS = [
  { id: 'all', label: 'Tất cả ca điều trị' },
  { id: 'nieng-rang', label: 'Niềng răng' },
  { id: 'rang-su', label: 'Răng sứ thẩm mỹ' },
  { id: 'implant', label: 'Trồng răng Implant' },
] as const;

export function DoctorsCasesClient() {
  const searchParams = useSearchParams();
  const initialCatParam = searchParams.get('cat');

  const [caseCat, setCaseCat] = useState<string>('all');

  useEffect(() => {
    if (
      initialCatParam &&
      ['nieng-rang', 'rang-su', 'implant'].includes(initialCatParam)
    ) {
      setCaseCat(initialCatParam);
    }
  }, [initialCatParam]);

  const visibleCases = useMemo(() => {
    if (caseCat === 'all') return GALLERY_CASES;
    return GALLERY_CASES.filter((c) => c.category === caseCat);
  }, [caseCat]);

  return (
    <PageTransition>
      {/* 1. Editorial Split Page Header */}
      <section className="border-b border-light-outline-variant bg-surface-mint py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-gutter-lg lg:px-page-margin">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-2 font-body text-body-sm text-light-on-surface-variant"
          >
            <Link href="/" className="transition-colors duration-state-change hover:text-light-primary">
              Trang chủ
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-light-primary">Bác sĩ &amp; Kết quả Thực tế</span>
          </nav>

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-3 lg:col-span-7">
              <h1 className="text-balance font-display text-display-lg-mobile text-light-on-surface lg:text-headline-lg">
                Đội ngũ Chuyên môn &amp; Hành trình Thay đổi Nụ cười
              </h1>
              <p className="text-pretty font-body text-body-lg text-light-on-surface-variant">
                100% bác sĩ tốt nghiệp chính quy Đại học Y Dược, đồng hành cùng đội ngũ điều dưỡng
                tận tâm tại cả 2 cơ sở Quận 1 và Biên Hòa.
              </p>
            </div>

            {/* 3 Compact Clinical Proof Stats */}
            <div className="ambient-shadow grid grid-cols-3 gap-4 rounded-xl border border-light-outline-variant bg-surface-card p-5 lg:col-span-5">
              <div className="flex flex-col gap-1">
                <span className="font-headline text-headline-sm tabular-nums text-light-primary">
                  2.400+
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Ca lâm sàng
                </span>
              </div>
              <div className="flex flex-col gap-1 border-x border-light-outline-variant px-3">
                <span className="font-headline text-headline-sm tabular-nums text-light-primary">
                  100%
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Chuyên môn chuẩn
                </span>
              </div>
              <div className="flex flex-col gap-1 pl-1">
                <span className="font-headline text-headline-sm tabular-nums text-light-secondary">
                  4.9/5 ★
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Hài lòng
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Lead Doctor Feature Card + Specialist Grid + Nursing Team */}
      <section id="doi-ngu-bac-si" className="scroll-mt-24 bg-light-surface py-section-md lg:py-section-lg">
        <div className="mx-auto max-w-7xl px-gutter-lg lg:px-page-margin">
          {/* Featured Lead Doctor in Dark Teal Editorial Card */}
          <article
            id={LEAD_DOCTOR.id}
            className="ambient-shadow-lg grid scroll-mt-28 grid-cols-1 items-center gap-8 rounded-xl bg-light-primary p-6 text-light-on-primary lg:grid-cols-12 lg:p-8"
          >
            <div className="overflow-hidden rounded-xl border border-light-on-primary/15 bg-surface-card lg:col-span-4">
              <FadeImage
                src={getMediaSrc(LEAD_DOCTOR.imageKey)}
                alt={getMediaAlt(LEAD_DOCTOR.imageKey, LEAD_DOCTOR.name)}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 32vw"
                wrapperClassName="h-80 lg:h-[380px] w-full"
                className="object-cover object-top"
              />
            </div>
            <div className="flex flex-col items-start gap-5 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-champagne-gold bg-champagne-gold-soft px-3.5 py-1 font-label text-label-sm text-light-primary">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>{LEAD_DOCTOR.primaryBadge}</span>
                </span>
                <span className="inline-flex items-center rounded-full bg-light-on-primary/15 px-3.5 py-1 font-label text-label-sm tabular-nums text-light-on-primary">
                  {LEAD_DOCTOR.experienceBadge}
                </span>
              </div>

              <div>
                <span className="font-label text-label-sm text-champagne-gold-soft">
                  {LEAD_DOCTOR.role}
                </span>
                <h2 className="mt-1 text-balance font-headline text-headline-md text-light-on-primary">
                  {LEAD_DOCTOR.name}
                </h2>
                <p className="mt-2 max-w-2xl text-pretty font-body text-body-md opacity-90">
                  {LEAD_DOCTOR.bio}
                </p>
              </div>

              <div className="grid w-full grid-cols-1 gap-4 border-t border-light-on-primary/20 pt-5 sm:grid-cols-3">
                {LEAD_DOCTOR.credentials.map((cred) => (
                  <div key={cred.label} className="flex flex-col">
                    <span className="font-body text-body-sm opacity-80">{cred.label}</span>
                    <span className="font-headline text-title-md">{cred.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* 4-Column Grid of Specialist Doctors */}
          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SPECIALIST_DOCTORS.map((doc) => (
              <article
                key={doc.id}
                id={doc.id}
                className="ambient-shadow flex h-full scroll-mt-28 flex-col justify-between overflow-hidden rounded-xl border border-light-outline-variant bg-surface-card"
              >
                <div>
                  <FadeImage
                    src={getMediaSrc(doc.imageKey)}
                    alt={getMediaAlt(doc.imageKey, doc.name)}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    wrapperClassName="h-72 w-full"
                    className="object-cover object-top"
                  />
                  <div className="flex flex-col gap-2 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-surface-mint px-2.5 py-0.5 font-label text-label-sm text-light-primary">
                        {doc.specialty}
                      </span>
                      <span className="font-label text-label-sm tabular-nums text-light-secondary">
                        {doc.exp}
                      </span>
                    </div>
                    <h3 className="mt-1 font-headline text-title-md text-light-on-surface">
                      {doc.name}
                    </h3>
                    <p className="text-pretty font-body text-body-sm text-light-on-surface-variant">
                      {doc.desc}
                    </p>
                  </div>
                </div>
                <footer className="flex items-center gap-2 border-t border-light-outline-variant px-5 py-3.5 text-light-on-surface-variant">
                  <MapPin className="h-4 w-4 text-light-primary" aria-hidden="true" />
                  <span className="font-label text-label-md">{doc.branch}</span>
                </footer>
              </article>
            ))}
          </div>

          {/* Nursing & Dental Care Team */}
          <div className="mt-14 border-t border-light-outline-variant pt-12">
            <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-champagne-gold bg-champagne-gold-soft px-3.5 py-1 font-label text-label-sm text-light-primary">
                  <Heart className="h-4 w-4" aria-hidden="true" />
                  <span>Tận tâm từ những điều nhỏ nhất</span>
                </span>
                <h2 className="mt-3 text-balance font-headline text-headline-md text-light-on-surface">
                  Đội ngũ Điều dưỡng &amp; Trợ lý Nha khoa
                </h2>
                <p className="mt-2 text-pretty font-body text-body-md text-light-on-surface-variant">
                  Mỗi buổi điều trị nhẹ nhàng tại AN NHA luôn có sự đồng hành chu đáo của các bạn
                  điều dưỡng trẻ — từ khâu quét 3D, vô trùng dụng cụ đến hướng dẫn chăm sóc tại nhà.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {NURSES.map((nurse) => (
                <article
                  key={nurse.id}
                  className="ambient-shadow flex h-full flex-col justify-between overflow-hidden rounded-xl border border-light-outline-variant bg-surface-card"
                >
                  <div>
                    <FadeImage
                      src={getMediaSrc(nurse.imageKey)}
                      alt={getMediaAlt(nurse.imageKey, nurse.name)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      wrapperClassName="h-64 w-full"
                      className="object-cover object-top"
                    />
                    <div className="flex flex-col gap-1.5 p-5">
                      <span className="w-fit rounded-full bg-surface-mint px-2.5 py-0.5 font-label text-label-sm text-light-primary">
                        {nurse.role}
                      </span>
                      <h3 className="mt-1 font-headline text-title-md text-light-on-surface">
                        {nurse.name}
                      </h3>
                      <p className="text-pretty font-body text-body-sm text-light-on-surface-variant">
                        {nurse.desc}
                      </p>
                    </div>
                  </div>
                  <footer className="flex items-center gap-2 border-t border-light-outline-variant px-5 py-3 text-light-on-surface-variant">
                    <MapPin className="h-4 w-4 text-light-secondary" aria-hidden="true" />
                    <span className="font-label text-label-sm">{nurse.branch}</span>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Filterable Before & After Case Gallery */}
      <section
        id="thu-vien-case"
        className="scroll-mt-24 border-y border-light-outline-variant bg-surface-mint py-section-md lg:py-section-lg"
      >
        <div className="mx-auto max-w-7xl px-gutter-lg lg:px-page-margin">
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg">
                Thư viện Ca điều trị Thực tế
              </h2>
              <p className="mt-2 text-pretty font-body text-body-md text-light-on-surface-variant">
                Hình ảnh thực tế từng nhóm điều trị. Kéo đường ngăn cách hoặc bấm vào từng bên để
                xem chi tiết sự thay đổi trước và sau.
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Lọc ca điều trị thực tế"
            >
              {CASE_FILTERS.map((f) => {
                const active = caseCat === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCaseCat(f.id)}
                    className={cn(
                      'rounded-full px-4 py-2 font-label text-label-md transition-colors duration-state-change',
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'border border-light-outline-variant bg-surface-card text-light-on-surface-variant hover:border-light-primary'
                    )}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleCases.map((c) => (
              <article
                key={c.id}
                className="ambient-shadow flex flex-col gap-5 rounded-xl border border-light-outline-variant bg-surface-card p-6"
              >
                <BeforeAfterSlider
                  beforeSrc={getMediaSrc(c.beforeKey)}
                  afterSrc={getMediaSrc(c.afterKey)}
                  beforeAlt={c.beforeAlt}
                  afterAlt={c.afterAlt}
                  beforeLabel="Trước"
                  afterLabel="Sau"
                  ariaLabel={c.ariaLabel}
                  heightClassName="h-64"
                  compactButtons
                />

                <div className="flex flex-col gap-3">
                  <span className="inline-flex w-fit rounded-full border border-champagne-gold bg-champagne-gold-soft px-3 py-1 font-label text-label-sm tabular-nums text-light-primary">
                    {c.badge}
                  </span>
                  <div className="grid grid-cols-1 gap-3 rounded-lg bg-surface-mint p-4 sm:grid-cols-2">
                    <div>
                      <span className="font-label text-label-sm text-light-secondary">
                        Tình trạng ban đầu
                      </span>
                      <p className="text-pretty font-body text-body-sm text-light-on-surface">
                        {c.initialCondition}
                      </p>
                    </div>
                    <div>
                      <span className="font-label text-label-sm text-light-secondary">
                        Giải pháp thực hiện
                      </span>
                      <p className="text-pretty font-body text-body-sm text-light-on-surface">
                        {c.solution}
                      </p>
                    </div>
                  </div>
                  <p className="text-pretty font-body text-body-sm italic text-light-on-surface-variant">
                    {c.quote}
                  </p>
                  <span className="font-label text-label-sm text-light-primary">
                    {c.attribution}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Quality & Sterilization Assurance Strip */}
      <section className="bg-light-surface py-12">
        <div className="mx-auto max-w-7xl px-gutter-lg lg:px-page-margin">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="flex items-start gap-4 rounded-xl border border-light-outline-variant bg-surface-card p-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-surface-mint text-light-primary">
                <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-balance font-headline text-title-md text-light-on-surface">
                  Phác đồ minh bạch
                </h3>
                <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">
                  Ký xác nhận rõ ràng từng mốc thời gian và chi phí trước khi điều trị.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-light-outline-variant bg-surface-card p-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-champagne-gold-soft text-light-primary">
                <ScanLine className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-balance font-headline text-title-md text-light-on-surface">
                  Vật liệu có mã vạch
                </h3>
                <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">
                  Khách hàng tự kiểm tra nguồn gốc phôi sứ và trụ Implant chính hãng.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-light-outline-variant bg-surface-card p-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-surface-mint text-light-primary">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-balance font-headline text-title-md text-light-on-surface">
                  Theo dõi trọn đời
                </h3>
                <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">
                  Nhắc lịch tái khám định kỳ 6 tháng và bảo hành điện tử toàn hệ thống.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
