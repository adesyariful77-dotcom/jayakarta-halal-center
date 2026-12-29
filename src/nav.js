const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileBackdrop = document.getElementById('mobileBackdrop');

function setMobileMenuOpen(open) {
  if (!navToggle || !mobileMenu || !mobileBackdrop) return;
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
  mobileMenu.hidden = !open;
  mobileBackdrop.hidden = !open;
  mobileMenu.classList.toggle('is-open', open);
  mobileBackdrop.classList.toggle('is-open', open);
}

if (navToggle && mobileMenu && mobileBackdrop) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    setMobileMenuOpen(!isOpen);
  });
  mobileBackdrop.addEventListener('click', () => setMobileMenuOpen(false));
  mobileMenu.addEventListener('click', e => {
    if (e.target.closest('a')) setMobileMenuOpen(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
      setMobileMenuOpen(false);
      navToggle.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1080) setMobileMenuOpen(false);
  });
}

// Dropdown menu "Profile" di navigasi desktop
for (const item of document.querySelectorAll('.has-sub')) {
  const btn = item.querySelector('.sub-toggle');
  if (!btn) continue;
  const setOpen = open => {
    item.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  };
  btn.addEventListener('click', () => setOpen(!item.classList.contains('open')));
  item.addEventListener('focusout', e => {
    if (!item.contains(e.relatedTarget)) setOpen(false);
  });
  document.addEventListener('click', e => {
    if (!item.contains(e.target)) setOpen(false);
  });
  item.addEventListener('keydown', e => {
    if (e.key === 'Escape' && item.classList.contains('open')) {
      setOpen(false);
      btn.focus();
    }
  });
}
