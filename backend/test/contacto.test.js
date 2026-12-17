'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadConfig } = require('../src/config');
const { createServer } = require('../src/server');
const { parseContact } = require('../src/validate');

const ORIGIN = 'https://saldev.cl';
const valid = { name: 'Ana', email: 'ana@correo.cl', message: 'Hola' };

async function start(overrides = {}, t, verifier = null) {
  const sent = [];
  const config = loadConfig({ DRY_RUN: '1' });
  Object.assign(config.limits.perIp, { max: 1000 }, overrides.perIp);
  Object.assign(config.limits.global, { max: 1000 }, overrides.global);
  const server = createServer({ config, verifier, mailer: { sendContact: async (m) => { sent.push(m); } }, log: { error() {} } });
  await new Promise((r) => server.listen(0, r));
  const url = `http://127.0.0.1:${server.address().port}/api/contacto`;
  const post = (body, headers = {}, raw) => fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: ORIGIN, ...headers },
    body: raw ?? JSON.stringify(body)
  });
  const close = () => { server.close(); server.closeAllConnections(); };
  t.after(close);
  return { sent, post, url, close };
}

test('envía un mensaje válido', async (tt) => {
  const t = await start({}, tt);
  const res = await t.post(valid);
  assert.equal(res.status, 200);
  assert.deepEqual(t.sent, [valid]);
  assert.equal(res.headers.get('access-control-allow-origin'), ORIGIN);
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
});

test('rechaza datos inválidos y correos con varios destinatarios', async (tt) => {
  const t = await start({}, tt);
  for (const body of [
    { ...valid, name: '' }, { ...valid, message: '  ' }, { ...valid, email: 'mal' },
    { ...valid, email: 'a@x.cl,b@y.cl' }, { ...valid, email: 'a@x.cl\r\nBcc: z@z.cl' },
    { ...valid, email: '"a b"@x.cl' }, [], null, 'texto'
  ]) assert.equal((await t.post(body)).status, 400, JSON.stringify(body));
  assert.equal(t.sent.length, 0);
});

test('ignora valores que no son texto y quita saltos de línea del nombre', () => {
  assert.equal(parseContact({ ...valid, name: { a: 1 } }).ok, false);
  const r = parseContact({ ...valid, name: 'Ana\r\nBcc: x@x.cl' });
  assert.equal(r.value.name, 'Ana Bcc: x@x.cl');
});

test('bots (campo trampa) reciben 200 pero no se envía nada', async (tt) => {
  const t = await start({}, tt);
  assert.equal((await t.post({ ...valid, botcheck: 'on' })).status, 200);
  assert.equal(t.sent.length, 0);
});

test('exige origen del sitio y Content-Type JSON', async (tt) => {
  const t = await start({}, tt);
  assert.equal((await t.post(valid, { Origin: 'https://malo.com' })).status, 403);
  assert.equal((await t.post(valid, { 'Content-Type': 'text/plain' })).status, 415);
  assert.equal(t.sent.length, 0);
});

test('rechaza cuerpos grandes (413) y JSON roto (400)', async (tt) => {
  const t = await start({}, tt);
  assert.equal((await t.post(null, {}, JSON.stringify({ ...valid, message: 'a'.repeat(20000) }))).status, 413);
  assert.equal((await t.post(null, {}, '{no es json')).status, 400);
});

test('limita por IP y en total; usa la última IP de X-Forwarded-For', async (tt) => {
  const t = await start({ perIp: { max: 2 }, global: { max: 3 } }, tt);
  const ip = (v) => ({ 'X-Forwarded-For': v });
  assert.equal((await t.post(valid, ip('9.9.9.9, 1.1.1.1'))).status, 200);
  assert.equal((await t.post(valid, ip('8.8.8.8, 1.1.1.1'))).status, 200);   // el cliente falsifica la 1.ª; cuenta la última
  assert.equal((await t.post(valid, ip('7.7.7.7, 1.1.1.1'))).status, 429);
  assert.equal((await t.post(valid, ip('2.2.2.2'))).status, 200);             // otra IP real, 3.º global
  assert.equal((await t.post(valid, ip('3.3.3.3'))).status, 429);             // tope global
});

test('rutas y métodos', async (tt) => {
  const t = await start({}, tt);
  assert.equal((await fetch(t.url)).status, 405);
  assert.equal((await fetch(t.url.replace('contacto', 'otra'))).status, 404);
  const pre = await fetch(t.url, { method: 'OPTIONS', headers: { Origin: ORIGIN } });
  assert.equal(pre.status, 204);
  assert.equal((await fetch(t.url, { method: 'OPTIONS', headers: { Origin: 'https://malo.com' } })).status, 403);
});

