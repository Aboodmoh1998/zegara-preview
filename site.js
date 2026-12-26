'use strict';

const toggle = document.querySelector('.menu-toggle');
if (toggle && document.getElementById(toggle.getAttribute('aria-controls'))) {
  const menu = document.getElementById(toggle.getAttribute('aria-controls'));
  document.documentElement.classList.add('menu-ready');
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
    menu.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (event) => { if (event.target.closest('a')) setOpen(false); });
  const mobile = matchMedia('(max-width: 760px)');
  mobile.addEventListener('change', () => { if (!mobile.matches) setOpen(false); });
  document.addEventListener('pointerdown', (event) => {
    if (toggle.getAttribute('aria-expanded') === 'true' && !toggle.contains(event.target) && !menu.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.focus(); }
    if (event.key === 'Tab' && mobile.matches && toggle.getAttribute('aria-expanded') === 'true') {
      const links = [...menu.querySelectorAll('a[href]')];
      const last = links[links.length - 1];
      if (event.shiftKey && document.activeElement === toggle && last) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); toggle.focus(); }
    }
  });
}

const sculpture = document.getElementById('sculpture');
const views = document.querySelectorAll('[data-view]');
const labels = { elevation: 'in elevation', oblique: 'at an oblique angle', plan: 'from above' };
for (const button of views) {
  button.addEventListener('click', () => {
    const view = button.dataset.view;
    if (!Object.hasOwn(labels, view)) return;
    sculpture.src = './sculpture/' + view + '.svg';
    sculpture.alt = 'Conceptual bronze ribbon sculpture ' + labels[view];
    for (const option of views) option.setAttribute('aria-pressed', String(option === button));
  });
}
