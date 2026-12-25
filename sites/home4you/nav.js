// Gurugram dropdown: opens on hover from CSS; the arrow button covers keyboard, touch and phones.
(() => {
  const drop = document.querySelector('.nav-drop');
  if (!drop) return;
  const button = drop.querySelector('.nav-drop-btn');
  const set = open => {
    drop.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
  };
  button.addEventListener('click', () => set(!drop.classList.contains('is-open')));
  document.addEventListener('click', event => { if (!drop.contains(event.target)) set(false); });
  drop.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    set(false);
    button.focus();
  });
})();
