/* Formulario de contacto: reCAPTCHA v3, envío al backend o mailto. */
(function () {
  'use strict';
  const { $, state, t } = App;
  // reCAPTCHA v3: el script de Google se carga solo cuando el visitante usa el formulario
  let recaptchaLoading;
  function loadRecaptcha() {
    if (!state.S.recaptchaSiteKey) return Promise.resolve(null);
    recaptchaLoading ??= new Promise((resolve, reject) => {
      const el = document.createElement('script');
      el.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(state.S.recaptchaSiteKey)}`;
      el.async = true;
      el.onload = () => window.grecaptcha.ready(() => resolve(window.grecaptcha));
      el.onerror = () => { recaptchaLoading = null; reject(new Error('recaptcha')); };
      document.head.append(el);
    });
    return recaptchaLoading;
  }

  // Errores por campo: se guarda qué campos fallan y se escriben con t() para que sigan el idioma activo
  const FIELDS = ['name', 'email', 'message'];
  const invalid = new Set();
  const field = (n) => document.getElementById(`f-${n}`);
  function renderFormErrors() {
    FIELDS.forEach((n) => {
      const input = field(n), msg = document.getElementById(`err-${n}`);
      if (!input || !msg) return;
      const bad = invalid.has(n);
      msg.hidden = !bad;
      msg.textContent = bad ? t(`err.${n}`) : '';
      if (bad) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    });
  }
  // Mismo criterio que el backend: sin espacios ni caracteres de cabecera en el correo
  const EMAIL = /^[^\s@<>(),;:"\\[\]]+@[^\s@<>(),;:"\\[\]]+\.[^\s@<>(),;:"\\[\]]+$/;

  // Formulario: envía el mensaje al backend (state.S.formEndpoint) o, sin ruta, abre el cliente de correo
  function setupForm() {
    const form = $('#contactForm'), note = $('#formNote'), submit = form.querySelector('[type=submit]');
    const noteClass = 'min-h-[1.4em] text-[.88rem]';
    const colors = { ok: 'text-ok', err: 'text-err', wait: 'text-muted' };
    const say = (text, kind) => { note.textContent = text; note.className = `${noteClass} ${colors[kind]}`; };
    form.addEventListener('focusin', () => loadRecaptcha().catch(() => {}), { once: true });
    // Al corregir un campo, su error desaparece
    form.addEventListener('input', (e) => {
      const n = e.target.name;
      if (invalid.delete(n)) renderFormErrors();
    });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const name = d.get('name').trim(), email = d.get('email').trim(), msg = d.get('message').trim();
      invalid.clear();
      if (!name) invalid.add('name');
      if (!EMAIL.test(email)) invalid.add('email');
      if (!msg) invalid.add('message');
      renderFormErrors();
      if (invalid.size) {
        say(t('msg.invalid'), 'err');
        return field(FIELDS.find((n) => invalid.has(n))).focus(); // lleva el foco al primer campo con error
      }
      if (d.get('botcheck')) return; // trampa para bots

      if (!state.S.formEndpoint) {
        const subject = encodeURIComponent(t('mail.subject', { name }));
        const body = encodeURIComponent(`${msg}\n\n— ${name} (${email})`);
        location.href = `mailto:${state.S.email}?subject=${subject}&body=${body}`;
        say(t('msg.mailto'), 'ok');
        return form.reset();
      }

      submit.disabled = true;
      submit.textContent = t('msg.sending');
      form.setAttribute('aria-busy', 'true');
      say(t('msg.sending'), 'wait');
      try {
        const grecaptcha = await loadRecaptcha();
        const recaptcha = grecaptcha ? await grecaptcha.execute(state.S.recaptchaSiteKey, { action: 'contacto' }) : undefined;
        const res = await fetch(state.S.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, message: msg, recaptcha })
        });
        const out = await res.json().catch(() => ({}));
        if (res.status === 429) return say(t('msg.rate'), 'err');
        if (res.status === 403 && out.error) return say(t('msg.captcha', { email: state.S.email }), 'err');
        if (!res.ok || !out.ok) throw new Error(out.error || res.status);
        say(t('msg.ok'), 'ok');
        form.reset();
      } catch {
        say(t('msg.fail', { email: state.S.email }), 'err');
      } finally {
        submit.disabled = false;
        submit.textContent = t('form.submit');
        form.removeAttribute('aria-busy');
      }
    });
  }


  Object.assign(App, { setupForm, renderFormErrors });
})();
