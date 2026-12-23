// Baher Sallam site: theme toggle, mobile menu, scroll reveal, career chart, footer year.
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

  // "YYYY-MM" or "now" -> months since year 0.
  function toMonths(v) {
    if (v === 'now') {
      var d = new Date();
      return d.getFullYear() * 12 + d.getMonth() + 1;
    }
    var parts = String(v).split('-');
    return parseInt(parts[0], 10) * 12 + (parseInt(parts[1], 10) - 1);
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
    }

    // Career chart: place each segment and year tick on a shared time scale.
    var now = toMonths('now');
    document.querySelectorAll('[data-from]').forEach(function (track) {
      var from = toMonths(track.getAttribute('data-from'));
      var span = now - from;
      if (span <= 0) { return; }
      track.querySelectorAll('.seg').forEach(function (seg) {
        var s = toMonths(seg.getAttribute('data-start'));
        var e = toMonths(seg.getAttribute('data-end'));
        seg.style.left = ((s - from) / span * 100) + '%';
        seg.style.width = ((e - s) / span * 100) + '%';
      });
      track.querySelectorAll('[data-at]').forEach(function (tick) {
        tick.style.left = ((toMonths(tick.getAttribute('data-at')) - from) / span * 100) + '%';
      });
    });

    // Footer year.
    var year = document.getElementById('year');
    if (year) { year.textContent = String(new Date().getFullYear()); }
  });
})();
