/* ==========================================================================
   CENTRO INTEGRAL SALUD SUR — AGENDAMIENTO DE CITAS + GALERÍA FOTO APP
   100% Vanilla JS · Funciona directo en file:// (sin servidor) y producción
   ========================================================================== */
(function () {
  'use strict';

  var WA_PHONE = '5491161079845';

  var PROFESSIONALS = [
    { id: 'laura-gomez', name: 'Lic. Laura Gómez', spec: 'Psicología Clínica', mn: '45.120', mp: '89.310' },
    { id: 'martin-pereyra', name: 'Lic. Martín Pereyra', spec: 'Psicopedagogía', mn: '38.405', mp: '74.220' },
    { id: 'sofia-alvarez', name: 'Lic. Sofía Álvarez', spec: 'Fonoaudiología', mn: '52.890', mp: '61.145' },
    { id: 'diego-morales', name: 'Lic. Diego Morales', spec: 'Kinesiología y Postura', mn: '29.740', mp: '54.880' }
  ];

  var DEFAULT_GALLERY = [
    {
      image: './assets/fachada.webp',
      tag: 'Sede Burzaco',
      title: 'Ingreso principal accesible',
      desc: 'Ubicados a 3 cuadras de la estación Burzaco con acceso a nivel.'
    },
    {
      image: './assets/consultorio-luminoso.webp',
      tag: 'Consultorio 1',
      title: 'Espacio de Psicología y Entrevistas',
      desc: 'Ambiente cálido, insonorizado y con luz natural.'
    },
    {
      image: './assets/consultorio-infantil.webp',
      tag: 'Área Infanto-Juvenil',
      title: 'Consultorio de Psicopedagogía',
      desc: 'Equipado con material didáctico para evaluación y acompañamiento.'
    },
    {
      image: './assets/consultorio-madera.webp',
      tag: 'Consultorio 3',
      title: 'Sala de Fonoaudiología',
      desc: 'Atención personalizada para niños, adolescentes y adultos.'
    },
    {
      image: './assets/consultorio-atencion.webp',
      tag: 'Consultorio 4',
      title: 'Atención Interdisciplinaria',
      desc: 'Seguimiento coordinado con familias y escuelas.'
    },
    {
      image: './assets/salon-actividades.webp',
      tag: 'Salón',
      title: 'Espacio de Talleres y Rehabilitación',
      desc: 'Jornadas grupales, kinesiología postural y charlas abiertas.'
    }
  ];

  var galleryItems = DEFAULT_GALLERY.slice();

  var booking = {
    spec: 'Psicología Clínica',
    prof: 'Lic. Laura Gómez',
    modality: 'Presencial en Burzaco',
    day: 'Lunes a Miércoles',
    slot: 'Mañana (08:30 a 12:30)',
    coverage: 'Obra Social / Reintegro',
    patient: ''
  };

  var specSelect = document.getElementById('bookSpec');
  var profSelect = document.getElementById('bookProf');
  var modSelect = document.getElementById('bookModality');
  var daySelect = document.getElementById('bookDay');
  var covSelect = document.getElementById('bookCoverage');
  var patientInput = document.getElementById('bookPatient');
  var slotBtns = document.querySelectorAll('.slot-btn');
  var waConfirmBtn = document.getElementById('confirmBookingWa');

  function syncProfessionals() {
    if (!profSelect) return;
    var matching = PROFESSIONALS.filter(function (p) { return p.spec === booking.spec; });
    var list = matching.length ? matching : PROFESSIONALS;
    profSelect.innerHTML = list
      .map(function (p) {
        return '<option value="' + p.name + '">' + p.name + ' (M.N. ' + p.mn + ' | M.P. ' + p.mp + ')</option>';
      })
      .join('');
    booking.prof = list[0].name;
    profSelect.value = booking.prof;
  }

  function updateBookingSummary() {
    document.getElementById('sumSpec').textContent = booking.spec;
    document.getElementById('sumProf').textContent = booking.prof;
    document.getElementById('sumModality').textContent = booking.modality;
    document.getElementById('sumSchedule').textContent = booking.day + ' · ' + booking.slot;
    document.getElementById('sumCoverage').textContent = booking.coverage;

    var msg =
      '[DEMO GERMYCODE] Hola Centro Integral Salud Sur, quiero solicitar un turno:\n' +
      '- Especialidad: ' + booking.spec + '\n' +
      '- Profesional: ' + booking.prof + '\n' +
      '- Modalidad: ' + booking.modality + '\n' +
      '- Preferencia: ' + booking.day + ' · ' + booking.slot + '\n' +
      '- Cobertura: ' + booking.coverage +
      (booking.patient ? '\n- Paciente: ' + booking.patient : '');

    if (waConfirmBtn) {
      waConfirmBtn.href = 'https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent(msg);
    }
  }

  function renderGallery() {
    var grid = document.getElementById('galleryGrid');
    if (!grid) return;
    grid.innerHTML = galleryItems
      .map(function (item) {
        return (
          '<article class="gallery-card">' +
          '  <div class="gallery-media">' +
          '    <img src="' + item.image + '" alt="' + item.title + '" width="800" height="600" loading="lazy">' +
          '    <span class="gallery-tag">' + item.tag + '</span>' +
          '  </div>' +
          '  <div class="gallery-caption">' +
          '    <strong>' + item.title + '</strong>' +
          '    <span>' + item.desc + '</span>' +
          '  </div>' +
          '</article>'
        );
      })
      .join('');
  }

  // Eventos del agendador
  if (specSelect) {
    specSelect.addEventListener('change', function () {
      booking.spec = specSelect.value;
      syncProfessionals();
      updateBookingSummary();
    });
  }
  if (profSelect) {
    profSelect.addEventListener('change', function () {
      booking.prof = profSelect.value;
      updateBookingSummary();
    });
  }
  if (modSelect) {
    modSelect.addEventListener('change', function () {
      booking.modality = modSelect.value;
      updateBookingSummary();
    });
  }
  if (daySelect) {
    daySelect.addEventListener('change', function () {
      booking.day = daySelect.value;
      updateBookingSummary();
    });
  }
  if (covSelect) {
    covSelect.addEventListener('change', function () {
      booking.coverage = covSelect.value;
      updateBookingSummary();
    });
  }
  if (patientInput) {
    patientInput.addEventListener('input', function () {
      booking.patient = patientInput.value.trim();
      updateBookingSummary();
    });
  }

  slotBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      slotBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      booking.slot = btn.getAttribute('data-slot');
      updateBookingSummary();
    });
  });

  // Botones de preselección desde Especialidades o Equipo
  document.addEventListener('click', function (e) {
    var pick = e.target.closest('[data-pick-spec]');
    if (pick) {
      var sp = pick.getAttribute('data-pick-spec');
      if (specSelect) {
        specSelect.value = sp;
        booking.spec = sp;
        syncProfessionals();
        updateBookingSummary();
      }
      var target = document.getElementById('turnos');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (e.target.closest('[data-open-fotoapp]')) {
      document.getElementById('fotoAppModal').classList.add('open');
      return;
    }

    if (e.target.closest('[data-close-fotoapp]') || e.target === document.getElementById('fotoAppModal')) {
      document.getElementById('fotoAppModal').classList.remove('open');
      return;
    }

    if (e.target.closest('#resetGalleryBtn')) {
      galleryItems = DEFAULT_GALLERY.slice();
      renderGallery();
    }
  });

  // Simulador Foto App (lee foto local con FileReader o usa foto de muestra)
  var fotoForm = document.getElementById('fotoAppForm');
  if (fotoForm) {
    fotoForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var title = document.getElementById('fotoTitle').value.trim() || 'Novedad publicada desde Foto App';
      var tag = document.getElementById('fotoTag').value.trim() || 'Publicado hoy';
      var desc = document.getElementById('fotoDesc').value.trim() || 'Actualizado directo desde el celular sin abonos mensuales.';
      var fileInput = document.getElementById('fotoFile');

      function pushItem(imgSrc) {
        galleryItems.unshift({ image: imgSrc, tag: tag, title: title, desc: desc });
        renderGallery();
        fotoForm.reset();
        document.getElementById('fotoAppModal').classList.remove('open');
      }

      if (fileInput && fileInput.files && fileInput.files[0]) {
        var reader = new FileReader();
        reader.onload = function (ev) { pushItem(ev.target.result); };
        reader.readAsDataURL(fileInput.files[0]);
      } else {
        pushItem('./assets/hero-centro.webp');
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.getElementById('fotoAppModal').classList.remove('open');
    }
  });

  var yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  syncProfessionals();
  updateBookingSummary();
  renderGallery();
})();
