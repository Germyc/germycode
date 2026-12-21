/**
 * GERMYCODE — VANILLA JAVASCRIPT ZERO-DEPENDENCIES
 * Conforme al Documento Maestro de Desarrollo Web
 * Funciona 100% offline, local (file://), Vercel y GitHub Pages
 * Soporte dual: Diccionario nativo instantáneo + Integración Google Translate
 */

// Banderas SVG optimizadas
const FLAGS = {
  es: '<svg viewBox="0 0 640 480" class="flag-svg" aria-hidden="true"><path fill="#c60b1e" d="M0 0h640v480H0z"/><path fill="#ffc400" d="M0 120h640v240H0z"/><path fill="#c60b1e" d="M0 0h640v120H0zm0 360h640v120H0z"/></svg>',
  en: '<svg viewBox="0 0 640 480" class="flag-svg" aria-hidden="true"><path fill="#bd3d44" d="M0 0h640v480H0z"/><path stroke="#fff" stroke-width="37" d="M0 55.4h640M0 129.2h640M0 203.1h640M0 276.9h640M0 350.8h640M0 424.6h640"/><path fill="#192f5d" d="M0 0h256v258.5H0z"/></svg>',
  zh: '<svg viewBox="0 0 640 480" class="flag-svg" aria-hidden="true"><path fill="#de2910" d="M0 0h640v480H0z"/><polygon fill="#ffde00" points="128,48 140,84 178,84 148,106 159,142 128,120 97,142 108,106 78,84 116,84"/><circle fill="#ffde00" cx="200" cy="40" r="12"/></svg>'
};

