'use strict';
// Punto de entrada. En cPanel (Setup Node.js App): "Application startup file" = app.js
const { loadConfig } = require('./src/config');
const { createMailer } = require('./src/mailer');
const { createServer } = require('./src/server');

process.on('unhandledRejection', (err) => console.error('unhandledRejection:', err && err.message));

let config;
try { config = loadConfig(); } catch (err) { console.error(err.message); process.exit(1); }

const server = createServer({ config, mailer: createMailer(config) });

// Passenger gestiona el puerto; en local se usa PORT
// (Setup Node.js App de cPanel usa Passenger, que define el global PhusionPassenger)
const underPassenger = typeof PhusionPassenger !== 'undefined' || Boolean(process.env.PASSENGER_APP_ENV); // eslint-disable-line no-undef
server.listen(underPassenger ? 'passenger' : config.port, () => {
  if (!underPassenger) console.log(`Backend de contacto en http://localhost:${config.port}${config.dryRun ? ' (DRY_RUN: no envía correos)' : ''}`);
});
