// Aplica el tema guardado antes de pintar para evitar parpadeo y marca que hay JavaScript (clase "js")
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var t = null;
  try { t = localStorage.getItem('theme'); } catch (e) { /* almacenamiento no disponible */ }
  if (t !== 'light' && t !== 'dark') t = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  root.setAttribute('data-theme', t);
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'light' ? '#f7f8fc' : '#0b0d12');
})();
