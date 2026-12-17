'use strict';
// Verifica el token de reCAPTCHA v3 contra Google. Falla cerrado: si no se puede verificar, no se envía el correo.

const VERIFY_URL = 'https://www.google.com/recaptcha/api/siteverify';

function createRecaptcha(config, fetchImpl = fetch) {
  const { secret, minScore, action } = config.recaptcha;
  if (!secret) return null; // solo ocurre en DRY_RUN (la config exige la clave en producción)
  // El token debe haberse generado en uno de nuestros sitios, no en otro que lo reutilice
  const hosts = new Set(config.origins.map((o) => new URL(o).hostname));

  return {
    async verify(token) {
      if (!token) return { ok: false, reason: 'missing' };
      let data;
      try {
        const res = await fetchImpl(VERIFY_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({ secret, response: token }),
          signal: AbortSignal.timeout(5000)
        });
        if (!res.ok) return { ok: false, reason: 'unavailable' };
        data = await res.json();
      } catch {
        return { ok: false, reason: 'unavailable' };
      }
      if (!data || data.success !== true) return { ok: false, reason: 'invalid' };
      if (data.action !== action) return { ok: false, reason: 'action' };
      if (!hosts.has(data.hostname)) return { ok: false, reason: 'hostname' };
      if (typeof data.score !== 'number' || data.score < minScore) return { ok: false, reason: 'score', score: data.score };
      return { ok: true, score: data.score };
    }
  };
}

module.exports = { createRecaptcha };
