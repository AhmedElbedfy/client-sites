// Mahmoud Salah Taman site: theme toggle, mobile menu, scroll reveal,
// career chart layout, experience "show more", footer year.
(function () {
  'use strict';

  var root = document.documentElement;
  var KEY = 'mt-theme';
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

  // "YYYY-MM" or "now" -> month index.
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
    var themeBtn = document.getElementById('theme-toggle');
    applyTheme(currentTheme());
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        var next = ORDER[(ORDER.indexOf(currentTheme()) + 1) % ORDER.length];
        applyTheme(next);
      });
    }

    // Mobile menu.
    var menuBtn = document.getElementById('menu-toggle');
    var nav = document.getElementById('site-nav');
    function closeMenu() {
      if (!menuBtn || !nav) { return; }
      menuBtn.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
    }
    if (menuBtn && nav) {
      menuBtn.addEventListener('click', function () {
        var open = menuBtn.getAttribute('aria-expanded') === 'true';
        menuBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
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
    var targets = document.querySelectorAll('.reveal');
    if (!reduce && 'IntersectionObserver' in window) {
      root.classList.add('js-reveal');
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      targets.forEach(function (t) { io.observe(t); });
    }

    // Career chart: place each bar on the year axis.
    var chart = document.querySelector('.career-chart');
    if (chart) {
      var start = toMonths(chart.getAttribute('data-from'));
      var end = toMonths(chart.getAttribute('data-to'));
      var span = end - start;
      chart.querySelectorAll('.bar').forEach(function (bar) {
        var s = toMonths(bar.getAttribute('data-start')) - start;
        var e = toMonths(bar.getAttribute('data-end')) - start;
        bar.style.left = (s / span * 100) + '%';
        bar.style.width = Math.max((e - s) / span * 100, 1.5) + '%';
      });
      chart.querySelectorAll('.tick').forEach(function (tick) {
        var t = toMonths(tick.getAttribute('data-at')) - start;
        tick.style.left = (t / span * 100) + '%';
      });
      chart.classList.add('ready');
    }

    // Experience details: show / hide the longer duty lists.
    document.querySelectorAll('.more-btn').forEach(function (btn) {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (!panel) { return; }
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', open ? 'false' : 'true');
        panel.hidden = open;
        btn.textContent = open ? btn.getAttribute('data-more') : btn.getAttribute('data-less');
      });
    });

    // Footer year.
    var year = document.getElementById('year');
    if (year) { year.textContent = String(new Date().getFullYear()); }
  });
})();
