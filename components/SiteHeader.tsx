'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { CLINIC_CONTACT, CLINICS } from '@/data/clinics';
import { getMediaSrc } from '@/data/media';
import { MEGA_PANES, NAV_LINKS, type NavKey } from '@/data/navigation';
import { Icon } from './Icon';
import { cn } from '@/lib/utils';

type MegaKey = Exclude<NavKey, 'home'>;

function getActivePage(pathname: string): NavKey {
  if (pathname.startsWith('/dich-vu')) return 'dich-vu';
  if (pathname.startsWith('/bang-gia')) return 'bang-gia';
  if (pathname.startsWith('/bac-si')) return 'bac-si';
  if (pathname.startsWith('/lien-he')) return 'lien-he';
  return 'home';
}

function getBookingHref(activePage: NavKey): string {
  if (activePage === 'home') return '#dat-lich';
  if (activePage === 'dich-vu') return '#dat-lich-dich-vu';
  if (activePage === 'lien-he') return '#form-dat-lich';
  return '/lien-he#form-dat-lich';
}

function getZaloHref(activePage: NavKey): string {
  if (activePage === 'home') return '#lien-he';
  if (activePage === 'lien-he') return '#ho-tro-khan';
  return '/lien-he#ho-tro-khan';
}

export function SiteHeader() {
  const pathname = usePathname() || '/';
  const activePage = getActivePage(pathname);
  const bookingHref = getBookingHref(activePage);
  const zaloHref = getZaloHref(activePage);

  const [openMega, setOpenMega] = useState<MegaKey | null>(null);
  const [megaDir, setMegaDir] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, opacity: 0 });
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<Partial<Record<MegaKey, HTMLAnchorElement | null>>>({});
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevMegaIndexRef = useRef(-1);

  const megaKeys: MegaKey[] = ['dich-vu', 'bang-gia', 'bac-si', 'lien-he'];

  const closeMega = useCallback(() => {
    setOpenMega(null);
    prevMegaIndexRef.current = -1;
    setIndicator((prev) => ({ ...prev, opacity: 0 }));
  }, []);

  const handleOpenMega = useCallback(
    (key: MegaKey) => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      const nextIdx = megaKeys.indexOf(key);
      const prevIdx = prevMegaIndexRef.current;
      setMegaDir(prevIdx !== -1 && prevIdx !== nextIdx ? (nextIdx > prevIdx ? 1 : -1) : 0);
      prevMegaIndexRef.current = nextIdx;
      setOpenMega(key);

      const navEl = navRef.current;
      const btnEl = triggerRefs.current[key];
      if (navEl && btnEl) {
        const navRect = navEl.getBoundingClientRect();
        const btnRect = btnEl.getBoundingClientRect();
        setIndicator({
          left: btnRect.left - navRect.left,
          width: btnRect.width,
          opacity: 1,
        });
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const scheduleCloseMega = useCallback(() => {
    closeTimerRef.current = setTimeout(() => {
      closeMega();
    }, 160);
  }, [closeMega]);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    closeMega();
  }, [pathname, closeMega]);

  // Track header height CSS var for sticky subnavs + scroll shadow
  useEffect(() => {
    function syncHeaderMetrics() {
      if (headerRef.current) {
        document.documentElement.style.setProperty(
          '--site-header-h',
          `${headerRef.current.offsetHeight}px`
        );
      }
      setScrolled(window.scrollY > 36);
    }
    syncHeaderMetrics();
    window.addEventListener('scroll', syncHeaderMetrics, { passive: true });
    window.addEventListener('resize', syncHeaderMetrics);
    return () => {
      window.removeEventListener('scroll', syncHeaderMetrics);
      window.removeEventListener('resize', syncHeaderMetrics);
    };
  }, []);

  // Body scroll lock for mobile drawer
  useEffect(() => {
    if (mobileOpen) {
      document.body.classList.add('menu-open');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.classList.remove('menu-open');
      document.body.style.overflow = '';
    }
    return () => {
      document.body.classList.remove('menu-open');
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // ESC & outside click handlers
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        closeMega();
        setMobileOpen(false);
      }
    }
    function onClickOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        closeMega();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [closeMega]);

  const dichVuPane = MEGA_PANES['dich-vu'];
  const bangGiaPane = MEGA_PANES['bang-gia'];
  const bacSiPane = MEGA_PANES['bac-si'];
  const lienHePane = MEGA_PANES['lien-he'];

  return (
    <>
      <header
        ref={headerRef}
        id="site-header"
        onMouseEnter={() => {
          if (closeTimerRef.current) {
            clearTimeout(closeTimerRef.current);
            closeTimerRef.current = null;
          }
        }}
        onMouseLeave={scheduleCloseMega}
        className={cn(
          'sticky top-0 z-50 border-b border-light-outline-variant bg-surface-card/95 backdrop-blur-sm transition-shadow duration-200',
          scrolled && 'shadow-sm'
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-gutter-lg lg:px-page-margin lg:py-4">
          {/* Brand Mark & Wordmark */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary sm:gap-3"
          >
            <Image
              src="/images/an-nha-mark.svg"
              alt="Logo AN NHA"
              width={40}
              height={40}
              className="h-9 w-9 shrink-0 sm:h-10 sm:w-10"
              priority
              unoptimized
            />
            <div className="flex flex-col">
              <span className="font-headline text-title-md font-bold leading-none tracking-tight text-light-primary sm:text-title-lg">
                {CLINIC_CONTACT.brand}
              </span>
              <span className="mt-1 whitespace-nowrap font-body text-label-sm leading-none text-light-on-surface-variant">
                {CLINIC_CONTACT.subBrand}
              </span>
            </div>
          </Link>

          {/* Center Mega Menu Navigation (Desktop) */}
          <nav
            ref={navRef}
            aria-label="Điều hướng chính"
            className="relative hidden items-center gap-6 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = item.key === activePage;
              const textColor = isActive ? 'text-light-primary' : 'text-light-on-surface-variant';
              if (item.type === 'link') {
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    className={cn(
                      'shrink-0 whitespace-nowrap font-label text-label-lg transition-colors duration-state-change hover:text-light-primary',
                      textColor
                    )}
                  >
                    {item.label}
                  </Link>
                );
              }
              const megaKey = item.key as MegaKey;
              const isExpanded = openMega === megaKey;
              return (
                <Link
                  key={item.key}
                  ref={(el) => {
                    triggerRefs.current[megaKey] = el;
                  }}
                  href={item.href}
                  aria-expanded={isExpanded}
                  onMouseEnter={() => handleOpenMega(megaKey)}
                  onFocus={() => handleOpenMega(megaKey)}
                  onClick={() => closeMega()}
                  className={cn(
                    'inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-label text-label-lg transition-colors duration-state-change hover:text-light-primary',
                    isExpanded ? 'text-light-primary' : textColor
                  )}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 transition-transform duration-200',
                      isExpanded && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1.5 h-0.5 rounded-full bg-light-primary transition-all duration-300 ease-out"
              style={{
                left: indicator.left,
                width: indicator.width,
                opacity: indicator.opacity,
              }}
            />
          </nav>

          {/* Right Action Buttons + Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href={zaloHref}
              className="hidden items-center justify-center gap-2 rounded-full border border-champagne-gold bg-champagne-gold-soft px-5 py-2.5 text-light-on-surface transition-colors duration-state-change hover:bg-surface-mint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4 text-light-primary" aria-hidden="true" />
              <span className="whitespace-nowrap font-label text-label-lg">Zalo tư vấn</span>
            </Link>
            <Link
              href={bookingHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary px-3.5 py-2 text-light-on-primary shadow-sm transition-colors duration-state-change hover:bg-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary sm:px-6 sm:py-3"
            >
              <span className="whitespace-nowrap font-label text-label-md sm:text-label-lg">
                Đặt lịch khám
              </span>
            </Link>
            <button
              type="button"
              id="mobile-menu-open"
              aria-label="Mở menu điều hướng"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-light-outline-variant bg-surface-card text-light-primary transition-colors hover:bg-surface-mint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Full-Width Mega Menu Dropdown Panel (Desktop) */}
        <AnimatePresence>
          {openMega && (
            <motion.div
              id="mega-menu-panel"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 right-0 top-full z-50 hidden border-b border-light-outline-variant bg-surface-card shadow-2xl lg:block"
            >
              <div className="mx-auto max-w-7xl px-gutter-lg py-7 lg:px-page-margin">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={openMega}
                    initial={{ opacity: 0, x: megaDir !== 0 ? megaDir * 24 : 0, y: megaDir === 0 ? 6 : 0 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    exit={{ opacity: 0, x: megaDir !== 0 ? -megaDir * 18 : 0 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {openMega === 'dich-vu' && (
                      <div className="grid grid-cols-12 gap-8">
                        <div className="col-span-5 flex flex-col gap-3">
                          <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                            {dichVuPane.servicesTitle}
                          </span>
                          <div className="grid grid-cols-1 gap-2">
                            {dichVuPane.services.map((item) => (
                              <Link
                                key={item.title}
                                href={item.href}
                                onClick={closeMega}
                                className="group flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-surface-mint"
                              >
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-mint text-light-primary transition-colors group-hover:bg-light-primary group-hover:text-light-on-primary">
                                  <Icon name={item.icon} className="h-[18px] w-[18px]" />
                                </span>
                                <div className="flex flex-col">
                                  <span className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary">
                                    {item.title}
                                  </span>
                                  <span className="font-body text-body-sm text-light-on-surface-variant">
                                    {item.desc}
                                  </span>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>

                        <div className="col-span-4 flex flex-col gap-3 border-l border-light-outline-variant pl-7">
                          <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                            {dichVuPane.techTitle}
                          </span>
                          {dichVuPane.techItems.map((tech) => (
                            <Link
                              key={tech.title}
                              href={tech.href}
                              onClick={closeMega}
                              className="flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-surface-mint"
                            >
                              <Icon
                                name={tech.icon}
                                className="mt-0.5 h-5 w-5 shrink-0 text-light-secondary"
                              />
                              <div>
                                <p className="font-headline text-label-lg text-light-on-surface">
                                  {tech.title}
                                </p>
                                <p className="font-body text-body-sm text-light-on-surface-variant">
                                  {tech.desc}
                                </p>
                              </div>
                            </Link>
                          ))}
                          <Link
                            href="/dich-vu"
                            onClick={closeMega}
                            className="mt-1 inline-flex items-center gap-1.5 px-2.5 font-label text-label-md text-light-primary hover:text-light-secondary"
                          >
                            <span>Xem chi tiết phác đồ Niềng răng</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>

                        <div className="col-span-3 flex flex-col justify-between rounded-xl bg-light-primary p-5 text-light-on-primary">
                          <div className="flex flex-col gap-2">
                            <span className="inline-flex w-fit rounded-full bg-champagne-gold-soft px-2.5 py-0.5 font-label text-label-sm text-light-primary">
                              {dichVuPane.promo.badge}
                            </span>
                            <p className="font-headline text-title-lg">{dichVuPane.promo.title}</p>
                            <p className="font-body text-body-sm opacity-90">
                              {dichVuPane.promo.desc}
                            </p>
                          </div>
                          <Link
                            href={dichVuPane.promo.ctaHref}
                            onClick={closeMega}
                            className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-champagne-gold-soft px-4 py-2 font-label text-label-md text-light-on-surface transition-colors hover:bg-surface-card"
                          >
                            <span>{dichVuPane.promo.ctaLabel}</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    )}

                    {openMega === 'bang-gia' && (
                      <div className="grid grid-cols-12 gap-8">
                        <div className="col-span-5 flex flex-col gap-3">
                          <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                            {bangGiaPane.listTitle}
                          </span>
                          <div className="divide-y divide-light-outline-variant rounded-xl border border-light-outline-variant bg-light-surface">
                            {bangGiaPane.items.map((row) => (
                              <Link
                                key={row.name}
                                href={row.href}
                                onClick={closeMega}
                                className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-surface-mint"
                              >
                                <span className="font-headline text-label-lg text-light-on-surface">
                                  {row.name}
                                </span>
                                <span className="whitespace-nowrap font-headline text-label-lg tabular-nums text-light-primary">
                                  {row.price}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>

                        <div className="col-span-4 flex flex-col gap-3 border-l border-light-outline-variant pl-7">
                          <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                            {bangGiaPane.policyTitle}
                          </span>
                          {bangGiaPane.policies.map((pol) => (
                            <div
                              key={pol.title}
                              className="flex items-start gap-3 rounded-lg bg-surface-mint p-3.5"
                            >
                              <Icon
                                name={pol.icon}
                                className="mt-0.5 h-5 w-5 shrink-0 text-light-primary"
                              />
                              <div>
                                <p className="font-headline text-label-lg text-light-on-surface">
                                  {pol.title}
                                </p>
                                <p className="font-body text-body-sm text-light-on-surface-variant">
                                  {pol.desc}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="col-span-3 flex flex-col justify-between rounded-xl border border-champagne-gold bg-champagne-gold-soft p-5">
                          <div className="flex flex-col gap-2">
                            <span className="font-label text-label-sm text-light-primary">
                              {bangGiaPane.promo.badge}
                            </span>
                            <p className="font-headline text-title-lg text-light-on-surface">
                              {bangGiaPane.promo.title}
                            </p>
                            <p className="font-body text-body-sm text-light-on-surface-variant">
                              {bangGiaPane.promo.desc}
                            </p>
                          </div>
                          <Link
                            href={bangGiaPane.promo.ctaHref}
                            onClick={closeMega}
                            className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-light-primary px-4 py-2 font-label text-label-md text-light-on-primary transition-colors hover:bg-light-secondary"
                          >
                            <span>{bangGiaPane.promo.ctaLabel}</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    )}

                    {openMega === 'bac-si' && (
                      <div className="grid grid-cols-12 gap-8">
                        <div className="col-span-5 flex flex-col gap-3">
                          <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                            {bacSiPane.doctorsTitle}
                          </span>
                          <div className="flex flex-col gap-2">
                            {bacSiPane.featuredDoctors.map((doc) => (
                              <Link
                                key={doc.name}
                                href={doc.href}
                                onClick={closeMega}
                                className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-surface-mint"
                              >
                                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-light-outline-variant bg-surface-mint">
                                  <Image
                                    src={getMediaSrc(doc.imageKey)}
                                    alt={doc.name}
                                    fill
                                    sizes="44px"
                                    referrerPolicy="no-referrer"
                                    className="object-cover object-top"
                                  />
                                </div>
                                <div>
                                  <p className="font-headline text-label-lg text-light-on-surface">
                                    {doc.name}
                                  </p>
                                  <p className="font-body text-body-sm text-light-on-surface-variant">
                                    {doc.meta}
                                  </p>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>

                        <div className="col-span-4 flex flex-col gap-3 border-l border-light-outline-variant pl-7">
                          <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                            {bacSiPane.casesTitle}
                          </span>
                          {bacSiPane.casesLinks.map((c) => (
                            <Link
                              key={c.title}
                              href={c.href}
                              onClick={closeMega}
                              className="rounded-lg bg-surface-mint p-3 transition-colors hover:bg-light-primary/10"
                            >
                              <p className="font-headline text-label-lg text-light-primary">
                                {c.title}
                              </p>
                              <p className="font-body text-body-sm text-light-on-surface-variant">
                                {c.desc}
                              </p>
                            </Link>
                          ))}
                        </div>

                        <div className="col-span-3 flex flex-col justify-between rounded-xl border border-light-outline-variant bg-surface-mint p-5">
                          <div className="flex flex-col gap-2">
                            <span className="font-headline text-headline-md tabular-nums text-light-primary">
                              {bacSiPane.promo.stat}
                            </span>
                            <p className="font-headline text-title-md text-light-on-surface">
                              {bacSiPane.promo.title}
                            </p>
                            <p className="font-body text-body-sm text-light-on-surface-variant">
                              {bacSiPane.promo.desc}
                            </p>
                          </div>
                          <Link
                            href={bacSiPane.promo.ctaHref}
                            onClick={closeMega}
                            className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-light-secondary px-4 py-2 font-label text-label-md text-light-on-primary transition-colors hover:bg-light-primary"
                          >
                            <span>{bacSiPane.promo.ctaLabel}</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    )}

                    {openMega === 'lien-he' && (
                      <div className="grid grid-cols-12 gap-8">
                        <div className="col-span-5 flex flex-col gap-3">
                          <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                            {lienHePane.branchesTitle}
                          </span>
                          {CLINICS.map((c) => (
                            <Link
                              key={c.id}
                              href="/lien-he#co-so"
                              onClick={closeMega}
                              className="flex items-start gap-3 rounded-lg border border-light-outline-variant p-3.5 transition-colors hover:bg-surface-mint"
                            >
                              <MapPin
                                className="mt-0.5 h-5 w-5 shrink-0 text-light-primary"
                                aria-hidden="true"
                              />
                              <div>
                                <p className="font-headline text-label-lg text-light-on-surface">
                                  {c.name}
                                </p>
                                <p className="font-body text-body-sm text-light-on-surface-variant">
                                  {c.shortAddress} • {c.parkingShort}
                                </p>
                              </div>
                            </Link>
                          ))}
                        </div>

                        <div className="col-span-4 flex flex-col gap-3 border-l border-light-outline-variant pl-7">
                          <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                            {lienHePane.supportTitle}
                          </span>
                          <div className="flex items-start gap-3">
                            <Clock
                              className="mt-0.5 h-5 w-5 shrink-0 text-light-secondary"
                              aria-hidden="true"
                            />
                            <div>
                              <p className="font-headline text-label-lg text-light-on-surface">
                                {CLINIC_CONTACT.hoursShort}
                              </p>
                              <p className="font-body text-body-sm text-light-on-surface-variant">
                                Làm việc xuyên trưa, hỗ trợ đặt lịch ngoài giờ
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Phone
                              className="mt-0.5 h-5 w-5 shrink-0 text-light-secondary"
                              aria-hidden="true"
                            />
                            <div>
                              <p className="font-headline text-label-lg tabular-nums text-light-on-surface">
                                Hotline: {CLINIC_CONTACT.hotlineDisplay}
                              </p>
                              <p className="font-body text-body-sm text-light-on-surface-variant">
                                Email: {CLINIC_CONTACT.email}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="col-span-3 flex flex-col justify-between rounded-xl bg-light-primary p-5 text-light-on-primary">
                          <div className="flex flex-col gap-2">
                            <span className="font-label text-label-sm text-champagne-gold-soft">
                              {lienHePane.promo.badge}
                            </span>
                            <p className="font-headline text-title-lg">{lienHePane.promo.title}</p>
                            <p className="font-body text-body-sm opacity-90">
                              {lienHePane.promo.desc}
                            </p>
                          </div>
                          <Link
                            href={lienHePane.promo.ctaHref}
                            onClick={closeMega}
                            className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-champagne-gold-soft px-4 py-2 font-label text-label-md text-light-on-surface transition-colors hover:bg-surface-card"
                          >
                            <span>{lienHePane.promo.ctaLabel}</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[60] bg-light-on-surface/50 backdrop-blur-xs lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              key="mobile-drawer"
              id="mobile-nav-drawer"
              aria-label="Menu điều hướng di động"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-[60] flex w-full max-w-sm flex-col justify-between bg-surface-card shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-light-outline-variant px-6 py-4">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <span className="font-headline text-title-lg font-bold text-light-primary">
                    {CLINIC_CONTACT.brand}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    • {CLINIC_CONTACT.subBrand}
                  </span>
                </Link>
                <button
                  type="button"
                  aria-label="Đóng menu điều hướng"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-outline-variant text-light-on-surface hover:bg-surface-mint"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav data-lenis-prevent className="flex flex-1 flex-col gap-2 overflow-y-auto px-6 py-6">
                {NAV_LINKS.map((item) => {
                  const isActive = item.key === activePage;
                  return (
                    <Link
                      key={item.key}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-4 py-3.5 font-headline text-title-md transition-colors',
                        isActive
                          ? 'bg-surface-mint text-light-primary'
                          : 'text-light-on-surface hover:bg-surface-mint'
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronRight
                        className={cn(
                          'h-5 w-5',
                          isActive ? 'text-light-primary' : 'text-light-on-surface-variant'
                        )}
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}

                <div className="mt-4 flex flex-col gap-2.5 border-t border-light-outline-variant pt-5">
                  <span className="px-1 font-label text-label-sm text-light-secondary">
                    Truy cập nhanh
                  </span>
                  <Link
                    href="/dich-vu"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg bg-surface-mint px-4 py-3 font-body text-body-md text-light-on-surface hover:bg-light-primary/10"
                  >
                    Niềng răng trong suốt Invisalign
                  </Link>
                  <Link
                    href="/bang-gia#bang-gia-chi-tiet"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg bg-surface-mint px-4 py-3 font-body text-body-md text-light-on-surface hover:bg-light-primary/10"
                  >
                    Tra cứu bảng giá &amp; trả góp 0%
                  </Link>
                  <Link
                    href="/bac-si#thu-vien-case"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg bg-surface-mint px-4 py-3 font-body text-body-md text-light-on-surface hover:bg-light-primary/10"
                  >
                    Thư viện ca điều trị Trước – Sau
                  </Link>
                </div>
              </nav>

              <div className="flex flex-col gap-3 border-t border-light-outline-variant bg-surface-mint p-6">
                <div className="flex items-center justify-between text-body-sm">
                  <span className="text-light-on-surface-variant">Hotline hỗ trợ</span>
                  <a
                    href={CLINIC_CONTACT.hotlineTel}
                    className="font-headline text-title-md tabular-nums text-light-primary"
                  >
                    {CLINIC_CONTACT.hotlineDisplay}
                  </a>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href={zaloHref}
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-champagne-gold bg-champagne-gold-soft px-4 py-2.5 font-label text-label-md text-light-on-surface"
                  >
                    <MessageCircle className="h-4 w-4 text-light-primary" aria-hidden="true" />
                    <span>Zalo tư vấn</span>
                  </Link>
                  <Link
                    href={bookingHref}
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-light-secondary px-4 py-2.5 font-label text-label-md text-light-on-primary"
                  >
                    <span>Đặt lịch khám</span>
                  </Link>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