// Diccionario exhaustivo de Traducciones para toda la página (Offline + Local + Online)
const TRANSLATIONS = {
  es: {
    // Nav
    nav_differentials: "Diferenciales",
    nav_services: "Servicios",
    nav_demos: "Demos",
    nav_gallery: "Galería",
    mob_gallery: "Galería en Vivo",
    nav_portfolio: "Portfolio",
    mob_portfolio: "Casos Entregados",
    nav_calc: "Cotizador",
    nav_compare: "Comparativa",
    nav_faq: "FAQ",
    nav_contact: "Contacto",
    nav_whatsapp: "WhatsApp Directo",

    // Mobile Nav
    mob_differentials: "Nuestros Diferenciales",
    mob_services: "Servicios Locales",
    mob_demos: "Demos en Vivo",
    mob_calc: "Cotizar Online",
    mob_compare: "GermyCode vs Agencias",
    mob_faq: "Preguntas Frecuentes",
    mob_contact: "Contacto y Ubicación",

    // Hero
    hero_badge: "Diseño Web para Negocios · Burzaco y Zona Sur",
    hero_title_1: "Diseño web en Burzaco para que tu negocio convierta visitas en ",
    hero_title_gradient: "consultas",
    hero_subtitle: "En GermyCode creamos páginas web, tiendas online y landing pages para comercios y profesionales de Burzaco, Adrogué y Zona Sur, diseñadas para que tu negocio convierta visitas en consultas directas por WhatsApp con información clara y carga ultra rápida.",
    hero_cta_calc: "⚡ Cotizar mi Web en 3 Pasos",
    hero_cta_compare: "Ver Por Qué Somos Mejores",
    metric_speed_label: "Tiempo de carga promedio",
    metric_owner_label: "Propiedad tuya (Sin cuotas)",
    metric_seo_label: "Base técnica y contenido local",
    metric_local_label: "Atención desde Burzaco",

    // Diferenciales
    diff_tag: "Ingeniería Web de Vanguardia",
    diff_title: "¿Por qué nuestro diseño supera a las agencias tradicionales?",
    diff_subtitle: "Muchas agencias locales te entregan plantillas pesadas de WordPress o sitios estáticos de hace 15 años. Nosotros diseñamos para el usuario de hoy.",
    diff_c1_title: "Rendimiento optimizado y medible",
    diff_c1_desc: "Priorizamos código liviano, carga ultra rápida y diseño móvil para que tu negocio convierta visitas en consultas reales. El rendimiento se mide en el sitio publicado con métricas comprobables.",
    diff_c2_title: "100% Tuya, Cero Rehenes",
    diff_c2_desc: "Te entregamos el control total del dominio y los archivos. Nada de pagar un 'abono mensual obligatorio' solo para que tu página siga online.",
    diff_c3_title: "Dominio en Google Maps Burzaco",
    diff_c3_desc: "Configuración quirúrgica de Schema LocalBusiness para que los clientes de Almirante Brown te encuentren cuando busquen tus servicios en Google.",
    diff_c4_title: "Conversión Inmediata a WhatsApp Contextual",
    diff_c4_desc: "No ponemos un simple logo verde: integramos botones inteligentes que le avisan a tu WhatsApp exactamente qué servicio o producto estaba mirando el cliente.",

    // Servicios
    serv_tag: "Diseño Web Local",
    serv_title: "Páginas web para comercios y profesionales de Burzaco",
    serv_subtitle: "Cada sitio se organiza según lo que necesita resolver el negocio: explicar un servicio, recibir consultas, mostrar productos o vender online.",
    serv_c1_title: "Web para profesionales y oficios",
    serv_c1_desc: "Presentamos servicios, zona de atención, horarios y formas de contacto para que potenciales clientes de Burzaco y Almirante Brown sepan qué ofrecés.",
    serv_c2_title: "Web para comercios locales",
    serv_c2_desc: "Una página para comercios de Burzaco, Adrogué y Zona Sur reúne catálogo, ubicación, horarios, promociones e indicaciones para hacer pedidos por WhatsApp.",
    serv_c3_title: "Landing pages y tiendas online",
    serv_c3_desc: "Creamos landing pages para campañas o servicios puntuales y tiendas online para negocios que necesitan presentar productos y gestionar compras.",

    // Demos
    demos_tag: "Demos por Rubro",
    demos_title: "Mirá cómo se vería tu negocio antes de contratar",
    demos_subtitle: "Las demos no son conceptos abstractos: son maquetas reales adaptadas a un rubro concreto, con tono comercial, diseño premium y CTA directo a WhatsApp.",
    demo_c1_tag: "Demo · Landing Page Vendedora",
    demo_c1_title: "Panadería El Maná",
    demo_c1_desc: "Horarios, ubicación en mapa, especialidades del día con fotos reales y contacto directo por WhatsApp. Pensada para comercios de barrio.",
    demo_c1_cta: "Ver demo Panadería ↗",
    demo_c2_tag: "Demo · Catálogo que consulta",
    demo_c2_title: "Almacén Doña Rosa",
    demo_c2_desc: "Categorías filtrables, fotos reales, precios y lista rápida a WhatsApp. Ideal para comercios con stock variado que quieren vender sin fricción.",
    demo_c2_cta: "Ver demo Almacén ↗",
    demo_c3_tag: "Demo · Tienda E-Commerce",
    demo_c3_title: "Almacén Doña Rosa · Tienda",
    demo_c3_desc: "Carrito móvil, cupón de descuento, checkout paso a paso con Mercado Pago y Modo Admin liviano. E-commerce rápido y autoadministrable.",
    demo_c3_cta: "Ver demo Tienda Online ↗",
    demo_c4_health_tag: "Demo · Sitio Empresa Pro + Turnos",
    demo_c4_health_title: "Centro Integral Salud Sur",
    demo_c4_health_desc: "Sitio de 5 secciones con equipo matriculado (M.N. | M.P.), agendamiento interactivo de citas y galería autogestionada con módulo Foto App.",
    demo_c4_health_cta: "Ver demo Centro Salud ↗",
    demo_c4_tag: "Antes / después",
    demo_c4_title: "Tu negocio hoy",
    demo_c4_desc: "Compará en vivo una web lenta frente al estándar GermyCode y hacé el autodiagnóstico rápido para detectar qué le falta a tu negocio.",
    demo_c4_compare_cta: "Ver comparativa Antes / Después ↗",
    demo_c4_cta: "Pedir diagnóstico",
    demos_note_1: "Son demos conceptuales de diferentes rubros y se publican como referencia de funcionamiento real en ",
    demos_note_2: " para mostrarte el flujo antes de empezar.",

    // Cotizador
    calc_tag: "Transparencia Total",
    calc_title: "Cotizador Interactivo en 3 Pasos",
    calc_subtitle: "Selecciona lo que tu negocio necesita y obtén un presupuesto al instante sin vueltas ni sorpresas.",
    calc_step1: "1. Elige el tipo de sitio base",
    calc_step2: "2. Agrega funciones potentes (Opcionales)",
    calc_p1_title: "Landing Page Vendedora",
    calc_p1_desc: "1 sección fluida, ideal para pauta o servicio puntual.",
    calc_p2_title: "Sitio Empresa Pro",
    calc_p2_desc: "Hasta 5 secciones interactivas + panel autoadministrable.",
    calc_p3_title: "Tienda E-Commerce",
    calc_p3_desc: "Catálogo, carrito, envíos y pagos automáticos.",
    calc_opt_wa: "WhatsApp Inteligente",
    calc_opt_wa_badge: "¡Bonificado $0!",
    calc_opt_seo: "SEO Local Google Maps",
    calc_opt_mp: "Checkout Mercado Pago",
    calc_opt_turns: "Agendamiento de Citas",
    calc_opt_gallery_simple: "Galería Gráfica Simple",
    calc_opt_gallery_simple_desc: "Se modifica por pedido",
    calc_opt_gallery: "Galería Autogestionada (Foto App)",
    calc_opt_gallery_desc: "Con módulo Foto App desde el celular",
    gal_tag: "Trabajos y Avances en Vivo",
    gal_title: "Proyectos reales, actualizados directo desde el celular",
    gal_subtitle: "Mirá sitios entregados, diseños y pruebas recientes. Esta galería funciona con nuestra app de carga móvil: vos también podés publicar fotos y novedades en tu web en segundos, sin pagar abonos mensuales.",
    gal_app_badge: "⚡ Impulsada por GermyCode Foto App",
    gal_empty_home: "Esta sección se actualiza directo desde el celular en menos de 20 segundos. Muy pronto vas a ver aquí proyectos entregados, diseños y pruebas en vivo.",
    gal_powered: "Actualizada desde el celular con GermyCode Foto App · Sin abonos mensuales",
    gal_view_all: "Ver galería completa →",
    gal_search_label: "Buscar en la galería",
    gal_search_ph: "Buscar por proyecto, rubro o descripción...",
    gal_empty_text: "Todavía no hay publicaciones cargadas en la galería. Pronto vas a poder ver trabajos reales y pruebas en vivo aquí.",
    gal_empty_cta: "Cotizar mi sitio web",
    gal_app_note: "¿Querés esta misma galería autogestionable desde el celular en la web de tu negocio?",
    gal_cta_quote: "Agregar al Cotizador",
    gal_back_home: "Volver al Inicio",
    port_tag: "Casos Reales Entregados",
    port_title: "Portfolio de proyectos web en producción",
    port_subtitle: "Sitios reales desarrollados con arquitectura Zero-Dependencies, SEO local y conversión directa a WhatsApp para comercios y profesionales de Burzaco y Zona Sur.",
    port_cta_text: "¿Querés que tu negocio sea el próximo caso de éxito online en Zona Sur?",
    port_view_btn: "Ver portfolio de casos →",
    gal_visit_prefix: "Visitar",
    gal_count_one: "foto",
    gal_count_many: "fotos",
    gal_open_img: "Ver imagen ampliada",
    calc_total_title: "Presupuesto Estimado Final",
    calc_note: "* Incluye hosting de alta velocidad y certificado SSL el primer año.",
    calc_cta_btn: "Enviar Presupuesto a Germán por WhatsApp",
    wa_greeting: "Hola Germán! Estuve usando el cotizador de GermyCode:",
    wa_plan: "📌 Plan Base:",
    wa_extras: "➕ Adicionales:",
    wa_total: "💰 Presupuesto estimado:",
    wa_closing: "¿Podemos coordinar para avanzar con mi página web?",

    // Comparativa
    comp_tag: "Cara a Cara",
    comp_title: "GermyCode vs Agencias Tradicionales de la Zona",
    comp_subtitle: "Analizamos la oferta en Burzaco y Zona Sur para que tomes la decisión más rentable para tu inversión.",
    comp_th_feat: "Característica Clave",
    comp_th_us: "✨ GermyCode",
    comp_th_others: "Agencias Típicas de la Zona",
    comp_r1_feat: "Precio Landing de Conversión",
    comp_r1_us: "$190.000 ARS (Más accesible y veloz)",
    comp_r1_oth: "$200.000 – $240.000 ARS",
    comp_r2_feat: "Precio Web Empresa (5 secciones)",
    comp_r2_us: "$340.000 ARS (Con diseño Bento exclusivo)",
    comp_r2_oth: "$320.000 – $450.000 ARS (Plantilla estándar)",
    comp_r3_feat: "Velocidad Móvil",
    comp_r3_us: "✓ Ultra Rápida (<1 seg)",
    comp_r3_oth: "✕ Lenta (3 a 5 seg por plugins pesados)",
    comp_r4_feat: "Propiedad y Sin Abonos Forzados",
    comp_r4_us: "✓ 100% tuya, sin costos ocultos",
    comp_r4_oth: "Muchas cobran abono mensual forzado",
    comp_r5_feat: "Cotizador & WhatsApp Inteligente",
    comp_r5_us: "✓ Incluido de serie",
    comp_r5_oth: "✕ Solo formulario básico por correo",
    comp_r6_feat: "Atención y Soporte Local",
    comp_r6_us: "✓ En Burzaco, contacto directo y transparente",
    comp_r6_oth: "Soporte por ticket o demoras de varios días",

    // FAQ
    faq_tag: "Preguntas Frecuentes",
    faq_title: "Diseño web y SEO local en Burzaco: respuestas claras",
    faq_subtitle: "Información sobre alcance, servicios y visibilidad en buscadores antes de iniciar un proyecto.",
    faq_q1: "¿Hacen páginas web para negocios de Burzaco y Zona Sur?",
    faq_a1: "Sí. GermyCode trabaja desde Burzaco con comercios, profesionales y prestadores de servicios de Almirante Brown y Zona Sur, con diseño enfocado para que cada negocio convierta visitas en consultas reales por WhatsApp. También se pueden coordinar proyectos a distancia.",
    faq_q2: "¿Qué incluye el SEO local de una página web?",
    faq_a2: "La base incluye estructura clara, títulos y descripciones relevantes, información local consistente y datos estructurados cuando corresponden. La visibilidad también depende de la competencia, el contenido y el perfil de negocio.",
    faq_q3: "¿Pueden crear una tienda online o una landing page?",
    faq_a3: "Sí. Se desarrollan landing pages para presentar un servicio puntual, sitios institucionales para empresas y tiendas online con catálogo y flujo de compra, según el alcance acordado.",
    faq_q4: "¿El sitio y el dominio quedan a nombre del cliente?",
    faq_a4: "El sitio se entrega al cliente con acceso a sus archivos. El dominio y las cuentas de hosting se configuran a nombre del cliente para que mantenga el control absoluto.",
    faq_q5: "¿Cuánto tarda en aparecer mi página en Google?",
    faq_a5: "El tiempo de rastreo e indexación varía según Google. Facilitamos el rastreo con una página accesible, enlaces internos y herramientas como Google Search Console.",

    // Contacto
    contact_tag: "Presencia Local en Burzaco",
    contact_title: "Hablemos de tu proyecto",
    contact_desc: "Estamos en Burzaco, Partido de Almirante Brown. Trabajamos de manera presencial o virtual para todo el Gran Buenos Aires y el país.",
    contact_lbl_dir: "Dirección:",
    contact_lbl_wa: "WhatsApp Directo:",
    contact_lbl_resp: "Responsable y Dirección de Proyectos:",
    contact_linkedin: "Perfil en LinkedIn",
    contact_btn_wa: "Iniciar Conversación por WhatsApp",
    contact_map_title: "Ubicación en Burzaco",
    contact_map_btn: "Abrir en Google Maps ↗",
    contact_qr_desc: "Escaneá para abrir esta web desde tu celular",
    qr_zoom_hint: "🔍 Clic para agrandar",
    qr_modal_title: "Escaneá desde tu Celular",
    qr_modal_desc: "Apuntá con la cámara de tu teléfono para abrir germycode.com.ar al instante.",
    qr_modal_btn: "Cerrar",

    // Bottom App & Footer
    bot_home: "Inicio",
    bot_services: "Planes",
    bot_calc: "Cotizar",
    bot_loc: "Ubicación",
    footer_tagline: "Diseño & Desarrollo Web de Alto Rendimiento",
    footer_linkedin: "LinkedIn",
    footer_rights: "Todos los derechos reservados."
  },

  en: {
    // Nav
    nav_differentials: "Why Us",
    nav_services: "Services",
    nav_demos: "Demos",
    nav_gallery: "Gallery",
    mob_gallery: "Live Gallery",
    nav_portfolio: "Portfolio",
    mob_portfolio: "Delivered Projects",
    nav_calc: "Quote",
    nav_compare: "Comparison",
    nav_faq: "FAQ",
    nav_contact: "Contact",
    nav_whatsapp: "Direct WhatsApp",

    // Mobile Nav
    mob_differentials: "Our Differentials",
    mob_services: "Local Services",
    mob_demos: "Live Demos",
    mob_calc: "Instant Quote",
    mob_compare: "GermyCode vs Agencies",
    mob_faq: "Frequently Asked Questions",
    mob_contact: "Contact & Location",

    // Hero
    hero_badge: "High-Performance Web Design · Burzaco & South Zone",
    hero_title_1: "Web design in Burzaco tailored to convert your visitors into ",
    hero_title_gradient: "inquiries",
    hero_subtitle: "At GermyCode we engineer websites, e-commerce stores, and high-conversion landing pages for businesses and professionals in Burzaco, Adrogué, and Greater Buenos Aires, built to turn visitors into direct WhatsApp inquiries with clear value and lightning-fast speed.",
    hero_cta_calc: "⚡ Instant 3-Step Quote",
    hero_cta_compare: "Why We Stand Out",
    metric_speed_label: "Average page load speed",
    metric_owner_label: "Full client ownership (No recurring fees)",
    metric_seo_label: "Technical base & local schema",
    metric_local_label: "Headquartered in Burzaco",

    // Diferenciales
    diff_tag: "Cutting-Edge Web Engineering",
    diff_title: "Why Our Design Outperforms Traditional Agencies",
    diff_subtitle: "Many local agencies deliver bloated WordPress templates or 15-year-old static sites. We build for today's user.",
    diff_c1_title: "Optimized and Measurable Performance",
    diff_c1_desc: "We prioritize lightweight code, ultra-fast loading, and a seamless mobile experience to turn visitors into real inquiries. Performance is measured live on the published site with verifiable metrics.",
    diff_c2_title: "100% Yours, Zero Lock-in",
    diff_c2_desc: "We hand over total control of your domain and files. No mandatory monthly subscriptions just to keep your page alive online.",
    diff_c3_title: "Google Maps & Local SEO Burzaco",
    diff_c3_desc: "Precision Schema LocalBusiness configuration so clients in Almirante Brown discover you immediately when searching on Google.",
    diff_c4_title: "Direct Conversion via Smart WhatsApp",
    diff_c4_desc: "More than just a green icon: smart buttons notify your WhatsApp with the exact service or product the visitor was viewing.",

    // Servicios
    serv_tag: "Local Web Design",
    serv_title: "Websites for Businesses & Professionals in Burzaco",
    serv_subtitle: "Each site is tailored to solve specific business needs: explain services, capture inquiries, showcase products, or sell online.",
    serv_c1_title: "Web for Professionals & Trades",
    serv_c1_desc: "We showcase services, service area, hours, and direct contact methods so local clients in Burzaco and Almirante Brown know what you offer.",
    serv_c2_title: "Web for Local Merchants",
    serv_c2_desc: "A digital hub for shops in Burzaco, Adrogué and South Zone combining catalog, location, hours, offers, and WhatsApp order prompts.",
    serv_c3_title: "Landing Pages & Online Stores",
    serv_c3_desc: "High-converting landing pages for targeted campaigns and full-featured e-commerce stores for seamless online selling.",

    // Demos
    demos_tag: "Industry Demos",
    demos_title: "See How Your Business Looks Before Hiring",
    demos_subtitle: "Demos are not abstract concepts: they are real interactive mockups tailored to specific industries with premium aesthetics and WhatsApp integration.",
    demo_c1_tag: "Demo · High-Converting Landing",
    demo_c1_title: "El Maná Bakery",
    demo_c1_desc: "Hours, map location, daily specials with real photos, and direct WhatsApp ordering tailored for neighborhood stores.",
    demo_c1_cta: "Bakery Demo ↗",
    demo_c2_tag: "Demo · Inquiring Catalog",
    demo_c2_title: "Doña Rosa Grocery",
    demo_c2_desc: "Filterable categories, real photos, prices, and quick WhatsApp inquiry list. Friction-free sales for varied inventory.",
    demo_c2_cta: "Grocery Demo ↗",
    demo_c3_tag: "Demo · Online Store",
    demo_c3_title: "Doña Rosa Store",
    demo_c3_desc: "Mobile cart, discount coupons, step-by-step Mercado Pago checkout, and lightweight Admin Mode.",
    demo_c3_cta: "Online Store Demo ↗",
    demo_c4_health_tag: "Demo · Business Pro + Bookings",
    demo_c4_health_title: "Salud Sur Medical Center",
    demo_c4_health_desc: "5-section professional site with licensed team profiles, interactive appointment booking, and Foto App self-managed gallery.",
    demo_c4_health_cta: "Health Center Demo ↗",
    demo_c4_tag: "Before / After",
    demo_c4_title: "Your Business Today",
    demo_c4_desc: "Compare a slow generic site against the GermyCode standard live and run a quick self-audit to spot growth opportunities.",
    demo_c4_compare_cta: "View Before / After ↗",
    demo_c4_cta: "Request Free Audit",
    demos_note_1: "These are conceptual demos from different industries published as real operating references on ",
    demos_note_2: " to show you the workflow before getting started.",

    // Cotizador
    calc_tag: "Total Transparency",
    calc_title: "Interactive 3-Step Quote Generator",
    calc_subtitle: "Select what your business requires and get an immediate estimate without hidden costs.",
    calc_step1: "1. Select your base website plan",
    calc_step2: "2. Add powerful optional features",
    calc_p1_title: "High-Converting Landing Page",
    calc_p1_desc: "1 fluid section, ideal for ad campaigns or specific service.",
    calc_p2_title: "Pro Business Website",
    calc_p2_desc: "Up to 5 interactive sections + self-managed admin panel.",
    calc_p3_title: "Full E-Commerce Store",
    calc_p3_desc: "Catalog, shopping cart, shipping, and automated payments.",
    calc_opt_wa: "Smart WhatsApp Integration",
    calc_opt_wa_badge: "Free $0!",
    calc_opt_seo: "Local SEO Google Maps",
    calc_opt_mp: "Mercado Pago Checkout",
    calc_opt_turns: "Online Appointment Booking",
    calc_opt_gallery_simple: "Simple Graphic Gallery",
    calc_opt_gallery_simple_desc: "Updated on request",
    calc_opt_gallery: "Self-Managed Gallery (Foto App)",
    calc_opt_gallery_desc: "With mobile Foto App module",
    gal_tag: "Live Projects & Updates",
    gal_title: "Real projects, updated straight from a phone",
    gal_subtitle: "Browse delivered websites, designs, and recent tests. This gallery runs on our mobile upload app: you can also publish photos and updates to your site in seconds with zero monthly fees.",
    gal_app_badge: "⚡ Powered by GermyCode Foto App",
    gal_empty_home: "This section updates directly from a smartphone in under 20 seconds. Real projects, designs, and live demos will appear here soon.",
    gal_powered: "Updated from mobile with GermyCode Foto App · Zero monthly fees",
    gal_view_all: "View full gallery →",
    gal_search_label: "Search gallery",
    gal_search_ph: "Search by project, category, or description...",
    gal_empty_text: "No gallery posts published yet. Real projects and live tests will appear here soon.",
    gal_empty_cta: "Quote my website",
    gal_app_note: "Want this same mobile self-managed gallery on your business website?",
    gal_cta_quote: "Add to Quote",
    gal_back_home: "Back to Home",
    port_tag: "Delivered Real Cases",
    port_title: "Portfolio of live web projects",
    port_subtitle: "Real websites built with Zero-Dependencies architecture, local SEO, and direct WhatsApp conversion for local businesses and professionals.",
    port_cta_text: "Want your business to be our next online success story?",
    port_view_btn: "View project portfolio →",
    gal_visit_prefix: "Visit",
    gal_count_one: "photo",
    gal_count_many: "photos",
    gal_open_img: "View enlarged image",
    calc_total_title: "Estimated Total Investment",
    calc_note: "* Includes high-speed hosting and SSL certificate for the first year.",
    calc_cta_btn: "Send Quote to Germán via WhatsApp",
    wa_greeting: "Hello Germán! I was using the GermyCode quote calculator:",
    wa_plan: "📌 Base Plan:",
    wa_extras: "➕ Add-ons:",
    wa_total: "💰 Estimated budget:",
    wa_closing: "Can we schedule a call to move forward with my website?",

    // Comparativa
    comp_tag: "Head to Head",
    comp_title: "GermyCode vs Traditional Local Agencies",
    comp_subtitle: "We analyze options in Burzaco and South Zone so you make the highest-return investment for your budget.",
    comp_th_feat: "Key Feature",
    comp_th_us: "✨ GermyCode",
    comp_th_others: "Typical Local Agencies",
    comp_r1_feat: "Landing Page Price",
    comp_r1_us: "$190.000 ARS (Faster & accessible)",
    comp_r1_oth: "$200,000 – $240,000 ARS",
    comp_r2_feat: "Business Site (5 sections)",
    comp_r2_us: "$340.000 ARS (Exclusive Bento Grid)",
    comp_r2_oth: "$320,000 – $450,000 ARS (Generic template)",
    comp_r3_feat: "Mobile Speed",
    comp_r3_us: "✓ Ultra Fast (<1 sec)",
    comp_r3_oth: "✕ Slow (3-5s due to bloated plugins)",
    comp_r4_feat: "Ownership & No Hidden Fees",
    comp_r4_us: "✓ 100% yours, zero hidden fees",
    comp_r4_oth: "Many enforce mandatory monthly fees",
    comp_r5_feat: "Quote Engine & Smart WhatsApp",
    comp_r5_us: "✓ Included as standard",
    comp_r5_oth: "✕ Basic email contact form only",
    comp_r6_feat: "Local Support & Direct Attention",
    comp_r6_us: "✓ Burzaco based, direct transparent contact",
    comp_r6_oth: "Ticket systems with days of delay",

    // FAQ
    faq_tag: "Frequently Asked Questions",
    faq_title: "Web Design & Local SEO in Burzaco: Clear Answers",
    faq_subtitle: "Clear details on scope, services, and search engine visibility before launching your project.",
    faq_q1: "Do you build websites for businesses in Burzaco and South Zone?",
    faq_a1: "Yes. GermyCode operates from Burzaco serving merchants, professionals, and service providers across Almirante Brown and Greater Buenos Aires, as well as remote projects.",
    faq_q2: "What does Local SEO include?",
    faq_a2: "It covers clean semantic architecture, optimized meta tags, consistent NAP data, and schema structured markup to maximize local search signals.",
    faq_q3: "Can you build an online store or a landing page?",
    faq_a3: "Yes. We engineer landing pages for specific campaigns, corporate business portals, and complete e-commerce stores with catalogs and checkouts.",
    faq_q4: "Are the site and domain registered under the client's name?",
    faq_a4: "All files and assets belong to you. Domains and hosting accounts are registered under your name so you retain absolute ownership and control.",
    faq_q5: "How long does it take to appear on Google?",
    faq_a5: "Indexing schedules depend on Google's crawlers. We optimize speed, sitemaps, and integration with Google Search Console to expedite discovery.",

    // Contacto
    contact_tag: "Local Presence in Burzaco",
    contact_title: "Let's Talk About Your Project",
    contact_desc: "We are located in Burzaco, Almirante Brown. We work in person or remotely throughout Greater Buenos Aires and nationwide.",
    contact_lbl_dir: "Address:",
    contact_lbl_wa: "Direct WhatsApp:",
    contact_lbl_resp: "Project Director:",
    contact_linkedin: "LinkedIn Profile",
    contact_btn_wa: "Start Conversation on WhatsApp",
    contact_map_title: "Burzaco Location",
    contact_map_btn: "Open in Google Maps ↗",
    contact_qr_desc: "Scan to open this site on your mobile phone",
    qr_zoom_hint: "🔍 Click to enlarge",
    qr_modal_title: "Scan from your Phone",
    qr_modal_desc: "Point your phone's camera to instantly open germycode.com.ar.",
    qr_modal_btn: "Close",

    // Bottom App & Footer
    bot_home: "Home",
    bot_services: "Plans",
    bot_calc: "Quote",
    bot_loc: "Location",
    footer_tagline: "High-Performance Web Design & Engineering",
    footer_linkedin: "LinkedIn",
    footer_rights: "All rights reserved."
  },

  zh: {
    // Nav
    nav_differentials: "核心优势",
    nav_services: "专业服务",
    nav_demos: "精选案例",
    nav_gallery: "作品图库",
    mob_gallery: "实时作品图库",
    nav_portfolio: "项目案例",
    mob_portfolio: "已交付案例",
    nav_calc: "在线测算",
    nav_compare: "同行对比",
    nav_faq: "常见疑问",
    nav_contact: "联系我们",
    nav_whatsapp: "WhatsApp直连",

    // Mobile Nav
    mob_differentials: "核心优势",
    mob_services: "本地服务",
    mob_demos: "在线案例",
    mob_calc: "在线测算",
    mob_compare: "传统机构对比",
    mob_faq: "常见解答",
    mob_contact: "联络与地址",

    // Hero
    hero_badge: "商业高转化网站设计 · 布尔萨科与南部地区",
    hero_title_1: "在布尔萨科打造专业网站，将每位访客高效转化为",
    hero_title_gradient: "商机与咨询",
    hero_subtitle: "在 GermyCode，我们为布尔萨科及周边商户定制高转化落地页与独立网店，将网页访客高效转化为 WhatsApp 即时咨询。",
    hero_cta_calc: "⚡ 3步快速测算报价",
    hero_cta_compare: "查看我们的独特优势",
    metric_speed_label: "平均网页加载耗时",
    metric_owner_label: "归您所有（无隐性月租）",
    metric_seo_label: "本地化结构与谷歌地图优化",
    metric_local_label: "立足布尔萨科 本地直面服务",

    // Diferenciales
    diff_tag: "前沿网页工程技术",
    diff_title: "为什么我们的设计超越传统建站公司？",
    diff_subtitle: "许多传统机构交付臃肿卡顿的 WordPress 模板或十年前的过时页面。我们为当今快节奏用户量身定制。",
    diff_c1_title: "极致性能与可衡量指标",
    diff_c1_desc: "坚持轻量原生代码与秒速加载，助您将更多访问流量转化为真实商业咨询。",
    diff_c2_title: "100% 产权归您，拒绝绑架",
    diff_c2_desc: "交付域名与代码文件的全部控制权，杜绝强制按月收费绑架客户。",
    diff_c3_title: "布尔萨科谷歌地图与本地SEO",
    diff_c3_desc: "深度配置本地商家结构化数据，让本地潜在客户在谷歌搜索中第一时间找到您。",
    diff_c4_title: "智能 WhatsApp 即时商机转化",
    diff_c4_desc: "不仅是一个绿色图标：智能按钮将访客当前浏览的具体项目精准预填至对话框。",

    // Servicios
    serv_tag: "本地网站定制",
    serv_title: "为布尔萨科商户与专业人士打造专属网站",
    serv_subtitle: "针对实际商业目标量身定制：展示服务、获取客资、陈列商品或直接在线销售。",
    serv_c1_title: "专业人士与技术服务类网站",
    serv_c1_desc: "清晰呈现业务范围、服务时段与即时联络通道，让本地客户清晰了解您的专长。",
    serv_c2_title: "实体商户与门店展示网站",
    serv_c2_desc: "整合产品画册、门店导航、营业时间与一键 WhatsApp 订购通道。",
    serv_c3_title: "高转化落地页与在线商城",
    serv_c3_desc: "打造适合广告投放的高转化单页，或支持购物车与在线结算的全功能独立商城。",

    // Demos
    demos_tag: "行业精选案例",
    demos_title: "合作前即可直观预览您的专属设计",
    demos_subtitle: "绝非虚无概念图：真实运行的交互式案例，具备商业转化逻辑与 WhatsApp 直达通道。",
    demo_c1_tag: "案例 · 高转化单页网站",
    demo_c1_title: "El Maná 烘焙面包坊",
    demo_c1_desc: "营业时间、地图导航、真实高清实拍与一键预订，专为本地街区实体店打造。",
    demo_c1_cta: "查看烘焙店案例 ↗",
    demo_c2_tag: "案例 · 咨询型商品画册",
    demo_c2_title: "Doña Rosa 综合超市",
    demo_c2_desc: "按类别筛选高清图片与价格，一键生成 WhatsApp 询价清单，省去琐碎沟通。",
    demo_c2_cta: "查看商超案例 ↗",
    demo_c3_tag: "案例 · 在线独立商城",
    demo_c3_title: "Doña Rosa 线上商城",
    demo_c3_desc: "购物车、优惠券、Mercado Pago 结账步骤与轻量管理后台，专为手机端优化。",
    demo_c3_cta: "查看商城案例 ↗",
    demo_c4_health_tag: "案例 · 企业专业版 + 在线预约",
    demo_c4_health_title: "Salud Sur 综合诊所",
    demo_c4_health_desc: "5 大板块专业网站，含执业医师档案、互动式在线预约系统及 Foto App 手机自助图库。",
    demo_c4_health_cta: "查看诊所案例 ↗",
    demo_c4_tag: "改造前后对比",
    demo_c4_title: "您当前的业务诊断",
    demo_c4_desc: "实时对比传统慢速网站与 GermyCode 高速标准，并通过互动自测找出转化瓶颈。",
    demo_c4_compare_cta: "查看前后对比 ↗",
    demo_c4_cta: "获取免费诊断",
    demos_note_1: "这些是不同行业的概念演示，作为实际操作参考发布在 ",
    demos_note_2: " 上，以便在开始前向您展示具体流程。",

    // Cotizador
    calc_tag: "价格透明 公开无套路",
    calc_title: "交互式3步费用测算器",
    calc_subtitle: "勾选您业务所需的功能，即刻计算准确预算，无需来回扯皮或担心隐藏附加费。",
    calc_step1: "第 1 步：选择基础网站类型",
    calc_step2: "第 2 步：添加实用拓展功能（可选）",
    calc_p1_title: "高转化单页落地页",
    calc_p1_desc: "1个流畅滚动板块，极适合广告投放或专项业务展示。",
    calc_p2_title: "企业专业版官网",
    calc_p2_desc: "多达5个交互板块 + 便捷自主后台管理面板。",
    calc_p3_title: "全功能电商独立站",
    calc_p3_desc: "商品目录、购物车、物流运费与全自动收款对接。",
    calc_opt_wa: "智能 WhatsApp 场景化直连",
    calc_opt_wa_badge: "免费赠送 $0！",
    calc_opt_seo: "本地 SEO 与 Google 地图优化",
    calc_opt_mp: "Mercado Pago 线上支付对接",
    calc_opt_turns: "在线预约与排期系统",
    calc_opt_gallery_simple: "基础图文展示图库",
    calc_opt_gallery_simple_desc: "按需代为修改更新",
    calc_opt_gallery: "自主管理图库（Foto App）",
    calc_opt_gallery_desc: "配备手机端 Foto App 模块",
    gal_tag: "实时项目与动态",
    gal_title: "真实项目案例，直接通过手机实时更新",
    gal_subtitle: "查看已交付的网站、视觉设计与最新测试。本图库由我们的手机上传应用驱动：您也可以在几秒内通过手机自主发布照片与动态，无需任何月费。",
    gal_app_badge: "⚡ 由 GermyCode Foto App 驱动",
    gal_empty_home: "本栏目支持通过手机在 20 秒内直接更新，很快将展示已交付项目与实时演示。",
    gal_powered: "由 GermyCode Foto App 手机实时更新 · 零月费",
    gal_view_all: "查看完整图库 →",
    gal_search_label: "搜索图库",
    gal_search_ph: "按项目名称、行业或描述搜索...",
    gal_empty_text: "图库中暂未发布照片，真实案例与实时测试即将上线。",
    gal_empty_cta: "立即估算建站报价",
    gal_app_note: "想在您的企业网站中也集成这套手机自主更新图库吗？",
    gal_cta_quote: "添加到报价器",
    gal_back_home: "返回首页",
    port_tag: "真实已交付项目",
    port_title: "线上真实网站案例集",
    port_subtitle: "采用零外部依赖架构、本地 SEO 与 WhatsApp 直接转化方案打造的真实商业网站。",
    port_cta_text: "想让您的业务成为下一个线上成功案例吗？",
    port_view_btn: "查看项目案例集 →",
    gal_visit_prefix: "访问",
    gal_count_one: "张照片",
    gal_count_many: "张照片",
    gal_open_img: "查看大图",
    calc_total_title: "预估最终总投资",
    calc_note: "* 包含首年极速云托管与安全 SSL 证书。",
    calc_cta_btn: "将测算方案发送给 Germán (WhatsApp)",
    wa_greeting: "您好 Germán！我正在使用 GermyCode 网站费用测算器：",
    wa_plan: "📌 基础方案:",
    wa_extras: "➕ 增值功能:",
    wa_total: "💰 预估总额:",
    wa_closing: "能否沟通一下具体的合作推进细节？",

    // Comparativa
    comp_tag: "直观对比",
    comp_title: "GermyCode 与传统建站公司的全方位对比",
    comp_subtitle: "深度分析本地服务差异，助您做出投资回报率最高的明智抉择。",
    comp_th_feat: "核心维度",
    comp_th_us: "✨ GermyCode",
    comp_th_others: "周边普通传统建站",
    comp_r1_feat: "转化单页价格",
    comp_r1_us: "$190.000 ARS (更具性价比且极速)",
    comp_r1_oth: "$200.000 – $240.000 ARS",
    comp_r2_feat: "多页面企业官网 (5板块)",
    comp_r2_us: "$340.000 ARS (独家现代化 Bento 布局)",
    comp_r2_oth: "$320.000 – $450.000 ARS (老旧通用模板)",
    comp_r3_feat: "手机端加载速度",
    comp_r3_us: "✓ 极速首屏 (<1 秒)",
    comp_r3_oth: "✕ 缓慢 (因插件冗余需3至5秒)",
    comp_r4_feat: "所有权与无捆绑月租",
    comp_r4_us: "✓ 100% 客户全权所有，无隐藏消费",
    comp_r4_oth: "许多强制绑定高额维护月租",
    comp_r5_feat: "费用测算与智能 WhatsApp 直连",
    comp_r5_us: "✓ 原厂标准标配内置",
    comp_r5_oth: "✕ 仅提供传统迟缓的邮件表单",
    comp_r6_feat: "本地对接与售后保障",
    comp_r6_us: "✓ 立足布尔萨科，一对一高效直接沟通",
    comp_r6_oth: "工单流转慢，往往数日得不到答复",

    // FAQ
    faq_tag: "常见解答",
    faq_title: "布尔萨科网页设计与本地SEO常见问题解答",
    faq_subtitle: "合作启动前，关于开发周期、服务范畴及搜索引擎收录的透明解答。",
    faq_q1: "你们为布尔萨科和南部地区的商家建站吗？",
    faq_a1: "是的。GermyCode 根植于布尔萨科，服务于本地及大布宜诺斯艾利斯各行业的商户与从业者，同时也支持全远程协作开发。",
    faq_q2: "网站自带的本地SEO包含哪些内容？",
    faq_a2: "包含语义化结构、页面元标签优化、精准地址电话标定与 Schema 本地商家微数据，助力提升谷歌排名基础。",
    faq_q3: "可以开发在线商城或独立落地页吗？",
    faq_a3: "完全可以。我们根据您的具体业务诉求定制单页推广落地页、企业形象官网或具备完整结算流程的在线独立商城。",
    faq_q4: "网站与域名归属客户所有吗？",
    faq_a4: "代码与文件完整移交，域名与服务器均以您的名义开设，您享有百分之百的独立自主控制权。",
    faq_q5: "新网站需要多久才能被谷歌收录？",
    faq_a5: "抓取与收录时间取决于谷歌算法，我们提供标准化站点地图、极速性能与 Search Console 登记以加速收录。",

    // Contacto
    contact_tag: "布尔萨科本地实体工作室",
    contact_title: "即刻交流您的项目构想",
    contact_desc: "我们位于布尔萨科（阿尔米兰特布朗区），支持面对面沟通或全程在线协同服务。",
    contact_lbl_dir: "办公地址：",
    contact_lbl_wa: "官方 WhatsApp：",
    contact_lbl_resp: "项目总监负责人：",
    contact_linkedin: "LinkedIn 领英主页",
    contact_btn_wa: "在 WhatsApp 发起即时咨询",
    contact_map_title: "布尔萨科地图定位",
    contact_map_btn: "在谷歌地图中打开 ↗",
    contact_qr_desc: "扫码即可在手机上浏览此网站",
    qr_zoom_hint: "🔍 点击放大二维码",
    qr_modal_title: "手机扫码即刻访问",
    qr_modal_desc: "使用手机相机扫描二维码，即刻在手机端浏览 germycode.com.ar。",
    qr_modal_btn: "关闭",

    // Bottom App & Footer
    bot_home: "首页",
    bot_services: "方案",
    bot_calc: "测算",
    bot_loc: "地址",
    footer_tagline: "高性能网页设计与开发",
    footer_linkedin: "LinkedIn",
    footer_rights: "版权所有。"
  }
};

