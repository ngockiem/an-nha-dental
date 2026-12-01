/**
 * Module Accordion FAQ
 */
(function (global) {
  const AnNhaApp = (global.AnNhaApp = global.AnNhaApp || {});

  function initFaqAccordion(root) {
    const scope = root || document;
    scope.querySelectorAll('.faq-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        const panel = btn.nextElementSibling;
        const icon = btn.querySelector('.faq-icon');
        if (panel) {
          panel.style.gridTemplateRows = expanded ? '0fr' : '1fr';
          panel.style.opacity = expanded ? '0' : '1';
        }
        if (icon) {
          icon.classList.toggle('rotate-180', !expanded);
        }
      });
    });
  }

  AnNhaApp.faqAccordion = {
    init: initFaqAccordion,
  };
})(window);
