/* Builds the project cards from data/projects.js (PROJECTS). */
(function () {
  const root = document.getElementById('project-list');
  const esc = (t) => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // Stack tags that have a logo in assets/icons/. Tags not listed here show as text only.
  const ICONS = {
    'Django': 'django', 'Django 5.2': 'django', 'Django Channels': 'django', 'Flask': 'flask', 'SQLite': 'sqlite',
    'PostgreSQL': 'postgresql', 'HTMX': 'htmx', 'Alpine.js': 'alpinejs', 'Tailwind': 'tailwind', 'Chart.js': 'chartjs',
    'Docker Compose': 'docker', 'GitHub Actions': 'githubactions', 'Azure': 'azure', 'Azure App Service': 'azure',
    'Azure Blob Storage': 'azure', 'Blob Storage': 'azure', 'Service Bus': 'azure', 'Redis': 'redis',
    'Redis Cache': 'redis', 'OpenRouter': 'openrouter', 'WhatsApp bot': 'whatsapp'
  };
  const MONO = ['django', 'flask']; // black logos, inverted on the dark theme

  const chip = (name) => {
    const icon = ICONS[name];
    const img = icon ? `<img src="assets/icons/${icon}.svg" alt="" width="14" height="14" loading="lazy"${MONO.includes(icon) ? ' class="mono"' : ''}>` : '';
    return `<li>${img}${esc(name)}</li>`;
  };

  // Accepts youtu.be, watch?v=, /embed/ and /shorts/ links
  const youTubeId = (url) => (url.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/) || [])[1];

  PROJECTS.forEach((p, i) => {
    const client = p.status === 'Case study';
    const file = !client && /\.mp4$/i.test(p.videoUrl) ? p.videoUrl : null;
    const videoId = !client && !file && p.videoUrl ? youTubeId(p.videoUrl) : null;
    const picture = p.thumbnail ? `<img src="${esc(p.thumbnail)}" alt="" loading="lazy" width="640" height="360">` : '';

    // Media: a click-to-play thumbnail when there is a video, otherwise picture + "coming soon"
    const media = file || videoId
      ? `<button type="button" class="card__play" data-video="${esc(file || videoId)}" aria-label="Play demo video: ${esc(p.title)}">${picture}<span aria-hidden="true">▶</span></button>`
      : `${picture}<p class="card__pending">${client ? 'Screenshots coming soon' : 'Video coming soon'}</p>`;

    // Links: client work only ever shows a case study link
    const link = (url, label, primary) => url ? `<a class="btn${primary ? ' btn--primary' : ''}" href="${esc(url)}" target="_blank" rel="noopener">${label}</a>` : '';
    const links = (client ? '' : link(p.demoUrl, 'Live demo', true) + link(p.repoUrl, 'GitHub'))
      + link(p.caseStudyUrl, 'Case study', client);

    const card = document.createElement('article');
    card.className = 'card rv';
    card.style.setProperty('--i', i % 3);
    card.innerHTML = `
      <div class="card__media">${media}</div>
      <div class="card__body">
        <p class="card__badge${client ? ' card__badge--client' : ''}">${esc(p.status)}</p>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        <p class="card__role"><strong>Role:</strong> ${esc(p.role)}</p>
        <ul class="tags">${p.stack.map(chip).join('')}</ul>
        ${links ? `<div class="card__links">${links}</div>` : ''}
      </div>`;
    root.appendChild(card);
  });

  // No video (local file or YouTube) loads until a visitor presses play.
  root.addEventListener('click', (e) => {
    const button = e.target.closest('.card__play');
    if (!button) return;
    const label = button.getAttribute('aria-label').replace('Play ', '');
    if (button.dataset.video.endsWith('.mp4')) {
      const video = document.createElement('video');
      video.src = button.dataset.video;
      video.controls = video.autoplay = video.playsInline = true;
      video.setAttribute('aria-label', label);
      button.replaceWith(video);
      video.focus();
      return;
    }
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${button.dataset.video}?autoplay=1&rel=0`;
    frame.title = label;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    button.replaceWith(frame);
    frame.focus();
  });
})();
