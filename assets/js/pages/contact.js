/**
 * Trang Đặt lịch Khám & Liên hệ (lien-he.html)
 */
(function (global) {
  document.addEventListener('DOMContentLoaded', () => {
    const { AnNhaData, AnNhaApp } = global;
    const { media, clinics } = AnNhaData;

    AnNhaApp.layout.init('lien-he');

    // 1. Render Clinic Locations List
    const clinicsContainer = document.getElementById('contact-clinics-list');
    if (clinicsContainer && clinics.length) {
      clinicsContainer.innerHTML = clinics.map((c) => `
        <div class="flex flex-col gap-2 rounded-lg bg-surface-mint p-4">
          <div class="flex flex-col-reverse items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2 lg:flex-col-reverse lg:items-start xl:flex-row xl:items-center xl:justify-between">
            <h3 class="font-headline text-title-md text-light-primary">${c.name}</h3>
            ${c.badge ? `<span class="shrink-0 whitespace-nowrap rounded-full bg-surface-card px-2.5 py-0.5 font-label text-label-sm text-light-secondary">${c.badge}</span>` : ''}
          </div>
          <p class="font-body text-body-sm text-light-on-surface">${c.address}</p>
          <p class="font-body text-body-sm text-light-on-surface-variant tabular-nums">${c.hours}</p>
          <p class="font-body text-body-sm text-light-on-surface-variant">${c.parkingNote}</p>
        </div>
      `).join('');
    }

    // 2. Interactive 2D Map & Directions Switcher
    const mapBgImg = document.getElementById('map-bg-img');
    const mapStreetMain = document.getElementById('map-street-main');
    const mapLandmark = document.getElementById('map-landmark');
    const mapPinTitle = document.getElementById('map-pin-title');
    const mapLabel = document.getElementById('map-label');
    const mapTransit = document.getElementById('map-transit');
    const mapExtLink = document.getElementById('map-external-link');

    function setActiveMapBranch(branchId) {
      const b = clinics.find((c) => c.id === branchId) || clinics[0];
      if (!b) return;

      if (mapBgImg) {
        mapBgImg.src = media.getSrc(b.contactMapImageKey);
        mapBgImg.alt = media.getAlt(b.contactMapImageKey);
      }
      if (mapExtLink) mapExtLink.href = b.mapUrl;
      if (mapStreetMain) mapStreetMain.textContent = b.street;
      if (mapLandmark) mapLandmark.textContent = b.landmark;
      if (mapPinTitle) mapPinTitle.textContent = b.pinTitle;
      if (mapLabel) mapLabel.textContent = b.mapAddress;
      if (mapTransit) mapTransit.textContent = b.transit;
    }

    setActiveMapBranch('q1');

    document.querySelectorAll('.map-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.map-tab').forEach((t) => {
          t.className = 'map-tab whitespace-nowrap rounded-full px-3 py-1 text-center font-label text-label-sm text-light-on-surface-variant transition-colors duration-state-change hover:text-light-primary';
        });
        tab.className = 'map-tab whitespace-nowrap rounded-full bg-light-primary px-3 py-1 text-center font-label text-label-sm text-light-on-primary transition-colors duration-state-change';
        setActiveMapBranch(tab.dataset.mapBranch);
      });
    });

    // 3. Initialize 3-Step Booking Form
    AnNhaApp.bookingForm.init({
      formId: 'full-booking-form',
      servicePillSelector: '.service-pill',
      timePillSelector: '.time-pill',
      branchSelectId: 'branch-select',
      dateInputId: 'booking-date',
      nameInputSelector: '#booking-full-name',
      phoneInputSelector: '#booking-phone',
      feedbackId: 'confirm-msg',
      errorId: 'confirm-error',
    });
  });
})(window);
