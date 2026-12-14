/* Scroll reveal: fades elements in once as they enter the viewport. Cheap (IntersectionObserver, one-shot). */
(function () {
  const items = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('is-visible')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
  items.forEach(el => io.observe(el));
})();

/* Sections are rendered lazily (see css/sections.css). Before jumping to one, render them all,
   otherwise the browser scrolls using estimated heights and stops in the wrong place. */
(function () {
  const showAll = () => document.documentElement.classList.add('all-visible');
  if (location.hash) { showAll(); document.getElementById(location.hash.slice(1))?.scrollIntoView(); }
  document.addEventListener('click', (e) => { if (e.target.closest('a[href^="#"]')) showAll(); }, true);
})();