let currentLang = 'es';
let refreshLiveGallery = null;

// Función para cambiar idioma en la UI y sincronizar diccionarios (100% Nativo Zero-CDN)
function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;
  currentLang = lang;
  try {
    localStorage.setItem('germycode_lang', lang);
  } catch (e) {}

  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;

  // 1. Actualizar textos con atributo data-i18n en todo el DOM
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
      el.textContent = TRANSLATIONS[lang][key];
    }
  });
  document.querySelectorAll('[data-i18n-es]').forEach(el => {
    const translated = el.getAttribute(`data-i18n-${lang}`) || el.getAttribute('data-i18n-es');
    if (translated !== null) {
      el.textContent = translated;
    }
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
      el.setAttribute('placeholder', TRANSLATIONS[lang][key]);
    }
  });

  // 2. Actualizar bandera e indicador del botón en el navbar
  const currentFlagBox = document.getElementById('currentFlagBox');
  if (currentFlagBox && FLAGS[lang]) {
    currentFlagBox.innerHTML = FLAGS[lang];
  }

  const currentLangLabel = document.getElementById('currentLangLabel');
  if (currentLangLabel) {
    currentLangLabel.textContent = lang === 'es' ? 'ES' : lang === 'en' ? 'EN' : '中文';
  }

  // 3. Marcar opción activa en el dropdown
  document.querySelectorAll('.lang-item').forEach(btn => {
    const isActive = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('active', isActive);
  });

  // 4. Re-calcular presupuesto con textos traducidos
  updateQuoteTotal();

  // 5. Actualizar enlaces de demos y proyectos externos con pasarela de traducción
  updateDemoLinks(lang);

  // 6. Re-renderizar galería en vivo en el idioma seleccionado
  if (typeof refreshLiveGallery === 'function') {
    refreshLiveGallery();
  }
}

