// Optionaler Farbschema-Schalter; die Navigation benötigt kein JavaScript.
const toggle = document.querySelector('#theme');
try {
  const saved = localStorage.getItem('jd-theme');
  if (saved === 'dark' || saved === 'light') document.documentElement.dataset.theme = saved;
} catch { /* Speicher kann gesperrt sein. */ }
if (toggle) {
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    const dark = document.documentElement.dataset.theme === 'dark' || (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
    const theme = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('jd-theme', theme); } catch { /* optional */ }
  });
}
// Nur auf der eigenen Portfolio-Oberfläche, nie auf historischen Axiom-Seiten.
if ('serviceWorker' in navigator && location.pathname === '/') {
  navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).catch(console.warn);
}
