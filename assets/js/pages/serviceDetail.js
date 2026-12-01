/**
 * Trang Chi tiết Dịch vụ — Niềng răng trong suốt (dich-vu.html)
 */
(function (global) {
  document.addEventListener('DOMContentLoaded', () => {
    const { AnNhaData, AnNhaApp } = global;
    const { media, serviceDetailInvisalign } = AnNhaData;

    AnNhaApp.layout.init('dich-vu');

    // 1. Hero Image
    const heroImg = document.getElementById('svc-detail-hero-img');
    if (heroImg) {
      heroImg.src = media.getSrc('svc_ortho_hero');
      heroImg.alt = media.getAlt('svc_ortho_hero');
    }

    // 2. Render Candidates Checklist
    const candidatesEl = document.getElementById('svc-candidates-list');
    if (candidatesEl) {
      candidatesEl.innerHTML = serviceDetailInvisalign.candidates.map((text) => `
        <li class="flex items-start gap-3">
          <span class="material-symbols-outlined text-title-lg text-light-secondary shrink-0" aria-hidden="true">check_circle</span>
          <span class="font-body text-body-md text-light-on-surface">${text}</span>
        </li>
      `).join('');
    }

    // 3. Render 4 Bento Benefit Cards
    const benefitsEl = document.getElementById('uu-diem');
    if (benefitsEl) {
      benefitsEl.innerHTML = serviceDetailInvisalign.benefits.map((b) => `
        <article class="flex flex-col gap-3 rounded-xl border border-light-outline-variant bg-surface-mint p-6">
          <div class="flex h-11 w-11 items-center justify-center rounded-lg bg-surface-card text-light-primary shadow-sm">
            <span class="material-symbols-outlined text-title-lg" aria-hidden="true">${b.icon}</span>
          </div>
          <h3 class="font-headline text-title-lg text-light-on-surface">${b.title}</h3>
          <p class="font-body text-body-md text-light-on-surface-variant text-pretty">${b.desc}</p>
        </article>
      `).join('');
    }

    // 4. Render 5-Step Medical Procedure Timeline
    const stepsEl = document.getElementById('svc-steps-grid');
    if (stepsEl) {
      stepsEl.innerHTML = serviceDetailInvisalign.steps.map((s) => `
        <article class="flex flex-col gap-3 rounded-xl border border-light-outline-variant bg-surface-card p-5 ambient-shadow">
          <span class="inline-flex w-fit items-center rounded-full border border-champagne-gold bg-champagne-gold-soft px-3 py-1 font-headline text-label-lg text-light-primary tabular-nums">${s.number}</span>
          <h3 class="font-headline text-label-lg text-light-on-surface text-balance">${s.title}</h3>
          <p class="font-body text-body-sm text-light-on-surface-variant text-pretty">${s.desc}</p>
        </article>
      `).join('');
    }

    // 5. Render 3 Tier Package Comparison Cards
    const packagesEl = document.getElementById('svc-packages-grid');
    if (packagesEl) {
      packagesEl.innerHTML = serviceDetailInvisalign.packages.map((pkg) => {
        if (pkg.highlighted) {
          return `
            <article class="flex h-full flex-col justify-between gap-6 rounded-xl border-2 border-light-primary bg-surface-mint p-6 lg:p-8 ambient-shadow-lg">
              <div class="flex flex-col gap-4">
                <div class="flex items-center justify-between gap-2">
                  <span class="inline-flex rounded-full bg-light-primary px-3 py-1 font-label text-label-sm text-light-on-primary">${pkg.badge}</span>
                  <span class="font-label text-label-sm text-light-secondary">${pkg.secondaryBadge}</span>
                </div>
                <div class="flex flex-col gap-1">
                  <h3 class="font-headline text-headline-sm text-light-primary">${pkg.title}</h3>
                </div>
                <div class="font-headline text-headline-md text-light-primary tabular-nums">${pkg.price}</div>
                <ul class="flex flex-col gap-2.5 border-t border-light-outline-variant pt-4 font-body text-body-md text-light-on-surface">
                  ${pkg.features.map((f) => `
                    <li class="flex items-center gap-2">
                      <span class="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">${f.icon}</span>
                      <span>${f.text}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>
              <a href="${pkg.ctaHref}" class="inline-flex w-full items-center justify-center rounded-full bg-light-secondary px-6 py-3 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-primary">
                Chọn gói này
              </a>
            </article>
          `;
        }
        return `
          <article class="flex h-full flex-col justify-between gap-6 rounded-xl border border-light-outline-variant bg-surface-card p-6 lg:p-8 ambient-shadow">
            <div class="flex flex-col gap-4">
              <div class="flex flex-col gap-1">
                <span class="font-label text-label-sm text-light-on-surface-variant">${pkg.kicker}</span>
                <h3 class="font-headline text-headline-sm text-light-on-surface">${pkg.title}</h3>
              </div>
              <div class="font-headline text-headline-md text-light-primary tabular-nums">${pkg.price}</div>
              <ul class="flex flex-col gap-2.5 border-t border-light-outline-variant pt-4 font-body text-body-md text-light-on-surface-variant">
                ${pkg.features.map((f) => `
                  <li class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">${f.icon}</span>
                    <span>${f.text}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
            <a href="${pkg.ctaHref}" class="inline-flex w-full items-center justify-center rounded-full border border-light-outline-variant bg-surface-card px-6 py-3 font-label text-label-lg text-light-primary transition-colors duration-state-change hover:bg-surface-mint">
              Chọn gói này
            </a>
          </article>
        `;
      }).join('');
    }

    // 6. Render FAQ Accordion
    const faqListEl = document.getElementById('svc-faq-list');
    if (faqListEl) {
      faqListEl.innerHTML = serviceDetailInvisalign.faqs.map((faq) => `
        <div class="rounded-xl border border-light-outline-variant bg-surface-card overflow-hidden">
          <button type="button" aria-expanded="${faq.defaultOpen ? 'true' : 'false'}" class="faq-trigger flex w-full items-center justify-between gap-4 px-6 py-4 text-left">
            <span class="font-headline text-title-md text-light-on-surface">${faq.question}</span>
            <span class="material-symbols-outlined text-title-lg text-light-primary faq-icon ${faq.defaultOpen ? 'rotate-180' : ''}" aria-hidden="true">expand_more</span>
          </button>
          <div class="faq-panel" style="grid-template-rows: ${faq.defaultOpen ? '1fr' : '0fr'}; opacity: ${faq.defaultOpen ? '1' : '0'};">
            <div>
              <div class="px-6 pb-5 font-body text-body-md text-light-on-surface-variant">${faq.answer}</div>
            </div>
          </div>
        </div>
      `).join('');

      AnNhaApp.faqAccordion.init(faqListEl);
    }

    // 7. Sticky Sub-Navigation Smooth Scroll & Scrollspy
    function setActiveSubnav(targetId) {
      document.querySelectorAll('.subnav-link').forEach((link) => {
        const isActive = link.getAttribute('href') === '#' + targetId;
        link.classList.toggle('text-light-primary', isActive);
        link.classList.toggle('text-light-on-surface-variant', !isActive);
      });
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const targetId = href.slice(1);
        const target = document.getElementById(targetId);
        if (!target) return;

        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });

        if (anchor.classList.contains('subnav-link')) {
          setActiveSubnav(targetId);
        }

        target.classList.add('ring-2', 'ring-light-primary/35', 'ring-offset-4', 'transition-shadow', 'duration-500');
        setTimeout(() => {
          target.classList.remove('ring-2', 'ring-light-primary/35', 'ring-offset-4');
        }, 1200);
      });
    });

    const sectionIds = ['doi-tuong', 'uu-diem', 'quy-trinh', 'bang-gia-goi', 'cau-hoi'];
    global.addEventListener('scroll', () => {
      const header = document.getElementById('site-header');
      const subnav = document.getElementById('service-subnav');
      const isDesktop = global.innerWidth >= 1024;
      const headerHeight = header ? header.offsetHeight : 73;
      const subnavHeight = isDesktop && subnav ? subnav.offsetHeight : 0;
      const offset = headerHeight + subnavHeight + 32;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }
      setActiveSubnav(current);
    }, { passive: true });
  });
})(window);
