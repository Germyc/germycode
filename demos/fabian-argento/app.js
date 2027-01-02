(function () {
  'use strict';

  const WHATSAPP_NUMBER = '5491159249114';
  const DEMO_PREFIX = '[DEMO GERMYCODE] ';

  // Año actual en footer
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Filtros de galería (role="group")
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', String(isActive));
      });

      galleryItems.forEach((item) => {
        const match = category === 'todos' || item.dataset.category === category;
        item.hidden = !match;
      });
    });
  });

  // Lightbox con zoom real (width: 100% -> 180% -> 300%) + drag-to-pan
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxStage = document.getElementById('lightbox-stage');
  const zoomBtn = document.getElementById('lightbox-zoom');
  const closeBtn = document.getElementById('lightbox-close');

  const ZOOM_LEVELS = [100, 180, 300];
  let zoomIndex = 0;

  function applyZoom() {
    const pct = ZOOM_LEVELS[zoomIndex];
    lightboxImg.style.width = pct + '%';
    lightboxStage.classList.toggle('is-zoomed', pct > 100);
    zoomBtn.textContent = 'Zoom ' + pct + '%';
  }

  function openLightbox(src, alt, title) {
    zoomIndex = 0;
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxTitle.textContent = title;
    applyZoom();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const title = item.dataset.title || img.alt;
      openLightbox(img.currentSrc || img.src, img.alt, title);
    });
  });

  if (zoomBtn) {
    zoomBtn.addEventListener('click', () => {
      zoomIndex = (zoomIndex + 1) % ZOOM_LEVELS.length;
      applyZoom();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });

  // Drag-to-pan en Lightbox cuando está con zoom
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let scrollLeft = 0;
  let scrollTop = 0;

  if (lightboxStage) {
    lightboxStage.addEventListener('mousedown', (e) => {
      if (ZOOM_LEVELS[zoomIndex] <= 100) return;
      isDragging = true;
      lightboxStage.classList.add('is-dragging');
      startX = e.pageX - lightboxStage.offsetLeft;
      startY = e.pageY - lightboxStage.offsetTop;
      scrollLeft = lightboxStage.scrollLeft;
      scrollTop = lightboxStage.scrollTop;
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
      lightboxStage.classList.remove('is-dragging');
    });

    lightboxStage.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - lightboxStage.offsetLeft;
      const y = e.pageY - lightboxStage.offsetTop;
      lightboxStage.scrollLeft = scrollLeft - (x - startX);
      lightboxStage.scrollTop = scrollTop - (y - startY);
    });
  }

  // Cotizador contextual a WhatsApp
  const quoteForm = document.getElementById('quote-form');
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const tipo = document.getElementById('q-tipo').value;
      const fecha = document.getElementById('q-fecha').value.trim();
      const zona = document.getElementById('q-zona').value.trim();
      const detalles = document.getElementById('q-detalles').value.trim();

      let msg = DEMO_PREFIX + 'Hola Fabián! Quiero consultar disponibilidad y presupuesto para: ' + tipo + '.';
      if (fecha) msg += ' Fecha estimada: ' + fecha + '.';
      if (zona) msg += ' Zona / Salón: ' + zona + '.';
      if (detalles) msg += ' Detalles: ' + detalles;

      const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  // Estado activo en barra inferior móvil
  const bottomLinks = document.querySelectorAll('.bottom-app-nav .nav-item');
  bottomLinks.forEach((link) => {
    link.addEventListener('click', () => {
      bottomLinks.forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
})();
