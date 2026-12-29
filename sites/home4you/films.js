// Interiors films: plays YouTube videos inside the page and keeps the list and view counts current.
// The rows in interiors.html are permanent. The channel feed only holds the latest 15 uploads,
// so it is used to add new interiors videos and live view counts, never to remove a row.
(() => {
  const room = document.querySelector('.ix-films');
  if (!room) return;
  const stage = room.querySelector('.ix-stage');
  const list = room.querySelector('.ix-reel-list');
  const now = room.querySelector('.ix-now');
  const INTERIOR = /\b(interiors?|modular|kitchens?|wardrobes?|almaari|false ceiling|tv unit|puja unit|pooja unit|3d flat)\b/i;
  const PROPERTY = /\b(rent|resale|sale|price|possession|rera|lakhs?|crores?|cr)\b/i;
  const YT = 'http://www.youtube.com/xml/schemas/2015';
  const MEDIA = 'http://search.yahoo.com/mrss/';

  const describe = row => {
    now.querySelector('h3').textContent = row.querySelector('b').textContent;
    const note = now.querySelector('p');
    note.textContent = row.dataset.note || '';
    note.hidden = !row.dataset.note;
  };
  const select = row => {
    list.querySelectorAll('[aria-current]').forEach(el => el.removeAttribute('aria-current'));
    row.setAttribute('aria-current', 'true');
    describe(row);
  };
  const play = row => {
    select(row);
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${row.dataset.film}?autoplay=1&rel=0&playsinline=1`;
    frame.title = row.querySelector('b').textContent;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    stage.replaceChildren(frame);
    const box = stage.getBoundingClientRect();
    if (box.top < 0 || box.bottom > innerHeight) {
      const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
      stage.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
    }
  };

  room.addEventListener('click', event => {
    const link = event.target.closest('[data-film]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    play(list.querySelector(`[data-film="${link.dataset.film}"]`));
  });

  const addRow = (id, title) => {
    const item = document.createElement('li');
    item.innerHTML = '<a><img alt="" width="72" height="128" loading="lazy" decoding="async"><span><b></b><small></small></span></a>';
    const row = item.firstChild;
    row.href = `https://www.youtube.com/watch?v=${id}`;
    row.dataset.film = id;
    row.querySelector('b').textContent = title;
    const image = row.querySelector('img');
    image.addEventListener('error', () => { image.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; }, { once: true });
    image.src = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
    return item;
  };

  fetch('/youtube-feed.xml')
    .then(response => { if (!response.ok) throw new Error('feed'); return response.text(); })
    .then(text => {
      const xml = new DOMParser().parseFromString(text, 'application/xml');
      const fresh = document.createDocumentFragment();
      const entries = [...xml.getElementsByTagName('entry')].map(entry => ({
        id: entry.getElementsByTagNameNS(YT, 'videoId')[0]?.textContent || '',
        title: entry.getElementsByTagName('title')[0]?.textContent || '',
        date: new Date(entry.getElementsByTagName('published')[0]?.textContent || ''),
        views: Number(entry.getElementsByTagNameNS(MEDIA, 'statistics')[0]?.getAttribute('views') || 0)
      })).filter(film => /^[\w-]{11}$/.test(film.id) && !isNaN(film.date)).sort((a, b) => b.date - a.date);

      entries.forEach(film => {
        let row = list.querySelector(`[data-film="${film.id}"]`);
        if (!row) {
          if (!INTERIOR.test(film.title) || PROPERTY.test(film.title)) return;
          const title = film.title.replace(/#[\p{L}\p{N}_]+/gu, '').replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '').replace(/\s+/g, ' ').replace(/[\s|]+$/, '').trim();
          const item = addRow(film.id, title);
          fresh.append(item);
          row = item.firstChild;
        }
        const date = film.date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
        const views = film.views ? `${film.views.toLocaleString('en-IN')} view${film.views === 1 ? '' : 's'}` : '';
        row.querySelector('small').textContent = [views, date].filter(Boolean).join(' · ');
      });
      list.prepend(fresh);
    })
    .catch(() => {}); // the permanent rows still play
})();
