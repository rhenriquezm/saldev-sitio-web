/* Utilidades, idioma activo y textos (t). Expone window.App. */
(function () {
  'use strict';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Escapa HTML para insertar texto de js/content/ de forma segura
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
  const setText = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };

  /* ---------- Idioma (es por defecto, en opcional) ---------- */
  const LANGS = ['es', 'en'];
  const state = { lang: initialLang(), S: SITE };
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
  const t = (key, vars = {}) => (UI_TEXT[state.lang][key] ?? UI_TEXT.es[key] ?? key)
    .replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');


  window.App = { $, $$, esc, setText, LANGS, merge, state, t };
})();
