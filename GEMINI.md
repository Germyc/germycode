# Contexto del Proyecto: germycode

Instrucciones permanentes para Antigravity / Gemini en este repositorio.

## 1. Datos Generales
- **Repositorio:** `germycode`
- **Stack detectado:** HTML/CSS/JS
- **Idioma:** Responder siempre en **español**.
- **Previsualización rápida (Codespaces / local):**
  ```bash
  python3 -m http.server 8000
  ```

---

## Flujo Híbrido (PC Local + GitHub Codespaces)

Este repositorio está preparado para trabajarse de forma indistinta desde la **PC local** o desde **GitHub Codespaces** usando la extensión oficial de **Google Antigravity**.

### Protocolo de sesión
- **Al iniciar sesión** (cuando el usuario diga *"retomar"*, *"retomar sesión"* o similar):
  1. Verificar `git status` y sincronizar con `git pull --ff-only`.
  2. Leer `ESTADO.md` en la raíz del repositorio.
  3. Resumir brevemente en qué punto quedó el trabajo y proponer el primer paso pendiente.
- **Al finalizar o cambiar de máquina** (cuando el usuario diga *"handoff"*, *"cerrar sesión"* o similar):
  1. Actualizar `ESTADO.md` con la fecha, entorno usado, rama, resumen de cambios realizados, próximos pasos y posibles bloqueos.
  2. Revisar `git status` para confirmar que no queden archivos sin guardar ni temporales.
  3. Preparar o ejecutar `git add`, `git commit` y `git push` para dejar el repo sincronizado.

### Seguridad
- **Nunca** escribir contraseñas, API keys, tokens ni datos privados sensibles en `GEMINI.md` ni en `ESTADO.md`.

---

## Estándares de Internacionalización (i18n) para Clientes y Demos

### Protección de nombres comerciales y marcas propias
Para evitar que pasarelas de traducción automática (como Google Translate) traduzcan literalmente nombres propios, marcas o razones sociales (por ejemplo, *Casa Auxiliadora* → *"Christian Help House"*):
- Envolver siempre el **nombre comercial**, **marca**, **nombre del responsable** y **topónimos/nombres propios clave** dentro de un elemento con `class="notranslate" translate="no"`:
  ```html
  <span class="notranslate" translate="no">Casa Auxiliadora</span>
  ```
- Aplicar esta regla en todos los sitios de clientes y demos: navbar/logo textual, hero (`<h1>`), títulos de tarjetas, footer/copyright y menciones clave de marca.
- En el título `<title>` y `<meta>` dejar el nombre comercial limpio; en contenido visible priorizar el marcado `notranslate` en cada aparición de la marca.

### Galería Foto App multi-idioma (`gc-foto-app` / `api/photos.js`)
- Para **clientes con sitio en un solo idioma (español)**, mantener el módulo Foto App sin traducción automática (`FOTOAPP_I18N_LANGS="none"` o sin activar la función).
- Para **sitios multi-idioma** (como `germycode`), habilitar la traducción automática al guardar/editar en `api/photos.js` mediante `FOTOAPP_I18N_LANGS="en,zh"` (guardando el bloque `i18n` en `galeria/galeria.json` con timeout corto y fallback silencioso).