// Resolver URL traducida según el idioma activo (Google Translate para demos/sitios externos, ?lang= para GermyCode)
function resolveTranslatedUrl(rawUrl, lang) {
  if (!rawUrl) return rawUrl;
  const isLocalFile = window.location.protocol === 'file:';
  if (lang === 'es' || isLocalFile) return rawUrl;
  try {
    const abs = new URL(rawUrl, window.location.href);
    const isGermyHome = /(^|\.)germycode\.com\.ar$/i.test(abs.hostname) && !abs.pathname.startsWith('/demos/');
    if (isGermyHome) {
      abs.searchParams.set('lang', lang);
      return abs.href;
    }
    const targetCode = lang === 'zh' ? 'zh-CN' : lang;
    const sep = abs.href.includes('?') ? '&' : '?';
    const targetWithLang = `${abs.href}${sep}lang=${targetCode}`;
    return `https://translate.google.com/translate?sl=es&tl=${targetCode}&u=${encodeURIComponent(targetWithLang)}`;
  } catch (e) {
    return rawUrl;
  }
}

// Actualizar enlaces de demos y portfolio para que abran traducidos según el idioma activo
function updateDemoLinks(lang) {
  document.querySelectorAll('a[data-original-href]').forEach(a => {
    const rawUrl = a.getAttribute('data-original-href');
    if (!rawUrl) return;
    a.href = resolveTranslatedUrl(rawUrl, lang);
  });
}

