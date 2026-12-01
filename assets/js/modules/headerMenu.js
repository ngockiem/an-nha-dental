/**
 * Module Điều khiển Header:
 * 1. Desktop Mega Menu (hover, click, indicator trượt mượt, ESC & click-outside)
 * 2. Mobile Navigation Drawer (mở/đóng mượt, khóa scroll nền, tự đóng khi chọn link)
 */
(function (global) {
  const AnNhaApp = (global.AnNhaApp = global.AnNhaApp || {});

  function initHeaderMenu() {
    const header = document.getElementById('site-header');
    const panel = document.getElementById('mega-menu-panel');

    if (header && panel) {
      const nav = header.querySelector('nav');
      const triggers = Array.from(header.querySelectorAll('[data-mega-trigger]'));
      const panes = Array.from(panel.querySelectorAll('[data-mega-pane]'));
      let activeKey = null;
      let activeIndex = -1;
      let closeTimer = null;

      let indicator = null;
      if (nav) {
        nav.classList.add('relative');
        indicator = document.createElement('span');
        indicator.className = 'pointer-events-none absolute -bottom-1.5 left-0 h-0.5 rounded-full bg-light-primary opacity-0 transition-all duration-300 ease-out';
        indicator.style.width = '0px';
        nav.appendChild(indicator);
      }

      function moveIndicator(btn) {
        if (!indicator || !nav) return;
        if (!btn) {
          indicator.style.opacity = '0';
          return;
        }
        const navRect = nav.getBoundingClientRect();
        const btnRect = btn.getBoundingClientRect();
        indicator.style.left = (btnRect.left - navRect.left) + 'px';
        indicator.style.width = btnRect.width + 'px';
        indicator.style.opacity = '1';
      }

      function openMega(key) {
        clearTimeout(closeTimer);
        const nextIndex = triggers.findIndex((b) => b.dataset.megaTrigger === key);
        const isAlreadyOpen = activeKey !== null;
        const dir = isAlreadyOpen && activeIndex !== -1 && nextIndex !== activeIndex
          ? (nextIndex > activeIndex ? 1 : -1)
          : 0;

        activeKey = key;
        activeIndex = nextIndex;

        panel.classList.remove('pointer-events-none', 'opacity-0', '-translate-y-2');
        panel.classList.add('pointer-events-auto', 'opacity-100', 'translate-y-0');
        panel.setAttribute('aria-hidden', 'false');

        panes.forEach((p) => {
          const isMatch = p.dataset.megaPane === key;
          if (isMatch) {
            p.classList.remove('hidden');
            p.classList.add('grid');
            p.style.transition = 'none';
            p.style.opacity = '0';
            p.style.transform = dir !== 0 ? `translateX(${dir * 28}px)` : 'translateY(6px)';
            void p.offsetWidth;
            requestAnimationFrame(() => {
              p.style.transition = 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease';
              p.style.opacity = '1';
              p.style.transform = 'translateX(0) translateY(0)';
            });
          } else {
            p.classList.add('hidden');
            p.classList.remove('grid');
          }
        });

        let activeBtn = null;
        triggers.forEach((btn) => {
          const isMatch = btn.dataset.megaTrigger === key;
          if (isMatch) activeBtn = btn;
          btn.setAttribute('aria-expanded', isMatch ? 'true' : 'false');
          const icon = btn.querySelector('.material-symbols-outlined');
          if (icon) icon.classList.toggle('rotate-180', isMatch);
        });
        moveIndicator(activeBtn);
      }

      function closeMega() {
        activeKey = null;
        activeIndex = -1;
        panel.classList.remove('pointer-events-auto', 'opacity-100', 'translate-y-0');
        panel.classList.add('pointer-events-none', 'opacity-0', '-translate-y-2');
        panel.setAttribute('aria-hidden', 'true');
        triggers.forEach((btn) => {
          btn.setAttribute('aria-expanded', 'false');
          const icon = btn.querySelector('.material-symbols-outlined');
          if (icon) icon.classList.remove('rotate-180');
        });
        moveIndicator(null);
      }

      triggers.forEach((btn) => {
        btn.addEventListener('mouseenter', () => openMega(btn.dataset.megaTrigger));
        btn.addEventListener('focus', () => openMega(btn.dataset.megaTrigger));
      });

      header.addEventListener('mouseenter', () => clearTimeout(closeTimer));
      header.addEventListener('mouseleave', () => {
        closeTimer = setTimeout(closeMega, 180);
      });

      panel.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => closeMega());
      });

      document.addEventListener('click', (e) => {
        if (!header.contains(e.target)) closeMega();
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMega();
      });
    }

    // Mobile Navigation Drawer
    const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');
    const drawer = document.getElementById('mobile-nav-drawer');
    const backdrop = document.getElementById('mobile-nav-backdrop');

    if (openBtn && closeBtn && drawer && backdrop) {
      function openMobileMenu() {
        backdrop.classList.remove('hidden');
        requestAnimationFrame(() => {
          backdrop.classList.remove('opacity-0');
          backdrop.classList.add('opacity-100');
          drawer.classList.remove('translate-x-full');
          drawer.classList.add('translate-x-0');
        });
        drawer.setAttribute('aria-hidden', 'false');
        openBtn.setAttribute('aria-expanded', 'true');
        document.body.classList.add('menu-open');
      }

      function closeMobileMenu() {
        backdrop.classList.remove('opacity-100');
        backdrop.classList.add('opacity-0');
        drawer.classList.remove('translate-x-0');
        drawer.classList.add('translate-x-full');
        drawer.setAttribute('aria-hidden', 'true');
        openBtn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
        setTimeout(() => {
          if (drawer.classList.contains('translate-x-full')) {
            backdrop.classList.add('hidden');
          }
        }, 250);
      }

      openBtn.addEventListener('click', openMobileMenu);
      closeBtn.addEventListener('click', closeMobileMenu);
      backdrop.addEventListener('click', closeMobileMenu);
      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMobileMenu);
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.getAttribute('aria-hidden') === 'false') {
          closeMobileMenu();
        }
      });
    }
    // Fix header at top when scrolling past top demo notice bar (desktop & mobile)
    const demoNoticeBar = document.getElementById('demo-notice-bar');
    const siteHeaderSpacer = document.getElementById('site-header-spacer');
    if (header && siteHeaderSpacer) {
      let isHeaderFixed = false;

      function syncStickyHeader() {
        const noticeHeight = demoNoticeBar ? demoNoticeBar.offsetHeight : 0;
        const scrollTop = global.scrollY || global.pageYOffset || 0;
        const headerHeight = header.offsetHeight;
        document.documentElement.style.setProperty('--site-header-h', headerHeight + 'px');

        const shouldFix = scrollTop >= noticeHeight;
        if (shouldFix !== isHeaderFixed) {
          isHeaderFixed = shouldFix;
          header.classList.toggle('fixed', shouldFix);
          header.classList.toggle('top-0', shouldFix);
          header.classList.toggle('left-0', shouldFix);
          header.classList.toggle('right-0', shouldFix);
          header.classList.toggle('shadow-sm', shouldFix);
          header.classList.toggle('relative', !shouldFix);
        }
        siteHeaderSpacer.style.height = shouldFix ? headerHeight + 'px' : '0px';
      }

      syncStickyHeader();
      global.addEventListener('scroll', syncStickyHeader, { passive: true });
      global.addEventListener('resize', syncStickyHeader);
    }

    // Smooth Page Top Button
    const pageTopBtn = document.getElementById('page-top-btn');
    if (pageTopBtn) {
      let scrollAnimId = null;

      let prevScrollBehavior = '';

      function cancelScrollAnim() {
        if (scrollAnimId !== null) {
          cancelAnimationFrame(scrollAnimId);
          scrollAnimId = null;
          document.documentElement.style.scrollBehavior = prevScrollBehavior;
        }
      }

      function togglePageTopBtn() {
        const shouldShow = (global.scrollY || global.pageYOffset || 0) > 320;
        pageTopBtn.classList.toggle('opacity-100', shouldShow);
        pageTopBtn.classList.toggle('translate-y-0', shouldShow);
        pageTopBtn.classList.toggle('pointer-events-auto', shouldShow);
        pageTopBtn.classList.toggle('opacity-0', !shouldShow);
        pageTopBtn.classList.toggle('translate-y-3', !shouldShow);
        pageTopBtn.classList.toggle('pointer-events-none', !shouldShow);
      }

      function smoothScrollToTop() {
        const startY = global.scrollY || global.pageYOffset || 0;
        if (startY <= 0) return;

        const prefersReduced = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) {
          global.scrollTo(0, 0);
          return;
        }

        cancelScrollAnim();
        prevScrollBehavior = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = 'auto';

        const duration = Math.min(720, Math.max(420, startY * 0.32));
        const startTime = performance.now();

        function step(now) {
          const elapsed = now - startTime;
          const progress = Math.min(1, elapsed / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          global.scrollTo(0, Math.round(startY * (1 - eased)));
          if (progress < 1) {
            scrollAnimId = requestAnimationFrame(step);
          } else {
            scrollAnimId = null;
            document.documentElement.style.scrollBehavior = prevScrollBehavior;
          }
        }

        scrollAnimId = requestAnimationFrame(step);
      }

      global.addEventListener('scroll', togglePageTopBtn, { passive: true });
      global.addEventListener('wheel', cancelScrollAnim, { passive: true });
      global.addEventListener('touchstart', cancelScrollAnim, { passive: true });
      pageTopBtn.addEventListener('click', smoothScrollToTop);
      togglePageTopBtn();
    }
  }

  AnNhaApp.headerMenu = {
    init: initHeaderMenu,
  };
})(window);
