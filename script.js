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
