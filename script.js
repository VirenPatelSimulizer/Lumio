/* ============================================================
   === BRAND CONFIG — EDIT HERE ===
   Change these constants and the page JS adapts automatically.
   ============================================================ */

const BRAND = {
  name:       'Lumio',
  tagline:    'Bring it to light.',
  email:      'hello@lumio.example',       // REPLACE with your real email
  formAction: 'https://formspree.io/f/YOUR_ID', // REPLACE with your Formspree endpoint
};

/* ============================================================
   THEME TOGGLE
   Cycles: Warm → Teal → OceanToSky → Warm …
   Persists choice in localStorage so it survives page refresh.
   ============================================================ */

(function initThemeToggle() {
  const html   = document.documentElement;
  const btn    = document.getElementById('theme-toggle');
  if (!btn) return;

  const themes = [
    { key: '',      label: 'Warm',       next: 'Switch to Teal theme' },
    { key: 'teal',  label: 'Teal',       next: 'Switch to OceanToSky theme' },
    { key: 'ocean', label: 'OceanToSky', next: 'Switch to Warm theme' },
  ];

  function applyTheme(key) {
    if (key) {
      html.setAttribute('data-theme', key);
    } else {
      html.removeAttribute('data-theme');
    }
    localStorage.setItem('lumio-theme', key);
    const current = themes.find(t => t.key === key);
    btn.setAttribute('aria-label', current.next);
    btn.setAttribute('title', `Theme: ${current.label} — click to cycle`);
  }

  // Restore saved theme on load
  const saved = localStorage.getItem('lumio-theme') || '';
  applyTheme(saved);

  btn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme') || '';
    const idx     = themes.findIndex(t => t.key === current);
    const next    = themes[(idx + 1) % themes.length];
    applyTheme(next.key);
  });
})();

/* ============================================================
   STICKY HEADER
   ============================================================ */

(function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ============================================================
   MOBILE NAV
   ============================================================ */

(function initMobileNav() {
  const toggle   = document.querySelector('.nav__toggle');
  const mobileMenu = document.querySelector('.nav__mobile');
  if (!toggle || !mobileMenu) return;

  function close() {
    mobileMenu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  toggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close when a link is tapped
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
  });
})();

/* ============================================================
   SCROLL REVEAL
   ============================================================ */

(function initReveal() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = document.querySelectorAll('.reveal');

  if (prefersReduced || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach(el => observer.observe(el));
})();

/* ============================================================
   CONTACT FORM
   Updates the form action from BRAND config, handles submit.
   ============================================================ */

(function initForm() {
  const form    = document.querySelector('.contact-form');
  const success = document.querySelector('.form-success');
  if (!form) return;

  // Inject endpoint from brand config
  form.setAttribute('action', BRAND.formAction);

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    try {
      const data = new FormData(form);
      const res  = await fetch(BRAND.formAction, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        form.style.display = 'none';
        if (success) success.style.display = 'block';
      } else {
        throw new Error('Non-OK response');
      }
    } catch {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send message';
      alert(`Sorry, something went wrong. You can also reach us at ${BRAND.email}`);
    }
  });
})();

/* ============================================================
   SMOOTH SCROLL for anchor links
   ============================================================ */

(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    });
  });
})();
