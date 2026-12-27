'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  BadgeCheck,
  Box,
  CheckCircle2,
  CreditCard,
  Search,
  SearchX,
  X,
} from 'lucide-react';
import { Icon } from './Icon';
import { PageTransition } from './PageTransition';
import { getStickyScrollOffset, scrollToTarget } from './SmoothScroll';
import { PRICING_CATEGORIES, PRICING_ITEMS, type PricingItem } from '@/data/pricing';
import { cn, formatVND } from '@/lib/utils';

const FILTER_PILLS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'nieng-rang', label: 'Niềng răng' },
  { id: 'rang-su', label: 'Răng sứ' },
  { id: 'implant', label: 'Implant' },
  { id: 'tong-quat', label: 'Tổng quát' },
] as const;

const INSTALLMENT_MONTHS = [3, 6, 12] as const;

function PricingDetailBody({
  item,
  months,
  onChangeMonths,
  showCloseButton = false,
  onClose,
}: {
  item: PricingItem;
  months: number;
  onChangeMonths: (m: number) => void;
  showCloseButton?: boolean;
  onClose?: () => void;
}) {
  const isTwelve = months === 12;
  const monthlyAmount = isTwelve
    ? (item.amount * (1 + 0.0075 * 12)) / 12
    : item.amount / months;

  return (
    <>
      <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-sm text-light-secondary">Chi tiết dịch vụ</span>
          <h2 className="font-headline text-headline-sm text-light-on-surface">{item.name}</h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            {item.drawerSubtitle}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-full bg-surface-mint px-3.5 py-1.5 font-headline text-label-lg tabular-nums text-light-primary">
            {item.priceBadge}
          </span>
          {showCloseButton && onClose && (
            <button
              type="button"
              aria-label="Đóng chi tiết dịch vụ"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-light-outline-variant text-light-on-surface hover:bg-surface-mint lg:hidden"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Included Benefits */}
      <div className="mt-5 flex flex-col gap-2.5">
        <span className="font-headline text-title-md text-light-on-surface">Quyền lợi đi kèm</span>
        <ul className="flex flex-col gap-2 font-body text-body-sm text-light-on-surface-variant">
          {item.benefits.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-light-secondary"
                aria-hidden="true"
              />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Step-by-step Summary */}
      <div className="mt-5 flex flex-col gap-2.5 border-t border-light-outline-variant pt-5">
        <span className="font-headline text-title-md text-light-on-surface">
          Tóm tắt lộ trình thực hiện
        </span>
        <div className="grid grid-cols-3 gap-2">
          {item.steps.map((s) => (
            <div key={s.label} className="rounded-lg bg-surface-mint p-3">
              <span className="font-label text-label-sm text-light-secondary">{s.label}</span>
              <p className="mt-0.5 font-body text-body-sm text-light-on-surface">{s.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Installment Calculator Box */}
      <div className="mt-5 rounded-lg border border-champagne-gold bg-champagne-gold-soft p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-light-primary">
              {item.installment ? 'Ước tính trả góp' : 'Thanh toán trực tiếp'}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              {!item.installment
                ? 'Trả góp áp dụng cho dịch vụ từ 3.000.000đ trở lên'
                : isTwelve
                ? 'Kỳ hạn 12 tháng • Lãi suất ưu đãi 0.75%/tháng'
                : 'Áp dụng 0% lãi suất cho kỳ hạn 3 & 6 tháng'}
            </span>
          </div>
          {item.installment && (
            <div className="flex items-center gap-1.5" role="group" aria-label="Chọn kỳ hạn trả góp">
              {INSTALLMENT_MONTHS.map((m) => {
                const active = m === months;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => onChangeMonths(m)}
                    className={cn(
                      'whitespace-nowrap rounded-full px-2.5 py-1 font-label text-label-sm transition-colors',
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'border border-light-outline-variant bg-surface-card text-light-on-surface-variant hover:border-light-primary'
                    )}
                  >
                    {m} tháng
                  </button>
                );
              })}
            </div>
          )}
        </div>
        <div className="mt-3 flex items-baseline justify-between gap-3 border-t border-champagne-gold/40 pt-3">
          <span className="font-body text-body-sm text-light-on-surface-variant">
            {!item.installment
              ? 'Thanh toán 1 lần'
              : isTwelve
              ? 'Mỗi tháng dự kiến'
              : 'Mỗi tháng chỉ từ'}
          </span>
          <span className="font-headline text-headline-sm tabular-nums text-light-primary">
            {item.installment ? `${formatVND(monthlyAmount)} / tháng` : item.priceBadge}
          </span>
        </div>
      </div>

      <div className="mt-6">
        <Link
          href={`/lien-he?service=${encodeURIComponent(item.bookingService)}#form-dat-lich`}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-light-secondary px-6 py-3.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-primary"
        >
          <span>Đặt lịch tư vấn gói này</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}

export function PricingPageClient() {
  const searchParams = useSearchParams();
  const initialCatParam = searchParams.get('cat');
  const initialServiceParam = searchParams.get('service');

  const [activeCat, setActiveCat] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [onlyInstallment, setOnlyInstallment] = useState<boolean>(false);
  const [activeItemId, setActiveItemId] = useState<string>('emax');
  const [months, setMonths] = useState<number>(6);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);

  // Sync URL query params
  useEffect(() => {
    if (
      initialCatParam &&
      ['nieng-rang', 'rang-su', 'implant', 'tong-quat'].includes(initialCatParam)
    ) {
      setActiveCat(initialCatParam);
    }
    if (initialServiceParam && PRICING_ITEMS.some((i) => i.id === initialServiceParam)) {
      setActiveItemId(initialServiceParam);
    }
  }, [initialCatParam, initialServiceParam]);

  // Body scroll lock for mobile drawer
  useEffect(() => {
    if (mobileDrawerOpen) {
      document.body.classList.add('drawer-open');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.classList.remove('drawer-open');
      document.body.style.overflow = '';
    }
    return () => {
      document.body.classList.remove('drawer-open');
      document.body.style.overflow = '';
    };
  }, [mobileDrawerOpen]);

  // Close mobile drawer on ESC or resize to desktop
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setMobileDrawerOpen(false);
    }
    function onResize() {
      if (window.innerWidth >= 1024) setMobileDrawerOpen(false);
    }
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return PRICING_ITEMS.filter((item) => {
      const matchCat = activeCat === 'all' || item.category === activeCat;
      const matchSearch =
        !q ||
        item.searchKeywords.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.originDesc.toLowerCase().includes(q);
      const matchInstallment = !onlyInstallment || item.installment;
      return matchCat && matchSearch && matchInstallment;
    });
  }, [activeCat, searchQuery, onlyInstallment]);

  const activeItem =
    PRICING_ITEMS.find((x) => x.id === activeItemId) ?? PRICING_ITEMS[0];

  function handleSelectItem(id: string) {
    setActiveItemId(id);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setMobileDrawerOpen(true);
    }
  }

  function handleCategoryCardClick(catId: string) {
    setActiveCat(catId);
    const section = document.getElementById('bang-gia-chi-tiet');
    if (section) {
      scrollToTarget(section, {
        offset: getStickyScrollOffset(false),
        duration: 0.95,
      });
    }
  }

  function resetFilters() {
    setSearchQuery('');
    setOnlyInstallment(false);
    setActiveCat('all');
  }

  return (
    <PageTransition>
      {/* 1. Compact Page Hero */}
      <section className="border-b border-light-outline-variant bg-surface-mint py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-gutter-lg lg:px-page-margin">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 font-body text-body-sm text-light-on-surface-variant"
          >
            <Link href="/" className="transition-colors duration-state-change hover:text-light-primary">
              Trang chủ
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-light-primary">Dịch vụ &amp; Bảng giá</span>
          </nav>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex max-w-3xl flex-col gap-3">
              <h1 className="text-balance font-display text-display-lg-mobile text-light-on-surface lg:text-headline-lg">
                Danh mục Dịch vụ &amp; Bảng giá Minh bạch
              </h1>
              <p className="text-pretty font-body text-body-lg text-light-on-surface-variant">
                Cam kết không phát sinh chi phí ngoài phác đồ. Hỗ trợ trả góp từ 0% lãi suất (kỳ hạn
                3–6 tháng) và lãi suất ưu đãi kỳ hạn 12 tháng cho dịch vụ từ 3.000.000đ.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-champagne-gold bg-surface-card px-3.5 py-1.5 font-label text-label-sm text-light-primary">
                <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                <span>Bảo hành chính hãng</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-surface-card px-3.5 py-1.5 font-label text-label-sm text-light-on-surface">
                <Box className="h-4 w-4 text-light-secondary" aria-hidden="true" />
                <span>Thăm khám &amp; Chụp phim 3D miễn phí</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-surface-card px-3.5 py-1.5 font-label text-label-sm text-light-on-surface">
                <CreditCard className="h-4 w-4 text-light-secondary" aria-hidden="true" />
                <span>Trả góp từ 0%</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Service Category Overview (4 Horizontal Cards) */}
      <section id="danh-muc" className="bg-light-surface py-10">
        <div className="mx-auto max-w-7xl px-gutter-lg lg:px-page-margin">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRICING_CATEGORIES.map((cat) => {
              const active = activeCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleCategoryCardClick(cat.id)}
                  className={cn(
                    'flex items-start gap-4 rounded-lg p-5 text-left transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary',
                    active
                      ? 'border-2 border-light-primary bg-surface-mint'
                      : 'border border-light-outline-variant bg-surface-card hover:border-light-primary hover:bg-surface-mint'
                  )}
                >
                  <div
                    className={cn(
                      'flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-colors',
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-surface-mint text-light-primary'
                    )}
                  >
                    <Icon name={cat.icon} className="h-5 w-5" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span
                      className={cn(
                        'font-headline text-title-md',
                        active ? 'text-light-primary' : 'text-light-on-surface'
                      )}
                    >
                      {cat.title}
                    </span>
                    <span className="font-body text-body-sm tabular-nums text-light-on-surface-variant">
                      {cat.countLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Master Filterable Pricing Table + Slide-over Detail Drawer */}
      <section
        id="bang-gia-chi-tiet"
        className="scroll-mt-24 bg-light-surface pb-section-md lg:pb-section-lg"
      >
        <div className="mx-auto max-w-7xl px-gutter-lg lg:px-page-margin">
          {/* Top Control Bar */}
          <div className="ambient-shadow mb-6 flex flex-col gap-4 rounded-xl border border-light-outline-variant bg-surface-card p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div
                className="flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label="Lọc danh mục bảng giá"
              >
                {FILTER_PILLS.map((pill) => {
                  const active = activeCat === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCat(pill.id)}
                      className={cn(
                        'rounded-full px-4 py-2 font-label text-label-md transition-colors duration-state-change',
                        active
                          ? 'bg-light-primary text-light-on-primary'
                          : 'border border-light-outline-variant bg-surface-card text-light-on-surface-variant hover:border-light-primary'
                      )}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>

              <div className="w-full lg:w-80">
                <label className="relative flex items-center">
                  <span className="sr-only">Tìm tên dịch vụ, loại sứ, trụ Implant</span>
                  <Search
                    className="pointer-events-none absolute left-3.5 h-4 w-4 text-light-on-surface-variant"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm tên dịch vụ, loại sứ, trụ Implant..."
                    className="w-full rounded-full border border-light-outline-variant bg-light-surface py-2.5 pl-10 pr-4 font-body text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary-container"
                  />
                </label>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-light-outline-variant pt-4">
              <span className="font-body text-body-sm tabular-nums text-light-on-surface-variant">
                Đang hiển thị {filteredItems.length} dịch vụ niêm yết
              </span>
              <label className="inline-flex cursor-pointer select-none items-center gap-3">
                <input
                  type="checkbox"
                  checked={onlyInstallment}
                  onChange={(e) => setOnlyInstallment(e.target.checked)}
                  className="h-4 w-4 rounded border-light-outline text-light-primary accent-light-primary focus:ring-light-primary"
                />
                <span className="font-label text-label-md text-light-on-surface">
                  Chỉ hiện dịch vụ hỗ trợ trả góp
                </span>
              </label>
            </div>
          </div>

          {/* Master-Detail Split */}
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Left: Pricing Table */}
            <div className="ambient-shadow overflow-hidden rounded-xl border border-light-outline-variant bg-surface-card lg:col-span-7">
              <div className="hidden gap-4 border-b border-light-outline-variant bg-surface-mint px-5 py-3.5 sm:grid sm:grid-cols-12">
                <span className="font-label text-label-sm text-light-on-surface-variant sm:col-span-5">
                  Tên dịch vụ / Vật liệu
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant sm:col-span-3">
                  Thời gian bảo hành
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant sm:col-span-2">
                  Đơn giá tham khảo
                </span>
                <span className="text-right font-label text-label-sm text-light-on-surface-variant sm:col-span-2">
                  Thao tác
                </span>
              </div>

              {filteredItems.length > 0 ? (
                <div className="divide-y divide-light-outline-variant">
                  {filteredItems.map((item) => {
                    const isSelected = item.id === activeItem.id;
                    return (
                      <div
                        key={item.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => handleSelectItem(item.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleSelectItem(item.id);
                          }
                        }}
                        className={cn(
                          'grid cursor-pointer grid-cols-1 items-center gap-3 px-5 py-4 transition-colors duration-state-change hover:bg-surface-mint/60 sm:grid-cols-12',
                          isSelected && 'bg-surface-mint'
                        )}
                      >
                        <div className="flex flex-col gap-0.5 sm:col-span-5">
                          <span
                            className={cn(
                              'font-headline text-title-md',
                              isSelected ? 'text-light-primary' : 'text-light-on-surface'
                            )}
                          >
                            {item.name}
                          </span>
                          <span className="font-body text-body-sm text-light-on-surface-variant">
                            {item.originDesc}
                          </span>
                        </div>
                        <div className="sm:col-span-3">
                          <span
                            className={cn(
                              'inline-flex rounded-full px-3 py-0.5 font-label text-label-sm',
                              item.warrantyHighlight
                                ? 'border border-champagne-gold bg-champagne-gold-soft text-light-primary'
                                : 'bg-surface-mint text-light-on-surface'
                            )}
                          >
                            {item.warranty}
                          </span>
                        </div>
                        <div className="font-headline text-label-lg tabular-nums text-light-on-surface sm:col-span-2">
                          {item.priceDisplay}
                        </div>
                        <div className="flex sm:col-span-2 sm:justify-end">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSelectItem(item.id);
                            }}
                            className={cn(
                              'rounded-full px-3.5 py-1.5 font-label text-label-sm transition-colors duration-state-change',
                              isSelected
                                ? 'bg-light-primary text-light-on-primary'
                                : 'border border-light-outline-variant bg-surface-card text-light-primary hover:border-light-primary'
                            )}
                          >
                            Chi tiết
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="px-6 py-12 text-center">
                  <SearchX
                    className="mx-auto h-10 w-10 text-light-on-surface-variant"
                    aria-hidden="true"
                  />
                  <p className="mt-2 font-headline text-title-md text-light-on-surface">
                    Không tìm thấy dịch vụ phù hợp
                  </p>
                  <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">
                    Hãy thử từ khóa khác hoặc đặt lại bộ lọc danh mục.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-surface-mint px-4 py-2 font-label text-label-md text-light-primary hover:border-light-primary"
                  >
                    <span>Xem tất cả dịch vụ</span>
                  </button>
                </div>
              )}
            </div>

            {/* Right: Desktop Sticky Detail Panel */}
            <aside
              aria-label="Chi tiết dịch vụ"
              className="ambient-shadow-lg hidden rounded-xl border border-light-outline-variant bg-surface-card p-6 lg:sticky lg:top-24 lg:col-span-5 lg:block"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0.35, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.35, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <PricingDetailBody
                    item={activeItem}
                    months={months}
                    onChangeMonths={setMonths}
                  />
                </motion.div>
              </AnimatePresence>
            </aside>
          </div>
        </div>
      </section>

      {/* Mobile Slide-over Drawer */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <>
            <motion.div
              key="pricing-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileDrawerOpen(false)}
              className="fixed inset-0 z-[55] bg-light-on-surface/50 backdrop-blur-xs lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              key="pricing-drawer"
              aria-label="Chi tiết dịch vụ di động"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              data-lenis-prevent
              className="ambient-shadow-lg fixed inset-y-0 right-0 z-[60] w-full max-w-md overflow-y-auto bg-surface-card p-6 lg:hidden"
            >
              <PricingDetailBody
                item={activeItem}
                months={months}
                onChangeMonths={setMonths}
                showCloseButton
                onClose={() => setMobileDrawerOpen(false)}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* 4. Insurance & Installment Guide Banner */}
      <section id="tra-gop" className="border-t border-light-outline-variant bg-surface-mint py-section-md">
        <div className="mx-auto max-w-7xl px-gutter-lg lg:px-page-margin">
          <div className="ambient-shadow grid grid-cols-1 gap-8 rounded-xl border border-light-outline-variant bg-surface-card p-6 lg:grid-cols-12 lg:p-8">
            <div className="flex flex-col gap-3 lg:col-span-6">
              <span className="inline-flex w-fit items-center rounded-full border border-champagne-gold bg-champagne-gold-soft px-3 py-1 font-label text-label-sm text-light-primary">
                Thanh toán linh hoạt &amp; Bảo hiểm
              </span>
              <h2 className="text-balance font-headline text-headline-md text-light-on-surface">
                Trả góp linh hoạt từ 0% &amp; Bảo lãnh viện phí
              </h2>
              <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
                AN NHA liên kết trực tiếp với hơn 20 ngân hàng phát hành thẻ tín dụng tại Việt Nam
                cùng các đơn vị bảo hiểm sức khỏe uy tín (Bảo Việt, PVI, Liberty, Prudential).
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-6">
              <div className="flex flex-col gap-2 rounded-lg bg-surface-mint p-4">
                <span className="font-label text-label-sm text-light-secondary">Bước 1</span>
                <h3 className="font-headline text-title-md text-light-on-surface">Chốt phác đồ</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Bác sĩ tư vấn và chốt tổng chi phí trọn gói minh bạch.
                </p>
              </div>
              <div className="flex flex-col gap-2 rounded-lg bg-surface-mint p-4">
                <span className="font-label text-label-sm text-light-secondary">Bước 2</span>
                <h3 className="font-headline text-title-md text-light-on-surface">Chọn kỳ hạn</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Linh hoạt chia 3, 6 hoặc 12 tháng qua thẻ hoặc hồ sơ nhanh.
                </p>
              </div>
              <div className="flex flex-col gap-2 rounded-lg bg-surface-mint p-4">
                <span className="font-label text-label-sm text-light-secondary">Bước 3</span>
                <h3 className="font-headline text-title-md text-light-on-surface">Điều trị ngay</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Không phụ phí ẩn, xuất hóa đơn VAT &amp; hồ sơ bảo hiểm đầy đủ.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
