'use strict';
// Valida y sanea los datos del formulario. Todo lo que entra se trata como no confiable.

const MAX = { name: 100, email: 150, message: 5000 };
// Sin espacios, comas, comillas ni paréntesis: evita meter varios destinatarios o cabeceras.
const EMAIL = /^[^\s@<>(),;:"\\[\]]+@[^\s@<>(),;:"\\[\]]+\.[^\s@<>(),;:"\\[\]]+$/;

const text = (v) => (typeof v === 'string' ? v : '');
const noControl = (s) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u2028\u2029]/g, '');
const oneLine = (v, max) => noControl(text(v)).replace(/\s+/g, ' ').trim().slice(0, max);
const multiLine = (v, max) => noControl(text(v)).replace(/\r\n?/g, '\n').trim().slice(0, max);

function parseContact(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return { ok: false, error: 'Datos inválidos' };
  if (data.botcheck) return { ok: true, bot: true };           // campo trampa: lo llenan los bots

  const name = oneLine(data.name, MAX.name);
  const email = oneLine(data.email, MAX.email);
  const message = multiLine(data.message, MAX.message);
  if (!name || !message || !EMAIL.test(email)) return { ok: false, error: 'Datos inválidos' };
  return { ok: true, value: { name, email, message } };
}

const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

module.exports = { parseContact, escapeHtml, EMAIL };
