/** Native details stays open without JavaScript, keeping every route reachable. */
let dismissBound = false;

export function initSiteNavigation() {
  const menu = document.querySelector<HTMLDetailsElement>('.site-header__menu');
  const summary = menu?.querySelector('summary');
  if (!menu || !summary || menu.dataset.initialized) return;
  menu.dataset.initialized = 'true';
  const desktop = window.matchMedia('(min-width: 768px)');
  const configure = () => {
    // Do not hide the focused item when resizing or zooming to the mobile layout.
    menu.open = desktop.matches || menu.contains(document.activeElement);
  };
  configure();
  desktop.addEventListener('change', configure);
  menu.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || desktop.matches || !menu.open) return;
    event.preventDefault();
    summary.focus();
    menu.open = false;
  });

  // On phones the menu is a compact overlay: tapping outside it, or choosing a destination, closes it.
  // Bound once for the document; it always looks up the menu of the page currently shown.
  if (dismissBound) return;
  dismissBound = true;
  document.addEventListener('click', (event) => {
    const current = document.querySelector<HTMLDetailsElement>('.site-header__menu');
    if (!current?.open || window.matchMedia('(min-width: 768px)').matches) return;
    const target = event.target instanceof Element ? event.target : null;
    if (target && current.contains(target) && !target.closest('nav a')) return;
    current.open = false;
  });
}
