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

  // Formulario: envía el mensaje al backend (state.S.formEndpoint) o, sin ruta, abre el cliente de correo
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

      if (!state.S.formEndpoint) {
        const subject = encodeURIComponent(t('mail.subject', { name }));
        const body = encodeURIComponent(`${msg}\n\n— ${name} (${email})`);
        location.href = `mailto:${state.S.email}?subject=${subject}&body=${body}`;
        say(t('msg.mailto'), 'ok');
        return form.reset();
      }

      submit.disabled = true;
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
      }
    });
  }


  App.setupForm = setupForm;
})();
