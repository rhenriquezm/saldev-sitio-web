/* Interacciones: escritura de roles, aparición al scroll, tema, menú y filtros. */
(function () {
  'use strict';
  const { $, $$, state } = App;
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
  function setupTheme() {
    $('#themeToggle').addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      localStorage.setItem('theme', next);
    });
  }

  // Menú móvil + enlace activo + header con sombra
  function setupNav() {
    const btn = $('#menuBtn'), nav = $('#nav'), header = $('#header');
    const close = () => { nav.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', (e) => { if (e.target.closest('.nav-link')) close(); });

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
      if (b) App.renderProjects(b.dataset.filter);
    });
  }


  Object.assign(App, { typeRoles, setupReveal, setupTheme, setupNav, setupFilters });
})();
