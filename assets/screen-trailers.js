/* Unified direct trailer playback for existing Honeycomb book tabs. */
(() => {
  const catalogue = Object.freeze({
  "realm-of-gwenddydd": {
    "video": "trailer-v2.mp4",
    "poster": "poster-v2.jpg",
    "caption": "captions-v2.vtt",
    "title": "Realm of Gwenddydd cinematic book trailer"
  },
  "zero-intent-the-zwischenzug": {
    "video": "trailer-official-20261230.mp4",
    "poster": "poster-official-20261230.jpg",
    "caption": null,
    "title": "ZERO INTENT official cinematic book trailer"
  },
  "torsades-de-pointes-the-pulse-breaker": {
    "video": "trailer-official-20261225.mp4",
    "poster": "poster-official-20261225.jpg",
    "caption": null,
    "title": "Torsades de Pointes cinematic book trailer"
  },
  "the-zyxth-sense-left-to-learn": {
    "video": "trailer-extended-20261229-r2.mp4",
    "poster": "poster-extended-20261229-r2.jpg",
    "caption": null,
    "title": "The Zyxth Sense official extended cinematic book trailer",
    "short": {"video":"trailer-v2.mp4","poster":"poster-v2.jpg","caption":"captions-v2.vtt","title":"The Zyxth Sense short cinematic teaser"}
  },
  "the-zolbrent-knot-knight-to-f3": {
    "video": "trailer-v2.mp4",
    "poster": "poster-v2.jpg",
    "caption": "captions-v2.vtt",
    "title": "The Zolbrent Knot cinematic book trailer"
  },
  "flight-of-the-queen-bee": {
    "video": "trailer-official-20261224.mp4",
    "poster": "poster-official-20261224.jpg",
    "caption": null,
    "title": "Flight of the Queen Bee cinematic book trailer"
  },
  "dig-doctor-dig": {
    "video": "trailer-comic-20261226.mp4",
    "poster": "poster-comic-20261226.jpg",
    "caption": null,
    "title": "Dig DOCTOR Dig official comic book trailer"
  }
});
  const slug = location.pathname.split('/').filter(Boolean)[1];
  const asset = catalogue[slug];
  if (!asset) return;
  const tabs = [...document.querySelectorAll('button[role="tab"],button.tab')];
  const tab = tabs.find(t => t.textContent.trim().toLowerCase() === 'on screen');
  if (!tab) return;
  const panel = document.getElementById(tab.getAttribute('aria-controls') || '') ||
    [...document.querySelectorAll('.panel > .pane')][tabs.indexOf(tab)];
  if (!panel) return;
  const dir = '/screen-rights/' + slug + '/';
  panel.classList.add('hc-direct-trailer-panel');
  const player = document.createElement('div');
  player.className = 'hc-direct-trailer';
  const video = document.createElement('video');
  video.controls = true;
  video.playsInline = true;
  video.preload = 'none';
  video.poster = dir + asset.poster;
  video.width = 1280;
  video.height = 720;
  video.setAttribute('aria-label', asset.title);
  const source = document.createElement('source');
  source.src = dir + asset.video;
  source.type = 'video/mp4';
  video.append(source);
  if (asset.caption) {
    const track = document.createElement('track');
    track.kind = 'captions'; track.label = 'English'; track.srclang = 'en';
    track.src = dir + asset.caption;
    video.append(track);
  }
  const fallback = document.createElement('a');
  fallback.href = dir + asset.video; fallback.textContent = 'Open MP4 trailer';
  video.append('Your browser does not support playback. ', fallback);
  const links = document.createElement('div');
  links.className = 'hc-direct-trailer-links';
  const campaign = document.createElement('a');
  campaign.href = dir; campaign.textContent = 'Full-screen trailer & screen rights';
  const download = document.createElement('a');
  download.href = dir + asset.video; download.download = ''; download.textContent = 'Download MP4';
  links.append(campaign, download); player.append(video, links);
  if (asset.short) {
    const selector = document.createElement('select');
    selector.setAttribute('aria-label','Choose trailer version');
    selector.className = 'hc-direct-trailer-versions';
    selector.add(new Option('Official extended trailer · 3:22','extended'));
    selector.add(new Option('Short teaser · 0:48','short'));
    selector.addEventListener('change', () => {
      const cut = selector.value === 'short' ? asset.short : asset;
      video.pause();
      source.src = dir + cut.video;
      video.poster = dir + cut.poster;
      video.setAttribute('aria-label',cut.title);
      video.querySelectorAll('track').forEach(t=>t.remove());
      if (cut.caption) {
        const t = document.createElement('track');
        t.kind='captions'; t.label='English'; t.srclang='en'; t.src=dir+cut.caption;
        video.append(t);
      }
      fallback.href = download.href = dir + cut.video;
      video.load();
    });
    player.prepend(selector);
  }
  panel.replaceChildren(player);
  const style = document.createElement('style');
  style.textContent = `
    .hc-direct-trailer{display:grid;gap:6px;justify-items:start;min-width:0}
    .hc-direct-trailer video{display:block;width:auto;max-width:100%;height:auto;aspect-ratio:16/9;max-height:clamp(120px,22dvh,230px);object-fit:contain;background:#050505;border:1px solid #c6a15c80;border-radius:7px}
    .hc-direct-trailer-versions{color:inherit;background:#21170f;border:1px solid #c6a15c80;border-radius:5px;padding:4px 7px;max-width:100%;font:600 13px system-ui,sans-serif}
    .hc-direct-trailer-links{display:flex;flex-wrap:wrap;gap:6px 14px;font:600 13px/1.4 system-ui,sans-serif}
    .hc-direct-trailer-links a{color:inherit;text-decoration:underline;text-underline-offset:3px}
    .hc-direct-trailer-links a:focus-visible{outline:2px solid currentColor;outline-offset:3px}
    body.hc-trailer-active .panel:has(>.hc-direct-trailer-panel.show),body.hc-trailer-active .queen-panel-wrap,body.hc-trailer-active .zolbrent-panels,body.hc-trailer-active .pulse-panels{min-height:calc(clamp(120px,22dvh,230px) + 42px)}
    body.hc-trailer-active .panel:has(>.hc-direct-trailer-panel.show){height:auto}
    body.hc-trailer-active .hc-direct-trailer-panel.show,body.hc-trailer-active .hc-direct-trailer-panel.active{position:relative;inset:auto;overflow:visible}
    @media(min-width:861px) and (max-height:720px){body.hc-trailer-active .monitor,body.hc-trailer-active .motif,body.hc-trailer-active .eq,body.hc-trailer-active .pulse-monitor,body.hc-trailer-active .pulse-equation,body.hc-trailer-active .zolbrent-board-wrap,body.hc-trailer-active .zolbrent-knot{display:none}}
    @media(max-width:860px){
      body.hc-trailer-active .cover,body.hc-trailer-active .queen-cover,body.hc-trailer-active .pulse-cover-wrap,body.hc-trailer-active .zolbrent-cover-wrap,body.hc-trailer-active .monitor,body.hc-trailer-active .motif,body.hc-trailer-active .eq,body.hc-trailer-active .pulse-monitor,body.hc-trailer-active .pulse-equation{display:none}
      body.hc-trailer-active .card,body.hc-trailer-active .queen-card,body.hc-trailer-active .pulse-card,body.hc-trailer-active .zolbrent-card{gap:0}
      .hc-direct-trailer{justify-items:center}
      .hc-direct-trailer video{width:min(100%,440px);max-height:none}
      .hc-direct-trailer-links{justify-content:center}
      body.hc-trailer-active .panel:has(>.hc-direct-trailer-panel.show),body.hc-trailer-active .queen-panel-wrap,body.hc-trailer-active .zolbrent-panels,body.hc-trailer-active .pulse-panels{min-height:0;height:auto}
    }
  `;
  document.head.append(style);
  function refresh() {
    const active = tab.getAttribute('aria-selected') === 'true' || tab.classList.contains('active') || panel.classList.contains('show') || panel.classList.contains('active');
    document.body.classList.toggle('hc-trailer-active', active);
    if (!active) video.pause();
  }
  for (const t of tabs) t.addEventListener('click', () => requestAnimationFrame(refresh));
  new MutationObserver(refresh).observe(panel,{attributes:true,attributeFilter:['class','hidden']});
  new MutationObserver(refresh).observe(tab,{attributes:true,attributeFilter:['aria-selected','class']});
  function deepLink() { if (['#on-screen','#hc-screen','#'+panel.id].includes(location.hash) && location.hash !== '#') tab.click(); refresh(); }
  window.addEventListener('hashchange',deepLink);
  deepLink();
})();