test('ENV_LABEL se usa en el asunto y se valida', async () => {
  const sent = [];
  const { createMailer } = require('../src/mailer');
  const mk = (label) => {
    const m = createMailer(loadConfig({ DRY_RUN: '1', ENV_LABEL: label }));
    return m.sendContact({ name: 'Ana', email: 'ana@x.cl', message: 'hola' }).then((i) => JSON.parse(i.message).subject);
  };
  assert.equal(await mk('DEV'), 'Contacto web DEV: Ana');
  assert.equal(await mk('QA'), 'Contacto web QA: Ana');
  assert.equal(await mk(''), 'Contacto web: Ana');
  assert.throws(() => loadConfig({ DRY_RUN: '1', ENV_LABEL: 'X\r\nBcc: a@b.cl' }), /ENV_LABEL/);
  assert.equal(sent.length, 0);
});

test('la configuración falla sin credenciales SMTP (salvo DRY_RUN)', () => {
  assert.throws(() => loadConfig({}), /SMTP_USER/);
  assert.throws(() => loadConfig({ SMTP_USER: 'a@saldev.cl', SMTP_PASS: 'x' }), /RECAPTCHA_SECRET/);
  assert.doesNotThrow(() => loadConfig({ SMTP_USER: 'a@saldev.cl', SMTP_PASS: 'x', RECAPTCHA_SECRET: 's' }));
  assert.throws(() => loadConfig({ DRY_RUN: '1', RECAPTCHA_MIN_SCORE: '2' }), /RECAPTCHA_MIN_SCORE/);
  assert.throws(() => loadConfig({ DRY_RUN: '1', CONTACT_TO: 'a@x.cl,b@y.cl' }), /CONTACT_TO/);
  assert.throws(() => loadConfig({ DRY_RUN: '1', ALLOWED_ORIGINS: 'https://saldev.cl/ruta' }), /ALLOWED_ORIGINS/);
});

test('con reCAPTCHA: sin token o rechazado no envía; aceptado sí', async (tt) => {
  const seen = [];
  const verifier = { verify: async (token) => { seen.push(token); return token === 'bueno' ? { ok: true, score: 0.9 } : { ok: false, reason: token === 'caido' ? 'unavailable' : 'score' }; } };
  const t = await start({}, tt, verifier);
  assert.equal((await t.post(valid)).status, 403);                           // sin token
  assert.equal((await t.post({ ...valid, recaptcha: 'malo' })).status, 403);  // puntaje bajo
  assert.equal((await t.post({ ...valid, recaptcha: 'caido' })).status, 503); // Google no responde
  assert.equal((await t.post({ ...valid, recaptcha: { x: 1 } })).status, 403); // no es texto
  assert.equal(t.sent.length, 0);
  assert.equal((await t.post({ ...valid, recaptcha: 'bueno' })).status, 200);
  assert.equal(t.sent.length, 1);
  assert.equal(seen.includes('bueno'), true);
});

test('recaptcha.verify valida puntaje, acción y dominio, y falla cerrado', async () => {
  const { createRecaptcha } = require('../src/recaptcha');
  const config = loadConfig({ DRY_RUN: '1', RECAPTCHA_SECRET: 'secreto' });
  const ok = { success: true, score: 0.9, action: 'contacto', hostname: 'saldev.cl' };
  const make = (payload, status = 200) => createRecaptcha(config, async (url, opts) => {
    assert.equal(opts.body.get('secret'), 'secreto');
    assert.equal(opts.body.get('response'), 'tok');
    return { ok: status === 200, status, json: async () => payload };
  });
  assert.equal((await make(ok).verify('tok')).ok, true);
  assert.equal((await make({ ...ok, score: 0.2 }).verify('tok')).reason, 'score');
  assert.equal((await make({ ...ok, action: 'otra' }).verify('tok')).reason, 'action');
  assert.equal((await make({ ...ok, hostname: 'malo.com' }).verify('tok')).reason, 'hostname');
  assert.equal((await make({ success: false }).verify('tok')).reason, 'invalid');
  assert.equal((await make(ok, 500).verify('tok')).reason, 'unavailable');
  assert.equal((await make(ok).verify('')).reason, 'missing');
  const caido = createRecaptcha(config, async () => { throw new Error('red'); });
  assert.equal((await caido.verify('tok')).reason, 'unavailable');
  assert.equal(createRecaptcha(loadConfig({ DRY_RUN: '1' })), null);
});
