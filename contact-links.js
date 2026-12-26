'use strict';
(() => {
  const config = window.ZEGARA_CONTACT || {};
  const email = String(config.email || '').trim();
  const wa = String(config.whatsapp || '').trim();
  const actions = document.querySelector('#contact-actions');
  if (!actions) return;
  let active = false;
  if (/^[A-Za-z0-9._+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)) {
    const link = document.querySelector('#contact-email');
    link.textContent = email;
    link.href = 'mailto:' + email + '?subject=' + encodeURIComponent('ZEGARA consultation');
    link.hidden = false;
    active = true;
  }
  if (/^[1-9][0-9]{7,14}$/.test(wa)) {
    const link = document.querySelector('#contact-whatsapp');
    link.href = 'https://wa.me/' + wa + '?text=' + encodeURIComponent('Hello ZEGARA, I’d like to schedule a consultation.');
    link.hidden = false;
    active = true;
  }
  if (active) {
    document.querySelector('#contact-status').textContent = 'Contact the team to discuss your next move.';
    actions.hidden = false;
  }
})();
