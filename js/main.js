/* ============================================================
   IRON FORGE — vanilla JS, no frameworks
   ============================================================ */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initReveal();
  initCounters();   // counters start when scrolled into view
  initYear();
});

/* ---------- Header: solid background on scroll ---------- */
function initHeader() {
  const header = document.getElementById('header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Mobile menu ---------- */
function initMobileMenu() {
  const burger = document.getElementById('burger');
  const menu = document.getElementById('mobile-menu');
  if (!burger || !menu) return;

  const close = () => {
    burger.classList.remove('open');
    menu.classList.remove('open');
    document.body.classList.remove('no-scroll');
    burger.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-hidden', 'true');
  };

  burger.addEventListener('click', () => {
    const open = !menu.classList.contains('open');
    burger.classList.toggle('open', open);
    menu.classList.toggle('open', open);
    document.body.classList.toggle('no-scroll', open);
    burger.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
  });

  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

/* ---------- Reveal blocks as they enter viewport ---------- */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px' });

  els.forEach(el => io.observe(el));
}

/* ============================================================
   ADVANTAGE COUNTERS
   Start counting only when the section is scrolled into view.
   ============================================================ */
function initCounters() {
  const nums = document.querySelectorAll('[data-count]');
  if (!nums.length) return;

  const DURATION = 1600;
  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

  const animate = el => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    let start = null;

    const step = ts => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / DURATION, 1);
      const value = Math.round(easeOutCubic(progress) * target);
      el.textContent = prefix + value.toLocaleString('en-US') + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // Fallback for very old browsers: render final values immediately
  if (!('IntersectionObserver' in window)) {
    nums.forEach(el => {
      el.textContent = (el.dataset.prefix || '') +
        (+el.dataset.count).toLocaleString('en-US') +
        (el.dataset.suffix || '');
    });
    return;
  }

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animate(entry.target);     // start exactly on scroll into view
        io.unobserve(entry.target); // run only once
      }
    });
  }, { threshold: 0.5 });           // wait until the number block is half visible

  nums.forEach(el => io.observe(el));
}

/* ---------- Footer year ---------- */
function initYear() {
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
}
