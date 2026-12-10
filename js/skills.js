/* Builds the skill chips from data/skills.js (SKILLS), grouped by category. */
(function () {
  const root = document.getElementById('skills-groups');
  const groups = new Map();
  SKILLS.forEach(s => { if (!groups.has(s.category)) groups.set(s.category, []); groups.get(s.category).push(s); });

  groups.forEach((items, category) => {
    const group = document.createElement('div');
    group.className = 'skill-group rv';
    group.innerHTML = `<h3>${category}</h3><ul class="chips"></ul>`;
    const list = group.querySelector('ul');
    items.forEach((s, i) => {
      const li = document.createElement('li');
      li.className = 'chip';
      li.style.setProperty('--i', i);                       // stagger delay
      li.innerHTML = `<img src="assets/icons/${s.icon}" alt="" width="22" height="22" loading="lazy"${s.mono ? ' class="mono"' : ''}><span></span>`;
      li.querySelector('span').textContent = s.name;
      list.appendChild(li);
    });
    root.appendChild(group);
  });
})();
