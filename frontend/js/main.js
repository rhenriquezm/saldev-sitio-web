/* Arranque: aplica el idioma, lo cambia desde el selector e inicia las interacciones. */
(function () {
  'use strict';
  const { $, $$, t, state, LANGS, merge } = App;
  // Aplica el idioma: contenido (SITE + SITE_EN), textos fijos del HTML y atributos
  function applyLang() {
    state.S = state.lang === 'en' ? merge(SITE, SITE_EN) : SITE;
    document.documentElement.lang = state.lang;
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':');
        el.setAttribute(attr, t(key));
      });
    });
    $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang)));
    App.renderGeneral();
    App.renderHero();
    App.renderStats();
    App.renderAbout();
    App.renderSkills();
    App.renderProjects();
    App.renderTestimonials();
    App.renderExperience();
    App.renderContact();
    App.updateThemeLabel();
    App.renderFormErrors();
    App.typeRoles();
    App.setupReveal();
    $('#formNote').textContent = ''; // el mensaje anterior estaba en otro idioma
  }

  function setupLang() {
    $('#langSwitch').addEventListener('click', (e) => {
      const b = e.target.closest('[data-lang]');
      if (!b || !LANGS.includes(b.dataset.lang) || b.dataset.lang === state.lang) return;
      state.lang = b.dataset.lang;
      try { localStorage.setItem('lang', state.lang); } catch { /* ignorar */ }
      applyLang();
    });
  }

  /* ---------- Init ---------- */
  // La descripción en español es la del HTML; la inglesa viene de SITE_EN
  SITE.metaDescription = $('meta[name="description"]')?.getAttribute('content') ?? '';
  applyLang();
  setupLang();
  App.setupTheme();
  App.setupNav();
  App.setupFilters();
  App.setupForm();
})();
