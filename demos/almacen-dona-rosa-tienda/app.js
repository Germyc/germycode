/* ==========================================================================
   ALMACÉN DOÑA ROSA · TIENDA ONLINE (ZERO-DEPENDENCIES)
   Carrito, Envío Gratis, Cupón BARRIO10, Checkout 3 Pasos y Modo Admin
   Funciona 100% en file:// (sin servidor) y en producción
   ========================================================================== */
(function () {
  'use strict';

  var WA_PHONE = '5491161079845';
  var FREE_SHIP_MIN = 15000;
  var SHIP_COST = 1500;
  var STORAGE_PRODUCTS = 'dona_rosa_tienda_products_v1';
  var STORAGE_CART = 'dona_rosa_tienda_cart_v1';

  var DEFAULT_PRODUCTS = [
    {
      id: 'yerba-1kg',
      name: 'Yerba Mate Suave · 1 kg',
      category: 'Almacén',
      price: 4650,
      oldPrice: 5200,
      stock: 18,
      active: true,
      image: './assets/yerba-mate.webp',
      alt: 'Paquete de yerba mate argentina suave junto a un mate cebado',
      desc: 'Con palo, estacionamiento natural y bajo contenido de polvo.'
    },
    {
      id: 'fideos-salsa',
      name: 'Combo Fideos + Salsa Casera',
      category: 'Almacén',
      price: 3900,
      oldPrice: null,
      stock: 14,
      active: true,
      image: './assets/fideos-salsa.webp',
      alt: 'Paquete de fideos largos secos con frasco de salsa de tomate natural',
      desc: 'Fideos secos de sémola 500 g + salsa de tomate natural 520 g.'
    },
    {
      id: 'harinas-reposteria',
      name: 'Pack Harina 0000 + Leudante',
      category: 'Almacén',
      price: 2950,
      oldPrice: 3400,
      stock: 22,
      active: true,
      image: './assets/harinas-reposteria.webp',
      alt: 'Harinas seleccionadas para panificación y repostería casera',
      desc: '2 paquetes de 1 kg ideales para pizzas, tortas y pan casero.'
    },
    {
      id: 'lacteos-combo',
      name: 'Leche Entera + Queso Cremoso',
      category: 'Frescos',
      price: 6800,
      oldPrice: null,
      stock: 9,
      active: true,
      image: './assets/leche-lacteos.webp',
      alt: 'Botella de leche fresca entera y trozo de queso cremoso fresco',
      desc: 'Leche entera 1 L + queso cremoso de primera calidad (500 g).'
    },
    {
      id: 'bolson-verdura',
      name: 'Bolsón Frutas y Verduras (4 kg)',
      category: 'Frescos',
      price: 7500,
      oldPrice: 8900,
      stock: 7,
      active: true,
      image: './assets/frutas-verduras.webp',
      alt: 'Selección de frutas y verduras frescas de estación',
      desc: 'Papa, cebolla, tomate, zanahoria, manzana y naranja del día.'
    },
    {
      id: 'cortes-frescos',
      name: 'Bandeja Milanesas de Ternera (1 kg)',
      category: 'Frescos',
      price: 9800,
      oldPrice: 11200,
      stock: 5,
      active: true,
      image: './assets/cortes-frescos.webp',
      alt: 'Cortes frescos seleccionados de carnicería listos para cocinar',
      desc: 'Nalga o bola de lomo frescas del día, listas para el horno o sartén.'
    },
    {
      id: 'pack-bebidas',
      name: 'Agua con Gas + Gaseosa 2,25 L',
      category: 'Bebidas',
      price: 4200,
      oldPrice: null,
      stock: 16,
      active: true,
      image: './assets/gaseosa-agua.webp',
      alt: 'Botellas frías de agua mineral con gas y gaseosa sabor naranja',
      desc: 'Listas frías de heladera para retirar o enviar a domicilio.'
    },
    {
      id: 'merienda-dulce',
      name: 'Dulce de Leche + Galletitas',
      category: 'Merienda',
      price: 5400,
      oldPrice: null,
      stock: 11,
      active: true,
      image: './assets/galletitas-dulce.webp',
      alt: 'Frasco de dulce de leche cremoso junto a galletitas dulces surtidas',
      desc: 'Dulce de leche clásico 400 g + paquete familiar de galletitas.'
    },
    {
      id: 'frutos-secos',
      name: 'Mix Frutos Secos y Granola (500 g)',
      category: 'Merienda',
      price: 5900,
      oldPrice: null,
      stock: 10,
      active: true,
      image: './assets/frutos-secos.webp',
      alt: 'Frutos secos variados con nueces, almendras y granola natural',
      desc: 'Nueces, almendras, maní sin sal y pasas en envase resellable.'
    },
    {
      id: 'combo-limpieza',
      name: 'Detergente + Jabón Líquido 3 L',
      category: 'Limpieza',
      price: 8900,
      oldPrice: 10400,
      stock: 13,
      active: true,
      image: './assets/productos-limpieza.webp',
      alt: 'Botellas de detergente líquido y jabón líquido para ropa con esponja',
      desc: 'Combo rendidor para cocina y lavarropas con stock permanente.'
    }
  ];

  function safeRead(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeWrite(key, val) {
    try {
      window.localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  var state = {
    products: safeRead(STORAGE_PRODUCTS, null) || JSON.parse(JSON.stringify(DEFAULT_PRODUCTS)),
    cart: safeRead(STORAGE_CART, {}),
    category: 'Todos',
    query: '',
    sort: 'featured',
    delivery: 'envio', // 'envio' | 'retiro'
    coupon: '',
    couponDiscountRate: 0,
    checkoutStep: 1,
    payment: 'mercadopago',
    customer: { name: '', phone: '', address: '' }
  };

  var shopGrid = document.getElementById('shopGrid');
  var searchEl = document.getElementById('shopSearch');
  var sortEl = document.getElementById('shopSort');
  var filterBtns = document.querySelectorAll('.filter-btn');
  var cartBadge = document.getElementById('cartBadge');
  var mobileCartLabel = document.getElementById('mobileCartLabel');
  var cartModal = document.getElementById('cartModal');
  var checkoutModal = document.getElementById('checkoutModal');
  var adminModal = document.getElementById('adminModal');
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function formatARS(n) {
    return '$' + Math.round(n).toLocaleString('es-AR');
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, 2000);
  }

  function getTotals() {
    var count = 0;
    var subtotal = 0;
    var items = [];

    Object.keys(state.cart).forEach(function (id) {
      var qty = state.cart[id];
      if (!qty) return;
      var prod = state.products.find(function (p) { return p.id === id && p.active; });
      if (!prod) return;
      count += qty;
      subtotal += prod.price * qty;
      items.push({ product: prod, qty: qty });
    });

    var couponDiscount = Math.round(subtotal * state.couponDiscountRate);
    var afterCoupon = subtotal - couponDiscount;
    var payDiscount = state.payment === 'transferencia' ? Math.round(afterCoupon * 0.05) : 0;
    var shipping =
      count === 0 || state.delivery === 'retiro' || subtotal >= FREE_SHIP_MIN ? 0 : SHIP_COST;
    var total = afterCoupon - payDiscount + shipping;

    return {
      count: count,
      subtotal: subtotal,
      couponDiscount: couponDiscount,
      payDiscount: payDiscount,
      shipping: shipping,
      total: total,
      items: items
    };
  }

  function renderProducts() {
    if (!shopGrid) return;
    var q = state.query.trim().toLowerCase();

    var list = state.products.filter(function (p) {
      if (!p.active) return false;
      var matchCat =
        state.category === 'Todos' ||
        (state.category === 'Ofertas' && p.oldPrice && p.oldPrice > p.price) ||
        p.category === state.category;
      var matchQuery =
        !q ||
        p.name.toLowerCase().indexOf(q) !== -1 ||
        p.desc.toLowerCase().indexOf(q) !== -1 ||
        p.category.toLowerCase().indexOf(q) !== -1;
      return matchCat && matchQuery;
    });

    if (state.sort === 'price-asc') {
      list.sort(function (a, b) { return a.price - b.price; });
    } else if (state.sort === 'price-desc') {
      list.sort(function (a, b) { return b.price - a.price; });
    } else if (state.sort === 'offers') {
      list.sort(function (a, b) { return (b.oldPrice ? 1 : 0) - (a.oldPrice ? 1 : 0); });
    }

    if (!list.length) {
      shopGrid.innerHTML =
        '<div style="grid-column:1/-1;text-align:center;padding:36px 20px;background:#fff;border:1px dashed var(--border-hover);border-radius:16px;color:var(--text-muted);">' +
        '<strong>No encontramos productos con ese filtro</strong><br>Probá otra categoría o limpiá la búsqueda.' +
        '</div>';
      return;
    }

    shopGrid.innerHTML = list
      .map(function (p) {
        var qty = state.cart[p.id] || 0;
        var offPct = p.oldPrice && p.oldPrice > p.price
          ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
          : 0;

        var actionHtml = qty > 0
          ? '<div class="card-qty-bar">' +
            '  <button type="button" data-dec="' + p.id + '" aria-label="Quitar uno">−</button>' +
            '  <span>' + qty + ' en carrito</span>' +
            '  <button type="button" data-inc="' + p.id + '" aria-label="Sumar uno">+</button>' +
            '</div>'
          : '<button type="button" class="add-to-cart-btn" data-inc="' + p.id + '">' +
            '  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>' +
            '  <span>Agregar al carrito</span>' +
            '</button>';

        return (
          '<article class="product-card">' +
          '  <div class="product-media">' +
          '    <img src="' + p.image + '" alt="' + p.alt + '" width="800" height="600" loading="lazy">' +
          (offPct ? '<span class="discount-badge">-' + offPct + '% OFF</span>' : '') +
          '    <span class="stock-badge">Stock: ' + p.stock + ' u.</span>' +
          '  </div>' +
          '  <div class="product-body">' +
          '    <span class="product-cat">' + p.category + '</span>' +
          '    <h3 class="product-title">' + p.name + '</h3>' +
          '    <p class="product-desc">' + p.desc + '</p>' +
          '    <div class="price-row">' +
          '      <span class="price-now">' + formatARS(p.price) + '</span>' +
          (p.oldPrice && p.oldPrice > p.price ? '<span class="price-old">' + formatARS(p.oldPrice) + '</span>' : '') +
          '    </div>' +
          actionHtml +
          '  </div>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderCart() {
    var t = getTotals();
    if (cartBadge) cartBadge.textContent = String(t.count);
    if (mobileCartLabel) mobileCartLabel.textContent = t.count ? 'Carrito (' + t.count + ')' : 'Carrito';

    var shipText = document.getElementById('shippingBarText');
    var shipFill = document.getElementById('shippingBarFill');
    if (shipText && shipFill) {
      if (t.subtotal >= FREE_SHIP_MIN) {
        shipText.textContent = '¡Genial! Tenés envío gratis en Burzaco.';
        shipFill.style.width = '100%';
      } else {
        var rem = FREE_SHIP_MIN - t.subtotal;
        var pct = Math.min(100, Math.round((t.subtotal / FREE_SHIP_MIN) * 100));
        shipText.textContent = 'Sumá ' + formatARS(rem) + ' más para envío gratis en Burzaco';
        shipFill.style.width = pct + '%';
      }
    }

    var cartItemsEl = document.getElementById('cartItems');
    if (cartItemsEl) {
      if (!t.items.length) {
        cartItemsEl.innerHTML =
          '<p style="text-align:center;color:var(--text-muted);padding:28px 10px;font-size:0.9rem;">' +
          'Tu carrito está vacío. Agregá productos de la tienda para iniciar la compra.' +
          '</p>';
      } else {
        cartItemsEl.innerHTML = t.items
          .map(function (entry) {
            var p = entry.product;
            return (
              '<div class="cart-item">' +
              '  <img src="' + p.image + '" alt="' + p.alt + '" width="56" height="44">' +
              '  <div class="cart-item-info">' +
              '    <strong>' + p.name + '</strong>' +
              '    <span>' + formatARS(p.price) + ' × ' + entry.qty + ' = <strong>' + formatARS(p.price * entry.qty) + '</strong></span>' +
              '  </div>' +
              '  <div class="qty-mini">' +
              '    <button type="button" data-dec="' + p.id + '" aria-label="Quitar uno">−</button>' +
              '    <strong>' + entry.qty + '</strong>' +
              '    <button type="button" data-inc="' + p.id + '" aria-label="Sumar uno">+</button>' +
              '  </div>' +
              '</div>'
            );
          })
          .join('');
      }
    }

    document.getElementById('cartSubtotal').textContent = formatARS(t.subtotal);
    var discountRow = document.getElementById('cartDiscountRow');
    if (t.couponDiscount > 0) {
      discountRow.style.display = 'flex';
      document.getElementById('cartDiscountVal').textContent = '-' + formatARS(t.couponDiscount);
    } else {
      discountRow.style.display = 'none';
    }
    document.getElementById('cartShipping').textContent = t.shipping === 0 ? 'Gratis' : formatARS(t.shipping);
    document.getElementById('cartTotal').textContent = formatARS(t.subtotal - t.couponDiscount + t.shipping);

    var goCheckoutBtn = document.getElementById('goCheckoutBtn');
    if (goCheckoutBtn) {
      goCheckoutBtn.disabled = t.count === 0;
      goCheckoutBtn.style.opacity = t.count === 0 ? '0.5' : '1';
    }

    document.querySelectorAll('[data-delivery]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-delivery') === state.delivery);
    });
  }

  function renderCheckout() {
    var body = document.getElementById('checkoutBody');
    var foot = document.getElementById('checkoutFoot');
    var t = getTotals();

    document.querySelectorAll('.c-step').forEach(function (el) {
      var s = Number(el.getAttribute('data-step'));
      el.classList.remove('active', 'done');
      if (s === state.checkoutStep) el.classList.add('active');
      else if (s < state.checkoutStep) el.classList.add('done');
    });

    if (state.checkoutStep === 1) {
      body.innerHTML =
        '<div class="form-field">' +
        '  <label for="custName">Tu nombre y apellido</label>' +
        '  <input id="custName" type="text" placeholder="Ej: María López" value="' + state.customer.name + '">' +
        '</div>' +
        '<div class="form-field">' +
        '  <label for="custPhone">Tu WhatsApp de contacto</label>' +
        '  <input id="custPhone" type="tel" placeholder="Ej: 11 5555-1234" value="' + state.customer.phone + '">' +
        '</div>' +
        (state.delivery === 'envio'
          ? '<div class="form-field">' +
            '  <label for="custAddress">Dirección de envío en Burzaco</label>' +
            '  <input id="custAddress" type="text" placeholder="Calle, altura y entre calles" value="' + state.customer.address + '">' +
            '</div>'
          : '<p style="font-size:0.86rem;color:var(--brand);background:var(--brand-soft);padding:10px 12px;border-radius:10px;"><strong>Retiro en local:</strong> Av. Monteverde 1840, Burzaco (listo en 15 min).</p>');

      foot.innerHTML =
        '<div style="display:flex;justify-content:space-between;gap:10px;">' +
        '  <button type="button" class="btn btn-outline btn-sm" data-close-modals>Volver</button>' +
        '  <button type="button" class="btn btn-primary btn-sm" id="nextToStep2">Continuar al pago →</button>' +
        '</div>';
    } else if (state.checkoutStep === 2) {
      body.innerHTML =
        '<div class="pay-options">' +
        '  <label class="pay-card' + (state.payment === 'mercadopago' ? ' selected' : '') + '">' +
        '    <input type="radio" name="payMethod" value="mercadopago"' + (state.payment === 'mercadopago' ? ' checked' : '') + '>' +
        '    <div><strong>Mercado Pago (Tarjeta / Dinero en cuenta)</strong><span>Link de pago seguro al instante.</span></div>' +
        '  </label>' +
        '  <label class="pay-card' + (state.payment === 'transferencia' ? ' selected' : '') + '">' +
        '    <input type="radio" name="payMethod" value="transferencia"' + (state.payment === 'transferencia' ? ' checked' : '') + '>' +
        '    <div><strong>Transferencia / Cuenta DNI (5% OFF extra)</strong><span>Ahorrás un 5% adicional sobre tu compra.</span></div>' +
        '  </label>' +
        '  <label class="pay-card' + (state.payment === 'efectivo' ? ' selected' : '') + '">' +
        '    <input type="radio" name="payMethod" value="efectivo"' + (state.payment === 'efectivo' ? ' checked' : '') + '>' +
        '    <div><strong>Efectivo al recibir o retirar</strong><span>Pagás cuando llega el pedido o en mostrador.</span></div>' +
        '  </label>' +
        '</div>' +
        '<div class="ticket-box" style="margin-top:6px;">' +
        '  <div class="summary-line"><span>Subtotal (' + t.count + ' u.)</span><span>' + formatARS(t.subtotal) + '</span></div>' +
        (t.couponDiscount ? '<div class="summary-line discount"><span>Cupón ' + state.coupon + '</span><span>-' + formatARS(t.couponDiscount) + '</span></div>' : '') +
        (t.payDiscount ? '<div class="summary-line discount"><span>5% OFF Transferencia</span><span>-' + formatARS(t.payDiscount) + '</span></div>' : '') +
        '  <div class="summary-line"><span>Entrega (' + (state.delivery === 'envio' ? 'Envío' : 'Retiro') + ')</span><span>' + (t.shipping === 0 ? 'Gratis' : formatARS(t.shipping)) + '</span></div>' +
        '  <div class="summary-line total"><span>Total a pagar</span><span>' + formatARS(t.total) + '</span></div>' +
        '</div>';

      foot.innerHTML =
        '<div style="display:flex;justify-content:space-between;gap:10px;">' +
        '  <button type="button" class="btn btn-outline btn-sm" id="backToStep1">← Datos</button>' +
        '  <button type="button" class="btn btn-primary btn-sm" id="confirmOrderBtn">Confirmar pedido</button>' +
        '</div>';
    } else {
      var orderId = 'DR-' + String(Math.floor(1000 + Math.random() * 9000));
      var payLabel =
        state.payment === 'mercadopago' ? 'Mercado Pago'
        : state.payment === 'transferencia' ? 'Transferencia / Cuenta DNI (5% OFF)'
        : 'Efectivo';

      var lines = t.items.map(function (e) {
        return '- ' + e.qty + 'x ' + e.product.name + ' (' + formatARS(e.product.price * e.qty) + ')';
      });
      var waMsg =
        '[DEMO GERMYCODE] Hola Almacén Doña Rosa! Confirmé el pedido ' + orderId + ' desde la Tienda Online:\n' +
        lines.join('\n') +
        '\nEntrega: ' + (state.delivery === 'envio' ? 'Envío a ' + (state.customer.address || 'Burzaco') : 'Retiro en local') +
        '\nPago: ' + payLabel +
        (t.couponDiscount ? '\nCupón aplicado: ' + state.coupon : '') +
        '\nTotal final: ' + formatARS(t.total) +
        '\nCliente: ' + (state.customer.name || 'Cliente Web') + (state.customer.phone ? ' (' + state.customer.phone + ')' : '');

      var waHref = 'https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent(waMsg);
      var waSvg = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 18.08c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a7.892 7.892 0 0 1-1.22-4.31c0-4.38 3.56-7.94 7.95-7.94 2.12 0 4.12.83 5.62 2.33a7.886 7.886 0 0 1 2.32 5.61c-.01 4.38-3.57 7.94-7.96 7.94zm4.35-5.95c-.24-.12-1.41-.7-1.63-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.93-1.19-.71-.64-1.19-1.42-1.33-1.66-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.47-.39-.41-.54-.42l-.46-.01c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.41-.58 1.61-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z"/></svg>';

      body.innerHTML =
        '<div class="ticket-box">' +
        '  <div><span class="ticket-order-id">Pedido #' + orderId + ' listo</span></div>' +
        '  <p style="font-size:0.9rem;color:var(--text-muted);">Tu comprobante se armó con éxito. Enviá el resumen por WhatsApp para finalizar la entrega con el almacén.</p>' +
        '  <div class="summary-line"><span>Cliente</span><strong>' + (state.customer.name || 'Cliente Web') + '</strong></div>' +
        '  <div class="summary-line"><span>Entrega</span><strong>' + (state.delivery === 'envio' ? 'Envío a domicilio' : 'Retiro en local') + '</strong></div>' +
        '  <div class="summary-line"><span>Medio de pago</span><strong>' + payLabel + '</strong></div>' +
        '  <div class="summary-line total"><span>Total final</span><span>' + formatARS(t.total) + '</span></div>' +
        '</div>';

      foot.innerHTML =
        '<div style="display:flex;flex-direction:column;gap:8px;">' +
        '  <a href="' + waHref + '" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">' + waSvg + '<span>Enviar pedido por WhatsApp</span></a>' +
        '  <button type="button" class="btn btn-outline btn-sm" id="finishDemoOrder">Vaciar carrito y volver a la tienda</button>' +
        '</div>';
    }
  }

  function renderAdmin() {
    var listEl = document.getElementById('adminList');
    if (!listEl) return;
    listEl.innerHTML = state.products
      .map(function (p) {
        return (
          '<div class="admin-item">' +
          '  <img class="admin-thumb" src="' + p.image + '" alt="' + p.alt + '" width="54" height="44">' +
          '  <div>' +
          '    <strong>' + p.name + '</strong>' +
          '    <small>' + p.category + ' · Stock: ' + p.stock + ' u.</small>' +
          '    <span class="admin-photo-note">Foto editable en producción</span>' +
          '  </div>' +
          '  <input type="number" min="100" step="50" value="' + p.price + '" data-admin-price="' + p.id + '" aria-label="Precio de ' + p.name + '">' +
          '  <button type="button" class="toggle-pill ' + (p.active ? 'active' : 'paused') + '" data-admin-toggle="' + p.id + '">' +
          (p.active ? 'Visible' : 'Pausado') +
          '  </button>' +
          '</div>'
        );
      })
      .join('');
  }

  function openModal(el) {
    if (el) el.classList.add('open');
  }

  function closeAllModals() {
    [cartModal, checkoutModal, adminModal].forEach(function (m) {
      if (m) m.classList.remove('open');
    });
  }

  // Eventos de búsqueda, orden y categorías
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      state.category = btn.getAttribute('data-cat') || 'Todos';
      renderProducts();
    });
  });

  if (searchEl) {
    searchEl.addEventListener('input', function () {
      state.query = searchEl.value;
      renderProducts();
    });
  }

  if (sortEl) {
    sortEl.addEventListener('change', function () {
      state.sort = sortEl.value;
      renderProducts();
    });
  }

  // Delegación global de clics
  document.addEventListener('click', function (e) {
    var inc = e.target.closest('[data-inc]');
    if (inc) {
      var id = inc.getAttribute('data-inc');
      var prod = state.products.find(function (p) { return p.id === id; });
      var current = state.cart[id] || 0;
      if (prod && current < prod.stock) {
        state.cart[id] = current + 1;
        safeWrite(STORAGE_CART, state.cart);
        renderProducts();
        renderCart();
        showToast('Agregado: ' + prod.name);
      }
      return;
    }

    var dec = e.target.closest('[data-dec]');
    if (dec) {
      var idDec = dec.getAttribute('data-dec');
      if (state.cart[idDec] > 1) state.cart[idDec] -= 1;
      else delete state.cart[idDec];
      safeWrite(STORAGE_CART, state.cart);
      renderProducts();
      renderCart();
      return;
    }

    if (e.target.closest('[data-open-cart]')) {
      closeAllModals();
      renderCart();
      openModal(cartModal);
      return;
    }

    if (e.target.closest('[data-open-admin]')) {
      closeAllModals();
      renderAdmin();
      openModal(adminModal);
      return;
    }

    if (e.target.closest('[data-close-modals]') || e.target === cartModal || e.target === checkoutModal || e.target === adminModal) {
      closeAllModals();
      return;
    }

    var delBtn = e.target.closest('[data-delivery]');
    if (delBtn) {
      state.delivery = delBtn.getAttribute('data-delivery');
      renderCart();
      return;
    }

    if (e.target.closest('#applyCouponBtn')) {
      var codeInput = document.getElementById('couponInput');
      var msgEl = document.getElementById('couponMsg');
      var code = (codeInput ? codeInput.value : '').trim().toUpperCase();
      if (code === 'BARRIO10') {
        state.coupon = 'BARRIO10';
        state.couponDiscountRate = 0.1;
        msgEl.textContent = '¡Cupón BARRIO10 aplicado (10% OFF)!';
        msgEl.className = 'coupon-msg ok';
      } else {
        state.coupon = '';
        state.couponDiscountRate = 0;
        msgEl.textContent = 'Cupón no válido. Probá con BARRIO10.';
        msgEl.className = 'coupon-msg err';
      }
      renderCart();
      return;
    }

    if (e.target.closest('#goCheckoutBtn')) {
      if (getTotals().count === 0) return;
      state.checkoutStep = 1;
      closeAllModals();
      renderCheckout();
      openModal(checkoutModal);
      return;
    }

    if (e.target.closest('#nextToStep2')) {
      var nEl = document.getElementById('custName');
      var pEl = document.getElementById('custPhone');
      var aEl = document.getElementById('custAddress');
      state.customer.name = nEl ? nEl.value.trim() : '';
      state.customer.phone = pEl ? pEl.value.trim() : '';
      if (aEl) state.customer.address = aEl.value.trim();
      state.checkoutStep = 2;
      renderCheckout();
      return;
    }

    if (e.target.closest('#backToStep1')) {
      state.checkoutStep = 1;
      renderCheckout();
      return;
    }

    if (e.target.closest('#confirmOrderBtn')) {
      state.checkoutStep = 3;
      renderCheckout();
      return;
    }

    if (e.target.closest('#finishDemoOrder')) {
      state.cart = {};
      state.coupon = '';
      state.couponDiscountRate = 0;
      safeWrite(STORAGE_CART, state.cart);
      closeAllModals();
      renderProducts();
      renderCart();
      showToast('Carrito listo para una nueva compra');
      return;
    }

    var adminToggle = e.target.closest('[data-admin-toggle]');
    if (adminToggle) {
      var pid = adminToggle.getAttribute('data-admin-toggle');
      var prodAdmin = state.products.find(function (p) { return p.id === pid; });
      if (prodAdmin) {
        prodAdmin.active = !prodAdmin.active;
        safeWrite(STORAGE_PRODUCTS, state.products);
        renderAdmin();
        renderProducts();
        renderCart();
      }
      return;
    }

    if (e.target.closest('#resetAdminBtn')) {
      state.products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
      safeWrite(STORAGE_PRODUCTS, state.products);
      renderAdmin();
      renderProducts();
      renderCart();
      showToast('Catálogo restaurado a valores originales');
    }
  });

  document.addEventListener('change', function (e) {
    if (e.target.name === 'payMethod') {
      state.payment = e.target.value;
      renderCheckout();
      return;
    }
    if (e.target.hasAttribute('data-admin-price')) {
      var pid = e.target.getAttribute('data-admin-price');
      var val = Number(e.target.value);
      var prod = state.products.find(function (p) { return p.id === pid; });
      if (prod && val > 0) {
        prod.price = val;
        safeWrite(STORAGE_PRODUCTS, state.products);
        renderProducts();
        renderCart();
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAllModals();
  });

  var yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  renderProducts();
  renderCart();
})();
