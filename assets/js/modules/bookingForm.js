/**
 * Module Đặt lịch & Validate Form Đặt lịch Khám
 * Hỗ trợ chọn dịch vụ, chọn cơ sở, chọn khung giờ, nhận query ?service= từ các trang khác,
 * kiểm tra định dạng số điện thoại Việt Nam và hiển thị tóm tắt xác nhận chi tiết.
 */
(function (global) {
  const AnNhaApp = (global.AnNhaApp = global.AnNhaApp || {});

  const ACTIVE_PILL_CLS =
    'rounded-full bg-light-primary px-4 py-2 font-label text-label-md text-light-on-primary transition-colors duration-state-change';
  const INACTIVE_PILL_CLS =
    'rounded-full border border-light-outline-variant bg-surface-card px-4 py-2 font-label text-label-md text-light-on-surface-variant transition-colors duration-state-change hover:border-light-primary';

  function isValidVietnamPhone(raw) {
    const digits = (raw || '').replace(/[\s.\-()]/g, '');
    return /^(0|\+?84)(3|5|7|8|9)\d{8}$/.test(digits);
  }

  function initBookingForm(options) {
    const {
      formId,
      servicePillSelector,
      timePillSelector,
      branchSelectId,
      dateInputId,
      nameInputSelector,
      phoneInputSelector,
      feedbackId,
      errorId,
    } = options;

    const form = document.getElementById(formId);
    if (!form) return;

    const servicePills = Array.from(form.querySelectorAll(servicePillSelector));
    const timePills = Array.from(form.querySelectorAll(timePillSelector));
    const branchSelect = document.getElementById(branchSelectId);
    const dateInput = document.getElementById(dateInputId);
    const nameInput = form.querySelector(nameInputSelector);
    const phoneInput = form.querySelector(phoneInputSelector);
    const feedbackEl = document.getElementById(feedbackId);
    const errorEl = document.getElementById(errorId);

    // Đảm bảo ngày tối thiểu là hôm nay hoặc mặc định hợp lệ
    if (dateInput && !dateInput.value) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.value = today;
    }

    function setActivePill(pills, targetBtn, baseClass, extraClass) {
      pills.forEach((btn) => {
        btn.className = `${baseClass} ${INACTIVE_PILL_CLS} ${extraClass || ''}`.trim();
        btn.setAttribute('aria-pressed', 'false');
      });
      if (targetBtn) {
        targetBtn.className = `${baseClass} ${ACTIVE_PILL_CLS} ${extraClass || ''}`.trim();
        targetBtn.setAttribute('aria-pressed', 'true');
      }
    }

    const svcBaseClass = servicePillSelector.replace('.', '');
    const timeBaseClass = timePillSelector.replace('.', '');

    servicePills.forEach((btn) => {
      btn.addEventListener('click', () => {
        setActivePill(servicePills, btn, svcBaseClass, '');
      });
    });

    timePills.forEach((btn) => {
      btn.addEventListener('click', () => {
        setActivePill(timePills, btn, timeBaseClass, 'tabular-nums');
      });
    });

    // Tự động chọn dịch vụ nếu đi từ link ?service=...
    const params = new URLSearchParams(global.location.search);
    const requestedService = params.get('service');
    if (requestedService) {
      const matchedPill = servicePills.find(
        (btn) => (btn.dataset.service || '').toLowerCase() === requestedService.toLowerCase()
      );
      if (matchedPill) {
        setActivePill(servicePills, matchedPill, svcBaseClass, '');
      }
    }

    function clearValidation() {
      if (errorEl) {
        errorEl.classList.add('hidden');
        errorEl.textContent = '';
      }
      if (nameInput) nameInput.classList.remove('border-red-500');
      if (phoneInput) phoneInput.classList.remove('border-red-500');
    }

    [nameInput, phoneInput].forEach((input) => {
      if (input) {
        input.addEventListener('input', clearValidation);
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      clearValidation();
      if (feedbackEl) feedbackEl.classList.add('hidden');

      const fullName = nameInput ? nameInput.value.trim() : '';
      const phone = phoneInput ? phoneInput.value.trim() : '';

      if (fullName.length < 2) {
        if (nameInput) {
          nameInput.classList.add('border-red-500');
          nameInput.focus();
        }
        if (errorEl) {
          errorEl.textContent = 'Vui lòng nhập họ và tên đầy đủ (tối thiểu 2 ký tự).';
          errorEl.classList.remove('hidden');
        }
        return;
      }

      if (!isValidVietnamPhone(phone)) {
        if (phoneInput) {
          phoneInput.classList.add('border-red-500');
          phoneInput.focus();
        }
        if (errorEl) {
          errorEl.textContent = 'Số điện thoại chưa đúng định dạng Việt Nam (ví dụ: 0909 123 456).';
          errorEl.classList.remove('hidden');
        }
        return;
      }

      const activeSvcBtn = servicePills.find((b) => b.classList.contains('bg-light-primary')) || servicePills[0];
      const activeTimeBtn = timePills.find((b) => b.classList.contains('bg-light-primary')) || timePills[0];
      const selectedService = activeSvcBtn ? activeSvcBtn.dataset.service || activeSvcBtn.textContent.trim() : 'Tư vấn nha khoa';
      const selectedTime = activeTimeBtn ? activeTimeBtn.textContent.trim() : '10:00';
      const selectedBranchText = branchSelect ? branchSelect.options[branchSelect.selectedIndex].text : 'Cơ sở 1 — Quận 1';
      const selectedDate = dateInput ? dateInput.value : '';

      if (feedbackEl) {
        feedbackEl.innerHTML = `Đã tiếp nhận lịch hẹn cho <strong>${fullName}</strong> (${phone}) — Dịch vụ: <strong>${selectedService}</strong> lúc <strong>${selectedTime}</strong> ngày <strong>${selectedDate}</strong> tại ${selectedBranchText}. Trợ lý bác sĩ sẽ liên hệ xác nhận trong ít phút.`;
        feedbackEl.classList.remove('hidden');
      }
    });
  }

  AnNhaApp.bookingForm = {
    init: initBookingForm,
  };
})(window);
