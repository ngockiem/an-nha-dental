/**
 * Trang Đội ngũ Bác sĩ & Thư viện Ca điều trị Thực tế (bac-si.html)
 */
(function (global) {
  document.addEventListener('DOMContentLoaded', () => {
    const { AnNhaData, AnNhaApp } = global;
    const { media, leadDoctor, specialistDoctors, nurses, galleryCases } = AnNhaData;

    AnNhaApp.layout.init('bac-si');

    // 1. Lead Doctor Editorial Card
    const leadContainer = document.getElementById('lead-doctor-card');
    if (leadContainer && leadDoctor) {
      leadContainer.innerHTML = `
        <article id="${leadDoctor.id}" class="scroll-mt-28 grid grid-cols-1 items-center gap-8 rounded-xl bg-light-primary p-6 text-light-on-primary lg:grid-cols-12 lg:p-8 ambient-shadow-lg">
          <div class="lg:col-span-4 overflow-hidden rounded-xl border border-light-on-primary/15 bg-surface-card">
            <img src="${media.getSrc(leadDoctor.imageKey)}" alt="${media.getAlt(leadDoctor.imageKey, leadDoctor.name)}" referrerpolicy="no-referrer" class="h-80 lg:h-[380px] w-full object-cover object-top">
          </div>
          <div class="flex flex-col items-start gap-5 lg:col-span-8">
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="inline-flex items-center gap-1.5 rounded-full border border-champagne-gold bg-champagne-gold-soft px-3.5 py-1 font-label text-label-sm text-light-primary">
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">workspace_premium</span>
                <span>${leadDoctor.primaryBadge}</span>
              </span>
              <span class="inline-flex items-center rounded-full bg-light-on-primary/15 px-3.5 py-1 font-label text-label-sm text-light-on-primary tabular-nums">
                ${leadDoctor.experienceBadge}
              </span>
            </div>

            <div>
              <span class="font-label text-label-sm text-champagne-gold-soft">${leadDoctor.role}</span>
              <h2 class="mt-1 font-headline text-headline-md text-light-on-primary text-balance">
                ${leadDoctor.name}
              </h2>
              <p class="mt-2 font-body text-body-md opacity-90 text-pretty max-w-2xl">
                ${leadDoctor.bio}
              </p>
            </div>

            <div class="grid w-full grid-cols-1 gap-4 border-t border-light-on-primary/20 pt-5 sm:grid-cols-3">
              ${leadDoctor.credentials.map((cred) => `
                <div class="flex flex-col">
                  <span class="font-body text-body-sm opacity-80">${cred.label}</span>
                  <span class="font-headline text-title-md">${cred.value}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </article>
      `;
    }

    // 2. Specialist Doctors Grid (4 cols)
    const doctorsGrid = document.getElementById('specialist-doctors-grid');
    if (doctorsGrid && specialistDoctors.length) {
      doctorsGrid.innerHTML = specialistDoctors.map((doc) => `
        <article id="${doc.id}" class="scroll-mt-28 flex h-full flex-col justify-between overflow-hidden rounded-xl border border-light-outline-variant bg-surface-card ambient-shadow">
          <div>
            <div class="overflow-hidden bg-surface-mint">
              <img src="${media.getSrc(doc.imageKey)}" alt="${media.getAlt(doc.imageKey, doc.name)}" referrerpolicy="no-referrer" class="h-72 w-full object-cover object-top">
            </div>
            <div class="p-5 flex flex-col gap-2">
              <div class="flex items-center justify-between gap-2">
                <span class="rounded-full bg-surface-mint px-2.5 py-0.5 font-label text-label-sm text-light-primary">${doc.specialty}</span>
                <span class="font-label text-label-sm text-light-secondary tabular-nums">${doc.exp}</span>
              </div>
              <h3 class="mt-1 font-headline text-title-md text-light-on-surface">${doc.name}</h3>
              <p class="font-body text-body-sm text-light-on-surface-variant text-pretty">${doc.desc}</p>
            </div>
          </div>
          <footer class="border-t border-light-outline-variant px-5 py-3.5 flex items-center gap-2 text-light-on-surface-variant">
            <span class="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">location_on</span>
            <span class="font-label text-label-md">${doc.branch}</span>
          </footer>
        </article>
      `).join('');
    }

    // 3. Nurses Team Grid (4 cols)
    const nursesGrid = document.getElementById('nurses-grid');
    if (nursesGrid && nurses.length) {
      nursesGrid.innerHTML = nurses.map((nurse) => `
        <article class="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-light-outline-variant bg-surface-card ambient-shadow">
          <div>
            <div class="overflow-hidden bg-surface-mint">
              <img src="${media.getSrc(nurse.imageKey)}" alt="${media.getAlt(nurse.imageKey, nurse.name)}" referrerpolicy="no-referrer" class="h-64 w-full object-cover object-top">
            </div>
            <div class="p-5 flex flex-col gap-1.5">
              <span class="w-fit rounded-full bg-surface-mint px-2.5 py-0.5 font-label text-label-sm text-light-primary">${nurse.role}</span>
              <h3 class="mt-1 font-headline text-title-md text-light-on-surface">${nurse.name}</h3>
              <p class="font-body text-body-sm text-light-on-surface-variant text-pretty">${nurse.desc}</p>
            </div>
          </div>
          <footer class="border-t border-light-outline-variant px-5 py-3 flex items-center gap-2 text-light-on-surface-variant">
            <span class="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">location_on</span>
            <span class="font-label text-label-sm">${nurse.branch}</span>
          </footer>
        </article>
      `).join('');
    }

    // 4. Filterable Before & After Case Gallery
    const casesGrid = document.getElementById('gallery-cases-grid');
    if (casesGrid && galleryCases.length) {
      casesGrid.innerHTML = galleryCases.map((c) => `
        <article data-case-cat="${c.category}" class="case-card flex flex-col gap-5 rounded-xl border border-light-outline-variant bg-surface-card p-6 ambient-shadow">
          <div class="ba-stage relative h-64 w-full overflow-hidden rounded-lg bg-surface-mint select-none cursor-pointer touch-none">
            <img src="${media.getSrc(c.afterKey)}" alt="${c.afterAlt}" referrerpolicy="no-referrer" class="pointer-events-none absolute inset-0 h-full w-full object-cover">
            <div class="ba-layer pointer-events-none absolute inset-y-0 left-0 overflow-hidden transition-[width] duration-300 ease-out" style="width: 50%;">
              <img src="${media.getSrc(c.beforeKey)}" alt="${c.beforeAlt}" referrerpolicy="no-referrer" class="ba-before-img h-full max-w-none object-cover" style="width: 560px;">
            </div>
            <div class="ba-divider absolute inset-y-0 -ml-4 w-8 cursor-ew-resize flex justify-center transition-[left] duration-300 ease-out" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-label="${c.ariaLabel}" style="left: 50%;">
              <div class="h-full w-0.5 bg-surface-card shadow-md"></div>
              <div class="absolute top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-champagne-gold bg-surface-card text-light-primary shadow-md">
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">compare_arrows</span>
              </div>
            </div>
            <button type="button" class="ba-btn-before absolute left-3 top-3 z-10 rounded-full bg-light-on-surface/85 px-2.5 py-0.5 font-label text-label-sm text-light-on-primary transition-colors hover:bg-light-on-surface">Trước</button>
            <button type="button" class="ba-btn-after absolute right-3 top-3 z-10 rounded-full bg-light-primary/95 px-2.5 py-0.5 font-label text-label-sm text-light-on-primary transition-colors hover:bg-light-primary">Sau</button>
          </div>

          <div class="flex flex-col gap-3">
            <span class="inline-flex w-fit rounded-full border border-champagne-gold bg-champagne-gold-soft px-3 py-1 font-label text-label-sm text-light-primary tabular-nums">
              ${c.badge}
            </span>
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 rounded-lg bg-surface-mint p-4">
              <div>
                <span class="font-label text-label-sm text-light-secondary">Tình trạng ban đầu</span>
                <p class="font-body text-body-sm text-light-on-surface text-pretty">${c.initialCondition}</p>
              </div>
              <div>
                <span class="font-label text-label-sm text-light-secondary">Giải pháp thực hiện</span>
                <p class="font-body text-body-sm text-light-on-surface text-pretty">${c.solution}</p>
              </div>
            </div>
            <p class="font-body text-body-sm text-light-on-surface-variant italic text-pretty">
              ${c.quote}
            </p>
            <span class="font-label text-label-sm text-light-primary">${c.attribution}</span>
          </div>
        </article>
      `).join('');

      AnNhaApp.beforeAfter.initAll(casesGrid);
    }

    function applyCaseFilter(cat) {
      document.querySelectorAll('.case-filter-pill').forEach((p) => {
        const isActive = p.dataset.caseCat === cat;
        p.className = isActive
          ? 'case-filter-pill rounded-full bg-light-primary px-4 py-2 font-label text-label-md text-light-on-primary transition-colors duration-state-change'
          : 'case-filter-pill rounded-full border border-light-outline-variant bg-surface-card px-4 py-2 font-label text-label-md text-light-on-surface-variant transition-colors duration-state-change hover:border-light-primary';
      });

      document.querySelectorAll('.case-card').forEach((card) => {
        card.style.display = (cat === 'all' || card.dataset.caseCat === cat) ? '' : 'none';
        const stage = card.querySelector('.ba-stage');
        const img = card.querySelector('.ba-before-img');
        if (stage && img && stage.offsetWidth > 0) {
          img.style.width = stage.offsetWidth + 'px';
        }
      });
    }

    document.querySelectorAll('.case-filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => applyCaseFilter(pill.dataset.caseCat));
    });

    const params = new URLSearchParams(global.location.search);
    const initialCat = params.get('cat');
    if (initialCat && ['nieng-rang', 'rang-su', 'implant'].includes(initialCat)) {
      applyCaseFilter(initialCat);
    }
  });
})(window);
