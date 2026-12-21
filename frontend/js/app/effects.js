/* Interacciones: escritura de roles, aparición al scroll, tema, menú y filtros. */
(function () {
  'use strict';
  const { $, $$, state, t } = App;
  /* ---------- Interacciones ---------- */
  // Efecto de escritura para los roles
  let typeTimer;
  function typeRoles() {
    const S = state.S;
    clearTimeout(typeTimer);
    const el = $('#heroRole');
    const roles = S.hero.roles;
    el.textContent = '';
    if (!roles.length) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = roles[0]; return; }
    let r = 0, i = 0, del = false;
    (function tick() {
      const word = roles[r];
      el.textContent = word.slice(0, i);
      let wait = del ? 40 : 80;
      if (!del && i === word.length) { del = true; wait = 1600; }
      else if (del && i === 0) { del = false; r = (r + 1) % roles.length; wait = 400; }
      else i += del ? -1 : 1;
      typeTimer = setTimeout(tick, wait);
    })();
  }

  // Aparición al hacer scroll + contadores
  function setupReveal() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-visible');
        $$('[data-count]', e.target).forEach(countUp);
        io.unobserve(e.target);
      });
    }, { threshold: 0.15 });
    $$('.reveal:not(.is-visible)').forEach((el) => io.observe(el));
  }

  function countUp(el) {
    const target = Number(el.dataset.count), dur = 1200, t0 = performance.now();
    (function step(t) {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  // Tema claro / oscuro
  // La etiqueta del botón dice a qué tema cambiará (y se traduce con el idioma)
  function updateThemeLabel() {
    const dark = document.documentElement.dataset.theme === 'dark';
    $('#themeToggle').setAttribute('aria-label', t(dark ? 'theme.toLight' : 'theme.toDark'));
  }
  function setupTheme() {
    $('#themeToggle').addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch { /* ignorar */ }
      $('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#f7f8fc' : '#0b0d12');
      updateThemeLabel();
    });
    updateThemeLabel();
  }

  // Menú móvil + enlace activo + header con sombra
  function setupNav() {
    const btn = $('#menuBtn'), nav = $('#nav'), header = $('#header');
    const close = (refocus = false) => {
      nav.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      if (refocus) btn.focus();
    };
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', (e) => { if (e.target.closest('.nav-link')) close(); });
    // Escape cierra el menú y devuelve el foco al botón; un clic fuera o pasar a escritorio también lo cierran
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) close(true); });
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('is-open') && !e.target.closest('#nav, #menuBtn')) close();
    });
    matchMedia('(min-width: 768px)').addEventListener('change', (m) => { if (m.matches) close(); });

    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) App.setActive(e.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach((s) => spy.observe(s));

    const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 10);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function setupFilters() {
    $('#projectFilters').addEventListener('click', (e) => {
      const b = e.target.closest('[data-filter]');
      if (b && b.getAttribute('aria-pressed') !== 'true') App.setFilter(b.dataset.filter);
    });
  }


  Object.assign(App, { typeRoles, setupReveal, setupTheme, setupNav, setupFilters, updateThemeLabel });
})();
