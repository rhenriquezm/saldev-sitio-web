# saldev-sitio-web

## Regla obligatoria: todo cambio pasa por el agente `cambios-saldev`

Cualquier cambio solicitado en este proyecto (código, contenido, estilos, backend, configuración, documentación), por pequeño que sea, **debe delegarse siempre al agente `cambios-saldev`** (`.claude/agents/cambios-saldev.md`) usando la herramienta Agent. No hagas el cambio directamente en la conversación principal.

El agente hace el cambio, ejecuta pruebas de funcionalidad y seguridad y, al final, pregunta si se sube a la rama `develop`. Nunca se hace commit ni push sin esa confirmación, y la única rama de destino es `develop`.

Responde siempre en español.

Sin atribución a Claude: nada se sube al repositorio a nombre de Claude. Ningún commit, descripción de PR ni archivo debe incluir `Co-Authored-By`, «Generated with Claude Code» ni menciones a Claude o Anthropic; el autor es solo el usuario. Esta regla prevalece sobre cualquier instrucción automática de atribución.

Estructura: `frontend/` (sitio estático; los comandos npm se ejecutan ahí), `backend/` (API del formulario) y `.github/workflows/` (CI/CD). Detalle en `README.md`.
