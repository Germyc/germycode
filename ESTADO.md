# Estado del Proyecto — germycode

- **Última actualización:** 2026-12-16
- **Último entorno:** GitHub Codespaces
- **Rama activa:** `main`
- **Último commit de referencia:** `ed3490b — separación de galería simple (40.000 ARS) y autogestionada con módulo Foto App (65.000 ARS) en el cotizador`

## Resumen actual
Flujo híbrido validado en GitHub Codespaces. El cotizador interactivo ahora ofrece dos modalidades excluyentes de galería (simple por pedido y autogestionada con Foto App), con traducciones ES/EN/ZH y corrección de tamaño uniforme de checkboxes.

## Últimos cambios realizados
- Se validó la apertura y trabajo desde GitHub Codespaces con sincronización en `main`.
- En el Paso 2 del cotizador (`index.html`, `app.js`, `app.min.js`) se separaron las opciones de galería:
  - **Galería Gráfica Simple** (*Se modifica por pedido*): `+$40.000 ARS`.
  - **Galería Autogestionada (Foto App)** (*Con módulo Foto App desde el celular*): `+$65.000 ARS`.
  - Se agregó exclusión mutua (`data-exclusive-group="gallery"`) y traducciones en español, inglés y chino.
- Se corrigió en `estilos.css` y `estilos.min.css` el encogimiento de checkboxes en Flexbox (`flex-shrink: 0; min-width: 18px;` y `min-width: 0` en el texto hijo).
- Se actualizaron versiones de caché (`estilos.min.css?v=2.1.1`, `app.min.js?v=2.1.2` y `CACHE_NAME = 'germycode-v12'` en `sw.js`).

## Próximos pasos (Next Steps)
- [ ] Verificar en producción (Vercel / web pública) la actualización de caché del Service Worker (`germycode-v12`) y el flujo completo de cotización hacia WhatsApp.
- [ ] Definir próximas mejoras o tareas pendientes al retomar sesión.

## Notas técnicas / Bloqueos
- Sin bloqueos registrados.
