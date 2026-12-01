/**
 * Trang Dịch vụ & Bảng giá Toàn diện (bang-gia.html)
 * Bao gồm: 4 thẻ danh mục, bộ lọc + tìm kiếm realtime, bảng giá động,
 * ngăn kéo chi tiết Slide-over Drawer (sticky trên desktop, slide-over overlay trên mobile) và máy tính trả góp.
 */
(function (global) {
  document.addEventListener('DOMContentLoaded', () => {
    const { AnNhaData, AnNhaApp } = global;
    const { pricingCategories, pricingItems } = AnNhaData;

    AnNhaApp.layout.init('bang-gia');

    const catCardsGrid = document.getElementById('pricing-category-cards');
    const pricingRowsEl = document.getElementById('pricing-rows');
    const emptyStateEl = document.getElementById('pricing-empty-state');
    const resetFilterBtn = document.getElementById('pricing-reset-btn');
    const resultCountEl = document.getElementById('result-count');
    const searchInput = document.getElementById('table-search');
    const installmentToggle = document.getElementById('installment-toggle');

    const drawerCard = document.getElementById('service-detail-card');
    const drawerBackdrop = document.getElementById('drawer-backdrop');
    const drawerCloseBtn = document.getElementById('drawer-close-btn');
    const drawerBookBtn = document.getElementById('drawer-book-btn');

    let activeFilterCat = 'all';
    let activeDrawerId = 'emax';
    let activeMonths = 6;
    let detailAnimFrame = null;
    let detailAnimTimer = null;

    // 1. Render 4 Category Cards
    if (catCardsGrid) {
      catCardsGrid.innerHTML = pricingCategories.map((cat) => `
        <button type="button" data-cat-card="${cat.id}" aria-pressed="false" class="cat-card flex items-start gap-4 rounded-lg border border-light-outline-variant bg-surface-card p-5 text-left transition-colors duration-state-change hover:border-light-primary hover:bg-surface-mint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">
          <div class="cat-icon-box flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-surface-mint text-light-primary transition-colors">
            <span class="material-symbols-outlined text-title-lg" aria-hidden="true">${cat.icon}</span>
          </div>
          <div class="flex flex-col gap-1">
            <span class="cat-title font-headline text-title-md text-light-on-surface">${cat.title}</span>
            <span class="font-body text-body-sm text-light-on-surface-variant tabular-nums">${cat.countLabel}</span>
          </div>
        </button>
      `).join('');
    }

    // 2. Render Pricing Table Rows
    if (pricingRowsEl) {
      pricingRowsEl.innerHTML = pricingItems.map((item) => `
        <div data-id="${item.id}" data-cat="${item.category}" data-installment="${item.installment}" data-search="${item.searchKeywords}" tabindex="0" class="pricing-item grid grid-cols-1 sm:grid-cols-12 items-center gap-3 px-5 py-4 hover:bg-surface-mint/60 transition-colors duration-state-change">
          <div class="sm:col-span-5 flex flex-col gap-0.5">
            <span class="row-title font-headline text-title-md text-light-on-surface">${item.name}</span>
            <span class="font-body text-body-sm text-light-on-surface-variant">${item.originDesc}</span>
          </div>
          <div class="sm:col-span-3">
            ${item.warrantyHighlight
              ? `<span class="inline-flex rounded-full border border-champagne-gold bg-champagne-gold-soft px-3 py-0.5 font-label text-label-sm text-light-primary">${item.warranty}</span>`
              : `<span class="inline-flex rounded-full bg-surface-mint px-3 py-0.5 font-label text-label-sm text-light-on-surface">${item.warranty}</span>`
            }
          </div>
          <div class="sm:col-span-2 font-headline text-label-lg text-light-on-surface tabular-nums">
            ${item.priceDisplay}
          </div>
          <div class="sm:col-span-2 flex sm:justify-end">
            <button type="button" data-open-drawer="${item.id}" class="drawer-btn rounded-full border border-light-outline-variant bg-surface-card px-3.5 py-1.5 font-label text-label-sm text-light-primary hover:border-light-primary transition-colors duration-state-change">
              Chi tiết
            </button>
          </div>
        </div>
      `).join('');
    }

    function formatVND(num) {
      return Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ';
    }

    function updateCalculator() {
      const item = pricingItems.find((x) => x.id === activeDrawerId);
      if (!item) return;

      const titleEl = document.getElementById('calc-title');
      const noteEl = document.getElementById('calc-rate-note');
      const groupEl = document.getElementById('calc-months-group');
      const labelEl = document.getElementById('calc-label');
      const monthlyEl = document.getElementById('calc-monthly');

      if (!item.installment) {
        if (titleEl) titleEl.textContent = 'Thanh toán trực tiếp';
        if (noteEl) noteEl.textContent = 'Trả góp áp dụng cho dịch vụ từ 3.000.000đ trở lên';
        if (groupEl) groupEl.classList.add('hidden');
        if (labelEl) labelEl.textContent = 'Thanh toán 1 lần';
        if (monthlyEl) monthlyEl.textContent = item.priceBadge;
        return;
      }

      if (groupEl) groupEl.classList.remove('hidden');
      if (titleEl) titleEl.textContent = 'Ước tính trả góp';

      if (activeMonths === 12) {
        const monthly = (item.amount * (1 + 0.0075 * 12)) / 12;
        if (noteEl) noteEl.textContent = 'Kỳ hạn 12 tháng • Lãi suất ưu đãi 0.75%/tháng';
        if (labelEl) labelEl.textContent = 'Mỗi tháng dự kiến';
        if (monthlyEl) monthlyEl.textContent = formatVND(monthly) + ' / tháng';
      } else {
        const monthly = item.amount / activeMonths;
        if (noteEl) noteEl.textContent = 'Áp dụng 0% lãi suất cho kỳ hạn 3 & 6 tháng';
        if (labelEl) labelEl.textContent = 'Mỗi tháng chỉ từ';
        if (monthlyEl) monthlyEl.textContent = formatVND(monthly) + ' / tháng';
      }
    }

    function isMobileViewport() {
      return global.innerWidth < 1024;
    }

    function clearDrawerInlineStyles() {
      if (!drawerCard) return;
      drawerCard.style.transition = '';
      drawerCard.style.transform = '';
      drawerCard.style.opacity = '';
      drawerCard.style.willChange = '';
    }

    function openMobileDrawer() {
      if (!drawerCard || !drawerBackdrop || !isMobileViewport()) return;
      clearDrawerInlineStyles();
      drawerBackdrop.classList.remove('hidden');
      requestAnimationFrame(() => {
        drawerBackdrop.classList.remove('opacity-0');
        drawerBackdrop.classList.add('opacity-100');
        drawerCard.classList.remove('translate-x-full');
        drawerCard.classList.add('translate-x-0');
      });
      document.body.classList.add('drawer-open');
    }

    function closeMobileDrawer() {
      if (!drawerCard || !drawerBackdrop) return;
      drawerBackdrop.classList.remove('opacity-100');
      drawerBackdrop.classList.add('opacity-0');
      drawerCard.classList.remove('translate-x-0');
      drawerCard.classList.add('translate-x-full');
      document.body.classList.remove('drawer-open');
      setTimeout(() => {
        if (drawerCard.classList.contains('translate-x-full')) {
          drawerBackdrop.classList.add('hidden');
        }
      }, 250);
    }

    function animateDetailCardFromRow(sourceRow) {
      if (!drawerCard || isMobileViewport()) return;

      if (detailAnimFrame) cancelAnimationFrame(detailAnimFrame);
      if (detailAnimTimer) clearTimeout(detailAnimTimer);

      drawerCard.style.transition = 'none';
      drawerCard.style.willChange = 'transform, opacity';

      let dx = -180;
      let dy = 0;

      if (sourceRow) {
        const rowRect = sourceRow.getBoundingClientRect();
        const cardRect = drawerCard.getBoundingClientRect();
        dx = (rowRect.left + rowRect.width * 0.65) - (cardRect.left + cardRect.width * 0.5);
        dy = (rowRect.top + rowRect.height * 0.5) - (cardRect.top + cardRect.height * 0.5);
      }

      drawerCard.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(0.28)`;
      drawerCard.style.opacity = '0.12';

      void drawerCard.offsetWidth;

      detailAnimFrame = requestAnimationFrame(() => {
        drawerCard.style.transition = 'transform 720ms cubic-bezier(0.16, 1, 0.3, 1), opacity 560ms cubic-bezier(0.16, 1, 0.3, 1)';
        drawerCard.style.transform = 'translate3d(0, 0, 0) scale(1)';
        drawerCard.style.opacity = '1';

        detailAnimTimer = setTimeout(() => {
          clearDrawerInlineStyles();
        }, 760);
      });
    }

    function selectServiceDetail(id, sourceRow, triggerMobileSlideOver = false) {
      const item = pricingItems.find((x) => x.id === id) || pricingItems[0];
      if (!item) return;

      activeDrawerId = item.id;

      document.getElementById('drawer-title').textContent = item.name;
      document.getElementById('drawer-subtitle').textContent = item.drawerSubtitle;
      document.getElementById('drawer-price-badge').textContent = item.priceBadge;

      if (drawerBookBtn) {
        drawerBookBtn.href = `./lien-he.html?service=${encodeURIComponent(item.bookingService)}#form-dat-lich`;
      }

      document.getElementById('drawer-benefits').innerHTML = item.benefits.map((b) => `
        <li class="flex items-start gap-2">
          <span class="material-symbols-outlined text-title-md text-light-secondary shrink-0" aria-hidden="true">check_circle</span>
          <span>${b}</span>
        </li>
      `).join('');

      document.getElementById('drawer-steps').innerHTML = item.steps.map((s) => `
        <div class="rounded-lg bg-surface-mint p-3">
          <span class="font-label text-label-sm text-light-secondary">${s.label}</span>
          <p class="mt-0.5 font-body text-body-sm text-light-on-surface">${s.text}</p>
        </div>
      `).join('');

      let matchedRow = sourceRow || null;
      document.querySelectorAll('.pricing-item').forEach((row) => {
        const isSelected = row.dataset.id === item.id;
        if (isSelected && !matchedRow) matchedRow = row;
        row.classList.toggle('bg-surface-mint', isSelected);
        const titleEl = row.querySelector('.row-title');
        if (titleEl) {
          titleEl.classList.toggle('text-light-primary', isSelected);
          titleEl.classList.toggle('text-light-on-surface', !isSelected);
        }
        const btn = row.querySelector('.drawer-btn');
        if (btn) {
          btn.className = isSelected
            ? 'drawer-btn rounded-full bg-light-primary px-3.5 py-1.5 font-label text-label-sm text-light-on-primary transition-colors duration-state-change'
            : 'drawer-btn rounded-full border border-light-outline-variant bg-surface-card px-3.5 py-1.5 font-label text-label-sm text-light-primary hover:border-light-primary transition-colors duration-state-change';
        }
      });

      updateCalculator();
      if (triggerMobileSlideOver) {
        animateDetailCardFromRow(matchedRow);
        openMobileDrawer();
      }
    }

    function applyFilters() {
      const q = (searchInput ? searchInput.value : '').toLowerCase().trim();
      const onlyInstallment = installmentToggle ? installmentToggle.checked : false;
      let visibleCount = 0;

      document.querySelectorAll('.pricing-item').forEach((row) => {
        const matchCat = activeFilterCat === 'all' || row.dataset.cat === activeFilterCat;
        const matchSearch = !q || (row.dataset.search || '').toLowerCase().includes(q);
        const matchInstallment = !onlyInstallment || row.dataset.installment === 'true';
        const show = matchCat && matchSearch && matchInstallment;
        row.style.display = show ? '' : 'none';
        if (show) visibleCount++;
      });

      if (resultCountEl) {
        resultCountEl.textContent = `Đang hiển thị ${visibleCount} dịch vụ niêm yết`;
      }
      if (emptyStateEl) {
        emptyStateEl.classList.toggle('hidden', visibleCount > 0);
      }
    }

    function setCategory(cat) {
      activeFilterCat = cat;

      document.querySelectorAll('.filter-pill').forEach((btn) => {
        const active = btn.dataset.filterCat === cat;
        btn.className = active
          ? 'filter-pill rounded-full bg-light-primary px-4 py-2 font-label text-label-md text-light-on-primary transition-colors duration-state-change'
          : 'filter-pill rounded-full border border-light-outline-variant bg-surface-card px-4 py-2 font-label text-label-md text-light-on-surface-variant transition-colors duration-state-change hover:border-light-primary';
      });

      document.querySelectorAll('.cat-card').forEach((card) => {
        const active = card.dataset.catCard === cat;
        card.setAttribute('aria-pressed', active ? 'true' : 'false');
        card.className = active
          ? 'cat-card flex items-start gap-4 rounded-lg border-2 border-light-primary bg-surface-mint p-5 text-left transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary'
          : 'cat-card flex items-start gap-4 rounded-lg border border-light-outline-variant bg-surface-card p-5 text-left transition-colors duration-state-change hover:border-light-primary hover:bg-surface-mint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary';

        const iconBox = card.querySelector('.cat-icon-box');
        const titleEl = card.querySelector('.cat-title');
        if (iconBox) {
          iconBox.className = active
            ? 'cat-icon-box flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-light-primary text-light-on-primary transition-colors'
            : 'cat-icon-box flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-surface-mint text-light-primary transition-colors';
        }
        if (titleEl) {
          titleEl.className = active
            ? 'cat-title font-headline text-title-md text-light-primary'
            : 'cat-title font-headline text-title-md text-light-on-surface';
        }
      });

      applyFilters();
    }

    // Event Bindings
    document.querySelectorAll('.cat-card').forEach((card) => {
      card.addEventListener('click', () => {
        setCategory(card.dataset.catCard);
        const tableSection = document.getElementById('bang-gia-chi-tiet');
        if (tableSection) tableSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    document.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => setCategory(btn.dataset.filterCat));
    });

    if (searchInput) searchInput.addEventListener('input', applyFilters);
    if (installmentToggle) installmentToggle.addEventListener('change', applyFilters);

    if (resetFilterBtn) {
      resetFilterBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        if (installmentToggle) installmentToggle.checked = false;
        setCategory('all');
      });
    }

    document.querySelectorAll('.pricing-item').forEach((row) => {
      row.addEventListener('click', () => {
        selectServiceDetail(row.dataset.id, row, true);
      });
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectServiceDetail(row.dataset.id, row, true);
        }
      });
    });

    document.querySelectorAll('.drawer-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const row = btn.closest('.pricing-item');
        selectServiceDetail(btn.dataset.openDrawer, row, true);
      });
    });

    document.querySelectorAll('.calc-month').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeMonths = Number(btn.dataset.months);
        document.querySelectorAll('.calc-month').forEach((b) => {
          b.className = 'calc-month whitespace-nowrap rounded-full border border-light-outline-variant bg-surface-card px-2.5 py-1 font-label text-label-sm text-light-on-surface-variant';
        });
        btn.className = 'calc-month whitespace-nowrap rounded-full bg-light-primary px-2.5 py-1 font-label text-label-sm text-light-on-primary';
        updateCalculator();
      });
    });

    if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeMobileDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeMobileDrawer);
    global.addEventListener('resize', () => {
      clearDrawerInlineStyles();
      if (!isMobileViewport()) {
        closeMobileDrawer();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isMobileViewport() && drawerCard && !drawerCard.classList.contains('translate-x-full')) {
        closeMobileDrawer();
      }
    });

    // Initial state from URL query (?cat= & ?service=)
    const params = new URLSearchParams(global.location.search);
    const initialCat = params.get('cat');
    const initialService = params.get('service');

    if (initialCat && ['nieng-rang', 'rang-su', 'implant', 'tong-quat'].includes(initialCat)) {
      setCategory(initialCat);
    } else {
      setCategory('all');
    }

    if (initialService && pricingItems.some((item) => item.id === initialService)) {
      selectServiceDetail(initialService, null, false);
    } else {
      selectServiceDetail('emax', null, false);
    }
  });
})(window);
