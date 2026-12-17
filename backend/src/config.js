'use strict';
// Lee y valida la configuración desde variables de entorno. Falla al arrancar si falta algo crítico.

const list = (v, fallback) => (v ?? fallback).split(',').map((s) => s.trim()).filter(Boolean);
const num = (v, fallback) => (v !== undefined && v !== '' && Number.isFinite(Number(v)) ? Number(v) : fallback);
const int = (v, fallback) => (Number.isInteger(Number(v)) && Number(v) > 0 ? Number(v) : fallback);

function loadConfig(env = process.env) {
  const smtpPort = int(env.SMTP_PORT, 465);
  const config = {
    port: int(env.PORT, 3001),
    dryRun: env.DRY_RUN === '1',
    to: env.CONTACT_TO || 'contacto@saldev.cl',
    // Etiqueta del ambiente para el asunto (DEV, QA). Vacía en producción.
    envLabel: (env.ENV_LABEL || '').trim(),
    origins: list(env.ALLOWED_ORIGINS, 'https://saldev.cl,https://www.saldev.cl'),
    // 1 = hay un proxy delante (Apache/LiteSpeed) y se confía en la última IP de X-Forwarded-For
    trustProxy: env.TRUST_PROXY !== '0',
    smtp: {
      host: env.SMTP_HOST || 'mail.saldev.cl',
      port: smtpPort,
      secure: smtpPort === 465,
      user: env.SMTP_USER || '',
      pass: env.SMTP_PASS || ''
    },
    recaptcha: {
      secret: env.RECAPTCHA_SECRET || '',
      minScore: num(env.RECAPTCHA_MIN_SCORE, 0.5),   // 0.0 (bot) a 1.0 (humano)
      action: 'contacto'
    },
    limits: {
      bodyBytes: 10 * 1024,
      perIp: { max: 5, windowMs: 15 * 60e3 },   // por IP
      global: { max: 30, windowMs: 60 * 60e3 }  // tope total por hora, aunque cambien de IP
    }
  };

  const errors = [];
  const email = /^[^\s@<>(),;:"\\[\]]+@[^\s@<>(),;:"\\[\]]+\.[^\s@<>(),;:"\\[\]]+$/;
  if (!/^[A-Za-z0-9 _-]{0,12}$/.test(config.envLabel)) errors.push('ENV_LABEL solo admite letras, números, espacios, guion y guion bajo (máx. 12)');
  if (!config.dryRun && !config.recaptcha.secret) errors.push('Falta RECAPTCHA_SECRET');
  if (config.recaptcha.minScore < 0 || config.recaptcha.minScore > 1) errors.push('RECAPTCHA_MIN_SCORE debe estar entre 0 y 1');
  if (!email.test(config.to)) errors.push('CONTACT_TO no es un correo válido');
  if (!config.dryRun && (!config.smtp.user || !config.smtp.pass)) errors.push('Faltan SMTP_USER y/o SMTP_PASS');
  if (config.origins.some((o) => !/^https?:\/\/[^/\s]+$/.test(o))) errors.push('ALLOWED_ORIGINS debe tener orígenes sin ruta, p. ej. https://saldev.cl');
  if (errors.length) throw new Error(`Configuración inválida: ${errors.join('; ')}`);
  return config;
}

module.exports = { loadConfig };
