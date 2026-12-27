'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Box,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Rotate3D,
} from 'lucide-react';
import { FadeImage } from './FadeImage';
import { Icon } from './Icon';
import { PageTransition } from './PageTransition';
import { getStickyScrollOffset, scrollToTarget } from './SmoothScroll';
import { getMediaAlt, getMediaSrc } from '@/data/media';
import { SERVICE_DETAIL_INVISALIGN } from '@/data/services';
import { cn } from '@/lib/utils';

const SUBNAV_ITEMS = [
  { id: 'doi-tuong', label: 'Đối tượng phù hợp' },
  { id: 'uu-diem', label: 'Ưu điểm nổi bật' },
  { id: 'quy-trinh', label: 'Quy trình 5 bước' },
  { id: 'bang-gia-goi', label: 'Bảng giá gói' },
  { id: 'cau-hoi', label: 'Câu hỏi thường gặp' },
] as const;

export function ServiceDetailClient() {
  const [activeSubnav, setActiveSubnav] = useState<string>('doi-tuong');
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [openFaqs, setOpenFaqs] = useState<Record<number, boolean>>(() => {
    const initial: Record<number, boolean> = {};
    SERVICE_DETAIL_INVISALIGN.faqs.forEach((f, idx) => {
      initial[idx] = f.defaultOpen;
    });
    return initial;
  });

  useEffect(() => {
    function onScroll() {
      const header = document.getElementById('site-header');
      const subnav = document.getElementById('service-subnav');
      const isDesktop = window.innerWidth >= 1024;
      const headerHeight = header ? header.offsetHeight : 73;
      const subnavHeight = isDesktop && subnav ? subnav.offsetHeight : 0;
      const offset = headerHeight + subnavHeight + 32;

      let current: string = SUBNAV_ITEMS[0].id;
      for (const item of SUBNAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = item.id;
        }
      }
      setActiveSubnav(current);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleSubnavClick(e: React.MouseEvent<HTMLAnchorElement>, targetId: string) {
    const el = document.getElementById(targetId);
    if (!el) return;
    e.preventDefault();
    setActiveSubnav(targetId);
    scrollToTarget(el, { offset: getStickyScrollOffset(), duration: 1.0 });
    window.history.replaceState(null, '', `#${targetId}`);
    setHighlightedId(targetId);
    setTimeout(() => {
      setHighlightedId((prev) => (prev === targetId ? null : prev));
    }, 1200);
  }

  function toggleFaq(idx: number) {
    setOpenFaqs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  }

  return (
    <PageTransition>
      {/* 1. Service Split Hero */}
      <section className="bg-light-surface py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-gutter-lg lg:px-page-margin">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 font-body text-body-sm text-light-on-surface-variant"
          >
            <Link href="/" className="transition-colors duration-state-change hover:text-light-primary">
              Trang chủ
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/bang-gia"
              className="transition-colors duration-state-change hover:text-light-primary"
            >
              Dịch vụ
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-light-primary">Niềng răng chỉnh nha</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column */}
            <div className="flex flex-col items-start gap-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-champagne-gold bg-champagne-gold-soft px-4 py-1.5 text-light-primary">
                <Box className="h-4 w-4" aria-hidden="true" />
                <span className="font-label text-label-md">Công nghệ quét 3D ClinCheck</span>
              </div>

              <h1 className="text-balance font-display text-display-lg-mobile text-light-on-surface lg:text-headline-lg">
                Niềng răng trong suốt — Thẩm mỹ tối đa, biết trước kết quả.
              </h1>

              <p className="text-pretty font-body text-body-lg text-light-on-surface-variant">
                Khay niềng cá nhân hóa ôm sát thân răng, gần như vô hình khi giao tiếp. Bác sĩ
                chuyên khoa CKI lập phác đồ 3D giúp bạn xem trước nụ cười hoàn thiện ngay từ buổi
                đầu tiên.
              </p>

              {/* Key Quick-Facts Strip */}
              <div className="grid w-full grid-cols-1 gap-3 rounded-xl border border-light-outline-variant bg-surface-mint p-4 sm:grid-cols-3">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Thời gian
                  </span>
                  <span className="font-headline text-title-md tabular-nums text-light-primary">
                    12 – 24 tháng
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Chi phí từ
                  </span>
                  <span className="font-headline text-title-md tabular-nums text-light-primary">
                    45.000.000đ
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Trả góp 0%
                  </span>
                  <span className="font-headline text-title-md tabular-nums text-light-secondary">
                    Từ 2.500.000đ/tháng
                  </span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/lien-he?service=Ni%E1%BB%81ng+r%C4%83ng#form-dat-lich"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary px-6 py-3 font-label text-label-lg text-light-on-primary shadow-sm transition-colors duration-state-change hover:bg-light-primary"
                >
                  <span>Đặt lịch quét dấu răng 3D miễn phí</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/lien-he#ho-tro-khan"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-champagne-gold bg-champagne-gold-soft px-6 py-3 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:bg-surface-mint"
                >
                  <MessageCircle className="h-4 w-4 text-light-primary" aria-hidden="true" />
                  <span>Nhận tư vấn qua Zalo</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Editorial Photo + Floating Tag */}
            <div className="relative lg:col-span-6">
              <div className="ambient-shadow-lg overflow-hidden rounded-xl border border-light-outline-variant bg-surface-mint">
                <FadeImage
                  src={getMediaSrc('svc_ortho_hero')}
                  alt={getMediaAlt('svc_ortho_hero')}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  wrapperClassName="h-[340px] sm:h-[380px] lg:h-[460px] w-full"
                  className="object-cover"
                />
              </div>
              <div className="ambient-shadow absolute bottom-4 left-4 flex items-center gap-3 rounded-lg border border-champagne-gold bg-surface-card/95 px-3.5 py-2.5 backdrop-blur-sm sm:bottom-5 sm:left-5 sm:px-4 sm:py-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-mint text-light-primary sm:h-9 sm:w-9">
                  <Rotate3D className="h-4 w-4" aria-hidden="true" />
                </div>
                <span className="font-headline text-label-md text-light-primary sm:text-label-lg">
                  Xem trước nụ cười 3D sau 15 phút
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sticky Sub-Navigation Anchor Bar */}
      <nav
        id="service-subnav"
        aria-label="Mục lục dịch vụ"
        className="static z-30 border-y border-light-outline-variant bg-surface-card/95 backdrop-blur-sm lg:sticky lg:top-[var(--site-header-h,73px)]"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-5 overflow-x-auto px-gutter-lg py-3.5 lg:gap-6 lg:px-page-margin">
          {SUBNAV_ITEMS.map((item, idx) => (
            <div key={item.id} className="flex shrink-0 items-center gap-5 lg:gap-6">
              {idx > 0 && (
                <span className="text-light-outline" aria-hidden="true">
                  |
                </span>
              )}
              <a
                href={`#${item.id}`}
                onClick={(e) => handleSubnavClick(e, item.id)}
                className={cn(
                  'whitespace-nowrap font-label text-label-md transition-colors duration-state-change hover:text-light-primary',
                  activeSubnav === item.id ? 'text-light-primary' : 'text-light-on-surface-variant'
                )}
              >
                {item.label}
              </a>
            </div>
          ))}
        </div>
      </nav>

      {/* 3. Who Is It For & Key Benefits (2-Column Grid) */}
      <section
        id="doi-tuong"
        className={cn(
          'scroll-mt-24 bg-light-surface py-section-md transition-shadow duration-500 lg:scroll-mt-36 lg:py-section-lg',
          highlightedId === 'doi-tuong' && 'ring-2 ring-light-primary/35 ring-offset-4'
        )}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-gutter-lg lg:grid-cols-12 lg:px-page-margin">
          <div className="ambient-shadow flex flex-col gap-5 rounded-xl border border-light-outline-variant bg-surface-card p-6 lg:col-span-5 lg:p-8">
            <h2 className="text-balance font-headline text-headline-sm text-light-on-surface">
              Trường hợp nào nên chọn niềng răng trong suốt?
            </h2>
            <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
              Công nghệ khay niềng thế hệ mới đáp ứng hiệu quả đa số tình trạng sai lệch khớp cắn
              từ nhẹ đến phức tạp:
            </p>
            <ul className="flex flex-col gap-3.5 pt-2">
              {SERVICE_DETAIL_INVISALIGN.candidates.map((text) => (
                <li key={text} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-light-secondary"
                    aria-hidden="true"
                  />
                  <span className="font-body text-body-md text-light-on-surface">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            id="uu-diem"
            className={cn(
              'scroll-mt-24 grid grid-cols-1 gap-5 transition-shadow duration-500 sm:grid-cols-2 lg:col-span-7 lg:scroll-mt-36',
              highlightedId === 'uu-diem' && 'rounded-xl ring-2 ring-light-primary/35 ring-offset-4'
            )}
          >
            {SERVICE_DETAIL_INVISALIGN.benefits.map((b) => (
              <article
                key={b.title}
                className="flex flex-col gap-3 rounded-xl border border-light-outline-variant bg-surface-mint p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-surface-card text-light-primary shadow-sm">
                  <Icon name={b.icon} className="h-5 w-5" />
                </div>
                <h3 className="font-headline text-title-lg text-light-on-surface">{b.title}</h3>
                <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
                  {b.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 5-Step Medical Procedure Timeline */}
      <section
        id="quy-trinh"
        className={cn(
          'scroll-mt-24 border-y border-light-outline-variant bg-surface-mint py-section-md transition-shadow duration-500 lg:scroll-mt-36 lg:py-section-lg',
          highlightedId === 'quy-trinh' && 'ring-2 ring-light-primary/35 ring-offset-4'
        )}
      >
        <div className="mx-auto max-w-7xl px-gutter-lg lg:px-page-margin">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg">
              Quy trình 5 bước chuẩn y khoa
            </h2>
            <p className="mt-2 text-pretty font-body text-body-lg text-light-on-surface-variant">
              Mỗi giai đoạn được chuẩn hóa minh bạch, giúp bạn an tâm theo dõi tiến trình dịch
              chuyển của từng chiếc răng.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICE_DETAIL_INVISALIGN.steps.map((s) => (
              <article
                key={s.number}
                className="ambient-shadow flex flex-col gap-3 rounded-xl border border-light-outline-variant bg-surface-card p-5"
              >
                <span className="inline-flex w-fit items-center rounded-full border border-champagne-gold bg-champagne-gold-soft px-3 py-1 font-headline text-label-lg tabular-nums text-light-primary">
                  {s.number}
                </span>
                <h3 className="text-balance font-headline text-label-lg text-light-on-surface">
                  {s.title}
                </h3>
                <p className="text-pretty font-body text-body-sm text-light-on-surface-variant">
                  {s.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Service Packages Comparison (3 Tier Cards) */}
      <section
        id="bang-gia-goi"
        className={cn(
          'scroll-mt-24 bg-light-surface py-section-md transition-shadow duration-500 lg:scroll-mt-36 lg:py-section-lg',
          highlightedId === 'bang-gia-goi' && 'ring-2 ring-light-primary/35 ring-offset-4'
        )}
      >
        <div className="mx-auto max-w-7xl px-gutter-lg lg:px-page-margin">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg">
              Lựa chọn gói điều trị phù hợp
            </h2>
            <p className="mt-2 text-pretty font-body text-body-lg text-light-on-surface-variant">
              Chi phí trọn gói đã bao gồm chụp phim, quét 3D iTero và hàm duy trì sau khi hoàn tất.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {SERVICE_DETAIL_INVISALIGN.packages.map((pkg) => {
              if (pkg.highlighted) {
                return (
                  <article
                    key={pkg.id}
                    className="ambient-shadow-lg flex h-full flex-col justify-between gap-6 rounded-xl border-2 border-light-primary bg-surface-mint p-6 lg:p-8"
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex rounded-full bg-light-primary px-3 py-1 font-label text-label-sm text-light-on-primary">
                          {pkg.badge}
                        </span>
                        <span className="font-label text-label-sm text-light-secondary">
                          {pkg.secondaryBadge}
                        </span>
                      </div>
                      <h3 className="font-headline text-headline-sm text-light-primary">
                        {pkg.title}
                      </h3>
                      <div className="font-headline text-headline-md tabular-nums text-light-primary">
                        {pkg.price}
                      </div>
                      <ul className="flex flex-col gap-2.5 border-t border-light-outline-variant pt-4 font-body text-body-md text-light-on-surface">
                        {pkg.features.map((f) => (
                          <li key={f.text} className="flex items-center gap-2">
                            <Icon name={f.icon} className="h-4 w-4 shrink-0 text-light-primary" />
                            <span>{f.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link
                      href={pkg.ctaHref}
                      className="inline-flex w-full items-center justify-center rounded-full bg-light-secondary px-6 py-3 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-primary"
                    >
                      Chọn gói này
                    </Link>
                  </article>
                );
              }
              return (
                <article
                  key={pkg.id}
                  className="ambient-shadow flex h-full flex-col justify-between gap-6 rounded-xl border border-light-outline-variant bg-surface-card p-6 lg:p-8"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        {pkg.kicker}
                      </span>
                      <h3 className="font-headline text-headline-sm text-light-on-surface">
                        {pkg.title}
                      </h3>
                    </div>
                    <div className="font-headline text-headline-md tabular-nums text-light-primary">
                      {pkg.price}
                    </div>
                    <ul className="flex flex-col gap-2.5 border-t border-light-outline-variant pt-4 font-body text-body-md text-light-on-surface-variant">
                      {pkg.features.map((f) => (
                        <li key={f.text} className="flex items-center gap-2">
                          <Icon name={f.icon} className="h-4 w-4 shrink-0 text-light-secondary" />
                          <span>{f.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href={pkg.ctaHref}
                    className="inline-flex w-full items-center justify-center rounded-full border border-light-outline-variant bg-surface-card px-6 py-3 font-label text-label-lg text-light-primary transition-colors duration-state-change hover:bg-surface-mint"
                  >
                    Chọn gói này
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Service-Specific FAQ Accordion + Bottom Booking Strip */}
      <section
        id="cau-hoi"
        className={cn(
          'scroll-mt-24 border-t border-light-outline-variant bg-surface-mint py-section-md transition-shadow duration-500 lg:scroll-mt-36 lg:py-section-lg',
          highlightedId === 'cau-hoi' && 'ring-2 ring-light-primary/35 ring-offset-4'
        )}
      >
        <div className="mx-auto max-w-4xl px-gutter-lg lg:px-page-margin">
          <div className="mb-8 text-center">
            <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg">
              Câu hỏi thường gặp
            </h2>
            <p className="mt-2 font-body text-body-md text-light-on-surface-variant">
              Giải đáp những băn khoăn phổ biến nhất trước khi bắt đầu niềng răng trong suốt.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {SERVICE_DETAIL_INVISALIGN.faqs.map((faq, idx) => {
              const isOpen = Boolean(openFaqs[idx]);
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-xl border border-light-outline-variant bg-surface-card"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="font-headline text-title-md text-light-on-surface">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        'h-5 w-5 shrink-0 text-light-primary transition-transform duration-300',
                        isOpen && 'rotate-180'
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 font-body text-body-md text-light-on-surface-variant">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Bottom Booking Strip */}
          <div
            id="dat-lich-dich-vu"
            className="ambient-shadow mt-10 flex scroll-mt-24 flex-col items-center justify-between gap-6 rounded-xl bg-light-primary p-6 text-light-on-primary sm:flex-row lg:scroll-mt-36 lg:p-8"
          >
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-champagne-gold-soft">
                Ưu đãi thăm khám lần đầu
              </span>
              <h3 className="font-headline text-headline-sm">
                Trải nghiệm quét dấu răng 3D iTero miễn phí
              </h3>
            </div>
            <Link
              href="/lien-he?service=Ni%E1%BB%81ng+r%C4%83ng#form-dat-lich"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-champagne-gold bg-champagne-gold-soft px-6 py-3 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:bg-surface-card"
            >
              <span>Đặt lịch ngay</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
