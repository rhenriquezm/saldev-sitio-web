// Aplica el tema guardado antes de pintar para evitar parpadeo
(function () {
  var t = localStorage.getItem('theme');
  if (!t) t = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', t);
})();
