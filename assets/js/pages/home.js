/**
 * Trang chủ AN NHA (index.html)
 * Render động từ AnNhaData và khởi tạo toàn bộ tương tác trang chủ.
 */
(function (global) {
  document.addEventListener('DOMContentLoaded', () => {
    const { AnNhaData, AnNhaApp } = global;
    const { media, clinics, clinicContact, diagnostics, servicesMasterDetail, featuredHomePackages, homeDoctors, homeCases } = AnNhaData;

    AnNhaApp.layout.init('home');

    // 1. Hero 2-Branch Clinic Facade Slider
    const heroImgEl = document.getElementById('hero-slide-img');
    const heroTitleEl = document.getElementById('hero-slide-title');
    const heroAddrEl = document.getElementById('hero-slide-address');
    const heroBtnsWrap = document.getElementById('hero-slide-buttons');
    const heroCard = document.getElementById('hero-slider-card');

    if (heroImgEl && heroBtnsWrap && clinics.length) {
      let currentHeroSlide = 0;

      heroBtnsWrap.innerHTML = clinics.map((c, idx) => `
        <button type="button" data-hero-slide="${idx}" class="hero-slide-btn whitespace-nowrap rounded-full px-3 py-1 font-label text-label-sm ${idx === 0 ? 'bg-light-primary text-light-on-primary' : 'text-light-on-surface-variant hover:text-light-primary'}">
          ${c.shortLabel}
        </button>
      `).join('');

      const heroBtns = Array.from(heroBtnsWrap.querySelectorAll('.hero-slide-btn'));

      function applyHeroSlide(index, instant = false) {
        currentHeroSlide = index % clinics.length;
        heroBtns.forEach((b, i) => {
          b.className = i === currentHeroSlide
            ? 'hero-slide-btn whitespace-nowrap rounded-full bg-light-primary px-3 py-1 font-label text-label-sm text-light-on-primary'
            : 'hero-slide-btn whitespace-nowrap rounded-full px-3 py-1 font-label text-label-sm text-light-on-surface-variant hover:text-light-primary';
        });
        const clinic = clinics[currentHeroSlide];
        const nextSrc = media.getSrc(clinic.heroImageKey);
        const nextAlt = media.getAlt(clinic.heroImageKey);

        if (instant) {
          heroImgEl.src = nextSrc;
          heroImgEl.alt = nextAlt;
          heroTitleEl.textContent = clinic.name;
          heroAddrEl.textContent = clinic.shortAddress;
        } else {
          heroImgEl.style.opacity = '0.35';
          setTimeout(() => {
            heroImgEl.src = nextSrc;
            heroImgEl.alt = nextAlt;
            heroTitleEl.textContent = clinic.name;
            heroAddrEl.textContent = clinic.shortAddress;
            heroImgEl.style.opacity = '1';
          }, 140);
        }
      }

      applyHeroSlide(0, true);

      heroBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          applyHeroSlide(Number(btn.dataset.heroSlide));
        });
      });

      let heroAutoTimer = setInterval(() => {
        applyHeroSlide((currentHeroSlide + 1) % clinics.length);
      }, 4500);

      if (heroCard) {
        heroCard.addEventListener('mouseenter', () => clearInterval(heroAutoTimer));
        heroCard.addEventListener('mouseleave', () => {
          clearInterval(heroAutoTimer);
          heroAutoTimer = setInterval(() => {
            applyHeroSlide((currentHeroSlide + 1) % clinics.length);
          }, 4500);
        });
      }
    }

    // 2. Quick 30-Second Needs Diagnostic Chips
    const diagContainer = document.getElementById('diagnostic-chips');
    const diagTreatmentEl = document.getElementById('diag-treatment');
    const diagDurationEl = document.getElementById('diag-duration');
    const diagPriceEl = document.getElementById('diag-price');
    const diagCtaEl = document.getElementById('diag-cta');

    if (diagContainer && diagnostics.length) {
      let selectedDiag = diagnostics[0];

      diagContainer.innerHTML = diagnostics.map((d, idx) => `
        <button type="button" data-diag-key="${d.key}" aria-pressed="${idx === 0 ? 'true' : 'false'}" class="diag-chip inline-flex items-center gap-2 rounded-full px-4 py-2 font-label text-label-md transition-colors duration-state-change ${idx === 0 ? 'bg-light-primary text-light-on-primary' : 'border border-light-outline-variant bg-surface-card text-light-on-surface-variant hover:border-brand-teal hover:bg-surface-mint hover:text-light-on-surface'}">
          ${d.label}
        </button>
      `).join('');

      function renderDiagPreview(d) {
        selectedDiag = d;
        diagTreatmentEl.textContent = d.treatment;
        diagDurationEl.textContent = d.duration;
        diagPriceEl.textContent = d.price;
      }

      renderDiagPreview(diagnostics[0]);

      diagContainer.querySelectorAll('.diag-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          diagContainer.querySelectorAll('.diag-chip').forEach((c) => {
            c.setAttribute('aria-pressed', 'false');
            c.className = 'diag-chip inline-flex items-center gap-2 rounded-full border border-light-outline-variant bg-surface-card px-4 py-2 font-label text-label-md text-light-on-surface-variant transition-colors duration-state-change hover:border-brand-teal hover:bg-surface-mint hover:text-light-on-surface';
          });
          chip.setAttribute('aria-pressed', 'true');
          chip.className = 'diag-chip inline-flex items-center gap-2 rounded-full bg-light-primary px-4 py-2 font-label text-label-md text-light-on-primary transition-colors duration-state-change';

          const found = diagnostics.find((item) => item.key === chip.dataset.diagKey);
          if (found) renderDiagPreview(found);
        });
      });

      if (diagCtaEl) {
        diagCtaEl.addEventListener('click', () => {
          const bookingPill = document.querySelector(`.home-service-pill[data-service="${selectedDiag.bookingService}"]`);
          if (bookingPill) bookingPill.click();
        });
      }
    }

    // 3. Interactive Services Split-View (Master-Detail)
    const tabsWrap = document.getElementById('service-tabs-list');
    const svcImgEl = document.getElementById('service-image');
    const svcBadgeEl = document.getElementById('service-badge');
    const svcTitleEl = document.getElementById('service-title');
    const svcDescEl = document.getElementById('service-desc');
    const svcPkgsEl = document.getElementById('service-packages');
    const svcDetailBtn = document.getElementById('service-detail-link');

    if (tabsWrap && servicesMasterDetail.length) {
      tabsWrap.innerHTML = servicesMasterDetail.map((svc, idx) => `
        <button type="button" data-service-tab="${svc.id}" aria-selected="${idx === 0 ? 'true' : 'false'}" class="service-tab flex items-center justify-between rounded-lg px-5 py-4 text-left transition-colors duration-state-change ${idx === 0 ? 'bg-light-primary text-light-on-primary' : 'border border-light-outline-variant bg-surface-card text-light-on-surface hover:border-brand-teal hover:bg-surface-mint'}">
          <div class="flex flex-col gap-0.5">
            <span class="font-headline text-title-md">${svc.tabTitle}</span>
            <span class="service-tab-sub font-body text-body-sm ${idx === 0 ? 'text-light-on-primary/90' : 'text-light-on-surface-variant'}">${svc.tabSub}</span>
          </div>
          <span class="service-tab-icon material-symbols-outlined text-title-lg ${idx === 0 ? 'text-light-on-primary' : 'text-light-on-surface-variant'}" aria-hidden="true">chevron_right</span>
        </button>
      `).join('');

      function renderServiceDetail(svc) {
        if (svcImgEl) {
          svcImgEl.src = media.getSrc(svc.imageKey);
          svcImgEl.alt = media.getAlt(svc.imageKey);
        }
        svcBadgeEl.textContent = svc.badge;
        svcTitleEl.textContent = svc.title;
        svcDescEl.textContent = svc.desc;
        if (svcDetailBtn) svcDetailBtn.href = svc.detailHref;
        svcPkgsEl.innerHTML = svc.packages.map((pkg) => `
          <div class="flex flex-col justify-between gap-2 rounded-lg bg-surface-mint p-4">
            <div class="flex flex-col gap-1">
              <span class="font-headline text-title-md text-light-on-surface">${pkg.name}</span>
              <span class="font-body text-body-sm text-light-on-surface-variant">${pkg.meta}</span>
            </div>
            <span class="font-headline text-title-lg text-light-primary tabular-nums">${pkg.price}</span>
          </div>
        `).join('');
      }

      renderServiceDetail(servicesMasterDetail[0]);

      tabsWrap.querySelectorAll('.service-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          tabsWrap.querySelectorAll('.service-tab').forEach((t) => {
            t.setAttribute('aria-selected', 'false');
            t.className = 'service-tab flex items-center justify-between rounded-lg border border-light-outline-variant bg-surface-card px-5 py-4 text-left text-light-on-surface transition-colors duration-state-change hover:border-brand-teal hover:bg-surface-mint';
            const sub = t.querySelector('.service-tab-sub');
            const icon = t.querySelector('.service-tab-icon');
            if (sub) sub.className = 'service-tab-sub font-body text-body-sm text-light-on-surface-variant';
            if (icon) icon.className = 'service-tab-icon material-symbols-outlined text-title-lg text-light-on-surface-variant';
          });
          tab.setAttribute('aria-selected', 'true');
          tab.className = 'service-tab flex items-center justify-between rounded-lg bg-light-primary px-5 py-4 text-left text-light-on-primary transition-colors duration-state-change';
          const activeSub = tab.querySelector('.service-tab-sub');
          const activeIcon = tab.querySelector('.service-tab-icon');
          if (activeSub) activeSub.className = 'service-tab-sub font-body text-body-sm text-light-on-primary/90';
          if (activeIcon) activeIcon.className = 'service-tab-icon material-symbols-outlined text-title-lg text-light-on-primary';

          const found = servicesMasterDetail.find((item) => item.id === tab.dataset.serviceTab);
          if (found) renderServiceDetail(found);
        });
      });
    }

    // 4. Technology Bento Images
    const techIteroImg = document.getElementById('tech-itero-img');
    const techSterileImg = document.getElementById('tech-sterile-img');
    if (techIteroImg) {
      techIteroImg.src = media.getSrc('tech_itero');
      techIteroImg.alt = media.getAlt('tech_itero');
    }
    if (techSterileImg) {
      techSterileImg.src = media.getSrc('tech_sterile');
      techSterileImg.alt = media.getAlt('tech_sterile');
    }

    // 5. Real Results — Before & After Comparison Section
    const caseTabsWrap = document.getElementById('home-case-tabs');
    const baStage = document.getElementById('home-ba-stage');
    const baBeforeImg = document.getElementById('ba-before-img');
    const baAfterImg = document.getElementById('ba-after-img');

    if (caseTabsWrap && baStage && homeCases.length) {
      caseTabsWrap.innerHTML = homeCases.map((c, idx) => `
        <button type="button" data-case-index="${idx}" class="case-tab rounded-full px-4 py-2 font-label text-label-md transition-colors duration-state-change ${idx === 0 ? 'bg-light-primary text-light-on-primary' : 'border border-light-outline-variant bg-surface-card text-light-on-surface-variant hover:border-brand-teal'}">
          ${c.tabLabel}
        </button>
      `).join('');

      const baController = AnNhaApp.beforeAfter.initStage(baStage);

      function renderHomeCase(idx) {
        const c = homeCases[idx];
        if (!c) return;
        baBeforeImg.src = media.getSrc(c.beforeKey);
        baBeforeImg.alt = media.getAlt(c.beforeKey, 'Hình ảnh răng trước điều trị');
        baAfterImg.src = media.getSrc(c.afterKey);
        baAfterImg.alt = media.getAlt(c.afterKey, 'Hình ảnh nụ cười sau điều trị');
        if (baController) {
          baController.setPos(50, true);
          baController.syncImgWidth();
        }
        document.getElementById('case-tag').textContent = c.tag;
        document.getElementById('case-duration').textContent = c.duration;
        document.getElementById('case-title').textContent = c.title;
        document.getElementById('case-note').textContent = c.note;
        document.getElementById('case-patient').textContent = c.patient;
        document.getElementById('case-doctor').textContent = c.doctor;
      }

      renderHomeCase(0);

      caseTabsWrap.querySelectorAll('.case-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          caseTabsWrap.querySelectorAll('.case-tab').forEach((b) => {
            b.className = 'case-tab rounded-full border border-light-outline-variant bg-surface-card px-4 py-2 font-label text-label-md text-light-on-surface-variant transition-colors duration-state-change hover:border-brand-teal';
          });
          btn.className = 'case-tab rounded-full bg-light-primary px-4 py-2 font-label text-label-md text-light-on-primary transition-colors duration-state-change';
          renderHomeCase(Number(btn.dataset.caseIndex));
        });
      });
    }

    // 6. Specialist Doctors Grid
    const homeDoctorsGrid = document.getElementById('home-doctors-grid');
    if (homeDoctorsGrid && homeDoctors.length) {
      homeDoctorsGrid.innerHTML = homeDoctors.map((doc) => `
        <article class="group flex h-full flex-col overflow-hidden rounded-xl border border-light-outline-variant bg-surface-card ambient-shadow transition-colors hover:border-light-primary">
          <a href="${doc.href}" class="block overflow-hidden bg-light-surface">
            <img src="${media.getSrc(doc.imageKey)}" alt="${media.getAlt(doc.imageKey, doc.name)}" referrerpolicy="no-referrer" class="h-72 w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105">
          </a>
          <div class="p-5 flex flex-1 flex-col gap-2">
            <span class="font-label text-label-sm text-light-secondary">${doc.meta}</span>
            <h3 class="font-headline text-title-md text-light-on-surface">
              <a href="${doc.href}" class="hover:text-light-primary transition-colors">${doc.name}</a>
            </h3>
            <p class="font-body text-body-sm text-light-on-surface-variant text-pretty">${doc.desc}</p>
          </div>
        </article>
      `).join('');
    }

    // 7. Featured Packages Grid
    const featuredPkgsGrid = document.getElementById('home-featured-packages');
    if (featuredPkgsGrid && featuredHomePackages.length) {
      featuredPkgsGrid.innerHTML = featuredHomePackages.map((pkg) => `
        <article class="flex h-full flex-col justify-between rounded-xl border border-light-outline-variant bg-surface-card p-6 ambient-shadow transition-colors hover:border-light-primary">
          <div class="flex flex-col gap-3">
            <div class="flex items-center justify-between gap-2">
              <span class="rounded-full bg-surface-mint px-3 py-1 font-label text-label-sm text-light-primary">${pkg.category}</span>
              <span class="rounded-full border border-champagne-gold bg-champagne-gold-soft px-2.5 py-0.5 font-label text-label-sm text-light-primary">${pkg.badge}</span>
            </div>
            <h3 class="mt-1 font-headline text-title-lg text-light-on-surface">${pkg.title}</h3>
            <p class="font-headline text-headline-sm text-light-primary tabular-nums">${pkg.price}</p>
            <p class="font-body text-body-sm text-light-on-surface-variant text-pretty">${pkg.desc}</p>
          </div>
          <div class="mt-6 border-t border-light-outline-variant pt-4">
            <a href="${pkg.href}" class="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-light-secondary transition-colors">
              <span>Xem chi tiết &amp; tính trả góp</span>
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </a>
          </div>
        </article>
      `).join('');
    }

    // 8. Contact & 2-Branch Mini Maps in Booking Section
    const homeClinicsList = document.getElementById('home-clinics-list');
    const homeMiniMaps = document.getElementById('home-mini-maps');
    if (homeClinicsList && clinics.length) {
      homeClinicsList.innerHTML = clinics.map((c) => `
        <div class="flex items-start gap-3 rounded-lg bg-light-on-primary/10 p-4">
          <span class="material-symbols-outlined text-champagne-gold shrink-0" aria-hidden="true">location_on</span>
          <div class="flex flex-col gap-1">
            <div class="flex flex-wrap items-center gap-2">
              <p class="font-headline text-title-md">${c.name}</p>
              ${c.badge ? `<span class="rounded-full bg-champagne-gold-soft px-2 py-0.5 font-label text-label-sm text-light-primary">${c.badge}</span>` : ''}
            </div>
            <p class="font-body text-body-sm opacity-90">${c.address}</p>
            <p class="font-body text-body-sm opacity-80">${c.parkingNote}</p>
          </div>
        </div>
      `).join('');
    }

    if (homeMiniMaps && clinics.length) {
      homeMiniMaps.innerHTML = clinics.map((c) => `
        <div class="relative h-full min-h-[11rem] overflow-hidden rounded-lg border border-light-on-primary/20 bg-surface-mint">
          <img src="${media.getSrc(c.homeMapImageKey)}" alt="${media.getAlt(c.homeMapImageKey)}" referrerpolicy="no-referrer" class="h-full w-full object-cover object-center">
          <div class="pointer-events-none absolute left-2.5 top-2.5 flex items-center gap-1 rounded-full border border-champagne-gold bg-light-primary px-2.5 py-1 text-light-on-primary shadow-sm">
            <span class="material-symbols-outlined text-label-md text-champagne-gold-soft" style="font-variation-settings: 'FILL' 1;" aria-hidden="true">location_on</span>
            <span class="font-headline text-label-sm whitespace-nowrap">${c.pinTitle}</span>
          </div>
          <a href="${c.mapUrl}" target="_blank" rel="noopener noreferrer" class="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-light-primary px-2.5 py-1 font-label text-label-sm text-light-on-primary shadow-sm transition-colors duration-state-change hover:bg-light-secondary">
            <span>Link map</span>
            <span class="material-symbols-outlined text-label-md" aria-hidden="true">open_in_new</span>
          </a>
        </div>
      `).join('');
    }

    const homeHoursEl = document.getElementById('home-clinic-hours');
    const homeHotlineEl = document.getElementById('home-clinic-hotline');
    const homeHotlineBtn = document.getElementById('home-clinic-hotline-btn');
    const homeEmailEl = document.getElementById('home-clinic-email');
    if (homeHoursEl) homeHoursEl.textContent = clinicContact.hours;
    if (homeHotlineEl) homeHotlineEl.textContent = clinicContact.hotlineDisplay;
    if (homeHotlineBtn) homeHotlineBtn.href = clinicContact.hotlineTel;
    if (homeEmailEl) homeEmailEl.textContent = clinicContact.email;

    // 9. Initialize Booking Form
    AnNhaApp.bookingForm.init({
      formId: 'booking-form',
      servicePillSelector: '.home-service-pill',
      timePillSelector: '.home-time-pill',
      branchSelectId: 'home-branch-select',
      dateInputId: 'home-booking-date',
      nameInputSelector: '#home-booking-name',
      phoneInputSelector: '#home-booking-phone',
      feedbackId: 'booking-feedback',
      errorId: 'booking-error',
    });
  });
})(window);
