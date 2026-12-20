/* Dibuja cada sección a partir del contenido (SITE) del idioma activo. */
(function () {
  'use strict';
  const { $, $$, esc, setText, state, t } = App;
  /* ---------- Render ---------- */
  // "Sobre mí" -> "sobre-mi" (etiqueta del menú tipo ruta, según el idioma)
  const slug = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/\s+/g, '-');
  // Enlace activo del menú; se guarda para reaplicarlo al re-renderizar al cambiar de idioma
  let activeId = '';
  const setActive = (id) => {
    activeId = id;
    $$('.nav-link').forEach((l) => {
      const on = l.getAttribute('href') === '#' + id;
      l.classList.toggle('is-active', on);
      if (on) l.setAttribute('aria-current', 'location'); else l.removeAttribute('aria-current');
    });
  };
  // Solo se aceptan enlaces http(s), mailto, tel, anclas o rutas relativas (nunca javascript:)
  const safeUrl = (u) => (/^(https?:|mailto:|tel:|#|\/|[\w.-]+\/|[\w.-]+$)/i.test(String(u ?? '')) ? u : '#');
  // Muestra u oculta una sección entera (p. ej. experiencia o testimonios sin datos)
  const toggleSection = (id, show) => { const el = document.getElementById(id); if (el) el.hidden = !show; };
  // Texto accesible para enlaces que abren otra pestaña
  const newTab = () => `<span class="sr-only"> (${esc(t('a11y.newTab'))})</span>`;
  // Íconos de redes (trazos SVG); sin ícono se usa el texto corto
  const SOCIAL_ICONS = {
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>'
  };
  const socialInner = (x) => SOCIAL_ICONS[x.icon]
    ? `<svg class="size-[1.15rem]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SOCIAL_ICONS[x.icon]}</svg>`
    : esc(x.short);
  const socialsOf = (S) => (S.socials || []).filter((x) => x.url);

  function renderGeneral() {
    const S = state.S;
    document.title = S.title;
    const md = $('meta[name="description"]');
    if (md) md.setAttribute('content', S.metaDescription);
    $('#logo').innerHTML = `&lt;<span>${esc(S.logo)}</span>/&gt;`;
    $('#navList').innerHTML = S.nav
      .map((n) => `<li><a href="${esc(n.href)}" class="nav-link block rounded-md px-2.5 py-1.5 text-[.82rem] text-muted transition-colors before:opacity-50 before:content-['~/'] hover:bg-fg/5 hover:text-fg max-md:rounded-xl max-md:px-4 max-md:py-[.8rem] max-md:text-[.95rem] [&.is-active]:bg-accent-2/10 [&.is-active]:text-accent-2 [&.is-active]:after:ml-0.5 [&.is-active]:after:animate-[blink_1s_steps(1)_infinite] [&.is-active]:after:content-['▍']">${esc(slug(n.label))}</a></li>`).join('');
    setActive(activeId);
    $('#footerLogo').innerHTML = $('#logo').innerHTML;
    setText('footerTagline', S.hero.roles[0] || '');
    $('#footerNav').innerHTML = S.nav
      .map((n) => `<li><a href="${esc(n.href)}" class="inline-flex min-h-11 items-center transition-colors hover:text-fg">${esc(n.label)}</a></li>`).join('');
    $('#footerSocials').innerHTML = socialsOf(S).map((x) =>
      `<li><a href="${esc(safeUrl(x.url))}" target="_blank" rel="noopener noreferrer" aria-label="${esc(x.label)} (${esc(t('a11y.newTab'))})" title="${esc(x.label)}" class="grid size-11 place-items-center rounded-full border border-line font-mono text-[.78rem] transition-colors hover:border-accent hover:text-fg">${socialInner(x)}</a></li>`
    ).join('');
    setText('footerText', S.footer.replace('{year}', new Date().getFullYear()));
  }

  function renderHero() {
    const S = state.S;
    const h = S.hero;
    setText('heroBadge', h.badge);
    setText('heroGreeting', h.greeting);
    setText('heroName', h.name);
    setText('heroDesc', h.description);
    const p = $('#ctaPrimary'), s = $('#ctaSecondary');
    p.textContent = h.primaryCta.text;   p.href = safeUrl(h.primaryCta.href);
    s.textContent = h.secondaryCta.text; s.href = safeUrl(h.secondaryCta.href);

    // CV opcional: el botón aparece solo si hay ruta en S.cv
    const cv = $('#ctaCv');
    cv.hidden = !S.cv;
    if (S.cv) { cv.href = safeUrl(S.cv); cv.textContent = t('hero.cv'); }

    $('#heroSocials').innerHTML = socialsOf(S).map((x) =>
      `<li><a href="${esc(safeUrl(x.url))}" target="_blank" rel="noopener noreferrer" aria-label="${esc(x.label)} (${esc(t('a11y.newTab'))})" title="${esc(x.label)}" class="grid size-11 place-items-center rounded-xl border border-line font-mono text-[.85rem] font-medium text-muted transition-all hover:-translate-y-0.5 hover:border-accent hover:bg-accent-fill hover:text-white">${socialInner(x)}</a></li>`
    ).join('');

    // Tarjeta de código
    const c = S.codeCard;
    const val = (v) => {
      if (Array.isArray(v)) return '[' + v.map((i) => `<span class="text-[#a5e075]">"${esc(i)}"</span>`).join(', ') + ']';
      if (typeof v === 'boolean') return `<span class="text-[#ffcb6b]">${v}</span>`;
      if (typeof v === 'number') return `<span class="text-[#f78c6c]">${v}</span>`;
      return `<span class="text-[#a5e075]">"${esc(v)}"</span>`;
    };
    const lines = Object.entries(c.fields)
      .map(([k, v]) => `  <span class="text-accent-2">${esc(k)}</span>: ${val(v)},`).join('\n');
    $('#codeCard').innerHTML =
      `<span class="text-[#c792ea]">const</span> <span class="text-[#82aaff]">${esc(c.variable)}</span> = {\n${lines}\n};`;
  }

  function renderStats() {
    const S = state.S;
    toggleSection('estadisticas', S.stats.length > 0); // sin cifras reales, la franja no se muestra
    $('#statsGrid').innerHTML = S.stats.map((s) => `
      <div class="reveal box p-6 text-center">
        <strong class="text-gradient block text-[clamp(1.8rem,4vw,2.6rem)] font-extrabold"><span data-count="${Number(s.value)}">0</span>${esc(s.suffix)}</strong>
        <span class="text-[.9rem] text-muted">${esc(s.label)}</span>
      </div>`).join('');
  }

  // Íconos de "Sobre mí" (trazos SVG)
  const ICONS = {
    location: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    education: '<path d="M22 9 12 5 2 9l10 4 10-4zv6M6 11v5c3 3 9 3 12 0v-5"/>',
    language: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/>',
    performance: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>'
  };

  function renderAbout() {
    const S = state.S;
    const a = S.about;
    setText('aboutTitle', a.title);
    $('#aboutText').innerHTML = a.paragraphs.map((t) => `<p>${esc(t)}</p>`).join('');
    $('#aboutList').innerHTML = a.highlights.map((h) => `<li class="flex items-center gap-[.8rem] rounded-[10px] border border-line bg-surface px-[1.1rem] py-[.9rem]"><svg class="size-5 shrink-0 text-accent-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[h.icon] || ''}</svg><span>${esc(h.text)}</span></li>`).join('');
  }

  // Habilidades agrupadas en chips (sin porcentajes: no son una medida verificable)
  function renderSkills() {
    const S = state.S;
    $('#skillsGrid').innerHTML = S.skills.map((g) => `
      <article class="box reveal p-7">
        <h3 class="mb-4 text-[1.1rem] font-bold">${esc(g.group)}</h3>
        <ul class="flex flex-wrap gap-2">
          ${g.items.map((i) => `<li class="rounded-full border border-line bg-surface-2 px-[.9rem] py-[.35rem] text-[.9rem]">${esc(i)}</li>`).join('')}
        </ul>
      </article>`).join('');
  }

  let currentFilter = 'all';
  const projectCard = (p) => {
    const title = esc(p.title);
    const link = (url, label) => url
      ? `<a class="inline-flex min-h-11 items-center gap-1" href="${esc(safeUrl(url))}" target="_blank" rel="noopener noreferrer">${esc(label)}<span class="sr-only">: ${title} (${esc(t('a11y.newTab'))})</span><span aria-hidden="true">↗</span></a>`
      : '';
    return `
      <article class="card reveal is-visible flex flex-col overflow-hidden">
        <div class="relative aspect-video overflow-hidden bg-surface-2 bg-[linear-gradient(135deg,rgba(124,92,255,.85),rgba(34,211,238,.75))]">
          ${p.image ? `<img class="absolute inset-0 size-full object-cover" src="${esc(p.image)}" alt="${esc(t('projects.imgAlt', { title: p.title }))}" width="640" height="360" loading="lazy" decoding="async">` : ''}
          <span class="absolute top-[.8rem] left-[.8rem] rounded-full bg-black/60 px-[.7rem] py-[.2rem] text-[.78rem] font-semibold text-white backdrop-blur-[6px]">${esc(p.category)}</span>
        </div>
        <div class="flex flex-1 flex-col gap-[.8rem] p-[1.4rem]">
          <h3 class="text-[1.15rem] font-bold">${title}</h3>
          <p class="flex-1 text-[.95rem] text-muted">${esc(p.description)}</p>
          ${p.impact ? `<p class="text-[.9rem] font-medium">${esc(p.impact)}</p>` : ''}
          <ul class="flex flex-wrap gap-[.4rem]">${p.tags.map((tag) => `<li class="rounded-md bg-accent-2/10 px-[.65rem] py-[.15rem] font-mono text-[.8rem] text-accent-2">${esc(tag)}</li>`).join('')}</ul>
          <div class="flex gap-[1.2rem] text-[.9rem] font-semibold text-accent-2 [&>a]:underline-offset-4 [&>a:hover]:underline">
            ${link(p.demo, t('projects.demo'))}
            ${link(p.repo, t('projects.code'))}
          </div>
        </div>
      </article>`;
  };

  // Dibuja los filtros y las tarjetas (al cargar o cambiar de idioma)
  function renderProjects(filter = currentFilter) {
    const S = state.S;
    const cats = ['all', ...new Set(S.projects.map((p) => p.category))];
    currentFilter = cats.includes(filter) ? filter : 'all';
    const bar = $('#projectFilters');
    bar.setAttribute('aria-label', t('projects.filter'));
    bar.innerHTML = cats.map((c) =>
      `<button type="button" class="chip${c === currentFilter ? ' is-active' : ''}" data-filter="${esc(c)}" aria-pressed="${c === currentFilter}">${esc(c === 'all' ? t('projects.all') : c)}</button>`).join('');
    drawProjects();
  }
  function drawProjects(announce = false) {
    const S = state.S;
    const list = S.projects.filter((p) => currentFilter === 'all' || p.category === currentFilter);
    $('#projectsGrid').innerHTML = list.map(projectCard).join('');
    $('#projectsStatus').textContent = announce ? t('projects.count', { n: list.length, total: S.projects.length }) : '';
  }
  // Cambia el filtro sin recrear los botones, para no perder el foco del teclado
  function setFilter(filter) {
    currentFilter = filter;
    $$('#projectFilters [data-filter]').forEach((b) => {
      const on = b.dataset.filter === filter;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    drawProjects(true);
  }

  function renderExperience() {
    const S = state.S;
    toggleSection('experiencia', S.experience.length > 0); // sin experiencia real, la sección no se muestra
    $('#timeline').innerHTML = S.experience.map((e) => `
      <li class="reveal relative pb-10 last:pb-0 before:absolute before:top-[.45rem] before:-left-8 before:size-3.5 before:rounded-full before:border-[3px] before:border-accent before:bg-alt before:content-['']">
        <span class="font-mono text-[.8rem] text-accent-2">${esc(e.period)}</span>
        <h3 class="mt-[.3rem] mb-[.7rem] text-[1.15rem] font-bold">${esc(e.role)} <small class="text-[.95rem] font-medium text-muted">· ${esc(e.company)}</small></h3>
        <ul class="grid gap-[.4rem] text-muted">${e.points.map((p) => `<li class="relative pl-[1.1rem] before:absolute before:left-0 before:text-accent-2 before:content-['▹']">${esc(p)}</li>`).join('')}</ul>
      </li>`).join('');
  }

  function renderTestimonials() {
    const S = state.S;
    const list = S.testimonials || [];
    toggleSection('testimonios', list.length > 0); // solo con testimonios reales
    $('#testimonialsGrid').innerHTML = list.map((q) => `
      <figure class="box reveal flex flex-col gap-4 p-7">
        <blockquote class="text-[1.02rem]">“${esc(q.quote)}”</blockquote>
        <figcaption class="text-[.9rem] text-muted"><strong class="font-semibold text-fg">${esc(q.name)}</strong>${q.role ? ` · ${esc(q.role)}` : ''}</figcaption>
      </figure>`).join('');
  }

  function renderContact() {
    const S = state.S;
    setText('contactTitle', S.contact.title);
    setText('contactText', S.contact.text);
    $('#contactLinks').innerHTML = S.contact.links.map((l) =>
      `<li class="grid gap-0.5"><span class="text-[.78rem] tracking-[.06em] text-muted uppercase">${esc(l.label)}</span><a class="inline-flex min-h-11 items-center font-semibold hover:text-accent-2" href="${esc(safeUrl(l.href))}"${/^https?:/i.test(l.href) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(l.value)}${/^https?:/i.test(l.href) ? newTab() : ''}</a></li>`).join('');
  }


  Object.assign(App, { renderGeneral, renderHero, renderStats, renderAbout, renderSkills, renderProjects, renderExperience, renderTestimonials, renderContact, setActive, setFilter });
})();
