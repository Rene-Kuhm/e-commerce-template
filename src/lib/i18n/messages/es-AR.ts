/**
 * Spanish (es-AR) message catalog.
 * Keys are dot-separated namespaces. Keep them stable; they are part of the
 * public contract for translators.
 */

const esAR = {
  common: {
    siteName: "Tienda",
    loading: "Cargando…",
    error: "Algo salio mal",
    retry: "Reintentar",
    back: "Volver",
    close: "Cerrar",
    open: "Abrir",
    search: "Buscar",
    cart: "Carrito",
    account: "Mi cuenta",
    signIn: "Iniciar sesion",
    signOut: "Cerrar sesion",
    viewAll: "Ver todo",
    currency: "Moneda",
    language: "Idioma",
    skipToContent: "Saltar al contenido",
  },
  nav: {
    home: "Inicio",
    products: "Productos",
    categories: "Categorias",
    about: "Nosotros",
    contact: "Contacto",
    faq: "Preguntas frecuentes",
    shippingReturns: "Envios y devoluciones",
    privacy: "Privacidad",
    terms: "Terminos",
    apparel: "Indumentaria",
    accessories: "Accesorios",
    homeCategory: "Hogar",
    beauty: "Belleza",
  },
  home: {
    eyebrow: "Coleccion 2026",
    title: "Disenado para durar, hecho para sentirse bien",
    subtitle:
      "Piezas en algodon organico, lino y materiales reciclados. Hecho en Argentina y la region.",
    shopNow: "Comprar ahora",
    featuredTitle: "Destacados",
    featuredSubtitle: "Lo que mas mira nuestra comunidad esta semana.",
    sustainabilityTitle: "Hecho con conciencia",
    sustainabilityBody:
      "Cada producto viene con su huella de carbono y la historia de quien lo hizo.",
    editorialTitle: "Detras de la marca",
    editorialBody:
      "Conocemos a cada persona en la cadena. Por eso podemos contar quien hilaron la tela, quien cosio la prenda y de donde vienen los materiales.",
  },
  plp: {
    title: "Productos",
    filters: "Filtros",
    sort: "Ordenar",
    sortRelevance: "Relevancia",
    sortPriceAsc: "Menor precio",
    sortPriceDesc: "Mayor precio",
    sortNewest: "Mas nuevo",
    priceRange: "Precio",
    inStockOnly: "Solo en stock",
    clear: "Limpiar",
    resultsCount: "{count} resultados",
    noResults: "No encontramos productos con esos filtros.",
  },
  pdp: {
    addToCart: "Agregar al carrito",
    buyNow: "Comprar ahora",
    outOfStock: "Sin stock",
    variants: "Variantes",
    quantity: "Cantidad",
    sustainability: "Huella y materiales",
    co2eLabel: "CO2e por unidad",
    materialsLabel: "Materiales",
    originLabel: "Origen",
    scoreLabel: "Puntaje de sustentabilidad",
    relatedTitle: "Tambien te puede interesar",
    shippingCalc: "Calcular envio",
    shippingCalcPlaceholder: "Tu codigo postal",
    shippingCalcButton: "Calcular",
  },
  cart: {
    title: "Tu carrito",
    empty: "Tu carrito esta vacio.",
    emptyCta: "Explorar productos",
    subtotal: "Subtotal",
    shipping: "Envio",
    tax: "IVA",
    total: "Total",
    checkout: "Ir a checkout",
    remove: "Quitar",
    quantity: "Cantidad",
    freeShippingNote: "Envio gratis a partir de $50.000",
    freeShippingProgress: "Te faltan {amount} para envio gratis",
  },
  checkout: {
    title: "Checkout",
    step1: "Datos",
    step2: "Envio",
    step3: "Pago",
    step4: "Confirmacion",
    next: "Continuar",
    back: "Atras",
    placeOrder: "Confirmar pedido",
    guest: "Comprar sin registrarme",
    signInPrompt: "Ya tenes cuenta?",
    shippingAddress: "Direccion de envio",
    billingAddress: "Direccion de facturacion",
    sameAsShipping: "Igual a la de envio",
    paymentMethod: "Metodo de pago",
    card: "Tarjeta",
    mercadopago: "Mercado Pago",
    orderSummary: "Resumen del pedido",
  },
  confirmation: {
    title: "Listo, tu pedido esta en marcha",
    subtitle:
      "Te enviamos un email con el detalle. Si no lo ves, revisa spam o contactanos.",
    orderNumber: "Numero de pedido",
    continueShopping: "Seguir comprando",
    viewOrders: "Ver mis pedidos",
  },
  search: {
    title: "Busqueda",
    placeholder: "Buscar productos…",
    noResults: "Sin resultados para {query}.",
    recentSearches: "Busquedas recientes",
    suggestions: "Sugerencias",
  },
  account: {
    title: "Mi cuenta",
    hello: "Hola, {name}",
    orders: "Mis pedidos",
    addresses: "Direcciones",
    orderStatusPending: "Pendiente",
    orderStatusPaid: "Pagado",
    orderStatusShipped: "Enviado",
    orderStatusDelivered: "Entregado",
    orderStatusCancelled: "Cancelado",
    noOrders: "Todavia no hiciste pedidos.",
  },
  errors: {
    notFound: "Pagina no encontrada",
    notFoundBody: "La pagina que buscas no existe o se movio.",
    serverError: "Error del servidor",
    serverErrorBody: "Tuvimos un problema. Intenta de nuevo en unos minutos.",
  },
  forms: {
    email: "Email",
    name: "Nombre",
    phone: "Telefono",
    street: "Calle y numero",
    city: "Ciudad",
    state: "Provincia",
    postalCode: "Codigo postal",
    country: "Pais",
    submit: "Enviar",
    required: "Este campo es obligatorio",
    invalidEmail: "Email invalido",
  },
  currency: {
    ARS: "Peso argentino",
    USD: "Dolar estadounidense",
  },
  footer: {
    rights: "Todos los derechos reservados",
    newsletterTitle: "Recibir novedades",
    newsletterBody: "Una vez por semana. Sin spam, sin letra chica.",
    newsletterPlaceholder: "Tu email",
    newsletterCta: "Suscribirme",
  },
  ai: {
    title: "Asistente",
    placeholder: "Preguntame lo que quieras…",
    send: "Enviar",
    intro: "Hola! Soy tu asistente. Puedo ayudarte a buscar productos, comparar opciones o resolver dudas.",
    sourcesLabel: "Fuentes",
    blockedResponse: "No tengo suficiente informacion para responder con confianza. Probemos con otra pregunta?",
  },
} as const;

export default esAR;
export type MessageCatalog = typeof esAR;

/**
 * Structural type: same nested shape as `esAR` but with `string` values.
 * Use this when typing sibling catalogs (e.g. en-US) so they only need to
 * match the structure, not the literal values.
 */
export type CatalogStructure = {
  [K in keyof MessageCatalog]: {
    [P in keyof MessageCatalog[K]]: string;
  };
};
