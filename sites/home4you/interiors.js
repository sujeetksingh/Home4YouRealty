// Interiors page: scroll reveals, room filters and the fullscreen photo viewer.
(() => {
  const root = document.querySelector('.ix');
  const grid = root && root.querySelector('.ix-grid');
  if (!grid) return;

  const tiles = [...grid.querySelectorAll('.ix-tile')];
  const buttons = [...root.querySelectorAll('[data-filter]')];
  const status = root.querySelector('.ix-sr');
  let shown = tiles;

  // Reveals. Without IntersectionObserver the page simply shows everything.
  if ('IntersectionObserver' in window) {
    root.classList.add('ix-js');
    // A fully clipped element still reports its layout box here, so it can be observed directly.
    const seen = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      seen.unobserve(entry.target);
    }), { rootMargin: '0px 0px -8% 0px' });
    root.querySelectorAll('[data-reveal],.ix-fig,.ix-tile').forEach(el => seen.observe(el));
  }

  // A large tile fills four cells, so (count % 4) large tiles always completes the last row.
  const layout = () => {
    const large = shown.length % 4;
    const step = Math.floor(shown.length / Math.max(large, 1));
    tiles.forEach(tile => tile.classList.remove('is-large', 'is-right'));
    for (let i = 0; i < large; i++) {
      const tile = shown[i * step];
      tile.classList.add('is-large');
      if (i % 2) tile.classList.add('is-right');
    }
  };
  layout();

  buttons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    grid.classList.add('is-changing');
    setTimeout(() => {
      // Read the pressed button again: a newer click may have replaced this one.
      const current = buttons.find(b => b.getAttribute('aria-pressed') === 'true').dataset.filter;
      if (current !== filter) return;
      shown = tiles.filter(tile => filter === 'all' || tile.dataset.cat === filter);
      tiles.forEach(tile => { tile.hidden = !shown.includes(tile); });
      layout();
      status.textContent = `${shown.length} photograph${shown.length === 1 ? '' : 's'} shown`;
      grid.classList.remove('is-changing');
    }, 250);
  }));

  // Fullscreen viewer
  const box = document.querySelector('.ix-lightbox');
  if (!box || !box.showModal) return; // links still open the photograph itself
  const image = box.querySelector('img');
  const title = box.querySelector('figcaption b');
  const count = box.querySelector('figcaption span');
  let set = tiles, index = 0, opener = null;

  const show = next => {
    index = (next + set.length) % set.length;
    const tile = set[index];
    image.classList.add('is-loading');
    image.src = tile.href;
    image.alt = tile.querySelector('img').alt;
    title.textContent = tile.querySelector('.ix-cap b').textContent;
    count.textContent = `${index + 1} of ${set.length}`;
    [1, -1].forEach(d => { new Image().src = set[(index + d + set.length) % set.length].href; });
  };
  image.addEventListener('load', () => image.classList.remove('is-loading'));

  root.addEventListener('click', event => {
    const link = event.target.closest('[data-slug]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    opener = link;
    set = link.classList.contains('ix-tile') ? shown : tiles;
    show(set.findIndex(tile => tile.dataset.slug === link.dataset.slug));
    box.showModal();
    document.documentElement.style.overflow = 'hidden';
  });

  box.querySelector('.ix-lb-close').addEventListener('click', () => box.close());
  box.querySelector('.ix-lb-prev').addEventListener('click', () => show(index - 1));
  box.querySelector('.ix-lb-next').addEventListener('click', () => show(index + 1));
  box.addEventListener('click', event => { if (event.target === box || event.target.tagName === 'FIGURE') box.close(); });
  box.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });
  box.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    if (opener) opener.focus({ preventScroll: true });
  });

  let start = null;
  box.addEventListener('touchstart', e => { start = e.touches.length === 1 ? e.touches[0] : null; }, { passive: true });
  box.addEventListener('touchend', e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) show(index + (dx < 0 ? 1 : -1));
  });
})();

// Discourage saving photos through right-click, long-press or drag. The logo inside each file is the real protection.
['contextmenu', 'dragstart'].forEach(type => document.addEventListener(type, event => {
  if (event.target.closest && event.target.closest('.ix-hero,.ix-tile,.ix-fig,.ix-lightbox')) event.preventDefault();
}));
