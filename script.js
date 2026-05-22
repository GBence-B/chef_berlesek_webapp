
(function () {
  const toggle = document.querySelector('[data-nav-toggle]');
  const drawer = document.querySelector('[data-nav-drawer]');

  if (!toggle || !drawer) return;

  function setOpen(open) {
    drawer.dataset.open = open ? 'true' : 'false';
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  setOpen(false);

  toggle.addEventListener('click', () => {
    const isOpen = drawer.dataset.open === 'true';
    setOpen(!isOpen);
  });


  document.addEventListener('click', (e) => {
    const clickedInside = drawer.contains(e.target) || toggle.contains(e.target);
    if (!clickedInside) setOpen(false);
  });


  drawer.addEventListener('click', (e) => {
    const link = e.target.closest('[data-close-nav]');
    if (!link) return;
    setOpen(false);
  });
})();


