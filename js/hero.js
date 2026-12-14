/* Hero behaviour: role rotator + mouse tilt. Both are skipped for reduced-motion users. */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Photo fallback: until assets/me.png exists, show the placeholder silhouette.
const photo = document.querySelector('.hero__photo');
photo.addEventListener('error', () => { photo.src = 'assets/me-placeholder.svg'; }, { once: true });

// Phones get one static line instead of the rotator, to keep slow processors idle.
const small = matchMedia('(max-width: 47.99rem)').matches;
if (small) document.querySelector('[data-roles] span').textContent = 'Python · .NET · Azure';

if (!reduce && !small) {
  // ---- Role rotator: fade out, swap text, fade in. Pauses when the tab is hidden. ----
  const el = document.querySelector('[data-roles]');
  const roles = el.dataset.roles.split('|');
  const span = el.querySelector('span');
  let i = 0, timer;
  const next = () => {
    span.classList.add('is-out');
    setTimeout(() => { i = (i + 1) % roles.length; span.textContent = roles[i]; span.classList.remove('is-out'); }, 400);
  };
  const start = () => (timer = setInterval(next, 2800));
  document.addEventListener('visibilitychange', () => { clearInterval(timer); if (!document.hidden) start(); });
  start();

  // ---- Mouse tilt: desktop only (fine pointer + hover), throttled with requestAnimationFrame ----
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const tilt = document.querySelector('.hero__photo-tilt');
    const hero = document.querySelector('.hero');
    let raf = 0;
    hero.addEventListener('pointermove', (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
        tilt.style.setProperty('--ry', `${x * 10}deg`);
        tilt.style.setProperty('--rx', `${-y * 8}deg`);
        raf = 0;
      });
    });
    hero.addEventListener('pointerleave', () => { tilt.style.setProperty('--rx', '0deg'); tilt.style.setProperty('--ry', '0deg'); });
  }
}
