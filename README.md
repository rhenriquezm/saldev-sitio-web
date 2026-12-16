# SALDEV · Sitio web de desarrollador

Portafolio moderno en **HTML + Tailwind CSS + JavaScript** (sin frameworks de JavaScript). Tema oscuro/claro, animaciones suaves y diseño responsivo.

## Estructura

```
index.html        Estructura de la página
js/data.js        ✏️  TODO el contenido editable (textos, proyectos, skills...)
js/main.js        Lógica (render, tema, menú, filtros, formulario)
src/styles.css    Colores, fuentes y estilos compartidos de Tailwind
css/main.css      CSS compilado (ya incluido, se abre sin build)
```

## Cómo personalizar

1. **Contenido:** edita `js/data.js` (nombre, roles, redes, proyectos, experiencia, contacto, correo del formulario).
2. **Colores y fuentes:** edita `src/styles.css` (bloque `@theme` y temas claro/oscuro). El resto del diseño son clases de Tailwind en `index.html` y `js/main.js`.
3. Recompila los estilos.

## Comandos

Requiere Node 20+ (el proyecto usa 24, ver `.nvmrc`). `css/main.css` se genera: no lo edites a mano.

```bash
npm install
npm run dev     # compila y vigila cambios
npm run build   # CSS minificado en css/main.css
npm run serve   # servidor local
```

También puedes abrir `index.html` directamente en el navegador.

## Notas

- El formulario abre el cliente de correo (`mailto:`) sin backend. Para envío real, conecta Formspree, Netlify Forms o tu API.
- Para imágenes de proyectos, guarda los archivos en `img/` y pon la ruta en el campo `image` de cada proyecto.
- Cambia el título y la descripción SEO en `index.html`.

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