// Selector de Idioma Dropdown Toggle
function initLanguageSelector() {
  const langBtn = document.getElementById('langBtn');
  const langDropdown = document.getElementById('langDropdown');

  if (langBtn && langDropdown) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      langDropdown.classList.toggle('show');
    });

    document.querySelectorAll('.lang-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const selectedLang = btn.getAttribute('data-lang');
        setLanguage(selectedLang);
        langDropdown.classList.remove('show');
      });
    });

    document.addEventListener('click', (e) => {
      if (!langBtn.contains(e.target) && !langDropdown.contains(e.target)) {
        langDropdown.classList.remove('show');
      }
    });
  }

  // Cargar idioma desde URL (?lang=en|zh|es) o guardado explícitamente por el usuario (default 'es' para SEO/crawlers)
  let initialLang = 'es';
  try {
    const params = new URLSearchParams(window.location.search);
    const rawParam = (params.get('lang') || '').trim().toLowerCase();
    const urlLang = rawParam.startsWith('zh') ? 'zh' : rawParam.startsWith('en') ? 'en' : rawParam.startsWith('es') ? 'es' : '';
    if (urlLang && TRANSLATIONS[urlLang]) {
      initialLang = urlLang;
    } else {
      const saved = localStorage.getItem('germycode_lang');
      if (saved && TRANSLATIONS[saved]) initialLang = saved;
    }
  } catch (e) {}

  setLanguage(initialLang);
}

