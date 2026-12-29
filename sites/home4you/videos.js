(() => {
  const channelUrl = 'https://www.youtube.com/@Home4YouRealty';
  const feedUrl = '/youtube-feed.xml';
  const categories = [
    ['m3m', /\bm3m\b/i, 'M3M CAPITAL', 'M3M Capital'],
    ['pareena', /\bpareena\s*om\b/i, 'PAREENA OM APARTMENT', 'Pareena Om Apartment'],
    ['kimberly', /\bkimberly\b/i, 'KIMBERLY SUITES', 'Kimberly Suites'],
    ['lucknow', /\b(?:lucknow|floret)\b/i, 'LUCKNOW', 'Lucknow'],
    ['dubai', /\b(?:dubai|binghatti)\b(?!\s*expressway)/i, 'DUBAI', 'Dubai']
  ];
  const categoryInfo = key => categories.find(([name]) => name === key);

  const getText = (element, localName, namespace) => {
    const node = namespace
      ? element.getElementsByTagNameNS(namespace, localName)[0]
      : Array.from(element.children).find(child => child.localName === localName);
    return node?.textContent?.trim() || '';
  };

  const readVideos = xml => {
    const document = new DOMParser().parseFromString(xml, 'application/xml');
    if (document.querySelector('parsererror')) throw new Error('The channel feed could not be read.');

    return Array.from(document.getElementsByTagName('entry')).map(entry => {
      const id = getText(entry, 'videoId', 'http://www.youtube.com/xml/schemas/2015');
      const title = getText(entry, 'title');
      if (!/^[\w-]{11}$/.test(id) || !title) return null;
      const thumbnail = entry.getElementsByTagNameNS('http://search.yahoo.com/mrss/', 'thumbnail')[0]?.getAttribute('url') || '';
      if (!/^https:\/\/(?:i\d*\.)?ytimg\.com\//i.test(thumbnail)) return null;
      const thumbnailUrl = new URL(thumbnail);
      const description = getText(entry, 'description', 'http://search.yahoo.com/mrss/');
      const published = getText(entry, 'published');
      return {
        id,
        title,
        thumbnail: thumbnailUrl.href,
        description,
        published,
        timestamp: Date.parse(published) || 0
      };
    }).filter(Boolean).sort((a, b) => b.timestamp - a.timestamp);
  };

  const getCategory = video => {
    const content = `${video.title} ${video.description}`;
    const match = categories.find(([, pattern]) => pattern.test(content));
    return match ? match[0] : 'other';
  };

  const formatDate = value => {
    if (!value) return '';
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(new Date(value));
  };

  const renderCard = video => `<article class="video-card">
    <div class="video-thumbnail">
      <img src="${video.thumbnail}" alt="" loading="lazy" decoding="async">
      <button class="video-play" type="button" data-play-video="${video.id}" aria-label="Play ${video.title.replace(/[&<>"']/g, '')}">
        <span aria-hidden="true">▶</span>
        <span class="video-play-label">Play video</span>
      </button>
    </div>
    <div class="video-card-copy">
      <span class="video-card-category">${categoryInfo(getCategory(video))?.[2] || 'HOME4YOU REALTY'}</span>
      <h3>${video.title.replace(/[&<>"']/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      }[character]))}</h3>
      <div class="video-card-meta">${formatDate(video.published)} <span>·</span> Home4You Realty</div>
      <a href="https://www.youtube.com/watch?v=${video.id}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
    </div>
  </article>`;

  const renderError = list => {
    list.innerHTML = `<p class="video-status video-error">Videos could not be loaded right now. <a href="${channelUrl}" target="_blank" rel="noopener noreferrer">Visit the Home4You Realty YouTube channel ↗</a></p>`;
  };

  const activatePlayers = container => {
    container.querySelectorAll('[data-play-video]').forEach(button => {
      button.addEventListener('click', () => {
        const videoId = button.dataset.playVideo;
        if (!/^[\w-]{11}$/.test(videoId)) return;
        const frame = document.createElement('iframe');
        frame.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
        frame.title = button.getAttribute('aria-label')?.replace(/^Play /, '') || 'Home4You Realty YouTube video';
        frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        frame.referrerPolicy = 'strict-origin-when-cross-origin';
        frame.allowFullscreen = true;
        frame.loading = 'lazy';
        button.parentElement.classList.add('is-playing');
        button.parentElement.replaceChildren(frame);
      });
    });
  };

  const initGallery = (gallery, videos) => {
    const list = gallery.querySelector('[data-video-list]');
    if (!list) return;

    const initialCategory = gallery.dataset.videoCategory || 'all';
    const limit = Number(gallery.dataset.videoLimit) || 0;
    const filters = Array.from(gallery.querySelectorAll('[data-video-filter]'));
    let projectPattern = null;
    try { if (gallery.dataset.videoMatch) projectPattern = new RegExp(gallery.dataset.videoMatch, 'i'); } catch { projectPattern = null; }
    const projectName = gallery.dataset.videoName || '';
    const render = category => {
      const matches = projectPattern
        ? videos.filter(video => projectPattern.test(`${video.title} ${video.description}`))
        : category === 'all' ? videos : videos.filter(video => getCategory(video) === category);
      const visible = limit ? matches.slice(0, limit) : matches;
      if (projectPattern) gallery.hidden = !visible.length;
      const label = projectName || categoryInfo(category)?.[3] || 'matching';
      const tour = projectName
        ? ` <a href="https://wa.me/${document.body.dataset.waNumber || "917678587078"}?text=${encodeURIComponent(`Hi Home4You Realty, please send me a video tour of ${projectName}.`)}" target="_blank" rel="noopener">Ask for a video tour on WhatsApp ↗</a>`
        : ` <a href="${channelUrl}" target="_blank" rel="noopener noreferrer">Browse the YouTube channel ↗</a>`;
      list.innerHTML = visible.length
        ? visible.map(renderCard).join('')
        : `<p class="video-status">No recent ${label.replace(/[&<>"']/g, '')} videos on our channel yet.${tour}</p>`;
      activatePlayers(list);
    };

    filters.forEach(button => {
      button.addEventListener('click', () => {
        const category = button.dataset.videoFilter;
        filters.forEach(filter => {
          const active = filter === button;
          filter.classList.toggle('active', active);
          filter.setAttribute('aria-pressed', String(active));
        });
        render(category);
      });
    });

    render(initialCategory);

    if (filters.length) {
      const requested = new URLSearchParams(window.location.search).get('category');
      const selected = filters.find(button => button.dataset.videoFilter === requested);
      if (selected) selected.click();
    }
  };

  document.querySelectorAll('[data-video-gallery]').forEach(gallery => {
    const list = gallery.querySelector('[data-video-list]');
    if (!list) return;
    fetch(feedUrl, { headers: { Accept: 'application/atom+xml, application/xml' } })
      .then(response => {
        if (!response.ok) throw new Error(`Video feed request failed with status ${response.status}.`);
        return response.text();
      })
      .then(readVideos)
      .then(videos => initGallery(gallery, videos))
      .catch(() => { if (!gallery.dataset.videoMatch) renderError(list); });
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
