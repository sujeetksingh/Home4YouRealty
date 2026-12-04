// Home page slider: tabbed slides, autoplay that pauses on hover, focus or the pause button.
(() => {
  const root = document.querySelector('.hero-slider');
  if (!root) return;
  const slides = [...root.querySelectorAll('.slide')];
  const tabs = [...root.querySelectorAll('.slider-tab')];
  const toggle = root.querySelector('[data-slider-toggle]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let index = 0;
  let timer;
  let paused = reduceMotion;
  let hovering = false;

  function show(next, focusTab = false) {
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle('is-active', active);
      slide.hidden = !active;
      if (active) {
        const img = slide.querySelector('img[loading="lazy"]');
        if (img) img.loading = 'eager';
      }
    });
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active) {
        const bar = tab.parentElement;
        if (tab.offsetLeft < bar.scrollLeft || tab.offsetLeft + tab.offsetWidth > bar.scrollLeft + bar.clientWidth) {
          bar.scrollTo({ left: tab.offsetLeft - 12, behavior: reduceMotion ? 'auto' : 'smooth' });
        }
        if (focusTab) tab.focus();
      }
    });
  }

  function stop() { clearInterval(timer); timer = undefined; }
  function start() {
    stop();
    if (paused || hovering) return;
    timer = setInterval(() => show(index + 1), 7000);
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => { show(i); start(); });
    tab.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight') { show(index + 1, true); start(); }
      if (event.key === 'ArrowLeft') { show(index - 1, true); start(); }
    });
  });
  root.querySelectorAll('[data-slide-step]').forEach(button => {
    button.addEventListener('click', () => { show(index + Number(button.dataset.slideStep)); start(); });
  });
  toggle.addEventListener('click', () => {
    paused = !paused;
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
    toggle.textContent = paused ? '▶' : '❚❚';
    start();
  });
  root.addEventListener('mouseenter', () => { hovering = true; stop(); });
  root.addEventListener('mouseleave', () => { hovering = false; start(); });
  root.addEventListener('focusin', () => { hovering = true; stop(); });
  root.addEventListener('focusout', () => { hovering = false; start(); });

  if (reduceMotion) {
    toggle.setAttribute('aria-pressed', 'true');
    toggle.textContent = '▶';
  }
  show(0);
  start();
})();
