/* ==========================================================================
   GERMYCODE — MÓDULO SPLASH ESTACIONAL / EVENTOS (ZERO-DEPENDENCIES)
   Se inserta con 1 línea: <script src="./splash.js" defer></script>
   - Se activa y desactiva automáticamente por fechas (desde / hasta).
   - Hace fade-out automático tras autoCierreMs (contando desde que carga la foto).
   - Se muestra 1 vez por sesión (usar ?splash=1 en la URL para forzar vista).
   ========================================================================== */
(function () {
  'use strict';

  var SPLASH_CONFIG = {
    activo: true,
    desde: '2026-12-20',                    // AAAA-MM-DD (inclusive)
    hasta: '2027-01-06',                    // AAAA-MM-DD (inclusive, se apaga solo el 7/1)
    imagen: './assets/splash-fiestas.webp', // Ruta relativa de la placa WebP
    alt: '¡Felices Fiestas! — GermyCode Desarrollo Web',
    autoCierreMs: 3000,                     // 3 seg visibles + fade-out suave (o cierre manual con ✕)
    frecuencia: 'sesion',                   // 'sesion' | 'dia' | 'siempre'
    storageKey: 'gc_splash_fiestas_2026'
  };

  if (!SPLASH_CONFIG.activo) return;

  // Permitir forzar vista de prueba con ?splash=1
  var forcePreview = false;
  try {
    forcePreview = new URLSearchParams(window.location.search).get('splash') === '1';
  } catch (e) {}

  // Validar rango de fechas locales (AAAA-MM-DD)
  function getTodayISO() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  var today = getTodayISO();
  if (!forcePreview) {
    if (SPLASH_CONFIG.desde && today < SPLASH_CONFIG.desde) return;
    if (SPLASH_CONFIG.hasta && today > SPLASH_CONFIG.hasta) return;

    // Control de frecuencia para no molestar al usuario
    try {
      if (SPLASH_CONFIG.frecuencia === 'sesion' && sessionStorage.getItem(SPLASH_CONFIG.storageKey)) {
        return;
      }
      if (SPLASH_CONFIG.frecuencia === 'dia' && localStorage.getItem(SPLASH_CONFIG.storageKey) === today) {
        return;
      }
    } catch (e) {}
  }

  // Inyectar estilos mínimos autocontenidos
  var style = document.createElement('style');
  style.textContent =
    '.gc-splash-backdrop{' +
      'position:fixed;inset:0;z-index:99999;' +
      'display:flex;align-items:center;justify-content:center;padding:20px;' +
      'background:rgba(5,10,24,0.82);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);' +
      'opacity:0;transition:opacity 0.45s ease;' +
    '}' +
    '.gc-splash-backdrop.is-visible{opacity:1;}' +
    '.gc-splash-backdrop.is-hiding{opacity:0;pointer-events:none;}' +
    '.gc-splash-box{' +
      'position:relative;max-width:min(520px,92vw);max-height:88vh;' +
      'border-radius:22px;overflow:hidden;' +
      'box-shadow:0 24px 60px rgba(0,0,0,0.65),0 0 0 1px rgba(255,255,255,0.16);' +
      'transform:scale(0.95);transition:transform 0.4s ease;' +
      'background:#07142b;' +
    '}' +
    '.gc-splash-backdrop.is-visible .gc-splash-box{transform:scale(1);}' +
    '.gc-splash-img{display:block;width:100%;height:auto;max-height:88vh;object-fit:contain;}' +
    '.gc-splash-close{' +
      'position:absolute;top:10px;right:10px;width:36px;height:36px;border-radius:999px;' +
      'border:1px solid rgba(255,255,255,0.35);background:rgba(5,10,24,0.72);color:#fff;' +
      'font-size:20px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;' +
      'transition:background 0.18s ease,transform 0.18s ease;' +
    '}' +
    '.gc-splash-close:hover{background:rgba(5,10,24,0.95);transform:scale(1.06);}' +
    '@media (prefers-reduced-motion:reduce){.gc-splash-backdrop,.gc-splash-box{transition:none;transform:none;}}';
  document.head.appendChild(style);

  // Crear overlay DOM
  var backdrop = document.createElement('div');
  backdrop.className = 'gc-splash-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', SPLASH_CONFIG.alt);

  var box = document.createElement('div');
  box.className = 'gc-splash-box';

  var img = document.createElement('img');
  img.className = 'gc-splash-img';
  img.src = SPLASH_CONFIG.imagen;
  img.alt = SPLASH_CONFIG.alt;
  img.decoding = 'async';

  var closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'gc-splash-close';
  closeBtn.setAttribute('aria-label', 'Cerrar saludo');
  closeBtn.innerHTML = '&times;';

  box.appendChild(img);
  box.appendChild(closeBtn);
  backdrop.appendChild(box);

  var closed = false;
  var timer = null;

  function markSeen() {
    if (forcePreview) return;
    try {
      if (SPLASH_CONFIG.frecuencia === 'sesion') {
        sessionStorage.setItem(SPLASH_CONFIG.storageKey, '1');
      } else if (SPLASH_CONFIG.frecuencia === 'dia') {
        localStorage.setItem(SPLASH_CONFIG.storageKey, today);
      }
    } catch (e) {}
  }

  function closeSplash() {
    if (closed) return;
    closed = true;
    clearTimeout(timer);
    backdrop.classList.remove('is-visible');
    backdrop.classList.add('is-hiding');
    document.removeEventListener('keydown', onKeyDown);
    setTimeout(function () {
      if (backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
    }, 460);
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') closeSplash();
  }

  closeBtn.addEventListener('click', closeSplash);
  backdrop.addEventListener('click', function (e) {
    if (e.target === backdrop) closeSplash();
  });
  document.addEventListener('keydown', onKeyDown);

  function showSplash() {
    if (closed || backdrop.parentNode) return;
    document.body.appendChild(backdrop);
    markSeen();
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        backdrop.classList.add('is-visible');
      });
    });
    if (SPLASH_CONFIG.autoCierreMs > 0) {
      timer = setTimeout(closeSplash, SPLASH_CONFIG.autoCierreMs);
    }
  }

  // Solo mostrar cuando la imagen cargó correctamente (evita cuadro vacío o roto)
  img.addEventListener('load', showSplash);
  img.addEventListener('error', function () {
    closed = true;
  });
  if (img.complete && img.naturalWidth > 0) {
    showSplash();
  }
})();
