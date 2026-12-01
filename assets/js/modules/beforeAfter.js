/**
 * Module Thanh Kéo So Sánh Trước / Sau (Before/After Comparison Slider)
 * Hỗ trợ kéo trực tiếp bằng pointer, chạm cảm ứng, bấm 1 bên để lật ảnh, nút Trước/Sau và bàn phím mũi tên.
 */
(function (global) {
  const AnNhaApp = (global.AnNhaApp = global.AnNhaApp || {});

  function initStage(stage) {
    if (!stage || stage.dataset.baInitialized === 'true') return null;
    stage.dataset.baInitialized = 'true';

    const layer = stage.querySelector('.ba-layer');
    const beforeImg = stage.querySelector('.ba-before-img');
    const divider = stage.querySelector('.ba-divider');
    const btnBefore = stage.querySelector('.ba-btn-before');
    const btnAfter = stage.querySelector('.ba-btn-after');

    function syncImgWidth() {
      if (beforeImg && stage.offsetWidth > 0) {
        beforeImg.style.width = stage.offsetWidth + 'px';
      }
    }
    syncImgWidth();
    if (beforeImg) {
      beforeImg.addEventListener('load', syncImgWidth);
    }
    global.addEventListener('resize', syncImgWidth);

    let pct = 50;
    function setPos(nextPct, animate = true) {
      pct = Math.max(0, Math.min(100, nextPct));
      if (!animate) {
        layer.style.transition = 'none';
        divider.style.transition = 'none';
      } else {
        layer.style.transition = '';
        divider.style.transition = '';
      }
      layer.style.width = pct + '%';
      divider.style.left = pct + '%';
      divider.setAttribute('aria-valuenow', String(Math.round(pct)));
    }

    let isDragging = false;
    let dragMoved = false;
    let startX = 0;

    stage.addEventListener('pointerdown', (e) => {
      if (e.target === btnBefore || e.target === btnAfter) return;
      isDragging = true;
      dragMoved = Boolean(e.target.closest('.ba-divider'));
      startX = e.clientX;
      stage.setPointerCapture(e.pointerId);
    });

    stage.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      if (Math.abs(e.clientX - startX) > 4) dragMoved = true;
      if (dragMoved) {
        const rect = stage.getBoundingClientRect();
        if (rect.width > 0) {
          setPos(((e.clientX - rect.left) / rect.width) * 100, false);
        }
      }
    });

    stage.addEventListener('pointerup', (e) => {
      if (!isDragging) return;
      isDragging = false;
      if (!dragMoved) {
        const rect = stage.getBoundingClientRect();
        if (rect.width > 0) {
          setPos(((e.clientX - rect.left) / rect.width) < 0.5 ? 100 : 0, true);
        }
      }
    });

    stage.addEventListener('pointercancel', () => {
      isDragging = false;
    });

    if (btnBefore) {
      btnBefore.addEventListener('click', (e) => {
        e.stopPropagation();
        setPos(100, true);
      });
    }

    if (btnAfter) {
      btnAfter.addEventListener('click', (e) => {
        e.stopPropagation();
        setPos(0, true);
      });
    }

    if (divider) {
      divider.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') setPos(pct - 10, true);
        if (e.key === 'ArrowRight') setPos(pct + 10, true);
      });
    }

    return {
      setPos,
      syncImgWidth,
    };
  }

  function initAll(root) {
    const scope = root || document;
    const controllers = [];
    scope.querySelectorAll('.ba-stage').forEach((stage) => {
      const ctrl = initStage(stage);
      if (ctrl) controllers.push(ctrl);
    });
    return controllers;
  }

  AnNhaApp.beforeAfter = {
    initStage,
    initAll,
  };
})(window);
