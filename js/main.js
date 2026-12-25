const modifiers = {
  siteHeaderOpen: 'site-header--open'
};

const elSiteHeader = document.querySelector('.site-header');
const elSiteHeaderToggler = elSiteHeader.querySelector('.site-header__toggler');
const elThemeToggler = elSiteHeader.querySelector('.site-header__theme');

// MENU
function setMenuOpen(isOpen) {
  elSiteHeader.classList.toggle(modifiers.siteHeaderOpen, isOpen);
  elSiteHeaderToggler.setAttribute('aria-expanded', String(isOpen));
}

elSiteHeaderToggler.addEventListener('click', function () {
  setMenuOpen(!elSiteHeader.classList.contains(modifiers.siteHeaderOpen));
});

document.addEventListener('keydown', function (evt) {
  if (evt.key === 'Escape' && elSiteHeader.classList.contains(modifiers.siteHeaderOpen)) {
    setMenuOpen(false);
    elSiteHeaderToggler.focus();
  }
});

// THEME
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  elThemeToggler.setAttribute('aria-pressed', String(theme === 'dark'));
}

setTheme(document.documentElement.dataset.theme);

elThemeToggler.addEventListener('click', function () {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(theme);

  try {
    localStorage.setItem('theme', theme);
  } catch (err) {
    // The theme still changes for this visit.
  }
});