// Menú Móvil Hamburguesa
function initMobileMenu() {
  const toggleBtn = document.getElementById('menuToggleBtn');
  const mobileMenu = document.getElementById('mobileNavMenu');

  if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('show');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('show');
      });
    });
  }
}

// Cotizador Interactivo en 3 Pasos
let selectedBasePlan = {
  key: "calc_p1_title",
  name: "Landing Page Vendedora",
  price: 190000
};

function updateQuoteTotal() {
  const totalDisplay = document.getElementById('totalDisplay');
  const btnSendWhatsapp = document.getElementById('btnSendWhatsapp');
  if (!totalDisplay || !btnSendWhatsapp) return;

  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.es;

  let total = selectedBasePlan.price;
  let selectedExtras = [];

  document.querySelectorAll('.extra-check').forEach(check => {
    if (check.checked) {
      const price = parseInt(check.getAttribute('data-price') || '0');
      total += price;
      if (price > 0) {
        const key = check.getAttribute('data-name-key');
        const extraName = (key && t[key]) ? t[key] : check.getAttribute('data-name');
        selectedExtras.push(extraName);
      }
    }
  });

  totalDisplay.innerHTML = "$" + total.toLocaleString('es-AR') + " <span>ARS</span>";

  const planName = (selectedBasePlan.key && t[selectedBasePlan.key]) ? t[selectedBasePlan.key] : selectedBasePlan.name;

  let msg = `${t.wa_greeting}\n`;
  msg += `${t.wa_plan} ${planName} ($${selectedBasePlan.price.toLocaleString('es-AR')} ARS)\n`;
  if (selectedExtras.length > 0) {
    msg += `${t.wa_extras}\n- ` + selectedExtras.join('\n- ') + `\n`;
  }
  msg += `${t.wa_total} $${total.toLocaleString('es-AR')} ARS.\n`;
  msg += t.wa_closing;

  btnSendWhatsapp.href = `https://wa.me/5491161079845?text=${encodeURIComponent(msg)}`;
}

