(() => {
  const header = document.querySelector('.portfolio-header');
  const trigger = header.querySelector('.portfolio-menu-button');
  const nav = header.querySelector('.portfolio-nav');
  const mobile = matchMedia('(max-width:700px)');
  const isOpen = () => trigger.getAttribute('aria-expanded') === 'true';

  function setOpen(open) {
    trigger.setAttribute('aria-expanded', String(open));
    trigger.textContent = open ? 'Закрыть' : 'Меню';
  }

  header.dataset.menuReady = '';
  trigger.addEventListener('click', () => setOpen(!isOpen()));
  mobile.addEventListener('change', () => setOpen(false));

  document.addEventListener('click', event => {
    if (isOpen() && !header.contains(event.target)) setOpen(false);
  });
  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && isOpen()) {
      event.preventDefault();
      setOpen(false);
      trigger.focus();
    }
  });

})();
