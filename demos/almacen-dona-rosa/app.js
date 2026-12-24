/* ==========================================================================
   ALMACÉN DOÑA ROSA — CATÁLOGO INTERACTIVO ZERO-DEPENDENCIES
   Funciona 100% en file:// (sin servidor) y en producción (Vercel / GH Pages)
   ========================================================================== */
(function () {
  'use strict';

  var WA_PHONE = '5491161079845';

  var PRODUCTS = [
    {
      id: 'yerba-1kg',
      name: 'Yerba Mate Suave · 1 kg',
      category: 'Almacén',
      price: 4650,
      oldPrice: 5200,
      badge: 'Oferta semanal',
      isOffer: true,
      image: './assets/yerba-mate.webp',
      alt: 'Paquete de yerba mate argentina suave junto a un mate cebado',
      desc: 'Elaborada con palo, estacionamiento natural y bajo contenido de polvo.',
      ctaLabel: 'Consultar Yerba Mate'
    },
    {
      id: 'fideos-salsa',
      name: 'Combo Fideos + Salsa Casera',
      category: 'Almacén',
      price: 3900,
      oldPrice: null,
      badge: 'Más pedido',
      isOffer: false,
      image: './assets/fideos-salsa.webp',
      alt: 'Paquete de fideos largos secos con frasco de salsa de tomate natural y albahaca',
      desc: 'Fideos secos de sémola 500 g + salsa de tomate triturado natural 520 g.',
      ctaLabel: 'Consultar Combo Pastas'
    },
    {
      id: 'lacteos-combo',
      name: 'Leche Entera + Queso Cremoso',
      category: 'Lácteos y Frescos',
      price: 6800,
      oldPrice: null,
      badge: 'Fresco del día',
      isOffer: false,
      image: './assets/leche-lacteos.webp',
      alt: 'Botella de leche fresca entera y trozo de queso cremoso fresco',
      desc: 'Leche entera fresca 1 litro + trozo de queso cremoso de primera (500 g).',
      ctaLabel: 'Consultar Lácteos'
    },
    {
      id: 'bolson-verdura',
      name: 'Bolsón Frutas y Verduras (4 kg)',
      category: 'Lácteos y Frescos',
      price: 7500,
      oldPrice: 8900,
      badge: 'Oferta semanal',
      isOffer: true,
      image: './assets/frutas-verduras.webp',
      alt: 'Selección de frutas y verduras frescas de estación en cajones',
      desc: 'Papa, cebolla, tomate, zanahoria, manzana y naranja seleccionados del día.',
      ctaLabel: 'Consultar Bolsón Verdura'
    },
    {
      id: 'pack-bebidas',
      name: 'Agua con Gas + Gaseosa 2,25 L',
      category: 'Bebidas',
      price: 4200,
      oldPrice: null,
      badge: 'Listas frías',
      isOffer: false,
      image: './assets/gaseosa-agua.webp',
      alt: 'Botellas frías de agua mineral con gas y gaseosa sabor naranja',
      desc: 'Disponible en heladera para retirar fría o llevar en el envío del barrio.',
      ctaLabel: 'Consultar Bebidas'
    },
    {
      id: 'merienda-dulce',
      name: 'Dulce de Leche + Galletitas',
      category: 'Merienda',
      price: 5400,
      oldPrice: null,
      badge: 'Ideal merienda',
      isOffer: false,
      image: './assets/galletitas-dulce.webp',
      alt: 'Frasco de dulce de leche cremoso junto a galletitas dulces surtidas',
      desc: 'Dulce de leche clásico 400 g + paquete familiar de galletitas dulces.',
      ctaLabel: 'Consultar Merienda'
    },
    {
      id: 'frutos-secos',
      name: 'Mix Frutos Secos y Granola (500 g)',
      category: 'Merienda',
      price: 5900,
      oldPrice: null,
      badge: 'Saludable',
      isOffer: false,
      image: './assets/frutos-secos.webp',
      alt: 'Frutos secos variados con nueces, almendras y granola natural',
      desc: 'Nueces, almendras, maní sin sal y pasas en envase resellable.',
      ctaLabel: 'Consultar Frutos Secos'
    },
    {
      id: 'combo-limpieza',
      name: 'Detergente + Jabón Líquido 3 L',
      category: 'Limpieza',
      price: 8900,
      oldPrice: 10400,
      badge: 'Oferta semanal',
      isOffer: true,
      image: './assets/productos-limpieza.webp',
      alt: 'Botellas de detergente líquido y jabón líquido para ropa con esponja',
      desc: 'Combo rendidor para cocina y lavarropas con stock permanente.',
      ctaLabel: 'Consultar Limpieza'
    }
  ];

  var state = {
    category: 'Todos',
    query: '',
    list: {} // { productId: quantity }
  };

  var gridEl = document.getElementById('catalogGrid');
  var resultsMetaEl = document.getElementById('resultsMeta');
  var searchEl = document.getElementById('catalogSearch');
  var filterBtns = document.querySelectorAll('.filter-btn');
  var listCountBadge = document.getElementById('listCountBadge');
  var mobileListCount = document.getElementById('mobileListCount');
  var drawerBackdrop = document.getElementById('listDrawer');
  var drawerItemsEl = document.getElementById('drawerItems');
  var drawerTotalEl = document.getElementById('drawerTotal');
  var sendListWaBtn = document.getElementById('sendListWaBtn');

  function formatARS(num) {
    return '$' + num.toLocaleString('es-AR');
  }

  function waUrl(message) {
    return 'https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent(message);
  }

  function getFilteredProducts() {
    var q = state.query.trim().toLowerCase();
    return PRODUCTS.filter(function (p) {
      var matchCat =
        state.category === 'Todos' ||
        (state.category === 'Ofertas' && p.isOffer) ||
        p.category === state.category;
      var matchQuery =
        !q ||
        p.name.toLowerCase().indexOf(q) !== -1 ||
        p.desc.toLowerCase().indexOf(q) !== -1 ||
        p.category.toLowerCase().indexOf(q) !== -1;
      return matchCat && matchQuery;
    });
  }

  function renderCatalog() {
    if (!gridEl) return;
    var items = getFilteredProducts();

    if (resultsMetaEl) {
      resultsMetaEl.textContent =
        items.length === 1 ? '1 producto disponible' : items.length + ' productos disponibles';
    }

    if (!items.length) {
      gridEl.innerHTML =
        '<div class="empty-state" style="grid-column: 1 / -1;">' +
        '<strong>No encontramos productos con esa búsqueda</strong>' +
        '<span>Probá con otra palabra o consultanos directo por WhatsApp si lo tenemos en mostrador.</span>' +
        '</div>';
      return;
    }

    var waIcon =
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 18.08c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a7.892 7.892 0 0 1-1.22-4.31c0-4.38 3.56-7.94 7.95-7.94 2.12 0 4.12.83 5.62 2.33a7.886 7.886 0 0 1 2.32 5.61c-.01 4.38-3.57 7.94-7.96 7.94zm4.35-5.95c-.24-.12-1.41-.7-1.63-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.93-1.19-.71-.64-1.19-1.42-1.33-1.66-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.47-.39-.41-.54-.42l-.46-.01c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.41-.58 1.61-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z"/></svg>';

    gridEl.innerHTML = items
      .map(function (p) {
        var inList = state.list[p.id] || 0;
        var msg =
          '[DEMO GERMYCODE] Hola Almacén Doña Rosa, consulto disponibilidad y envío para: ' +
          p.name +
          ' (' +
          formatARS(p.price) +
          ').';
        return (
          '<article class="product-card">' +
          '  <div class="product-media">' +
          '    <img src="' + p.image + '" alt="' + p.alt + '" width="800" height="600" loading="lazy">' +
          '    <span class="product-badge' + (p.isOffer ? ' offer' : '') + '">' + p.badge + '</span>' +
          '  </div>' +
          '  <div class="product-body">' +
          '    <span class="product-cat">' + p.category + '</span>' +
          '    <h3 class="product-title">' + p.name + '</h3>' +
          '    <p class="product-desc">' + p.desc + '</p>' +
          '    <div class="price-row">' +
          '      <span class="price-now">' + formatARS(p.price) + '</span>' +
          (p.oldPrice ? '<span class="price-old">' + formatARS(p.oldPrice) + '</span>' : '') +
          '    </div>' +
          '    <div class="card-actions">' +
          '      <a href="' + waUrl(msg) + '" target="_blank" rel="noopener noreferrer" class="btn-wa-card">' +
          waIcon +
          '        <span>' + p.ctaLabel + '</span>' +
          '      </a>' +
          '      <button type="button" class="btn-add-list' + (inList ? ' added' : '') + '" data-add="' + p.id + '" aria-label="Sumar ' + p.name + ' a mi lista rápida">' +
          (inList ? '✓ ' + inList : '+ Lista') +
          '      </button>' +
          '    </div>' +
          '  </div>' +
          '</article>'
        );
      })
      .join('');
  }

  function updateListUI() {
    var totalItems = 0;
    var totalMoney = 0;
    var lines = [];

    Object.keys(state.list).forEach(function (id) {
      var qty = state.list[id];
      if (!qty) return;
      var prod = PRODUCTS.find(function (p) { return p.id === id; });
      if (!prod) return;
      totalItems += qty;
      totalMoney += prod.price * qty;
      lines.push('- ' + qty + 'x ' + prod.name + ' (' + formatARS(prod.price * qty) + ')');
    });

    if (listCountBadge) listCountBadge.textContent = String(totalItems);
    if (mobileListCount) mobileListCount.textContent = totalItems ? 'Lista (' + totalItems + ')' : 'Mi Lista';

    if (drawerItemsEl) {
      if (!totalItems) {
        drawerItemsEl.innerHTML =
          '<p style="color:var(--text-muted);font-size:0.9rem;text-align:center;padding:24px 8px;">' +
          'Todavía no sumaste productos. Tocá <strong>+ Lista</strong> en cualquier producto para armar tu consulta combinada a WhatsApp.' +
          '</p>';
      } else {
        drawerItemsEl.innerHTML = Object.keys(state.list)
          .filter(function (id) { return state.list[id] > 0; })
          .map(function (id) {
            var prod = PRODUCTS.find(function (p) { return p.id === id; });
            var qty = state.list[id];
            return (
              '<div class="list-item">' +
              '  <div class="list-item-info">' +
              '    <strong>' + prod.name + '</strong>' +
              '    <span>' + formatARS(prod.price) + ' c/u</span>' +
              '  </div>' +
              '  <div class="qty-controls">' +
              '    <button type="button" class="qty-btn" data-dec="' + id + '" aria-label="Quitar uno">−</button>' +
              '    <strong>' + qty + '</strong>' +
              '    <button type="button" class="qty-btn" data-inc="' + id + '" aria-label="Sumar uno">+</button>' +
              '  </div>' +
              '</div>'
            );
          })
          .join('');
      }
    }

    if (drawerTotalEl) drawerTotalEl.textContent = formatARS(totalMoney);

    if (sendListWaBtn) {
      if (totalItems > 0) {
        var fullMsg =
          '[DEMO GERMYCODE] Hola Almacén Doña Rosa, quiero consultar disponibilidad y coordinar este pedido:\n' +
          lines.join('\n') +
          '\nTotal estimado: ' + formatARS(totalMoney);
        sendListWaBtn.href = waUrl(fullMsg);
        sendListWaBtn.style.opacity = '1';
        sendListWaBtn.style.pointerEvents = 'auto';
      } else {
        sendListWaBtn.href = waUrl('[DEMO GERMYCODE] Hola Almacén Doña Rosa, quiero hacer una consulta de productos.');
      }
    }
  }

  function openDrawer() {
    if (drawerBackdrop) drawerBackdrop.classList.add('open');
  }

  function closeDrawer() {
    if (drawerBackdrop) drawerBackdrop.classList.remove('open');
  }

  // Eventos de filtro y búsqueda
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      state.category = btn.getAttribute('data-cat') || 'Todos';
      renderCatalog();
    });
  });

  if (searchEl) {
    searchEl.addEventListener('input', function () {
      state.query = searchEl.value;
      renderCatalog();
    });
  }

  // Delegación para agregar/modificar lista
  document.addEventListener('click', function (e) {
    var addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      var id = addBtn.getAttribute('data-add');
      state.list[id] = (state.list[id] || 0) + 1;
      renderCatalog();
      updateListUI();
      return;
    }

    var incBtn = e.target.closest('[data-inc]');
    if (incBtn) {
      var idInc = incBtn.getAttribute('data-inc');
      state.list[idInc] = (state.list[idInc] || 0) + 1;
      renderCatalog();
      updateListUI();
      return;
    }

    var decBtn = e.target.closest('[data-dec]');
    if (decBtn) {
      var idDec = decBtn.getAttribute('data-dec');
      if (state.list[idDec] > 1) {
        state.list[idDec] -= 1;
      } else {
        delete state.list[idDec];
      }
      renderCatalog();
      updateListUI();
      return;
    }

    if (e.target.closest('[data-open-list]')) {
      openDrawer();
      return;
    }

    if (e.target.closest('[data-close-list]') || e.target === drawerBackdrop) {
      closeDrawer();
      return;
    }

    if (e.target.closest('#clearListBtn')) {
      state.list = {};
      renderCatalog();
      updateListUI();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });

  // Año y estado abierto/cerrado dinámico
  var yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var now = new Date();
  var day = now.getDay();
  var mins = now.getHours() * 60 + now.getMinutes();
  var isOpen = day === 0
    ? (mins >= 540 && mins < 840)    // Dom 09:00 - 14:00
    : (mins >= 480 && mins < 1260);  // Lun-Sáb 08:00 - 21:00

  var dot = document.getElementById('statusDot');
  var txt = document.getElementById('statusText');
  if (dot && txt) {
    if (isOpen) {
      txt.textContent = 'Abierto ahora en Burzaco · Envíos en el día';
    } else {
      dot.classList.add('closed');
      txt.textContent = 'Dejá tu consulta por WhatsApp · Abrimos 08:00 hs';
    }
  }

  renderCatalog();
  updateListUI();
})();