function initCalculator() {
  const baseCards = document.querySelectorAll('.plan-card');
  baseCards.forEach(card => {
    card.addEventListener('click', () => {
      baseCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedBasePlan = {
        key: card.getAttribute('data-name-key'),
        name: card.getAttribute('data-name'),
        price: parseInt(card.getAttribute('data-price'))
      };
      updateQuoteTotal();
    });
  });

  document.querySelectorAll('.extra-check').forEach(check => {
    check.addEventListener('change', () => {
      const group = check.getAttribute('data-exclusive-group');
      if (group && check.checked) {
        document.querySelectorAll(`.extra-check[data-exclusive-group="${group}"]`).forEach(other => {
          if (other !== check) other.checked = false;
        });
      }
      updateQuoteTotal();
    });
  });

  updateQuoteTotal();
}

// Acordeón de Preguntas Frecuentes
function initFaq() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    }
  });
}

// Navegación Inferior Móvil Scroll Spy
function initScrollSpy() {
  const navItems = document.querySelectorAll('.bottom-nav-item');
  if (navItems.length === 0) return;

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 200;
    const servicios = document.getElementById('servicios-locales');
    const cotizador = document.getElementById('cotizador');
    const contacto = document.getElementById('contacto');

    let current = 'home';
    if (contacto && scrollPos >= contacto.offsetTop) current = 'contacto';
    else if (cotizador && scrollPos >= cotizador.offsetTop) current = 'cotizador';
    else if (servicios && scrollPos >= servicios.offsetTop) current = 'servicios';

    navItems.forEach(item => {
      item.classList.toggle('active', item.getAttribute('data-section') === current);
    });
  }, { passive: true });
}

