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
- reCAPTCHA v3: el token se verifica con Google (puntaje, acción y dominio) antes de enviar; si no se puede verificar, no se envía.
- Máx. 5 mensajes por IP cada 15 min y 30 por hora en total.
- Cuerpo máximo 10 KB, timeouts contra conexiones lentas, campo trampa anti-bots.
- Contenido del mensaje escapado en el HTML del correo; los errores no filtran detalles ni datos del visitante.
- Las credenciales SMTP solo viven en variables de entorno del servidor, nunca en el repositorio.

## Despliegue en cPanel
Cada ambiente tiene **su propia app** y su propio sitio llama a su propia API (`/api/contacto`, mismo dominio).

| Ambiente | Rama | Application root | Application URL | `ALLOWED_ORIGINS` | `BACKEND_SERVER_DIR` (GitHub) |
|---|---|---|---|---|---|
| production | `main` | `backend` | `saldev.cl/api` | `https://saldev.cl,https://www.saldev.cl` | `backend/` |
| qa | `release` | `backend_qa` | `qa.saldev.cl/api` | `https://qa.saldev.cl` | `backend_qa/` |
| development | `develop` | `backend_dev` | `dev.saldev.cl/api` | `https://dev.saldev.cl` | `backend_dev/` |

1. Cuenta de correo exclusiva (p. ej. `formulario@saldev.cl`). No uses `_mainaccount` ni la contraseña de cPanel.
2. *Setup Node.js App*: versión 20+, Production, startup file `app.js`, y root/URL según la tabla.
3. Variables de la app: las de `.env.example`, con `SMTP_USER`, `SMTP_PASS`, el `ALLOWED_ORIGINS` de ese ambiente, `RECAPTCHA_SECRET` y `ENV_LABEL` (`DEV` en development, `QA` en qa, sin definir en production; el asunto queda "Contacto web DEV: nombre").
4. GitHub: variable `BACKEND_SERVER_DIR` en cada environment (minúsculas y con `/` final).
5. El workflow sube el backend al hacer push a la rama del ambiente. Tras cambiar dependencias, pulsa *Run NPM Install* en cPanel.

## Local
```bash
npm install
npm test
DRY_RUN=1 node app.js     # no envía correos, los imprime
```
