# SALDEV · Sitio web de desarrollador

Portafolio moderno en **HTML + Tailwind CSS + JavaScript** (sin frameworks de JavaScript). Tema oscuro/claro, animaciones suaves y diseño responsivo.

## Estructura

```
frontend/                 Sitio estático (lo que se publica)
  index.html              Estructura de la página
  .htaccess               Cabeceras de seguridad (Apache)
  assets/img/             Imágenes de proyectos
  assets/icons/           favicon y apple-touch-icon
  seo/                    og-image, robots.txt y sitemap.xml (SEO desactivado, no se publican)
  src/styles.css          Colores, fuentes y estilos de Tailwind
  css/main.css            CSS compilado (generado, no se edita)
  js/theme.js             Aplica el tema antes de pintar
  js/content/             Contenido editable: site.es.js, site.en.js, ui-text.js
  js/app/                 core (utilidades e idioma), render, effects, form
  js/main.js              Arranque y cambio de idioma
backend/                  API del formulario de contacto (Node, ver backend/README.md)
.github/workflows/        CI/CD (build, pruebas y despliegue por FTPS)
```

Los scripts se cargan como scripts clásicos en este orden (ver el final de `index.html`): contenido, `app/*`, `main.js`. Comparten el objeto global `App`.

## Cómo personalizar

1. **Contenido:** edita `frontend/js/content/site.es.js` (español) y `site.en.js` / `ui-text.js` (inglés y textos fijos).
2. **Colores y fuentes:** edita `frontend/src/styles.css` (bloque `@theme` y temas claro/oscuro). El resto del diseño son clases de Tailwind en `index.html` y `js/app/render.js`.
3. Recompila los estilos.

## Comandos

Requiere Node 20+ (el proyecto usa 24, ver `.nvmrc`). `frontend/css/main.css` se genera: no lo edites a mano. Ejecuta los comandos dentro de `frontend/`:

```bash
cd frontend
npm install
npm run dev     # compila y vigila cambios
npm run build   # CSS minificado en css/main.css
npm run serve   # servidor local
```

## Notas

- Con `formEndpoint` vacío el formulario abre el cliente de correo (`mailto:`); con él configurado envía al backend (`backend/`).
- Para imágenes de proyectos, guarda los archivos en `frontend/assets/img/` y pon la ruta en el campo `image` de cada proyecto.
- El SEO está desactivado hasta que el sitio esté listo (ver `.github/workflows/deploy.yml` y `frontend/seo/`).

## Despliegue (GitHub Actions → cPanel)

`.github/workflows/deploy.yml` compila en cada push a `main`, `release` y `develop` y en cada pull request a `main` o `release`. Los push (o la ejecución manual) publican por FTPS; los pull request no.

| Rama | Environment | Sitio |
|---|---|---|
| `main` | `production` | https://saldev.cl |
| `release` | `qa` | https://qa.saldev.cl |
| `develop` | `development` | https://dev.saldev.cl |

Cada environment tiene sus propios secrets `FTP_*`. En `development` y `qa`, `FTP_SERVER_DIR` es obligatorio.

Flujo: `develop` → pull request a `release` → pull request a `main`.

1. En cPanel → **Cuentas FTP**, crea una cuenta cuyo directorio sea la carpeta pública del sitio (por ejemplo `public_html`).
2. En GitHub → **Settings → Environments**, crea `production` y agrega los secrets:
   - `FTP_SERVER`: host FTP (sin `ftp://`)
   - `FTP_USERNAME`: usuario completo (`usuario@dominio`)
   - `FTP_PASSWORD`: contraseña
3. Opcional: variable `FTP_SERVER_DIR` si la cuenta FTP no apunta directo a la carpeta pública (debe terminar en `/`, ej. `public_html/`).
