// Farbschema-Schalter: Navigation und Inhalte funktionieren auch ohne JS.
const toggle = document.querySelector('#theme');
const preference = matchMedia('(prefers-color-scheme: dark)');
function isDark() {
  const theme = document.documentElement.dataset.theme;
  return theme ? theme === 'dark' : preference.matches;
}
function updateToggle() {
  if (!toggle) return;
  toggle.textContent = isDark() ? '☀' : '☾';
  toggle.setAttribute('aria-label', isDark() ? 'Zum hellen Design wechseln' : 'Zum dunklen Design wechseln');
}
try {
  const saved = localStorage.getItem('jd-theme');
  if (saved === 'dark' || saved === 'light') document.documentElement.dataset.theme = saved;
} catch { /* Optionaler Speicher kann gesperrt sein. */ }
if (toggle) {
  toggle.hidden = false;
  updateToggle();
  preference.addEventListener('change', updateToggle);
  toggle.addEventListener('click', () => {
    const theme = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('jd-theme', theme); } catch { /* optional */ }
    updateToggle();
  });
}
// Nur das öffentliche Portfolio registriert den Service Worker.
if ('serviceWorker' in navigator && ['/', '/index.html'].includes(location.pathname)) {
  navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).catch(console.warn);
}