// Modal Lightbox QR (Agrandar al hacer clic)
function initQrModal() {
  const trigger = document.getElementById('qrTrigger');
  const modal = document.getElementById('qrModal');
  const backdrop = document.getElementById('qrModalBackdrop');
  const closeBtn = document.getElementById('qrModalClose');
  const btnClose = document.getElementById('qrModalBtnClose');

  if (!trigger || !modal) return;

  function openModal() {
    modal.style.display = 'flex';
    requestAnimationFrame(() => {
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
    });
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }, 250);
  }

  trigger.addEventListener('click', openModal);
  trigger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal();
    }
  });

  if (backdrop) backdrop.addEventListener('click', closeModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (btnClose) btnClose.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

// Galería en Vivo (lee galeria/galeria.json generada por GermyCode Foto App)
function initLiveGallery() {
  const grid = document.getElementById('liveGalleryGrid');
  if (!grid) return;

  const emptyEl = document.getElementById('liveGalleryEmpty');
  const searchInput = document.getElementById('gallerySearchInput');
  const countPill = document.getElementById('galleryCountPill');
  const lb = document.getElementById('galleryLightbox');
  const lbBackdrop = document.getElementById('galleryLbBackdrop');
  const lbClose = document.getElementById('galleryLbClose');
  const lbImg = document.getElementById('galleryLbImg');
  const lbTitle = document.getElementById('galleryLbTitle');
  const lbDesc = document.getElementById('galleryLbDesc');
  const lbLink = document.getElementById('galleryLbLink');

  const source = grid.getAttribute('data-source') || './galeria/galeria.json';
  const base = grid.getAttribute('data-base') || './';
  const limit = parseInt(grid.getAttribute('data-limit') || '0', 10);

  let allItems = [];
  let activeLightboxItem = null;

  function escapeHtml(text) {
    const d = document.createElement('div');
    d.textContent = text || '';
    return d.innerHTML;
  }

  function resolveImgUrl(imgPath) {
    if (!imgPath) return '';
    if (/^https?:\/\//i.test(imgPath) || imgPath.startsWith('/')) return imgPath;
    return base + imgPath.replace(/^\.?\//, '');
  }

  function getLocalizedItem(item, lang) {
    const tr = (item && item.i18n && lang !== 'es' && item.i18n[lang]) ? item.i18n[lang] : null;
    return {
      title: (tr && tr.title) ? tr.title : (item && item.title) || '',
      description: (tr && tr.description) ? tr.description : (item && item.description) || ''
    };
  }

  function updateLightboxContent(item) {
    if (!lb || !lbImg || !item) return;
    const loc = getLocalizedItem(item, currentLang);
    lbImg.src = resolveImgUrl(item.image);
    lbImg.alt = loc.title || 'Proyecto GermyCode';
    if (lbTitle) lbTitle.textContent = loc.title;
    if (lbDesc) lbDesc.textContent = loc.description;
    if (lbLink) {
      const cleanUrl = (item.url || '').trim();
      if (/^https?:\/\//i.test(cleanUrl)) {
        const prefix = (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang].gal_visit_prefix) || 'Visitar';
        lbLink.href = resolveTranslatedUrl(cleanUrl, currentLang);
        lbLink.textContent = `${prefix} ${loc.title || 'sitio web'} ↗`;
        lbLink.hidden = false;
      } else {
        lbLink.removeAttribute('href');
        lbLink.hidden = true;
      }
    }
  }

  function openLightbox(item) {
    if (!lb || !lbImg) return;
    activeLightboxItem = item;
    updateLightboxContent(item);
    lb.style.display = 'flex';
    requestAnimationFrame(() => {
      lb.classList.add('active');
      lb.setAttribute('aria-hidden', 'false');
    });
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lb) return;
    activeLightboxItem = null;
    lb.classList.remove('active');
    lb.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      lb.style.display = 'none';
      document.body.style.overflow = '';
    }, 250);
  }

  if (lbBackdrop) lbBackdrop.addEventListener('click', closeLightbox);
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lb && lb.classList.contains('active')) {
      closeLightbox();
    }
  });

  function render() {
    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
    const term = searchInput ? searchInput.value.trim().toLowerCase() : '';
    let filtered = allItems;
    if (term) {
      filtered = allItems.filter((p) => {
        const loc = getLocalizedItem(p, currentLang);
        return (
          loc.title.toLowerCase().includes(term) ||
          loc.description.toLowerCase().includes(term) ||
          (p.title || '').toLowerCase().includes(term) ||
          (p.description || '').toLowerCase().includes(term)
        );
      });
    }
    const visible = limit > 0 ? filtered.slice(0, limit) : filtered;

    if (countPill) {
      const unit = visible.length === 1 ? (t.gal_count_one || 'foto') : (t.gal_count_many || 'fotos');
      countPill.textContent = allItems.length > 0 ? `${visible.length} ${unit}` : '';
    }

    if (visible.length === 0) {
      grid.innerHTML = '';
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;
    const openLabel = t.gal_open_img || 'Ver imagen ampliada';
    grid.innerHTML = visible.map((item, idx) => {
      const loc = getLocalizedItem(item, currentLang);
      return `
      <article class="live-gallery-card" tabindex="0" role="button" data-gal-idx="${idx}" aria-label="${escapeHtml(loc.title || openLabel)}">
        <img class="live-gallery-thumb" src="${escapeHtml(resolveImgUrl(item.image))}" alt="${escapeHtml(loc.title || 'Proyecto GermyCode')}" loading="lazy" decoding="async">
        ${(loc.title || loc.description) ? `
          <div class="live-gallery-body">
            ${loc.title ? `<h3>${escapeHtml(loc.title)}</h3>` : ''}
            ${loc.description ? `<p>${escapeHtml(loc.description)}</p>` : ''}
          </div>
        ` : ''}
      </article>
    `;
    }).join('');

    grid.querySelectorAll('.live-gallery-card').forEach((card) => {
      const idx = parseInt(card.getAttribute('data-gal-idx'), 10);
      const item = visible[idx];
      if (!item) return;
      card.addEventListener('click', () => openLightbox(item));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(item);
        }
      });
    });
  }

  refreshLiveGallery = () => {
    render();
    if (activeLightboxItem && lb && lb.classList.contains('active')) {
      updateLightboxContent(activeLightboxItem);
    }
  };

  if (searchInput) {
    searchInput.addEventListener('input', render);
  }

  fetch(source, { cache: 'no-store' })
    .then((res) => (res.ok ? res.json() : []))
    .then((data) => {
      allItems = Array.isArray(data) ? data.filter((p) => p.visible !== false) : [];
      render();
    })
    .catch(() => {
      allItems = [];
      render();
    });
}

// Inicialización General al cargar DOM
document.addEventListener('DOMContentLoaded', () => {
  initLanguageSelector();
  initMobileMenu();
  initCalculator();
  initFaq();
  initScrollSpy();
  initQrModal();
  initLiveGallery();

  // Registro y actualización automática del Service Worker PWA
  if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
    navigator.serviceWorker.register('/sw.js').then((registration) => {
      // Forzar verificación de nueva versión en cada inicio de la app
      registration.update();
    }).catch(() => {});

    // Recargar automáticamente cuando el nuevo Service Worker toma el control
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!refreshing) {
        refreshing = true;
        window.location.reload();
      }
    });
  }
});
