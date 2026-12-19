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

  /* ---------- Idioma (es por defecto, en opcional) ---------- */
  const LANGS = ['es', 'en'];
  // Mezcla SITE_EN sobre SITE: los objetos se combinan por clave y las listas de objetos por posición
  const merge = (base, over) => {
    if (over === undefined) return base;
    if (Array.isArray(base) && Array.isArray(over)) {
      return base.some((x) => x && typeof x === 'object') ? base.map((x, i) => merge(x, over[i])) : over;
    }
    if (base && over && typeof base === 'object' && typeof over === 'object') {
      const out = { ...base };
      Object.keys(over).forEach((k) => { out[k] = merge(base[k], over[k]); });
      return out;
    }
    return over;
  };
  function initialLang() {
    let saved = null;
    try { saved = localStorage.getItem('lang'); } catch { /* almacenamiento no disponible */ }
    if (LANGS.includes(saved)) return saved;
    const nav = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    return /^en\b/i.test(nav) ? 'en' : 'es';
  }
  let lang = initialLang();
  let S = SITE;
  const t = (key, vars = {}) => (UI_TEXT[lang][key] ?? UI_TEXT.es[key] ?? key)
    .replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');

  /* ---------- Render ---------- */
  // "Sobre mí" -> "sobre-mi" (etiqueta del menú tipo ruta, según el idioma)
  const slug = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/\s+/g, '-');
  // Enlace activo del menú; se guarda para reaplicarlo al re-renderizar al cambiar de idioma
  let activeId = '';
  const setActive = (id) => {
    activeId = id;
    $$('.nav-link').forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === '#' + id));
  };

  function renderGeneral() {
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
      .map((n) => `<li><a href="${esc(n.href)}" class="transition-colors hover:text-fg">${esc(n.label)}</a></li>`).join('');
    $('#footerSocials').innerHTML = S.socials.map((x) =>
      `<li><a href="${esc(x.url)}" target="_blank" rel="noopener" aria-label="${esc(x.label)}" title="${esc(x.label)}" class="grid size-9 place-items-center rounded-full border border-line font-mono text-[.78rem] transition-colors hover:border-accent hover:text-fg">${esc(x.short)}</a></li>`
    ).join('');
    setText('footerText', S.footer.replace('{year}', new Date().getFullYear()));
  }

  function renderHero() {
    const h = S.hero;
    setText('heroBadge', h.badge);
    setText('heroGreeting', h.greeting);
    setText('heroName', h.name);
    setText('heroDesc', h.description);
    const p = $('#ctaPrimary'), s = $('#ctaSecondary');
    p.textContent = h.primaryCta.text;   p.href = h.primaryCta.href;
    s.textContent = h.secondaryCta.text; s.href = h.secondaryCta.href;

    $('#heroSocials').innerHTML = S.socials.map((x) =>
      `<li><a href="${esc(x.url)}" target="_blank" rel="noopener" aria-label="${esc(x.label)}" title="${esc(x.label)}" class="grid size-[42px] place-items-center rounded-xl border border-line font-mono text-[.85rem] font-medium text-muted transition-all hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white">${esc(x.short)}</a></li>`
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
    const a = S.about;
    setText('aboutTitle', a.title);
    $('#aboutText').innerHTML = a.paragraphs.map((t) => `<p>${esc(t)}</p>`).join('');
    $('#aboutList').innerHTML = a.highlights.map((h) => `<li class="flex items-center gap-[.8rem] rounded-[10px] border border-line bg-surface px-[1.1rem] py-[.9rem]"><svg class="size-5 shrink-0 text-accent-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[h.icon] || ''}</svg><span>${esc(h.text)}</span></li>`).join('');
  }

  function renderSkills() {
    $('#skillsGrid').innerHTML = S.skills.map((g) => `
      <article class="card reveal p-7">
        <h3 class="mb-5 text-[1.1rem] font-bold">${esc(g.group)}</h3>
        ${g.items.map((i) => `
          <div class="not-first-of-type:mt-4">
            <div class="mb-[.4rem] flex justify-between text-[.9rem]"><span>${esc(i.name)}</span><span class="font-mono text-muted">${Number(i.level)}%</span></div>
            <div class="h-2 overflow-hidden rounded-full bg-surface-2"><i class="block h-full w-0 rounded-[inherit] bg-[linear-gradient(90deg,var(--color-accent),var(--color-accent-2))] transition-[width] delay-200 duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)] [.is-visible_&]:w-(--level)" style="--level:${Number(i.level)}%"></i></div>
          </div>`).join('')}
      </article>`).join('');
  }

  let currentFilter = 'all';
  function renderProjects(filter = currentFilter) {
    currentFilter = filter;
    const cats = ['all', ...new Set(S.projects.map((p) => p.category))];
    $('#projectFilters').innerHTML = cats.map((c) =>
      `<button class="chip${c === filter ? ' is-active' : ''}" data-filter="${esc(c)}">${esc(c === 'all' ? t('projects.all') : c)}</button>`).join('');

    const list = S.projects.filter((p) => filter === 'all' || p.category === filter);
    $('#projectsGrid').innerHTML = list.map((p) => `
      <article class="card reveal is-visible flex flex-col overflow-hidden">
        <div class="relative aspect-video bg-surface-2 bg-[linear-gradient(135deg,rgba(124,92,255,.85),rgba(34,211,238,.75))] bg-cover bg-center" ${p.image ? `style="background-image:url('${esc(p.image)}')"` : ''}>
          <span class="absolute top-[.8rem] left-[.8rem] rounded-full bg-black/45 px-[.7rem] py-[.2rem] text-[.75rem] font-semibold text-white backdrop-blur-[6px]">${esc(p.category)}</span>
        </div>
        <div class="flex flex-1 flex-col gap-[.8rem] p-[1.4rem]">
          <h3 class="text-[1.15rem] font-bold">${esc(p.title)}</h3>
          <p class="flex-1 text-[.95rem] text-muted">${esc(p.description)}</p>
          <ul class="flex flex-wrap gap-[.4rem]">${p.tags.map((t) => `<li class="rounded-md bg-accent-2/10 px-[.65rem] py-[.15rem] font-mono text-[.75rem] text-accent-2">${esc(t)}</li>`).join('')}</ul>
          <div class="flex gap-[1.2rem] text-[.9rem] font-semibold text-accent-2 [&>a]:underline-offset-4 [&>a:hover]:underline">
            ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">${esc(t('projects.demo'))} ↗</a>` : ''}
            ${p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener">${esc(t('projects.code'))} ↗</a>` : ''}
          </div>
        </div>
      </article>`).join('');
  }

  function renderExperience() {
    $('#timeline').innerHTML = S.experience.map((e) => `
      <li class="reveal relative pb-10 last:pb-0 before:absolute before:top-[.45rem] before:-left-8 before:size-3.5 before:rounded-full before:border-[3px] before:border-accent before:bg-alt before:content-['']">
        <span class="font-mono text-[.8rem] text-accent-2">${esc(e.period)}</span>
        <h3 class="mt-[.3rem] mb-[.7rem] text-[1.15rem] font-bold">${esc(e.role)} <small class="text-[.95rem] font-medium text-muted">· ${esc(e.company)}</small></h3>
        <ul class="grid gap-[.4rem] text-muted">${e.points.map((p) => `<li class="relative pl-[1.1rem] before:absolute before:left-0 before:text-accent-2 before:content-['▹']">${esc(p)}</li>`).join('')}</ul>
      </li>`).join('');
  }

  function renderContact() {
    setText('contactTitle', S.contact.title);
    setText('contactText', S.contact.text);
    $('#contactLinks').innerHTML = S.contact.links.map((l) =>
      `<li class="grid gap-0.5"><span class="text-[.78rem] tracking-[.06em] text-muted uppercase">${esc(l.label)}</span><a class="font-semibold hover:text-accent-2" href="${esc(l.href)}">${esc(l.value)}</a></li>`).join('');
  }

  /* ---------- Interacciones ---------- */
  // Efecto de escritura para los roles
  let typeTimer;
  function typeRoles() {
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
        if (e.isIntersecting) setActive(e.target.id);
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

  // reCAPTCHA v3: el script de Google se carga solo cuando el visitante usa el formulario
  let recaptchaLoading;
  function loadRecaptcha() {
    if (!S.recaptchaSiteKey) return Promise.resolve(null);
    recaptchaLoading ??= new Promise((resolve, reject) => {
      const el = document.createElement('script');
      el.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(S.recaptchaSiteKey)}`;
      el.async = true;
      el.onload = () => window.grecaptcha.ready(() => resolve(window.grecaptcha));
      el.onerror = () => { recaptchaLoading = null; reject(new Error('recaptcha')); };
      document.head.append(el);
    });
    return recaptchaLoading;
  }

  // Formulario: envía el mensaje al backend (S.formEndpoint) o, sin ruta, abre el cliente de correo
  function setupForm() {
    const form = $('#contactForm'), note = $('#formNote'), submit = form.querySelector('[type=submit]');
    const noteClass = 'min-h-[1.4em] text-[.88rem]';
    const colors = { ok: 'text-[#22c55e]', err: 'text-[#f87171]', wait: 'text-muted' };
    const say = (text, kind) => { note.textContent = text; note.className = `${noteClass} ${colors[kind]}`; };
    form.addEventListener('focusin', () => loadRecaptcha().catch(() => {}), { once: true });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const name = d.get('name').trim(), email = d.get('email').trim(), msg = d.get('message').trim();
      if (!name || !/^\S+@\S+\.\S+$/.test(email) || !msg) return say(t('msg.invalid'), 'err');
      if (d.get('botcheck')) return; // trampa para bots

      if (!S.formEndpoint) {
        const subject = encodeURIComponent(t('mail.subject', { name }));
        const body = encodeURIComponent(`${msg}\n\n— ${name} (${email})`);
        location.href = `mailto:${S.email}?subject=${subject}&body=${body}`;
        say(t('msg.mailto'), 'ok');
        return form.reset();
      }

      submit.disabled = true;
      say(t('msg.sending'), 'wait');
      try {
        const grecaptcha = await loadRecaptcha();
        const recaptcha = grecaptcha ? await grecaptcha.execute(S.recaptchaSiteKey, { action: 'contacto' }) : undefined;
        const res = await fetch(S.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, message: msg, recaptcha })
        });
        const out = await res.json().catch(() => ({}));
        if (res.status === 429) return say(t('msg.rate'), 'err');
        if (res.status === 403 && out.error) return say(t('msg.captcha', { email: S.email }), 'err');
        if (!res.ok || !out.ok) throw new Error(out.error || res.status);
        say(t('msg.ok'), 'ok');
        form.reset();
      } catch {
        say(t('msg.fail', { email: S.email }), 'err');
      } finally {
        submit.disabled = false;
      }
    });
  }

  // Aplica el idioma: contenido (SITE + SITE_EN), textos fijos del HTML y atributos
  function applyLang() {
    S = lang === 'en' ? merge(SITE, SITE_EN) : SITE;
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':');
        el.setAttribute(attr, t(key));
      });
    });
    $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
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
    $('#formNote').textContent = ''; // el mensaje anterior estaba en otro idioma
  }

  function setupLang() {
    $('#langSwitch').addEventListener('click', (e) => {
      const b = e.target.closest('[data-lang]');
      if (!b || !LANGS.includes(b.dataset.lang) || b.dataset.lang === lang) return;
      lang = b.dataset.lang;
      try { localStorage.setItem('lang', lang); } catch { /* ignorar */ }
      applyLang();
    });
  }

  /* ---------- Init ---------- */
  // La descripción en español es la del HTML; la inglesa viene de SITE_EN
  SITE.metaDescription = $('meta[name="description"]')?.getAttribute('content') ?? '';
  applyLang();
  setupLang();
  setupTheme();
  setupNav();
  setupFilters();
  setupForm();
})();
