'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { CLINIC_CONTACT } from '@/data/clinics';
import { FOOTER_DATA } from '@/data/navigation';
import { scrollToTarget } from './SmoothScroll';

export function SiteFooter() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    function onScroll() {
      setShowTop(window.scrollY > 320);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function scrollToTop() {
    scrollToTarget(0, { duration: 1.0 });
  }

  return (
    <>
      <footer className="border-t border-light-outline-variant bg-surface-card py-12">
        <div className="mx-auto max-w-7xl px-gutter-lg lg:px-page-margin">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="flex flex-col gap-3 md:col-span-5">
              <span className="font-headline text-title-lg font-bold text-light-primary">
                {CLINIC_CONTACT.brand}
              </span>
              <p className="max-w-sm font-body text-body-md text-light-on-surface-variant">
                {FOOTER_DATA.description}
              </p>
            </div>
            <div className="flex flex-col gap-2 md:col-span-3">
              <span className="font-headline text-title-md text-light-on-surface">Điều hướng</span>
              {FOOTER_DATA.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-body text-body-sm text-light-on-surface-variant transition-colors hover:text-light-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-2 md:col-span-4">
              <span className="font-headline text-title-md text-light-on-surface">
                {FOOTER_DATA.assuranceTitle}
              </span>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {FOOTER_DATA.assuranceDesc}
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-light-outline-variant pt-6 sm:flex-row">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              {FOOTER_DATA.copyright}
            </span>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            id="page-top-btn"
            aria-label="Lên đầu trang"
            title="Lên đầu trang"
            onClick={scrollToTop}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-champagne-gold bg-light-primary text-light-on-primary ambient-shadow-lg transition-colors hover:bg-light-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary sm:bottom-7 sm:right-7"
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
