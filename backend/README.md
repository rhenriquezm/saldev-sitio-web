# Backend de contacto · saldev.cl

Recibe el formulario del sitio y lo envía por correo a `contacto@saldev.cl` usando el SMTP del hosting.
Un solo endpoint: `POST /api/contacto` con `{ name, email, message }`.

```
app.js            Arranque (es el "startup file" de cPanel)
src/config.js     Variables de entorno, validadas al iniciar
src/server.js     HTTP: rutas, origen, límites, errores
src/validate.js   Validación y saneo de los datos
src/ratelimit.js  Límite de intentos
src/mailer.js     Envío SMTP (nodemailer)
test/             Pruebas (npm test)
```

## Seguridad incluida
- Solo acepta `application/json` y, si viene `Origin`, solo el de `ALLOWED_ORIGINS`.
- Valida y sanea todo; el correo no admite comas, comillas ni saltos de línea (sin inyección de cabeceras ni destinatarios extra).
- Máx. 5 mensajes por IP cada 15 min y 30 por hora en total.
- Cuerpo máximo 10 KB, timeouts contra conexiones lentas, campo trampa anti-bots.
- Contenido del mensaje escapado en el HTML del correo; los errores no filtran detalles ni datos del visitante.
- Las credenciales SMTP solo viven en variables de entorno del servidor, nunca en el repositorio.

## Despliegue en cPanel
1. Crea una cuenta de correo **exclusiva** (p. ej. `formulario@saldev.cl`) en *Cuentas de correo*. No uses `_mainaccount` ni la contraseña de cPanel.
2. Sube esta carpeta **fuera de `public_html`** (p. ej. `~/backend-contacto`). El workflow del sitio no la despliega; se sube aparte.
3. *Setup Node.js App* → Create: versión 20 o superior, modo Production, Application root `backend-contacto`, Application URL `saldev.cl/api`, startup file `app.js`.
4. En la misma pantalla, agrega las variables de `.env.example` (con `SMTP_USER` y `SMTP_PASS`) y pulsa *Run NPM Install*.
5. Reinicia la app y prueba el formulario del sitio.

Dev y QA: crea una app igual por subdominio y pon su origen en `ALLOWED_ORIGINS`.

## Local
```bash
npm install
npm test
DRY_RUN=1 node app.js     # no envía correos, los imprime
```
