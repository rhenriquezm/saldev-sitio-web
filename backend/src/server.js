'use strict';
// Servidor HTTP: un solo endpoint POST /api/contacto. Sin framework, sin estado en disco.

const http = require('node:http');
const { createLimiter } = require('./ratelimit');
const { parseContact } = require('./validate');
const { createRecaptcha } = require('./recaptcha');

const ROUTES = new Set(['/api/contacto', '/contacto']);
const SECURITY_HEADERS = {
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
  'Referrer-Policy': 'no-referrer'
};

function createServer({ config, mailer, verifier = createRecaptcha(config), log = console }) {
  const perIp = createLimiter(config.limits.perIp);
  const global = createLimiter({ ...config.limits.global, maxKeys: 1 });
  const sweeper = setInterval(() => perIp.sweep(), 10 * 60e3);
  sweeper.unref();

  const allowed = (origin) => Boolean(origin) && config.origins.includes(origin);

  function reply(res, status, body, origin) {
    const headers = { ...SECURITY_HEADERS, 'Content-Type': 'application/json; charset=utf-8' };
    if (allowed(origin)) { headers['Access-Control-Allow-Origin'] = origin; headers.Vary = 'Origin'; }
    res.writeHead(status, headers);
    res.end(JSON.stringify(body));
  }

  // Con proxy delante, la última IP de X-Forwarded-For es la que vio el proxy (las anteriores las puede falsificar el cliente).
  function clientIp(req) {
    if (config.trustProxy) {
      const parts = String(req.headers['x-forwarded-for'] || '').split(',').map((s) => s.trim()).filter(Boolean);
      if (parts.length) return parts[parts.length - 1];
    }
    return req.socket.remoteAddress || 'desconocida';
  }

  function readJson(req) {
    return new Promise((resolve, reject) => {
      const fail = (status) => reject(Object.assign(new Error('solicitud'), { status }));
      if (Number(req.headers['content-length']) > config.limits.bodyBytes) return fail(413);
      let size = 0; const chunks = [];
      req.on('data', (chunk) => {
        size += chunk.length;
        if (size > config.limits.bodyBytes) { chunks.length = 0; return fail(413); }
        chunks.push(chunk);
      });
      req.on('end', () => {
        try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8'))); } catch { fail(400); }
      });
      req.on('error', () => fail(400));
    });
  }

  async function handle(req, res) {
    const origin = req.headers.origin;
    const path = (req.url || '').split('?')[0].replace(/\/+$/, '');
    if (!ROUTES.has(path)) return reply(res, 404, { ok: false, error: 'No encontrado' });

    if (req.method === 'OPTIONS') {
      if (!allowed(origin)) return reply(res, 403, { ok: false, error: 'Origen no permitido' });
      res.writeHead(204, {
        ...SECURITY_HEADERS,
        'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Max-Age': '600',
        Vary: 'Origin'
      });
      return res.end();
    }
    if (req.method !== 'POST') return reply(res, 405, { ok: false, error: 'Método no permitido' }, origin);

    // Un navegador siempre indica el origen en un POST entre sitios: debe ser el nuestro.
    if (origin && !allowed(origin)) return reply(res, 403, { ok: false, error: 'Origen no permitido' });
    // Solo JSON: un formulario de otro sitio no puede enviarlo sin pasar por el chequeo de origen (CORS).
    if (!/^application\/json\b/i.test(req.headers['content-type'] || ''))
      return reply(res, 415, { ok: false, error: 'Tipo de contenido no admitido' }, origin);

    if (perIp.hit(clientIp(req)) || global.hit('todos'))
      return reply(res, 429, { ok: false, error: 'Demasiados mensajes. Intenta más tarde.' }, origin);

    let data;
    try { data = await readJson(req); }
    catch (e) { return reply(res, e.status || 400, { ok: false, error: 'Solicitud inválida' }, origin); }

    const parsed = parseContact(data);
    if (!parsed.ok) return reply(res, 400, { ok: false, error: parsed.error }, origin);
    if (parsed.bot) return reply(res, 200, { ok: true }, origin); // se ignora en silencio

    if (verifier) {
      const token = typeof data.recaptcha === 'string' ? data.recaptcha.slice(0, 4096) : '';
      const check = await verifier.verify(token);
      if (!check.ok) {
        log.error('reCAPTCHA rechazado:', check.reason, check.score ?? '');
        return check.reason === 'unavailable'
          ? reply(res, 503, { ok: false, error: 'No se pudo verificar el formulario. Intenta de nuevo.' }, origin)
          : reply(res, 403, { ok: false, error: 'No pudimos verificar que no eres un robot.' }, origin);
      }
    }

    try {
      await mailer.sendContact(parsed.value);
      return reply(res, 200, { ok: true }, origin);
    } catch (err) {
      log.error('Error enviando correo:', err.code || err.message); // sin datos del visitante
      return reply(res, 502, { ok: false, error: 'No se pudo enviar el correo' }, origin);
    }
  }

  const server = http.createServer((req, res) => {
    handle(req, res).catch((err) => {
      log.error('Error interno:', err.message);
      if (!res.headersSent) reply(res, 500, { ok: false, error: 'Error interno' });
    });
  });
  // Contra conexiones lentas o colgadas
  server.headersTimeout = 10_000;
  server.requestTimeout = 15_000;
  server.keepAliveTimeout = 5_000;
  server.maxHeadersCount = 50;
  server.on('close', () => clearInterval(sweeper));
  return server;
}

module.exports = { createServer };
