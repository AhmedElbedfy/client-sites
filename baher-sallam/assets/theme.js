// Runs in <head> before paint so the saved theme applies without a flash.
(function () {
  try {
    var saved = localStorage.getItem('baher-theme');
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
    }
  } catch (e) { /* storage blocked: fall back to the system theme */ }
})();
