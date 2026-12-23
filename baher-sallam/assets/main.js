// Baher Sallam site: theme toggle, mobile menu, scroll reveal, count-up figures, footer year.
(function () {
  'use strict';

  var root = document.documentElement;
  var KEY = 'baher-theme';
  var ORDER = ['auto', 'light', 'dark'];
  var LABELS = { auto: 'Theme: auto', light: 'Theme: light', dark: 'Theme: dark' };

  function currentTheme() {
    return root.getAttribute('data-theme') || 'auto';
  }

  function applyTheme(mode) {
    if (mode === 'auto') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', mode);
    }
    try {
      if (mode === 'auto') { localStorage.removeItem(KEY); } else { localStorage.setItem(KEY, mode); }
    } catch (e) { /* storage blocked */ }
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.setAttribute('aria-label', LABELS[mode] + ' (click to change)');
      btn.setAttribute('title', LABELS[mode]);
      btn.setAttribute('data-mode', mode);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    // Theme toggle cycles auto -> light -> dark.
    applyTheme(currentTheme());
    var themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        applyTheme(ORDER[(ORDER.indexOf(currentTheme()) + 1) % ORDER.length]);
      });
    }

    // Mobile menu.
    var menuBtn = document.getElementById('menu-toggle');
    var nav = document.getElementById('site-nav');
    function closeMenu() {
      if (!menuBtn || !nav) { return; }
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'Open menu');
      nav.classList.remove('open');
    }
    if (menuBtn && nav) {
      menuBtn.addEventListener('click', function () {
        var open = menuBtn.getAttribute('aria-expanded') === 'true';
        menuBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
        menuBtn.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
        nav.classList.toggle('open', !open);
      });
      nav.addEventListener('click', function (e) {
        if (e.target.closest('a')) { closeMenu(); }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { closeMenu(); }
      });
    }

    // Reveal sections as they scroll into view (skipped for reduced motion).
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce && 'IntersectionObserver' in window) {
      root.classList.add('js-reveal');
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      document.querySelectorAll('.reveal').forEach(function (t) { io.observe(t); });

      // Key figures count up from 0 the first time they show. The real number
      // is in the HTML, so search engines, screen readers and visitors without
      // JavaScript always get it.
      var counters = document.querySelectorAll('[data-count]');
      var countIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) { return; }
          countIo.unobserve(entry.target);
          countUp(entry.target);
        });
      }, { threshold: 0.6 });
      counters.forEach(function (el) { countIo.observe(el); });
    }

    function countUp(el) {
      var target = parseInt(el.getAttribute('data-count'), 10);
      if (!(target > 0)) { return; }
      var start = null;
      var duration = 900;
      function frame(now) {
        if (start === null) { start = now; }
        var t = Math.min((now - start) / duration, 1);
        var eased = 1 - Math.pow(1 - t, 3);
        el.textContent = String(Math.round(target * eased));
        if (t < 1) { window.requestAnimationFrame(frame); }
      }
      el.textContent = '0';
      window.requestAnimationFrame(frame);
    }

    // Footer year.
    var year = document.getElementById('year');
    if (year) { year.textContent = String(new Date().getFullYear()); }
  });
})();
