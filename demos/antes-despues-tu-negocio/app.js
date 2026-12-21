/* ==========================================================================
   ANTES / DESPUÉS — INTERACTIVIDAD ZERO-DEPENDENCIES
   Selector visual + Autodiagnóstico con WhatsApp contextual
   ========================================================================== */
(function () {
  'use strict';

  var WA_PHONE = '5491161079845';

  var switchBtns = document.querySelectorAll('[data-view]');
  var compareGrid = document.getElementById('compareGrid');
  var panelBefore = document.getElementById('panelBefore');
  var panelAfter = document.getElementById('panelAfter');

  function setView(mode) {
    switchBtns.forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-view') === mode);
    });
    if (!compareGrid || !panelBefore || !panelAfter) return;

    compareGrid.classList.toggle('both', mode === 'both');
    panelBefore.classList.toggle('hidden', mode === 'after');
    panelAfter.classList.toggle('hidden', mode === 'before');
  }

  function initResponsiveView() {
    if (window.innerWidth < 900) {
      setView('before');
    } else {
      setView('both');
    }
  }

  switchBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setView(btn.getAttribute('data-view'));
    });
  });

  window.addEventListener('resize', function () {
    var activeBtn = document.querySelector('.switch-btn.active');
    var current = activeBtn ? activeBtn.getAttribute('data-view') : 'both';
    if (window.innerWidth < 900 && current === 'both') {
      setView('before');
    }
  });

  initResponsiveView();

  // Autodiagnóstico interactivo
  var checks = document.querySelectorAll('.diag-check');
  var scoreEl = document.getElementById('diagScore');
  var textEl = document.getElementById('diagSummary');
  var waBtn = document.getElementById('diagWaBtn');

  function updateDiag() {
    var selected = [];
    checks.forEach(function (c) {
      if (c.checked) selected.push(c.value);
    });

    var count = selected.length;
    if (count === 0) {
      scoreEl.textContent = 'Listo para auditar';
      textEl.textContent = 'Marcá al menos un punto de la izquierda para armar tu diagnóstico personalizado por WhatsApp.';
    } else if (count <= 2) {
      scoreEl.textContent = count + ' mejoras clave';
      textEl.textContent = 'Tenés buena base, pero ajustar estos puntos puede aumentar rápido tus consultas locales desde Google y WhatsApp.';
    } else {
      scoreEl.textContent = count + ' oportunidades altas';
      textEl.textContent = 'Tu negocio hoy está perdiendo clientes en el celular. Con una actualización al estándar GermyCode podés revertirlo en días.';
    }

    var msg = count > 0
      ? 'Hola GermyCode, hice el autodiagnóstico Antes/Después y quiero mejorar en mi negocio:\n- ' + selected.join('\n- ')
      : 'Hola GermyCode, quiero pedir un diagnóstico gratuito para mi sitio o Google Business.';

    if (waBtn) {
      waBtn.href = 'https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent(msg);
    }
  }

  checks.forEach(function (c) {
    c.addEventListener('change', updateDiag);
  });

  var yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  updateDiag();
})();
