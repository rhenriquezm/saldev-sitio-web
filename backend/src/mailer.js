'use strict';
const nodemailer = require('nodemailer');
const { escapeHtml } = require('./validate');

function createMailer(config) {
  const transport = config.dryRun
    ? nodemailer.createTransport({ jsonTransport: true })
    : nodemailer.createTransport({
        host: config.smtp.host,
        port: config.smtp.port,
        secure: config.smtp.secure,
        auth: { user: config.smtp.user, pass: config.smtp.pass },
        requireTLS: !config.smtp.secure,   // si no es 465, exige STARTTLS
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 20_000
      });

  return {
    async sendContact({ name, email, message }) {
      const info = await transport.sendMail({
        from: { name: 'Formulario saldev.cl', address: config.smtp.user || config.to },
        to: config.to,
        replyTo: { name, address: email },
        subject: `Contacto web${config.envLabel ? ` ${config.envLabel}` : ''}: ${name}`,
        text: `${message}\n\n— ${name} <${email}>`,
        html: `<p>${escapeHtml(message).replace(/\n/g, '<br>')}</p><hr><p><b>${escapeHtml(name)}</b> &lt;${escapeHtml(email)}&gt;</p>`
      });
      return info;
    }
  };
}

module.exports = { createMailer };
