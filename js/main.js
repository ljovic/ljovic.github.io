// Theme: light / dark.
// The choice is saved in the browser (localStorage, or sessionStorage as a backup)
// so it stays the same on every page. Without a saved choice, it follows the system setting.
// We use our own attribute, data-mode, so nothing else on the page can overwrite it.
(function () {
  var root = document.documentElement;
  var btn = document.querySelector('.theme');

  function save(value) {
    try { localStorage.setItem('mode', value); } catch (e) {}
    try { sessionStorage.setItem('mode', value); } catch (e) {}
  }

  function label() {
    if (!btn) return;
    var dark = root.dataset.mode === 'dark';
    var hr = root.lang === 'hr';
    btn.querySelector('span').textContent = dark ? (hr ? 'svijetlo' : 'light') : (hr ? 'tamno' : 'dark');
    btn.setAttribute('aria-label', hr
      ? (dark ? 'Prebaci na svijetlu temu' : 'Prebaci na tamnu temu')
      : (dark ? 'Switch to light theme' : 'Switch to dark theme'));
  }

  label();
  if (btn) {
    btn.addEventListener('click', function () {
      var next = root.dataset.mode === 'dark' ? 'light' : 'dark';
      root.dataset.mode = next;
      save(next);
      label();
    });
  }
})();

// Hobbies: each "photos" button opens its photo set below the cards.
// Only one set is open at a time; clicking the same button again closes it.
// Without JavaScript all sets are simply visible (the .js class hides them).
(function () {
  document.documentElement.classList.add('js');
  var buttons = document.querySelectorAll('.sport-more');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var set = document.getElementById(btn.getAttribute('aria-controls'));
      var opening = btn.getAttribute('aria-expanded') !== 'true';
      buttons.forEach(function (b) {
        b.setAttribute('aria-expanded', 'false');
        document.getElementById(b.getAttribute('aria-controls')).classList.remove('open');
      });
      if (opening) {
        btn.setAttribute('aria-expanded', 'true');
        set.classList.add('open');
        set.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
})();
