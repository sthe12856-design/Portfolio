/* Builds the project cards from data/projects.js (PROJECTS). */
(function () {
  const root = document.getElementById('project-list');
  const esc = (t) => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  PROJECTS.forEach((p, i) => {
    const client = p.type === 'client';

    // Media: video if given, else screenshot, else a neutral placeholder
    let media;
    if (p.videoUrl) media = `<video controls preload="none" playsinline ${p.image ? `poster="${esc(p.image)}"` : ''} src="${esc(p.videoUrl)}"></video>`;
    else if (p.image) media = `<img src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}" loading="lazy" width="640" height="360">`;
    else media = `<div class="card__placeholder" aria-hidden="true">${client ? 'Case study in progress' : 'Screenshot coming soon'}</div>`;

    // Links: client work only ever shows a case study link
    const links = [];
    if (client) { if (p.caseStudyUrl) links.push(`<a class="btn btn--primary" href="${esc(p.caseStudyUrl)}">Read case study</a>`); }
    else {
      if (p.demoUrl) links.push(`<a class="btn btn--primary" href="${esc(p.demoUrl)}" target="_blank" rel="noopener">Live demo</a>`);
      if (p.githubUrl) links.push(`<a class="btn" href="${esc(p.githubUrl)}" target="_blank" rel="noopener">GitHub</a>`);
      if (p.caseStudyUrl) links.push(`<a class="btn" href="${esc(p.caseStudyUrl)}">Case study</a>`);
    }
    const linkHtml = links.length ? links.join('') : `<span class="card__soon">${client ? 'Case study coming soon' : 'Links coming soon'}</span>`;

    const card = document.createElement('article');
    card.className = 'card rv';
    card.style.setProperty('--i', i % 3);
    card.innerHTML = `
      <div class="card__media">${media}</div>
      <div class="card__body">
        <p class="card__badge${client ? ' card__badge--client' : ''}">${client ? 'Client work · case study' : p.type === 'research' ? 'Research project' : 'Personal project'}</p>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        <p class="card__role"><strong>Role:</strong> ${esc(p.role)}</p>
        <ul class="tags">${p.stack.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        <div class="card__links">${linkHtml}</div>
      </div>`;
    root.appendChild(card);
  });
})();
