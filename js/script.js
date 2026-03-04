/* ============================================================
   RENOVASI PRIMA — script.js
   Pure JavaScript, no external libraries
   ============================================================ */

'use strict';

/* ── Navbar: ubah background saat scroll ─────────────── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  function onScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // jalankan sekali saat load
})();


/*toggle (hamburger) ─────────────────── */
(function initMobileMenu() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', function () {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Tutup menu saat link diklik
  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
})();


/* ── Smooth scroll saat klik anchor ─────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const navbarHeight = document.getElementById('navbar')?.offsetHeight || 0;
      const targetTop    = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 16;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });
})();


/* ── Fade-in animasi saat section masuk viewport ────── */
(function initScrollAnimation() {
  const elements = document.querySelectorAll('.fade-up');
  if (!elements.length) return;

  // Gunakan IntersectionObserver untuk performa terbaik
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Tambahkan delay stagger untuk anak-anak card
          const delay = entry.target.dataset.delay || 0;
          setTimeout(function () {
            entry.target.classList.add('visible');
          }, Number(delay));

          observer.unobserve(entry.target); // stop observing setelah visible
        }
      });
    },
    {
      threshold: 0.12,        // 12% elemen masuk viewport → trigger
      rootMargin: '0px 0px -40px 0px'
    }
  );

  elements.forEach(function (el) {
    observer.observe(el);
  });
})();


/* ── Stagger delay otomatis untuk grid cards ─────────── */
(function initStaggerDelay() {
  const gridParents = document.querySelectorAll(
    '.problem-grid, .solution-grid, .portfolio-grid, .testimoni-grid'
  );

  gridParents.forEach(function (grid) {
    const cards = grid.querySelectorAll('.fade-up');
    cards.forEach(function (card, idx) {
      card.dataset.delay = idx * 120; // 120ms jeda antar card
    });
  });
})();


/* ── Tombol WhatsApp: tambah tracking sederhana ──────── */
(function initWAButtons() {
  document.querySelectorAll('.btn-wa').forEach(function (btn) {
    btn.addEventListener('click', function () {
      // Anda bisa menambahkan Google Analytics / Pixel tracking di sini
      console.log('[WA] Tombol WhatsApp diklik:', this.href);
    });
  });
})();


/* ── Tahun copyright otomatis ────────────────────────── */
(function initCopyrightYear() {
  const yearEl = document.getElementById('copyrightYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();

