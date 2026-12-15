/* ==========================================================================
   Lógica del sitio. Lee el contenido desde js/data.js (objeto SITE).
   ========================================================================== */
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Escapa HTML para insertar texto de data.js de forma segura
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
  const setText = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };

  /* ---------- Render ---------- */
  function renderGeneral() {
    document.title = SITE.title;
    $('#logo').innerHTML = `&lt;<span>${esc(SITE.logo)}</span>/&gt;`;
    $('#navList').innerHTML = SITE.nav
      .map((n) => `<li><a href="${esc(n.href)}" class="nav__link">${esc(n.label)}</a></li>`).join('');
    setText('footerText', SITE.footer.replace('{year}', new Date().getFullYear()));
  }

  function renderHero() {
    const h = SITE.hero;
    setText('heroBadge', h.badge);
    setText('heroGreeting', h.greeting);
    setText('heroName', h.name);
    setText('heroDesc', h.description);
    const p = $('#ctaPrimary'), s = $('#ctaSecondary');
    p.textContent = h.primaryCta.text;   p.href = h.primaryCta.href;
    s.textContent = h.secondaryCta.text; s.href = h.secondaryCta.href;

    $('#heroSocials').innerHTML = SITE.socials.map((x) =>
      `<li><a href="${esc(x.url)}" target="_blank" rel="noopener" aria-label="${esc(x.label)}" title="${esc(x.label)}">${esc(x.short)}</a></li>`
    ).join('');

    // Tarjeta de código
    const c = SITE.codeCard;
    const val = (v) => {
      if (Array.isArray(v)) return '[' + v.map((i) => `<span class="tk-str">"${esc(i)}"</span>`).join(', ') + ']';
      if (typeof v === 'boolean') return `<span class="tk-bool">${v}</span>`;
      if (typeof v === 'number') return `<span class="tk-num">${v}</span>`;
      return `<span class="tk-str">"${esc(v)}"</span>`;
    };
    const lines = Object.entries(c.fields)
      .map(([k, v]) => `  <span class="tk-key">${esc(k)}</span>: ${val(v)},`).join('\n');
    $('#codeCard').innerHTML =
      `<span class="tk-kw">const</span> <span class="tk-var">${esc(c.variable)}</span> = {\n${lines}\n};`;
  }

  function renderStats() {
    $('#statsGrid').innerHTML = SITE.stats.map((s) => `
      <div class="stat reveal">
        <strong class="stat__value"><span data-count="${Number(s.value)}">0</span>${esc(s.suffix)}</strong>
        <span class="stat__label">${esc(s.label)}</span>
      </div>`).join('');
  }

  function renderAbout() {
    const a = SITE.about;
    setText('aboutTitle', a.title);
    $('#aboutText').innerHTML = a.paragraphs.map((t) => `<p>${esc(t)}</p>`).join('');
    $('#aboutList').innerHTML = a.highlights.map((t) => `<li>${esc(t)}</li>`).join('');
  }

  function renderSkills() {
    $('#skillsGrid').innerHTML = SITE.skills.map((g) => `
      <article class="card skill-group reveal">
        <h3>${esc(g.group)}</h3>
        ${g.items.map((i) => `
          <div class="skill">
            <div class="skill__top"><span>${esc(i.name)}</span><span>${Number(i.level)}%</span></div>
            <div class="skill__bar"><i style="--level:${Number(i.level)}%"></i></div>
          </div>`).join('')}
      </article>`).join('');
  }

  function renderProjects(filter = 'Todos') {
    const cats = ['Todos', ...new Set(SITE.projects.map((p) => p.category))];
    $('#projectFilters').innerHTML = cats.map((c) =>
      `<button class="chip${c === filter ? ' is-active' : ''}" data-filter="${esc(c)}">${esc(c)}</button>`).join('');

    const list = SITE.projects.filter((p) => filter === 'Todos' || p.category === filter);
    $('#projectsGrid').innerHTML = list.map((p, i) => `
      <article class="card project reveal is-visible" style="--i:${i}">
        <div class="project__media" ${p.image ? `style="background-image:url('${esc(p.image)}')"` : ''}>
          <span class="project__cat">${esc(p.category)}</span>
        </div>
        <div class="project__body">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.description)}</p>
          <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
          <div class="project__links">
            ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">Demo ↗</a>` : ''}
            ${p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener">Código ↗</a>` : ''}
          </div>
        </div>
      </article>`).join('');
  }

  function renderExperience() {
    $('#timeline').innerHTML = SITE.experience.map((e) => `
      <li class="timeline__item reveal">
        <span class="timeline__period">${esc(e.period)}</span>
        <h3>${esc(e.role)} <small>· ${esc(e.company)}</small></h3>
        <ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      </li>`).join('');
  }

  function renderContact() {
    setText('contactTitle', SITE.contact.title);
    setText('contactText', SITE.contact.text);
    $('#contactLinks').innerHTML = SITE.contact.links.map((l) =>
      `<li><span>${esc(l.label)}</span><a href="${esc(l.href)}">${esc(l.value)}</a></li>`).join('');
  }

  /* ---------- Interacciones ---------- */
  // Efecto de escritura para los roles
  function typeRoles() {
    const el = $('#heroRole');
    const roles = SITE.hero.roles;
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
      setTimeout(tick, wait);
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
    $$('.nav__link').forEach((a) => a.addEventListener('click', close));

    const links = $$('.nav__link');
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) links.forEach((l) =>
          l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id));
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
      if (b) renderProjects(b.dataset.filter);
    });
  }

  // Formulario: abre el cliente de correo con el mensaje (sin backend)
  function setupForm() {
    const form = $('#contactForm'), note = $('#formNote');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const name = d.get('name').trim(), email = d.get('email').trim(), msg = d.get('message').trim();
      if (!name || !/^\S+@\S+\.\S+$/.test(email) || !msg) {
        note.textContent = 'Completa todos los campos con un correo válido.';
        note.className = 'form__note is-error';
        return;
      }
      const subject = encodeURIComponent(`Contacto web: ${name}`);
      const body = encodeURIComponent(`${msg}\n\n— ${name} (${email})`);
      location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
      note.textContent = '¡Gracias! Se abrió tu cliente de correo para enviar el mensaje.';
      note.className = 'form__note is-ok';
      form.reset();
    });
  }

  /* ---------- Init ---------- */
  renderGeneral();
  renderHero();
  renderStats();
  renderAbout();
  renderSkills();
  renderProjects();
  renderExperience();
  renderContact();
  typeRoles();
  setupReveal();
  setupTheme();
  setupNav();
  setupFilters();
  setupForm();
})();
