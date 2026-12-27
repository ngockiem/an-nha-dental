'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function getStickyScrollOffset(includeSubnav = true): number {
  if (typeof window === 'undefined') return 0;
  const header = document.getElementById('site-header');
  const headerHeight = header ? header.offsetHeight : 73;
  const subnav =
    includeSubnav && window.innerWidth >= 1024
      ? document.getElementById('service-subnav')
      : null;
  const subnavHeight = subnav ? subnav.offsetHeight : 0;
  return -(headerHeight + subnavHeight + 16);
}

export function scrollToTarget(
  target: number | string | HTMLElement,
  options?: { offset?: number; duration?: number; immediate?: boolean }
) {
  if (typeof window === 'undefined') return;
  const lenis = window.__lenis;

  if (lenis) {
    lenis.scrollTo(target, {
      offset: options?.offset ?? 0,
      duration: options?.duration ?? 1.05,
      immediate: options?.immediate ?? false,
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({
      top: target,
      behavior: options?.immediate ? 'auto' : 'smooth',
    });
    return;
  }

  const el =
    typeof target === 'string'
      ? document.getElementById(target.replace(/^#/, ''))
      : target;

  if (el) {
    const top =
      el.getBoundingClientRect().top + window.scrollY + (options?.offset ?? 0);
    window.scrollTo({
      top: Math.max(0, top),
      behavior: options?.immediate ? 'auto' : 'smooth',
    });
  }
}

export function SmoothScroll() {
  const pathname = usePathname() || '/';
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
      prevent: (node) => Boolean(node.closest('[data-lenis-prevent]')),
    });

    window.__lenis = lenis;

    const syncLockState = () => {
      const locked =
        document.body.classList.contains('menu-open') ||
        document.body.classList.contains('drawer-open');
      if (locked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    syncLockState();
    const observer = new MutationObserver(syncLockState);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['class'],
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const handleAnchorClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const targetEl = e.target as HTMLElement | null;
      const anchor = targetEl?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor || anchor.target === '_blank') return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref || rawHref === '#') return;

      let hash = '';
      if (rawHref.startsWith('#')) {
        hash = rawHref.slice(1);
      } else {
        try {
          const url = new URL(anchor.href, window.location.origin);
          if (
            url.origin === window.location.origin &&
            url.pathname === window.location.pathname &&
            url.hash.length > 1
          ) {
            hash = url.hash.slice(1);
          }
        } catch {
          return;
        }
      }

      if (!hash) return;
      const destination = document.getElementById(decodeURIComponent(hash));
      if (!destination) return;

      e.preventDefault();
      lenis.start();
      lenis.scrollTo(destination, {
        offset: getStickyScrollOffset(),
        duration: 1.05,
      });
      window.history.replaceState(null, '', `#${hash}`);
    };

    document.addEventListener('click', handleAnchorClick);

    const handleReducedMotionChange = (ev: MediaQueryListEvent) => {
      if (ev.matches) {
        window.cancelAnimationFrame(rafId);
        lenis.destroy();
        if (window.__lenis === lenis) delete window.__lenis;
      }
    };
    mediaQuery.addEventListener('change', handleReducedMotionChange);

    return () => {
      mediaQuery.removeEventListener('change', handleReducedMotionChange);
      document.removeEventListener('click', handleAnchorClick);
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      if (window.__lenis === lenis) {
        delete window.__lenis;
      }
    };
  }, []);

  useEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    const hash = window.location.hash.slice(1);
    if (hash) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(decodeURIComponent(hash));
        if (el) {
          scrollToTarget(el, {
            offset: getStickyScrollOffset(),
            duration: 0.9,
          });
        }
      }, 80);
      return () => window.clearTimeout(timer);
    }

    scrollToTarget(0, { immediate: true });
  }, [pathname]);

  return null;
}
