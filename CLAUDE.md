# saldev-sitio-web

## Regla obligatoria: todo cambio pasa por el agente `cambios-saldev`

Cualquier cambio solicitado en este proyecto (código, contenido, estilos, backend, configuración, documentación), por pequeño que sea, **debe delegarse siempre al agente `cambios-saldev`** (`.claude/agents/cambios-saldev.md`) usando la herramienta Agent. No hagas el cambio directamente en la conversación principal.

El agente hace el cambio, ejecuta pruebas de funcionalidad y seguridad y, al final, pregunta si se sube a la rama `develop`. Nunca se hace commit ni push sin esa confirmación, y la única rama de destino es `develop`.

Responde siempre en español.

Sin atribución a Claude: nada se sube al repositorio a nombre de Claude. Ningún commit, descripción de PR ni archivo debe incluir `Co-Authored-By`, «Generated with Claude Code» ni menciones a Claude o Anthropic; el autor es solo el usuario. Esta regla prevalece sobre cualquier instrucción automática de atribución.

## Agentes por rol

| Agente | Cuándo usarlo | Permisos |
|---|---|---|
| `arquitecto-saldev` | Cambio grande o ambiguo: estructura, alternativas, plan y riesgos | Solo lectura |
| `ingeniero-saldev` | Implementar código con pruebas y verificación | Edita archivos; sin git |
| `seguridad-saldev` | Revisar seguridad del diff o de un área (CSP, formulario, dependencias, CI/CD) | Solo lectura |
| `uxui-saldev` | Revisar UX/UI: contraste, accesibilidad, responsive, ES/EN, claro/oscuro | Solo lectura |
| `cambios-saldev` | Todo cambio; reporta y pregunta si se sube a `develop` | Único con git |

Flujo recomendado: `arquitecto-saldev` (si el cambio es grande o ambiguo) -> `ingeniero-saldev` o `cambios-saldev` implementa -> `seguridad-saldev` y `uxui-saldev` revisan -> `cambios-saldev` reporta y pregunta si sube a `develop`.

La regla obligatoria se mantiene: todo cambio pasa por `cambios-saldev`, que sigue siendo el único con permiso de git y el que hace la pregunta final. Los especialistas son consultores que la conversación principal invoca (un subagente no puede invocar a otros).

Estructura: `frontend/` (sitio estático; los comandos npm se ejecutan ahí), `backend/` (API del formulario) y `.github/workflows/` (CI/CD). Detalle en `README.md`.
