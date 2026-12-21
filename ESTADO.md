# Estado del Proyecto — germycode

- **Última actualización:** 2026-12-21
- **Último entorno:** GitHub Codespaces
- **Rama activa:** `main`
- **Último cambio:** Soporte multi-idioma automático (`ES/EN/ZH`) en galería, portfolio y `api/photos.js` (Foto App) + documentación de estándar `notranslate` para nombres comerciales en `GEMINI.md`.

## Resumen actual
La web de `germycode`, las 5 demos, la galería en vivo (`/` y `/galeria/`), el portfolio (`/portfolio/`) y la carga/edición desde **Foto App** funcionan verificados en los 3 idiomas (**ES / EN / 中文**). Quedó documentada en `GEMINI.md` la convención para proteger nombres comerciales de clientes frente a Google Translate (`class="notranslate" translate="no"`).

## Últimos cambios realizados
- Se implementó traducción automática al subir o editar fotos en `api/photos.js` (configurable por `FOTOAPP_I18N_LANGS`, default `en,zh`), con timeout seguro y fallback silencioso.
- Se agregaron traducciones `en` y `zh` en `galeria/galeria.json` y renderizado multi-idioma en vivo en `app.js` / `app.min.js` (tarjetas, contador de fotos, buscador y enlaces traducidos del lightbox y portfolio).
- Se actualizó `buildPortfolioHtml()` en `api/photos.js` y `portfolio/index.html` con atributos `data-i18n-es/en/zh` y `data-original-href`.
- Se actualizó la caché PWA a `germycode-v15` (`estilos.min.css?v=2.1.2`, `app.min.js?v=2.1.5`) en `index.html`, `galeria/index.html`, `portfolio/index.html` y `sw.js`.
- Se verificaron en producción las 5 demos, galería, portfolio y nuevas subidas/ediciones desde Foto App.
- Se asentó en `GEMINI.md` el estándar para nombres comerciales (`class="notranslate" translate="no"`) y el criterio de i18n opcional para `gc-foto-app`.

## Próximos pasos (Next Steps)
- [ ] Aplicar `class="notranslate" translate="no"` a los nombres comerciales en los repositorios de clientes (empezando por `casaauxiliadora.com.ar` para evitar traducciones literales como *"Christian Help House"*) y en las demos.
- [ ] Documentar el módulo opcional `FOTOAPP_I18N_LANGS` en el repo de `gc-foto-app` solo para futuros clientes multi-idioma.

## Notas técnicas / Bloqueos
- Sin bloqueos registrados.
