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
    btn.querySelector('span').textContent = dark ? 'light' : 'dark';
    btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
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
