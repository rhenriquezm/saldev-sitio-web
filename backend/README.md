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
Hay **una sola app** que atiende a producción, qa y dev (los tres sitios llaman a `https://saldev.cl/api/contacto`).

1. Cuenta de correo exclusiva para el formulario (p. ej. `formulario@saldev.cl`). No uses `_mainaccount` ni la contraseña de cPanel.
2. *Setup Node.js App*: versión 20+, Production, Application root `backend`, URL `saldev.cl/api`, startup file `app.js`.
3. Variables de entorno de la app: las de `.env.example`, con `SMTP_USER` y `SMTP_PASS`. `ALLOWED_ORIGINS` debe listar los tres sitios.
4. GitHub: variable `BACKEND_SERVER_DIR` = `backend/` en el environment **production**.
5. El workflow sube el backend solo al hacer push a `main`. Después de un cambio de dependencias, pulsa *Run NPM Install* en cPanel.

## Local
```bash
npm install
npm test
DRY_RUN=1 node app.js     # no envía correos, los imprime
```
