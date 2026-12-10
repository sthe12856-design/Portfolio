/* Dark/light toggle. The initial theme is applied by a tiny inline script in <head> (no flash);
   this file only wires up the button and remembers the choice. */
const btn = document.getElementById('theme-toggle');
const root = document.documentElement;
const icon = () => (btn.textContent = root.dataset.theme === 'dark' ? '☀️' : '🌙');
icon();
btn.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', root.dataset.theme);
  icon();
});
