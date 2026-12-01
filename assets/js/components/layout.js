/**
 * Shared Layout Renderer: Header (Logo SVG, Desktop Mega Menu, Mobile Drawer) & Footer
 * Giúp bảo dưỡng cấu trúc điều hướng tại một nơi duy nhất và dễ nâng cấp sang React/Next.js Layout.
 */
(function (global) {
  const AnNhaApp = (global.AnNhaApp = global.AnNhaApp || {});

  function getBookingHref(activePage) {
    if (activePage === 'home') return '#dat-lich';
    if (activePage === 'dich-vu') return '#dat-lich-dich-vu';
    if (activePage === 'lien-he') return '#form-dat-lich';
    return './lien-he.html#form-dat-lich';
  }

  function getZaloHref(activePage) {
    if (activePage === 'home') return '#lien-he';
    if (activePage === 'lien-he') return '#ho-tro-khan';
    return './lien-he.html#ho-tro-khan';
  }

  function renderMegaPanes() {
    const { megaPanes } = global.AnNhaData.navigation;
    const { clinics, clinicContact } = global.AnNhaData;
    const { media } = global.AnNhaData;

    const dichVu = megaPanes['dich-vu'];
    const bangGia = megaPanes['bang-gia'];
    const bacSi = megaPanes['bac-si'];
    const lienHe = megaPanes['lien-he'];

    return `
      <!-- Pane 1: Dịch vụ -->
      <div data-mega-pane="dich-vu" class="mega-pane hidden grid-cols-12 gap-8">
        <div class="col-span-5 flex flex-col gap-3">
          <span class="font-label text-label-sm text-light-secondary uppercase tracking-wider">${dichVu.servicesTitle}</span>
          <div class="grid grid-cols-1 gap-2">
            ${dichVu.services.map((item) => `
              <a href="${item.href}" class="group flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-surface-mint">
                <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-mint text-light-primary group-hover:bg-light-primary group-hover:text-light-on-primary transition-colors">
                  <span class="material-symbols-outlined text-title-md" aria-hidden="true">${item.icon}</span>
                </span>
                <div class="flex flex-col">
                  <span class="font-headline text-title-md text-light-on-surface group-hover:text-light-primary">${item.title}</span>
                  <span class="font-body text-body-sm text-light-on-surface-variant">${item.desc}</span>
                </div>
              </a>
            `).join('')}
          </div>
        </div>

        <div class="col-span-4 flex flex-col gap-3 border-l border-light-outline-variant pl-7">
          <span class="font-label text-label-sm text-light-secondary uppercase tracking-wider">${dichVu.techTitle}</span>
          ${dichVu.techItems.map((tech) => `
            <a href="${tech.href}" class="flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-surface-mint">
              <span class="material-symbols-outlined text-title-lg text-light-secondary shrink-0" aria-hidden="true">${tech.icon}</span>
              <div>
                <p class="font-headline text-label-lg text-light-on-surface">${tech.title}</p>
                <p class="font-body text-body-sm text-light-on-surface-variant">${tech.desc}</p>
              </div>
            </a>
          `).join('')}
          <a href="./dich-vu.html" class="mt-1 inline-flex items-center gap-1.5 px-2.5 font-label text-label-md text-light-primary hover:text-light-secondary">
            <span>Xem chi tiết phác đồ Niềng răng</span>
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
          </a>
        </div>

        <div class="col-span-3 flex flex-col justify-between rounded-xl bg-light-primary p-5 text-light-on-primary">
          <div class="flex flex-col gap-2">
            <span class="inline-flex w-fit rounded-full bg-champagne-gold-soft px-2.5 py-0.5 font-label text-label-sm text-light-primary">${dichVu.promo.badge}</span>
            <p class="font-headline text-title-lg">${dichVu.promo.title}</p>
            <p class="font-body text-body-sm opacity-90">${dichVu.promo.desc}</p>
          </div>
          <a href="${dichVu.promo.ctaHref}" class="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-champagne-gold-soft px-4 py-2 font-label text-label-md text-light-on-surface hover:bg-surface-card transition-colors">
            <span>${dichVu.promo.ctaLabel}</span>
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
          </a>
        </div>
      </div>

      <!-- Pane 2: Bảng giá -->
      <div data-mega-pane="bang-gia" class="mega-pane hidden grid-cols-12 gap-8">
        <div class="col-span-5 flex flex-col gap-3">
          <span class="font-label text-label-sm text-light-secondary uppercase tracking-wider">${bangGia.listTitle}</span>
          <div class="divide-y divide-light-outline-variant rounded-xl border border-light-outline-variant bg-light-surface">
            ${bangGia.items.map((row) => `
              <a href="${row.href}" class="flex items-center justify-between px-4 py-3 hover:bg-surface-mint transition-colors">
                <span class="font-headline text-label-lg text-light-on-surface">${row.name}</span>
                <span class="font-headline text-label-lg text-light-primary tabular-nums">${row.price}</span>
              </a>
            `).join('')}
          </div>
        </div>

        <div class="col-span-4 flex flex-col gap-3 border-l border-light-outline-variant pl-7">
          <span class="font-label text-label-sm text-light-secondary uppercase tracking-wider">${bangGia.policyTitle}</span>
          ${bangGia.policies.map((pol) => `
            <div class="flex items-start gap-3 rounded-lg bg-surface-mint p-3.5">
              <span class="material-symbols-outlined text-title-lg text-light-primary shrink-0" aria-hidden="true">${pol.icon}</span>
              <div>
                <p class="font-headline text-label-lg text-light-on-surface">${pol.title}</p>
                <p class="font-body text-body-sm text-light-on-surface-variant">${pol.desc}</p>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="col-span-3 flex flex-col justify-between rounded-xl border border-champagne-gold bg-champagne-gold-soft p-5">
          <div class="flex flex-col gap-2">
            <span class="font-label text-label-sm text-light-primary">${bangGia.promo.badge}</span>
            <p class="font-headline text-title-lg text-light-on-surface">${bangGia.promo.title}</p>
            <p class="font-body text-body-sm text-light-on-surface-variant">${bangGia.promo.desc}</p>
          </div>
          <a href="${bangGia.promo.ctaHref}" class="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-light-primary px-4 py-2 font-label text-label-md text-light-on-primary hover:bg-light-secondary transition-colors">
            <span>${bangGia.promo.ctaLabel}</span>
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
          </a>
        </div>
      </div>

      <!-- Pane 3: Bác sĩ & Kết quả -->
      <div data-mega-pane="bac-si" class="mega-pane hidden grid-cols-12 gap-8">
        <div class="col-span-5 flex flex-col gap-3">
          <span class="font-label text-label-sm text-light-secondary uppercase tracking-wider">${bacSi.doctorsTitle}</span>
          <div class="flex flex-col gap-2">
            ${bacSi.featuredDoctors.map((doc) => `
              <a href="${doc.href}" class="flex items-center gap-3 rounded-lg p-2 hover:bg-surface-mint transition-colors">
                <img src="${media.getSrc(doc.imageKey)}" alt="${doc.name}" referrerpolicy="no-referrer" class="h-11 w-11 rounded-full object-cover object-top border border-light-outline-variant">
                <div>
                  <p class="font-headline text-label-lg text-light-on-surface">${doc.name}</p>
                  <p class="font-body text-body-sm text-light-on-surface-variant">${doc.meta}</p>
                </div>
              </a>
            `).join('')}
          </div>
        </div>

        <div class="col-span-4 flex flex-col gap-3 border-l border-light-outline-variant pl-7">
          <span class="font-label text-label-sm text-light-secondary uppercase tracking-wider">${bacSi.casesTitle}</span>
          ${bacSi.casesLinks.map((c) => `
            <a href="${c.href}" class="rounded-lg bg-surface-mint p-3 hover:bg-light-primary/10 transition-colors">
              <p class="font-headline text-label-lg text-light-primary">${c.title}</p>
              <p class="font-body text-body-sm text-light-on-surface-variant">${c.desc}</p>
            </a>
          `).join('')}
        </div>

        <div class="col-span-3 flex flex-col justify-between rounded-xl bg-surface-mint p-5 border border-light-outline-variant">
          <div class="flex flex-col gap-2">
            <span class="font-headline text-headline-md text-light-primary tabular-nums">${bacSi.promo.stat}</span>
            <p class="font-headline text-title-md text-light-on-surface">${bacSi.promo.title}</p>
            <p class="font-body text-body-sm text-light-on-surface-variant">${bacSi.promo.desc}</p>
          </div>
          <a href="${bacSi.promo.ctaHref}" class="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-light-secondary px-4 py-2 font-label text-label-md text-light-on-primary hover:bg-light-primary transition-colors">
            <span>${bacSi.promo.ctaLabel}</span>
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
          </a>
        </div>
      </div>

      <!-- Pane 4: Liên hệ -->
      <div data-mega-pane="lien-he" class="mega-pane hidden grid-cols-12 gap-8">
        <div class="col-span-5 flex flex-col gap-3">
          <span class="font-label text-label-sm text-light-secondary uppercase tracking-wider">${lienHe.branchesTitle}</span>
          ${clinics.map((c) => `
            <a href="./lien-he.html#co-so" class="flex items-start gap-3 rounded-lg border border-light-outline-variant p-3.5 hover:bg-surface-mint transition-colors">
              <span class="material-symbols-outlined text-title-lg text-light-primary shrink-0" aria-hidden="true">location_on</span>
              <div>
                <p class="font-headline text-label-lg text-light-on-surface">${c.name}</p>
                <p class="font-body text-body-sm text-light-on-surface-variant">${c.shortAddress} • ${c.parkingShort}</p>
              </div>
            </a>
          `).join('')}
        </div>

        <div class="col-span-4 flex flex-col gap-3 border-l border-light-outline-variant pl-7">
          <span class="font-label text-label-sm text-light-secondary uppercase tracking-wider">${lienHe.supportTitle}</span>
          <div class="flex items-start gap-3">
            <span class="material-symbols-outlined text-title-lg text-light-secondary shrink-0" aria-hidden="true">schedule</span>
            <div>
              <p class="font-headline text-label-lg text-light-on-surface">${clinicContact.hoursShort}</p>
              <p class="font-body text-body-sm text-light-on-surface-variant">Làm việc xuyên trưa, hỗ trợ đặt lịch ngoài giờ</p>
            </div>
          </div>
          <div class="flex items-start gap-3">
            <span class="material-symbols-outlined text-title-lg text-light-secondary shrink-0" aria-hidden="true">call</span>
            <div>
              <p class="font-headline text-label-lg text-light-on-surface tabular-nums">Hotline: ${clinicContact.hotlineDisplay}</p>
              <p class="font-body text-body-sm text-light-on-surface-variant">Email: ${clinicContact.email}</p>
            </div>
          </div>
        </div>

        <div class="col-span-3 flex flex-col justify-between rounded-xl bg-light-primary p-5 text-light-on-primary">
          <div class="flex flex-col gap-2">
            <span class="font-label text-label-sm text-champagne-gold-soft">${lienHe.promo.badge}</span>
            <p class="font-headline text-title-lg">${lienHe.promo.title}</p>
            <p class="font-body text-body-sm opacity-90">${lienHe.promo.desc}</p>
          </div>
          <a href="${lienHe.promo.ctaHref}" class="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-champagne-gold-soft px-4 py-2 font-label text-label-md text-light-on-surface hover:bg-surface-card transition-colors">
            <span>${lienHe.promo.ctaLabel}</span>
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
          </a>
        </div>
      </div>
    `;
  }

  function renderHeader(activePage) {
    const host = document.getElementById('site-header-mount');
    if (!host) return;

    const { links } = global.AnNhaData.navigation;
    const { clinicContact } = global.AnNhaData;
    const bookingHref = getBookingHref(activePage);
    const zaloHref = getZaloHref(activePage);

    host.innerHTML = `
      <!-- Top Demo Notice (scrolls naturally, not fixed) -->
      <div id="demo-notice-bar" class="demo-notice" role="note">
        <div class="demo-notice-inner">
          <img class="demo-notice-logo" src="./images/nk-logo.svg" alt="NK làm web" width="42" height="20">
          <p>Đây là trang web mẫu — nội dung không có thực và là sản phẩm của <strong>NK làm web</strong>.</p>
        </div>
      </div>

      <header id="site-header" class="relative z-50 border-b border-light-outline-variant bg-surface-card/95 backdrop-blur-sm">
        <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-gutter-lg py-3.5 lg:py-4 lg:px-page-margin">
          <!-- Brand Mark & Wordmark -->
          <a href="./index.html" class="flex items-center gap-3 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="shrink-0">
              <rect width="40" height="40" rx="11" fill="#0F4C5C"></rect>
              <path d="M7.4 21.2C7.8 19.8 8.9 19.3 10.1 19.9" stroke="#C8A97E" stroke-width="1.4" stroke-linecap="round"></path>
              <path d="M32.6 21.2C32.2 19.8 31.1 19.3 29.9 19.9" stroke="#C8A97E" stroke-width="1.4" stroke-linecap="round"></path>
              <path d="M9.5 21.5C13 26.8 16.6 29 20 29C23.4 29 27 26.8 30.5 21.5C30.8 21 31.4 21.4 31.1 22C27.6 28.1 23.9 31 20 31C16.1 31 12.4 28.1 8.9 22C8.6 21.4 9.2 21 9.5 21.5Z" fill="#C8A97E"></path>
            </svg>
            <div class="flex flex-col">
              <span class="font-headline text-title-lg font-bold tracking-tight text-light-primary leading-none">${clinicContact.brand}</span>
              <span class="font-body text-label-sm text-light-on-surface-variant mt-1 leading-none">${clinicContact.subBrand}</span>
            </div>
          </a>

          <!-- Center Mega Menu Navigation -->
          <nav aria-label="Điều hướng chính" class="hidden lg:flex items-center gap-6">
            ${links.map((item) => {
              const isActive = item.key === activePage;
              const textColor = isActive ? 'text-light-primary' : 'text-light-on-surface-variant';
              if (item.type === 'link') {
                return `<a href="${item.href}" class="font-label text-label-lg ${textColor} transition-colors duration-state-change hover:text-light-primary whitespace-nowrap shrink-0">${item.label}</a>`;
              }
              return `
                <a href="${item.href}" data-mega-trigger="${item.key}" aria-expanded="false" class="mega-trigger inline-flex items-center gap-1 font-label text-label-lg ${textColor} transition-colors duration-state-change hover:text-light-primary whitespace-nowrap shrink-0">
                  <span>${item.label}</span>
                  <span class="material-symbols-outlined text-title-md transition-transform duration-200" aria-hidden="true">expand_more</span>
                </a>
              `;
            }).join('')}
          </nav>

          <!-- Right Action Buttons + Mobile Menu Trigger -->
          <div class="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <a href="${zaloHref}" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" class="hidden sm:inline-flex items-center justify-center gap-2 rounded-full border border-champagne-gold bg-champagne-gold-soft px-5 py-2.5 text-light-on-surface transition-colors duration-state-change hover:bg-surface-mint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">
              <span class="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">chat_bubble</span>
              <span class="font-label text-label-lg whitespace-nowrap">Zalo tư vấn</span>
            </a>
            <a href="${bookingHref}" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" class="inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary px-4 py-2.5 sm:px-6 sm:py-3 text-light-on-primary shadow-sm transition-colors duration-state-change hover:bg-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">
              <span class="font-label text-label-md sm:text-label-lg whitespace-nowrap">Đặt lịch khám</span>
            </a>
            <button type="button" id="mobile-menu-open" aria-label="Mở menu điều hướng" aria-expanded="false" aria-controls="mobile-nav-drawer" class="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-light-outline-variant bg-surface-card text-light-primary transition-colors hover:bg-surface-mint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">
              <span class="material-symbols-outlined text-title-lg" aria-hidden="true">menu</span>
            </button>
          </div>
        </div>

        <!-- Full-Width Mega Menu Dropdown Panel (Desktop) -->
        <div id="mega-menu-panel" aria-hidden="true" class="hidden lg:block pointer-events-none opacity-0 -translate-y-2 absolute left-0 right-0 top-full z-50 border-b border-light-outline-variant bg-surface-card shadow-2xl transition-all duration-300 ease-out">
          <div class="mx-auto max-w-7xl px-gutter-lg py-7 lg:px-page-margin">
            ${renderMegaPanes()}
          </div>
        </div>
      </header>
      <div id="site-header-spacer" aria-hidden="true"></div>

      <!-- Mobile Navigation Drawer -->
      <div id="mobile-nav-backdrop" class="fixed inset-0 z-[60] hidden bg-light-on-surface/50 backdrop-blur-xs transition-opacity duration-200 opacity-0 lg:hidden" aria-hidden="true"></div>
      <aside id="mobile-nav-drawer" aria-label="Menu điều hướng di động" aria-hidden="true" class="fixed inset-y-0 right-0 z-[60] flex w-full max-w-sm translate-x-full flex-col justify-between bg-surface-card shadow-2xl transition-transform duration-300 ease-out lg:hidden">
        <div class="flex items-center justify-between border-b border-light-outline-variant px-6 py-4">
          <a href="./index.html" class="flex items-center gap-2.5">
            <span class="font-headline text-title-lg font-bold text-light-primary">${clinicContact.brand}</span>
            <span class="font-body text-body-sm text-light-on-surface-variant">• ${clinicContact.subBrand}</span>
          </a>
          <button type="button" id="mobile-menu-close" aria-label="Đóng menu điều hướng" class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-outline-variant text-light-on-surface hover:bg-surface-mint">
            <span class="material-symbols-outlined text-title-lg" aria-hidden="true">close</span>
          </button>
        </div>

        <nav class="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-2">
          ${links.map((item) => {
            const isActive = item.key === activePage;
            return `
              <a href="${item.href}" class="flex items-center justify-between rounded-xl px-4 py-3.5 font-headline text-title-md transition-colors ${isActive ? 'bg-surface-mint text-light-primary' : 'text-light-on-surface hover:bg-surface-mint'}">
                <span>${item.label}</span>
                <span class="material-symbols-outlined text-title-md ${isActive ? 'text-light-primary' : 'text-light-on-surface-variant'}" aria-hidden="true">chevron_right</span>
              </a>
            `;
          }).join('')}

          <div class="mt-4 border-t border-light-outline-variant pt-5 flex flex-col gap-2.5">
            <span class="px-1 font-label text-label-sm text-light-secondary">Truy cập nhanh</span>
            <a href="./dich-vu.html" class="rounded-lg bg-surface-mint px-4 py-3 font-body text-body-md text-light-on-surface hover:bg-light-primary/10">Niềng răng trong suốt Invisalign</a>
            <a href="./bang-gia.html#bang-gia-chi-tiet" class="rounded-lg bg-surface-mint px-4 py-3 font-body text-body-md text-light-on-surface hover:bg-light-primary/10">Tra cứu bảng giá &amp; trả góp 0%</a>
            <a href="./bac-si.html#thu-vien-case" class="rounded-lg bg-surface-mint px-4 py-3 font-body text-body-md text-light-on-surface hover:bg-light-primary/10">Thư viện ca điều trị Trước – Sau</a>
          </div>
        </nav>

        <div class="border-t border-light-outline-variant bg-surface-mint p-6 flex flex-col gap-3">
          <div class="flex items-center justify-between text-body-sm">
            <span class="text-light-on-surface-variant">Hotline hỗ trợ</span>
            <a href="${clinicContact.hotlineTel}" class="font-headline text-title-md text-light-primary tabular-nums">${clinicContact.hotlineDisplay}</a>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <a href="${zaloHref}" class="mobile-nav-close-trigger inline-flex items-center justify-center gap-1.5 rounded-full border border-champagne-gold bg-champagne-gold-soft px-4 py-2.5 font-label text-label-md text-light-on-surface">
              <span class="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">chat_bubble</span>
              <span>Zalo tư vấn</span>
            </a>
            <a href="${bookingHref}" class="mobile-nav-close-trigger inline-flex items-center justify-center gap-1.5 rounded-full bg-light-secondary px-4 py-2.5 font-label text-label-md text-light-on-primary">
              <span>Đặt lịch khám</span>
            </a>
          </div>
        </div>
      </aside>
    `;
  }

  function renderFooter() {
    const host = document.getElementById('site-footer-mount');
    if (!host) return;

    const { footer } = global.AnNhaData.navigation;
    const { brand } = global.AnNhaData.clinicContact;

    host.innerHTML = `
      <footer class="border-t border-light-outline-variant bg-surface-card py-12">
        <div class="mx-auto max-w-7xl px-gutter-lg lg:px-page-margin">
          <div class="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div class="md:col-span-5 flex flex-col gap-3">
              <span class="font-headline text-title-lg font-bold text-light-primary">${brand}</span>
              <p class="font-body text-body-md text-light-on-surface-variant max-w-sm">
                ${footer.description}
              </p>
            </div>
            <div class="md:col-span-3 flex flex-col gap-2">
              <span class="font-headline text-title-md text-light-on-surface">Điều hướng</span>
              ${footer.links.map((link) => `
                <a href="${link.href}" class="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors">${link.label}</a>
              `).join('')}
            </div>
            <div class="md:col-span-4 flex flex-col gap-2">
              <span class="font-headline text-title-md text-light-on-surface">${footer.assuranceTitle}</span>
              <p class="font-body text-body-sm text-light-on-surface-variant">
                ${footer.assuranceDesc}
              </p>
            </div>
          </div>
          <div class="mt-10 flex flex-col items-center justify-between gap-4 border-t border-light-outline-variant pt-6 sm:flex-row">
            <span class="font-body text-body-sm text-light-on-surface-variant">${footer.copyright}</span>
          </div>
        </div>
      </footer>

      <!-- Back to Top (Page Top) Button -->
      <button
        type="button"
        id="page-top-btn"
        aria-label="Lên đầu trang"
        title="Lên đầu trang"
        class="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-champagne-gold bg-light-primary text-light-on-primary ambient-shadow-lg opacity-0 translate-y-3 pointer-events-none transition-all duration-300 ease-out hover:bg-light-secondary hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
      >
        <span class="material-symbols-outlined text-title-lg" aria-hidden="true">arrow_upward</span>
      </button>
    `;
  }

  AnNhaApp.layout = {
    init(activePage) {
      renderHeader(activePage);
      renderFooter();
      if (AnNhaApp.headerMenu) {
        AnNhaApp.headerMenu.init();
      }
    },
  };
})(window);
