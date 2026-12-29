// Home4You website tour: floating "Website tour" button + modal with the YouTube tour video.
// Self-contained (injects its own styles) so it works on every page and on subdomains.
(() => {
  if (window.__h4yTour) return;
  window.__h4yTour = true;

  const VIDEO_ID = 'Prd-6quCQ2g';
  const BASE = 'https://home4you.in';
  const WA = 'https://wa.me/' + (document.body.dataset.waNumber || '917678587078') + '?text=' + encodeURIComponent('Hi Home4You Realty, I watched your website tour and would like to talk about a property.');

  const css = `
.h4y-tour-btn{position:fixed;left:20px;bottom:20px;z-index:900;display:flex;align-items:center;gap:12px;padding:6px 20px 6px 6px;border:0;border-radius:999px;background:#0F2742;color:#fff;font-family:inherit;font-weight:600;font-size:14px;line-height:1.2;letter-spacing:.01em;cursor:pointer;box-shadow:0 14px 34px rgba(15,39,66,.32),0 0 0 1px rgba(201,164,106,.35);transition:transform .25s ease,box-shadow .25s ease,opacity .25s ease}
.h4y-tour-btn:hover{transform:translateY(-2px);box-shadow:0 18px 40px rgba(15,39,66,.4),0 0 0 1px rgba(201,164,106,.7)}
.h4y-tour-btn:focus-visible{outline:3px solid #C9A46A;outline-offset:3px}
.h4y-tour-thumb{position:relative;width:46px;height:46px;border-radius:50%;overflow:hidden;flex:none;background:#C9A46A}
.h4y-tour-thumb img{width:100%;height:100%;object-fit:cover;display:block;opacity:.55}
.h4y-tour-thumb span{position:absolute;inset:0;display:grid;place-items:center}
.h4y-tour-thumb svg{width:18px;height:18px;fill:#fff;margin-left:2px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.4))}
.h4y-tour-thumb:after{content:"";position:absolute;inset:0;border-radius:50%;box-shadow:0 0 0 0 rgba(201,164,106,.7);animation:h4yPulse 2.4s ease-out 3}
.h4y-tour-text{display:flex;flex-direction:column;text-align:left}
.h4y-tour-text small{font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#C9A46A;margin-bottom:3px}
@keyframes h4yPulse{0%{box-shadow:0 0 0 0 rgba(201,164,106,.75)}100%{box-shadow:0 0 0 16px rgba(201,164,106,0)}}
.h4y-tour-btn.is-hidden{opacity:0;pointer-events:none;transform:translateY(10px)}
.h4y-modal{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(8,20,36,.78);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;transition:opacity .25s ease}
.h4y-modal.is-open{opacity:1}
.h4y-modal[hidden]{display:none}
.h4y-dialog{position:relative;display:grid;grid-template-columns:auto 340px;max-height:calc(100vh - 48px);background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 40px 90px rgba(0,0,0,.45);transform:translateY(14px) scale(.98);transition:transform .3s ease}
.h4y-modal.is-open .h4y-dialog{transform:none}
.h4y-video{position:relative;height:min(78vh,720px);aspect-ratio:9/16;background:#0F2742}
.h4y-video iframe,.h4y-video img{position:absolute;inset:0;width:100%;height:100%;border:0;object-fit:cover}
.h4y-side{display:flex;flex-direction:column;padding:34px 30px 28px;overflow:auto;color:#1D2B3A}
.h4y-kicker{font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#9A7A45;margin:0 0 12px}
.h4y-side h2{font-size:28px;line-height:1.15;margin:0 0 12px;color:#0F2742}
.h4y-side h2 em{font-style:normal;color:#9A7A45}
.h4y-side p{font-size:15px;line-height:1.6;color:#5A6778;margin:0 0 18px}
.h4y-list{list-style:none;margin:0 0 24px;padding:0;display:grid;gap:10px}
.h4y-list li{display:flex;gap:10px;align-items:flex-start;font-size:14px;line-height:1.45;color:#1D2B3A}
.h4y-list li:before{content:"";flex:none;width:18px;height:18px;margin-top:1px;border-radius:50%;background:#F4EEE3 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%239A7A45' stroke-width='3'%3E%3Cpath d='M6 12l4 4 8-8'/%3E%3C/svg%3E") center/12px no-repeat}
.h4y-actions{margin-top:auto;display:grid;gap:10px}
.h4y-actions a{display:flex;align-items:center;justify-content:center;gap:8px;padding:13px 18px;border-radius:999px;font-size:14px;font-weight:700;text-decoration:none;transition:background .2s ease,color .2s ease}
.h4y-primary{background:#0F2742;color:#fff}.h4y-primary:hover{background:#1B3A5E}
.h4y-wa{background:#fff;color:#0F2742;border:1.5px solid #0F2742}.h4y-wa:hover{background:#0F2742;color:#fff}
.h4y-yt{font-size:12px!important;font-weight:600!important;color:#5A6778!important;padding:4px!important}
.h4y-close{position:absolute;top:14px;right:14px;z-index:2;width:40px;height:40px;border:0;border-radius:50%;background:rgba(15,39,66,.08);color:#0F2742;font-size:24px;line-height:1;cursor:pointer;display:grid;place-items:center;transition:background .2s ease}
.h4y-close:hover{background:rgba(15,39,66,.16)}
.h4y-close:focus-visible{outline:3px solid #C9A46A;outline-offset:2px}
html.h4y-lock,html.h4y-lock body{overflow:hidden}
@media(max-width:820px){
  .h4y-tour-btn{left:14px;bottom:14px;padding:5px 16px 5px 5px;font-size:13px}
  .h4y-tour-thumb{width:40px;height:40px}
  .h4y-modal{padding:0;align-items:stretch}
  .h4y-dialog{grid-template-columns:1fr;grid-template-rows:1fr auto;width:100%;max-height:none;height:100%;border-radius:0;background:#000}
  .h4y-video{height:auto;width:100%;aspect-ratio:auto;min-height:0}
  .h4y-side{padding:14px 16px calc(14px + env(safe-area-inset-bottom));background:#fff}
  .h4y-side .h4y-kicker,.h4y-side h2,.h4y-side p,.h4y-list,.h4y-yt{display:none}
  .h4y-actions{grid-template-columns:1fr 1fr}
  .h4y-actions .h4y-yt{grid-column:1/-1}
  .h4y-close{background:rgba(255,255,255,.92);top:calc(12px + env(safe-area-inset-top))}
}
@media(prefers-reduced-motion:reduce){.h4y-tour-thumb:after{animation:none}.h4y-tour-btn,.h4y-modal,.h4y-dialog{transition:none}}
@media print{.h4y-tour-btn,.h4y-modal{display:none!important}}`;

  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'h4y-tour-btn';
  btn.setAttribute('aria-haspopup', 'dialog');
  btn.innerHTML = `<span class="h4y-tour-thumb" aria-hidden="true"><img src="${BASE}/img/tour-thumb.jpg" alt=""><span><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></span><span class="h4y-tour-text"><small>Website tour</small>Watch the demo</span>`;

  const modal = document.createElement('div');
  modal.className = 'h4y-modal';
  modal.hidden = true;
  modal.innerHTML = `<div class="h4y-dialog" role="dialog" aria-modal="true" aria-labelledby="h4y-tour-title">
    <button type="button" class="h4y-close" aria-label="Close the website tour">×</button>
    <div class="h4y-video"><img src="${BASE}/img/tour-cover.jpg" alt=""></div>
    <div class="h4y-side">
      <p class="h4y-kicker">Website tour</p>
      <h2 id="h4y-tour-title">Everything on <em>home4you.in</em></h2>
      <p>A one-minute tour of how to find, compare and enquire about homes with Home4You Realty.</p>
      <ul class="h4y-list">
        <li>Budget finder: filter by area, type, size and status</li>
        <li>Project pages with key facts, photos and videos</li>
        <li>Gurugram, Dubai and Lucknow in one place</li>
        <li>Home loan EMI calculator</li>
        <li>One-tap enquiry on WhatsApp</li>
      </ul>
      <div class="h4y-actions">
        <a class="h4y-primary" href="${BASE}/gurugram#finder">Find homes in your budget</a>
        <a class="h4y-wa" href="${WA}" target="_blank" rel="noopener">Talk to us on WhatsApp</a>
        <a class="h4y-yt" href="https://www.youtube.com/shorts/${VIDEO_ID}" target="_blank" rel="noopener">Watch on YouTube ↗</a>
      </div>
    </div>
  </div>`;

  const video = modal.querySelector('.h4y-video');
  const closeBtn = modal.querySelector('.h4y-close');
  let lastFocus = null;

  const open = () => {
    lastFocus = document.activeElement;
    video.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&playsinline=1&modestbranding=1" title="Home4You Realty website tour" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    modal.hidden = false;
    document.documentElement.classList.add('h4y-lock');
    btn.classList.add('is-hidden');
    requestAnimationFrame(() => modal.classList.add('is-open'));
    closeBtn.focus();
  };
  const close = () => {
    modal.classList.remove('is-open');
    document.documentElement.classList.remove('h4y-lock');
    btn.classList.remove('is-hidden');
    setTimeout(() => { modal.hidden = true; video.innerHTML = `<img src="${BASE}/img/tour-cover.jpg" alt="">`; }, 250);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  btn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') {
      const items = [...modal.querySelectorAll('button, a[href], iframe')].filter(el => el.offsetParent !== null);
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-open-tour]');
    if (t) { e.preventDefault(); open(); }
  });

  const mount = () => {
    document.body.append(btn, modal);
    if (/[?&#]tour\b/.test(location.search + location.hash)) open();
  };
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
