// Theme toggle and language switch. The initial theme is set by the inline
// script in <head> to avoid a flash of the wrong theme.
(function () {
  var root = document.documentElement;

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage disabled */ }
  }

  var toggle = document.querySelector('.ci-theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      store('theme', next);
    });
  }

  // Remember the language the visitor picked, so the English home page
  // can send them back to the Spanish one on their next visit.
  var lang = document.querySelector('.lang-switch');
  if (lang) {
    lang.addEventListener('click', function () {
      store('lang', lang.getAttribute('hreflang'));
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
