// Loaded in <head> so the right theme is set before the page is painted.
(function () {
  const root = document.documentElement;
  let theme = null;

  try {
    theme = localStorage.getItem('theme');
  } catch (err) {
    // Storage can be blocked; fall back to the system setting.
  }

  if (theme !== 'light' && theme !== 'dark') {
    theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  root.classList.add('js');
  root.dataset.theme = theme;
})();
