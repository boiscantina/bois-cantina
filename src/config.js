// ============================================================================
// CONFIGURACIÓN EDITABLE DE LA LANDING PAGE (BOIS — CAFÉ & CANTINA · MAR DEL PLATA)
// Optimizada con Copywriting de Conversión + SEO Local + GEO (4.9★ · +289 reseñas)
// Colores oficiales de marca: Azul Petróleo (#1B4860), Verde Salvia Claro (#D8DFA4), Verde Grisáceo (#93A28E), Crema Cálido (#FEFBE6), Crema Salvia (#ECEFD6)
// ============================================================================

export const SITE_CONFIG = {
  brandName: "BOIS",
  brandSub: "café, cantina & hamburguesería",
  city: "Mar del Plata",
  neighborhood: "Zona Paseo Aldrey (a 5 cuadras)",
  addressFull:
    "Tucumán esq. Castelli · Zona Paseo Aldrey, Mar del Plata",
  addressShort:
    "Tucumán esq. Castelli · A 5 cuadras de Paseo Aldrey",
  logos: {
    fullBlue: "/logos/bois-azul.png",
    fullCream: "/logos/bois-crema.png",
    monogramBlue: "/logos/bs-azul-verde.png",
    monogramCream: "/logos/bs-crema.png",
  },

  // Copy principal del Hero (voz del dueño)
  taglineBody:
    "Un café para arrancar la mañana, un buen almuerzo para hacer una pausa, una merienda para estirar la charla o unos tragos cuando cae el sol.",
  taglineClosing: "Queremos ser tu esquina de siempre.",

  // Micro-etiquetas al pie del Hero (sin repetir lo que ya dice el párrafo)
  heroTags: [
    "Salón & deck exterior",
    "Delivery & Take Away",
    "Opciones Sin TACC & Veganas",
  ],

  // Horarios Oficiales (Salón y Delivery)
  schedule: {
    salon: [
      { days: "Lunes a Viernes", hours: "7:30 a 00 hs (de corrido)" },
      { days: "Sábados", hours: "9 a 00 hs (de corrido)" },
      { days: "Domingos", hours: "19 a 00 hs" },
    ],
    delivery: [
      { days: "Mediodía (Lun a Sáb)", hours: "12 a 15:30 hs" },
      { days: "Noche (Lun a Dom)", hours: "19 a 23:30 hs" },
    ],
  },

  // Datos de reputación reales de Google Maps (Social Proof)
  googleRating: {
    score: "4.9",
    reviewsCount: "302",
    label: "Calificación en Google Maps",
    writeReviewUrl: "https://g.page/r/CU6jp6tPXN98EBM/review",
    highlights: [
      "Papas fritas crocantes «un mil» y porciones abundantes",
      "Ambientación cálida, buena música y festejos de cumpleaños",
      "Opciones con Pan Sin TACC y Medallones Veganos",
    ],
  },

  // Contacto y Conversión (WhatsApp es el único canal oficial de pedidos y reservas)
  contact: {
    whatsappPhone: "5492234251674", // +54 9 2234 25-1674 en formato internacional wa.me
    whatsappDisplay: "+54 9 2234 25-1674",
    googleMapsUrl:
      "https://www.google.com/maps/place/BOIS/@-38.0119645,-57.54876,17z/data=!3m1!4b1!4m6!3m5!1s0x9584df006451c991:0x7cdf5c4faba7a34e!8m2!3d-38.0119645!4d-57.54876!16s%2Fg%2F11xf7x3r28",
    defaultWhatsappMessage:
      "Hola chicos! 👋 Estaba viendo la web y les quería hacer una consulta / reservar mesa.",
    ctaPrimaryText: "Pedidos & Delivery por WhatsApp",
    ctaHeaderText: "Consultas & Reservas",
    ctaMapsText: "Cómo llegar",
    ctaFloatingText: "Pedidos & reservas",
  },

  // Imagen de fondo principal del Hero y sección interactiva de 3 pilares debajo del Hero
  heroBackgroundImage: "/images/hero-bois.jpg",
  introSection: {
    title: "Tucumán esq. Castelli",
    lead: "El punto de encuentro en **zona Paseo Aldrey** que resuelve cualquier momento del día. Ideal para venir solo a desconectar o **juntarse a comer bien**, de la mañana a la noche. Los fines de semana siempre con **plancitos & eventos** para conocernos mejor.",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=BOIS,+Castelli+2011,+Mar+del+Plata,+Argentina&ll=-38.0119645,-57.54876&z=17&ie=UTF8&iwloc=&output=embed",
    mapAddressLabel: "Tucumán esq. Castelli",
    mapZoneLabel: "A 5 cuadras del Paseo Aldrey · Mar del Plata",
    ctaReservationText: "Reservá tu mesa para hoy",
    ctaReservationPrompt:
      "¡Hola BOIS! Vi su web y quiero reservar una mesa para hoy.",
    ctaMenuText: "Conocé nuestras cartas",
    pillars: [
      {
        id: "cafeteria",
        chip: "🕗 Desde 7:30 hs · Cafetería & Desayunos",
        title: "Cafetería",
        emoji: "☕",
        highlights: [
          { bold: "Buen café", text: " para arrancar con ricos " },
          { bold: "desayunos y meriendas", text: ", o como el " },
          { bold: "café post-almuerzo", text: " del menú ejecutivo." },
        ],
        actionLabel: "Ver carta de Cafetería & Fit",
        menuUrl: "/menus/menu-bebidas.pdf",
        image:
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
        imageTag: "☕ Desayunos, Meriendas & Café Post-Almuerzo",
      },
      {
        id: "mediodia",
        chip: "🕚 Desde 11 hs · Almuerzos",
        title: "Menú del Día & Cocina",
        emoji: "🍽️",
        highlights: [
          { bold: "Menú Ejecutivo", text: " rico, abundante y " },
          { bold: "con bebida", text: ". Además: " },
          { bold: "lomitos, milanesas, desmenuzados", text: " y burgers." },
        ],
        actionLabel: "Ver Menú Ejecutivo del día",
        menuUrl: "/menus/menu-mediodia.pdf",
        image:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
        imageTag: "🍽️ Desde las 11 hs: Menú Ejecutivo Abundante, Lomitos & Milanesas",
      },
      {
        id: "noche",
        chip: "🕖 Noches · Barra & Deportes",
        title: "Propuesta de Noche",
        emoji: "🍹",
        highlights: [
          { bold: "Tragos, tapeo y cervezas", text: " + toda la carta, con " },
          { bold: "buena música", text: ", gran ambiente y " },
          { bold: "eventos deportivos en vivo", text: "." },
        ],
        actionLabel: "Ver carta de Burgers, Tapeo & Barra",
        menuUrl: "/menus/menu-principal.pdf",
        image: "/images/hero-bois.jpg",
        imageTag: "🍹 Noches de Tragos, Tapeo, Cervezas & Deportes en Vivo",
      },
    ],
  },

  // Sección: Hamburguesas Tope de Gama (Foco 100% en técnica, insumos y personalización)
  burgersSection: {
    eyebrow: "Armá tu pedido desde acá",
    title: "Si vas a darte el gusto,\nque valga la pena",
    description:
      "Blend propio, pan de papa y **papas crocantes incluidas**. Opciones **Sin TACC** y **veganas**.",
    specs: [
      { icon: "beef", text: "Blend de tapa de asado y roastbeef" },
      { icon: "wheat", text: "Pan estilo brioché de papa con cúrcuma" },
      { icon: "fries", text: "Todas salen con papas fritas crocantes" },
      { icon: "leaf", text: "Pan sin TACC y medallón vegano opcional" },
      { icon: "badge", text: "Promos todos los días" },
    ],
    ctaText: "Ver menú y pedir ahora",
    ctaPrompt: "¡Hola BOIS! Quiero ver el menú y hacer un pedido de burgers 🍔🍟",
  },

  // Menú Festivo BOIS (encargos por WhatsApp — /navidad)
  christmasMenu: {
    showFloatingSticker: false,
    eyebrow: "MENÚ FESTIVO · PARA LLEVAR",
    title: "Disfrutá nuestra comida en tu mesa navideña",
    orderDeadline: "Pedidos hasta 48 hs antes de cada fiesta",
    pickupNotice: "Retiro el 24 y 31 de diciembre, de 12 a 16 hs · Tucumán esq. Castelli",
    dishes: [
      { id: "vitel-tone", name: "Vitel Toné" },
      { id: "matambre-relleno", name: "Matambre de carne relleno" },
      { id: "torre-fiambres", name: "Torre de fiambres" },
      {
        id: "tomates-rellenos",
        name: "Tomates rellenos",
        detail: "Arroz, atún y aceitunas",
      },
      {
        id: "pionono-primavera",
        name: "Pionono primavera",
        detail: "Jamón, queso, lechuga, tomate y huevo",
      },
      { id: "ensalada-rusa", name: "Ensalada rusa" },
    ],
  },

  // Sección: Menú Ejecutivo (SEO Local + GEO + Conversión Mediodía)
  dailyMenuSection: {
    eyebrow: "LUNES A VIERNES · DESDE LAS 11 HS",
    title: "Menú Ejecutivo",
    description:
      "Elaboramos un nuevo menú del día a partir de las 11 para que puedas **cortar el día** o **comer algo rico y abundante sin cocinar**.",
    options: [
      {
        id: "salon",
        title: "En Salón",
        price: 20000,
        badge: "Más completo",
        includes: [
          "Plato casero abundante del día",
          "Bebida incluida",
          "Café incluido",
        ],
      },
      {
        id: "takeaway",
        title: "Take Away",
        price: 15000,
        badge: "Retiro rápido",
        includes: [
          "Plato casero abundante del día",
          "Bebida incluida",
          "Retiro en el salón de Tucumán esq. Castelli desde las 11 hs",
        ],
      },
    ],
    photos: [
      {
        src: "/images/menu-dia/sorrentinos.jpg",
        alt: "Sorrentinos caseros gratinados con salsa fileto y crema del menú del día en BOIS Mar del Plata",
        caption: "Pastas caseras & salsas",
      },
      {
        src: "/images/menu-dia/bondiola-braseada.jpg",
        alt: "Carne braseada glaseada con papas españolas y encurtidos del menú ejecutivo de BOIS",
        caption: "Braseados & guarniciones",
      },
      {
        src: "/images/menu-dia/sandwich-braseado.jpg",
        alt: "Sándwich de carne desmenuzada con papas cuña y tomates cherry en BOIS Mar del Plata",
        caption: "Platos abundantes cada mediodía",
      },
    ],
    ctaText: "Consultar el plato de hoy por WhatsApp",
    ctaPrompt:
      "Hola chicos! 👋 Vi el menú del día en la web, ¿qué plato sale hoy?",
  },

  // Sección: Coctelería de Autor
  cocktailsSection: {
    eyebrow: "JUEVES A DOMINGO · AFTER OFFICE & HAPPY HOURS",
    title: "Coctelería de Autor",
    description:
      "**Aperitivos, tragos clásicos y especiales** preparados al momento en nuestra barra. **Promos de jueves a domingo**, **After Office** y **Happy Hours** para cortar el día o arrancar la noche.",
    highlights: [
      "Promos de jueves a domingo",
      "After Office",
      "Happy Hours",
    ],
    categories: [
      {
        id: "especiales",
        label: "Especiales",
        subtitle: "De autor & firma de la barra",
        drinks: [
          "Penicillin",
          "Whisky Sour",
          "Espresso Martini",
          "Negroni Cantinero",
          "Trago de la semana",
          "Tom Collins",
        ],
      },
      {
        id: "clasicos",
        label: "Clásicos",
        subtitle: "Los infaltables de cada noche",
        drinks: [
          "Fernet",
          "Campari",
          "Cuba Libre",
          "Gin Tonic",
          "Negroni",
          "Aperol Spritz",
          "Mojito",
          "Cynar Julep",
          "Jagger Julep",
        ],
      },
      {
        id: "aperitivos",
        label: "Aperitivos",
        subtitle: "Para arrancar el After Office",
        drinks: [
          "Vermouth Rosso",
          "Amargo Obrero",
          "Cynar Pomelo",
          "Ferroviario",
          "Gancia batido",
        ],
      },
    ],
    photos: [
      {
        src: "/images/cocteleria/gin-tonic.jpg",
        alt: "Gin Tonic servido en copa balón con láminas de pepino en la barra de BOIS Mar del Plata",
        caption: "Gin Tonic en nuestra barra",
      },
      {
        src: "/images/cocteleria/aperol-spritz.jpg",
        alt: "Aperol Spritz con rodaja de naranja fresca preparado al momento en BOIS Cantina",
        caption: "Aperol Spritz · After Office",
      },
    ],
    ctaText: "Consultar promos & mesas",
    ctaPrompt:
      "Hola chicos! 👋 Vi la carta de coctelería en la web, quería consultar por las promos de barra / Happy Hours o reservar mesa.",
  },

  // Las 3 Hamburguesas Destacadas (con fotos 100% reales de BOIS)
  starBurgers: [
    {
      id: "bacon-bbq",
      name: "Bacon BBQ",
      ctaLabel: "Pedir Bacon BBQ",
      badge: "La más pedida",
      description:
        "Doble smash burger de tapa de asado y roast beef, doble cheddar fundido, panceta crocante y salsa barbacoa. Sale con papas fritas.",
      image: "/images/burgers/bacon-bbq.jpg",
      whatsappPrompt:
        "¡Hola BOIS! Quiero pedir una Burger Bacon BBQ con papas 🍔🥓",
    },
    {
      id: "bacon-jam",
      name: "Bacon Jam",
      ctaLabel: "Pedir Bacon Jam",
      badge: "Estrella de la casa",
      description:
        "Equilibrio adictivo entre dulce, ahumado y ácido: medallón smasheado, cheddar fundido, mermelada casera de bacon, pepino y salsa BS. Sale con papas.",
      image: "/images/burgers/bacon-jam.jpg",
      whatsappPrompt: "¡Hola BOIS! Quiero pedir una Burger Bacon Jam con papas 🍔🥓",
    },
    {
      id: "final-four",
      name: "Final Four",
      ctaLabel: "Pedir Final Four",
      badge: "Bomba 4 quesos",
      description:
        "Para amantes del queso: blend de cuatro quesos (cheddar, mozzarella, roquefort y provoleta) con cebolla caramelizada, bacon crocante y salsa. Sale con papas.",
      image: "/images/burgers/final-four.jpg",
      whatsappPrompt: "¡Hola BOIS! Quiero pedir una Burger Final Four con papas 🧀🍔",
    },
  ],

  // Extras disponibles para sumar a cualquier burger
  burgerExtras: [
    { id: "bacon", name: "Bacon", price: 1000 },
    { id: "cheddar", name: "Cheddar", price: 1000 },
    { id: "huevo", name: "Huevo", price: 1000 },
    { id: "crispy", name: "Crispy", price: 1000 },
    { id: "tomate", name: "Tomate", price: 500 },
    { id: "medallon", name: "Medallón", price: 4000 },
  ],

  // Descuento automático: 20% OFF en la 2da burger (sobre precio base sin extras).
  // Siempre protege margen: aplica a la de menor valor (desempate: Cheeseburger, Onion BS, Bacon Jam, Bacon BBQ).
  // Para activarlo/apagarlo para todos los clientes: cambiá active a true/false y corré subir_a_github.bat.
  secondBurgerDiscount: {
    active: false,
    percent: 20,
    label: "20% OFF en la 2da burger",
    priorityIds: ["cheeseburger", "onion-bs", "bacon-jam", "bacon-bbq"],
  },

  // Promos exclusivas por día de la semana (0 = Domingo ... 6 = Sábado) — 2 Dobles con papas por $35.000
  dailyBurgerPromos: {
    1: [
      {
        id: "promo-2-cheeseburger",
        name: "2 Cheeseburger",
        subtitle: "2 Dobles con papas fritas",
        burgers: ["Cheeseburger #1", "Cheeseburger #2"],
        price: 35000,
        regularPrice: 37000,
        images: ["/images/burgers/cheeseburger.jpg", "/images/burgers/cheeseburger.jpg"],
      },
    ],
    2: [
      {
        id: "promo-final-four-cheeseburger",
        name: "Final Four + Cheeseburger",
        subtitle: "2 Dobles · 25% OFF en la 2da · Con papas",
        badge: "25% OFF",
        messageLabel: "Promo 25% off en la segunda",
        burgers: ["Final Four", "Cheeseburger"],
        price: 34875,
        regularPrice: 39500,
        images: ["/images/burgers/final-four.jpg", "/images/burgers/cheeseburger.jpg"],
      },
      {
        id: "promo-2-onion-bs",
        name: "2 Onion BS",
        subtitle: "2 Dobles con papas fritas",
        burgers: ["Onion BS #1", "Onion BS #2"],
        price: 35000,
        regularPrice: 37000,
        images: ["/images/burgers/onion-bs.jpg", "/images/burgers/onion-bs.jpg"],
      },
    ],
    3: [
      {
        id: "promo-onion-tasty-bites",
        name: "Onion BS + Tasty Bites",
        subtitle: "2 Dobles con papas fritas",
        burgers: ["Onion BS", "Tasty Bites"],
        price: 35000,
        regularPrice: 39500,
        images: ["/images/burgers/onion-bs.jpg", "/images/burgers/tasty-bites.jpg"],
      },
      {
        id: "promo-onion-cheeseburger",
        name: "Onion BS + Cheeseburger",
        subtitle: "2 Dobles con papas fritas",
        burgers: ["Onion BS", "Cheeseburger"],
        price: 35000,
        regularPrice: 37000,
        images: ["/images/burgers/onion-bs.jpg", "/images/burgers/cheeseburger.jpg"],
      },
    ],
    4: [
      {
        id: "promo-onion-bacon-bbq",
        name: "Onion BS + Bacon BBQ",
        subtitle: "2 Dobles con papas fritas",
        burgers: ["Onion BS", "Bacon BBQ"],
        price: 35000,
        regularPrice: 37500,
        images: ["/images/burgers/onion-bs.jpg", "/images/burgers/bacon-bbq.jpg"],
      },
    ],
    5: [
      {
        id: "promo-cheeseburger-onion-bs-vie",
        name: "Cheeseburger + Onion BS",
        subtitle: "2 Dobles con papas fritas",
        burgers: ["Cheeseburger", "Onion BS"],
        price: 35000,
        regularPrice: 37000,
        images: ["/images/burgers/cheeseburger.jpg", "/images/burgers/onion-bs.jpg"],
      },
      {
        id: "promo-bacon-bbq-bacon-jam-vie",
        name: "Bacon BBQ + Bacon Jam",
        subtitle: "2 Dobles con papas fritas",
        burgers: ["Bacon BBQ", "Bacon Jam"],
        price: 35000,
        regularPrice: 38000,
        images: ["/images/burgers/bacon-bbq.jpg", "/images/burgers/bacon-jam.jpg"],
      },
      {
        id: "promo-2-bacon-bbq",
        name: "2 Bacon BBQ",
        subtitle: "2 Dobles con papas fritas",
        burgers: ["Bacon BBQ #1", "Bacon BBQ #2"],
        price: 35000,
        regularPrice: 38000,
        images: ["/images/burgers/bacon-bbq.jpg", "/images/burgers/bacon-bbq.jpg"],
      },
    ],
    6: [
      {
        id: "promo-bacon-jam-bbq",
        name: "Bacon Jam + Bacon BBQ",
        subtitle: "2 Dobles con papas fritas",
        burgers: ["Bacon Jam", "Bacon BBQ"],
        price: 35000,
        regularPrice: 38000,
        images: ["/images/burgers/bacon-jam.jpg", "/images/burgers/bacon-bbq.jpg"],
      },
      {
        id: "promo-bacon-jam-onion",
        name: "Bacon Jam + Onion BS",
        subtitle: "2 Dobles con papas fritas",
        burgers: ["Bacon Jam", "Onion BS"],
        price: 35000,
        regularPrice: 37500,
        images: ["/images/burgers/bacon-jam.jpg", "/images/burgers/onion-bs.jpg"],
      },
    ],
    0: [
      {
        id: "promo-bacon-bbq-cheeseburger",
        name: "Bacon BBQ + Cheeseburger",
        subtitle: "2 Dobles con papas fritas",
        burgers: ["Bacon BBQ", "Cheeseburger"],
        price: 35000,
        regularPrice: 37500,
        images: ["/images/burgers/bacon-bbq.jpg", "/images/burgers/cheeseburger.jpg"],
      },
    ],
  },

  // Catálogo Completo Oficial de las Smash Burgers para el Menú Lateral de Pedidos
  allBurgers: [
    {
      id: "tasty-bites",
      name: "Tasty Bites",
      ingredientsSuffix: "salsa de crema ahumada, queso cheddar fundido, cebolla picada, lechuga fresca y tomate.",
      badge: "★ NUEVA · Ahumada y cremosa",
      isNew: true,
      recommendedExtra: "bacon",
      recommendedExtraTip: "Recomendamos sumar extra Bacon (+1.000)",
      image: "/images/burgers/tasty-bites.jpg",
      prices: { simple: 17000, doble: 21000, triple: 23000 },
      defaultSize: "doble",
    },
    {
      id: "cheeseburger",
      name: "Cheeseburger",
      ingredientsSuffix: "queso cheddar fundido, mostaza, ketchup y cebolla picada.",
      badge: "No falla",
      image: "/images/burgers/cheeseburger.jpg",
      prices: { simple: 15000, doble: 18500, triple: 21500 },
      defaultSize: "doble",
    },
    {
      id: "bacon-bbq",
      name: "Bacon BBQ",
      ingredientsSuffix: "queso cheddar fundido, bacon crocante y salsa barbacoa.",
      badge: "★ La más pedida",
      image: "/images/burgers/bacon-bbq.jpg",
      prices: { simple: 15500, doble: 19000, triple: 22000 },
      defaultSize: "doble",
    },
    {
      id: "classic-bs",
      name: "Classic BS",
      ingredientsSuffix: "queso cheddar, bacon crocante, lechuga fresca, tomate, cebolla morada y salsa BS.",
      badge: "Clásica completa",
      image: "/images/burgers/classic-bs.jpg",
      prices: { simple: 15500, doble: 19500, triple: 22500 },
      defaultSize: "doble",
    },
    {
      id: "onion-bs",
      name: "Onion BS",
      ingredientsSuffix: "cebolla smasheada a la plancha (estilo Oklahoma) y queso cheddar fundido.",
      badge: "Oklahoma Style",
      image: "/images/burgers/onion-bs.jpg",
      prices: { simple: 15000, doble: 18500, triple: 21000 },
      defaultSize: "doble",
    },
    {
      id: "crossover",
      name: "Crossover",
      ingredientsSuffix: "abundante cebolla crispy dorada, bacon crocante, queso cheddar y salsa Chick-fil-A.",
      badge: "★ Cebolla crispy",
      image: "/images/burgers/crossover.jpg",
      prices: { simple: 16500, doble: 19500, triple: 23500 },
      defaultSize: "doble",
    },
    {
      id: "big-bs",
      name: "Big BS",
      ingredientsSuffix: "queso cheddar, pepinillos en vinagre, cebolla picada, lechuga fresca y salsa BS especial.",
      badge: "La famosa",
      image: "/images/burgers/big-bs.jpg",
      prices: { simple: 16000, doble: 19000, triple: 22000 },
      defaultSize: "doble",
    },
    {
      id: "final-four",
      name: "Final Four",
      ingredientsSuffix: "cuatro quesos (cheddar, mozzarella, roquefort y provoleta), cebolla caramelizada, bacon crocante y salsa Chick-fil-A.",
      badge: "Bomba 4 Quesos",
      image: "/images/burgers/final-four.jpg",
      prices: { doble: 21000, triple: 24500 },
      defaultSize: "doble",
    },
    {
      id: "mex-bois",
      name: "Mex Bois",
      ingredientsSuffix: "queso cheddar, guacamole casero, salsa criolla, nachos, bacon en cubos y mayonesa.",
      badge: "Guaca & Nachos",
      image: "/images/burgers/mex-bois.jpg",
      prices: { simple: 16500, doble: 19500, triple: 23500 },
      defaultSize: "doble",
    },
    {
      id: "bacon-jam",
      name: "Bacon Jam",
      ingredientsSuffix: "queso cheddar fundido, mermelada casera de bacon, pepino agridulce y salsa BS.",
      badge: "★ Toque agridulce",
      image: "/images/burgers/bacon-jam.jpg",
      prices: { simple: 16000, doble: 19000, triple: 22500 },
      defaultSize: "doble",
    },
    {
      id: "mvp",
      name: "MVP",
      ingredientsSuffix: "queso cheddar, jamón cocido, tomate, lechuga fresca y huevo a la plancha.",
      badge: "Huevo & Jamón",
      image: "/images/burgers/mvp.jpg",
      prices: { simple: 16000, doble: 19000, triple: 22500 },
      defaultSize: "doble",
    },
    {
      id: "rookie",
      name: "Rookie",
      ingredientsSuffix: "queso tybo, guacamole casero, tomate, lechuga fresca y mayonesa.",
      badge: "Pollo Crispy",
      image: "/images/burgers/rookie.jpg",
      prices: { simple: 16500 },
      defaultSize: "simple",
    },
    {
      id: "burger-semana",
      name: "Argenbois",
      ingredientsSuffix: "provoleta, chimi, morrones asados, huevo a la plancha, alioli y berenjenas al escabeche.",
      badge: "Provoleta & Chimi",
      image: "/images/burgers/burger-de-la-semana.jpg",
      prices: { simple: 17000, doble: 21000, triple: 23000 },
      defaultSize: "doble",
    },
  ],

  // 3 Pilares Gastronómicos complementarios (compactos y fáciles de escanear)
  highlightsCards: [
    {
      title: "Tapeo, Lomitos & Especiales",
      badge: "Promos todos los días",
      text: "Especiales de pollo y ternera desmenuzada, lomitos (con papas o ensalada), tequeños, dedos de pollo con alioli y papas crocantes.",
    },
    {
      title: "Barra, Cervezas & Coctelería",
      badge: "Barman en barra",
      text: "Cervezas La Paloma y Patagonia, vino Nicasia Red Blend, Aperol Spritz, Cuba Libre, Fernet Branca, Gin Tanqueray, Jack Daniel's y Coca de vidrio.",
    },
    {
      title: "Cafetería & Opciones Fit",
      badge: "10% OFF Gym Mode On",
      text: "Buen café, medialunas recién horneadas, tostón con palta y huevo, huevos con panceta, pancake fit y batidos de proteína.",
    },
  ],

  // Los 3 Menús PDF
  menus: [
    {
      id: "menu-principal",
      title: "Smash Burgers & Cantina",
      subtitle:
        "Burgers (opciones Sin TACC y veganas), lomitos, especiales de pollo y ternera desmenuzada, tequeños y picadas.",
      schedule: "Noche, eventos deportivos y delivery",
      badge: "Carta Principal",
      fileUrl: "/menus/menu-principal.pdf",
      fileName: "BOIS-Menu-Burgers-y-Cantina.pdf",
    },
    {
      id: "menu-mediodia",
      title: "Menú Ejecutivo (Mediodía)",
      subtitle:
        "Un nuevo plato casero cada día, rico y abundante con bebida incluida (salón, take away o delivery).",
      schedule: "Lunes a viernes al mediodía",
      badge: "Con bebida incluida",
      fileUrl: "/menus/menu-mediodia.pdf",
      fileName: "BOIS-Menu-Ejecutivo.pdf",
    },
    {
      id: "menu-bebidas",
      title: "Cafetería, Fit & Barra",
      subtitle:
        "Buen café, pastelería, desayunos fit/proteicos, cervezas artesanales, vinos y coctelería.",
      schedule: "Mañana, tarde y noche",
      badge: "Café, Fit & Tragos",
      fileUrl: "/menus/menu-bebidas.pdf",
      fileName: "BOIS-Menu-Cafeteria-y-Bebidas.pdf",
    },
  ],

  // Banner de conversión inteligente (Cumpleaños, Grupos y Reservas)
  reservationTip: {
    title: "¿Festejás tu cumple o venís en grupo?",
    subtitle:
      "**Cumpleaños, juntadas con amigos, after office o reuniones de equipo**. Armamos tu mesa en nuestro **salón o deck** para que disfruten de noche con **música, coctelería, burgers y tapeos** — o en modo cafetería con un **servicio de café excepcional** y tentaciones. Vos traés la compañía, **nosotros resolvemos el resto**.",
    ctaText: "Reservar mesa o evento",
    ctaPrompt:
      "Hola chicos! 🎉 Estaba mirando la web y me encantó el lugar. Quería consultar disponibilidad para reservar una mesa / festejo grupal.",
    gallery: [
      {
        type: "image",
        src: "/images/lugar/fachada-noche.jpg",
        alt: "Frente iluminado de BOIS Café & Cantina de noche en Tucumán esq. Castelli",
        caption: "Nuestra esquina de noche",
        objectPosition: "center 45%",
      },
      {
        type: "image",
        src: "/images/lugar/barra-amigos.jpg",
        alt: "Barra de madera cálida con lámparas y pantalla transmitiendo fútbol en BOIS",
        caption: "Barra, amigos & partidos en vivo",
        objectPosition: "center center",
      },
      {
        type: "image",
        src: "/images/lugar/juegos-birra.jpg",
        alt: "Heladera La Paloma Brewing Co. y juegos de mesa como Jenga, Generala y UNO",
        caption: "Birras frías & juegos de mesa",
        objectPosition: "center 55%",
      },
      {
        type: "image",
        src: "/images/lugar/barra-tele.jpg",
        alt: "Banquetas en la barra de madera con iluminación cálida y eventos deportivos",
        caption: "Ambiente cálido en el salón",
        objectPosition: "center 40%",
      },
      {
        type: "image",
        src: "/images/lugar/cocteleria.jpg",
        alt: "Mueble de coctelería y destilados seleccionados en la barra de BOIS",
        caption: "Coctelería & barra de tragos",
        objectPosition: "center 45%",
      },
      {
        type: "image",
        src: "/images/lugar/experiencia-burger.jpg",
        alt: "Disfrutando una smash burger con papas fritas en BOIS",
        caption: "Burgers, papas & buena onda",
        objectPosition: "center 50%",
      },
    ],
  },

  // Sobre Nosotros: Tu esquina de siempre (manifiesto del dueño + 4 promos concisas)
  about: {
    eyebrow: "Tucumán esq. Castelli · Mar del Plata",
    title: "Tu esquina de siempre",
    manifesto: [
      "Hay esquinas que se vuelven parte de la rutina, y nosotros queremos ser una de esas.",
      "Un café, un almuerzo, una merienda o unos tragos cuando cae el sol. Siempre hay un motivo para volver.",
    ],
    plans: [
      {
        id: "desayunos-meriendas",
        icon: "coffee",
        time: "Desde 7:30 hs",
        badge: "Promos",
        title: "Desayunos & Meriendas",
        text: "Café importado, tostado en Mar del Plata, y promos dulces, saladas o fit.",
        ctaLabel: "Consultar promos",
        ctaType: "whatsapp",
        whatsappPrompt: "Hola chicos! ☕ Quería consultar por las promos de desayunos y meriendas en BOIS.",
        tone: "cream",
      },
      {
        id: "happy-hour",
        icon: "wine",
        time: "Salón & Deck",
        badge: "17 a 20 hs",
        title: "Happy Hour",
        text: "Aperitivos, tragos clásicos y birras frías para cortar el día.",
        ctaLabel: "Ver coctelería",
        ctaType: "scroll",
        scrollTarget: "cocteleria",
        tone: "navy",
      },
      {
        id: "after-office",
        icon: "utensils",
        time: "Para compartir",
        badge: "Desde 20.000",
        title: "After Office para 2",
        text: "Combos para dos desde **20.000** para brindar y picar rico.",
        ctaLabel: "Consultar combos",
        ctaType: "whatsapp",
        whatsappPrompt: "Hola chicos! 🍻 Vi los combos de After Office para 2 desde $20.000 en la web, ¿me cuentan qué incluyen?",
        tone: "sage",
      },
      {
        id: "promos-burgers",
        icon: "beef",
        time: "Todos los días",
        badge: "Con papas",
        title: "Promos en Burgers",
        text: "Una promo distinta cada día. Opciones Sin TACC y veganas.",
        ctaLabel: "Armar pedido",
        ctaType: "order",
        tone: "cream",
      },
    ],
    moments: [
      {
        icon: "coffee",
        text: "Arrancamos con un **café importado de Brasil, Colombia y Bolivia, tostado en Mar del Plata** — y **promos en desayunos y meriendas**.",
      },
      {
        icon: "utensils",
        text: "Al mediodía sale **menú ejecutivo de lunes a viernes** (plato nuevo desde las 11 hs), además de **milanesas, quesadillas, wraps, sándwiches, braseados y smash burgers**.",
      },
      {
        icon: "wine",
        text: "De tarde y noche: **Happy Hour de 17 a 20 hs**, **After Office para 2 desde 20.000**, **coctelería de autor**, música y transmisión de eventos deportivos en vivo.",
      },
    ],
    features: [
      {
        title: "Festejá tu Cumpleaños",
        desc: "Reservá el lugar o tu mesa por WhatsApp para festejar con amigos",
      },
      {
        title: "Salón & Deck Exterior",
        desc: "Ambientación cálida, buena música, tragos y la mejor onda",
      },
      {
        title: "Promos Diarias & 10% OFF Gym Mode On",
        desc: "Descuentos todos los días y 10% de beneficio para las personas de Gym Mode On",
      },
      {
        title: "Sin TACC, Vegano & Fit",
        desc: "Pan sin gluten, medallones veganos y desayunos proteicos",
      },
    ],
  },

  // Preguntas Frecuentes Desplegables (Alineadas con el Schema FAQPage para SEO y GEO)
  faqs: [
    {
      q: "¿Se puede reservar el lugar para festejar cumpleaños?",
      a: "¡Sí! Podés reservar mesas o el lugar para festejar tu cumpleaños con amigos en un ambiente cálido, con buena música, barra de tragos, tapeo y nuestras Smash Burgers. Escribinos por WhatsApp al +54 9 2234 25-1674.",
    },
    {
      q: "¿Cuáles son los horarios de apertura y de delivery?",
      a: "Lunes a viernes de 7:30 a 00 hs de corrido; sábados de 9 a 00 hs de corrido; domingos de 19 a 00 hs. Delivery de 12 a 15:30 hs (lun a sáb) y de 19 a 23:30 hs.",
    },
    {
      q: "¿Dónde están ubicados y cómo reservo o hago un pedido?",
      a: "En Tucumán esq. Castelli, a 5 cuadras del Paseo Aldrey, Mar del Plata. Pedidos y reservas únicamente por WhatsApp al +54 9 2234 25-1674.",
    },
    {
      q: "¿Tienen hamburguesas Sin TACC u opciones veganas?",
      a: "Sí, todas nuestras Smash Burgers pueden pedirse con pan sin gluten (Sin TACC) o medallón vegano/vegetariano.",
    },
    {
      q: "¿Qué incluye el menú del día / menú ejecutivo y cuánto sale?",
      a: "De lunes a viernes desde las 11 hs elaboramos un nuevo menú del día, rico y abundante. En salón sale $20.000 (incluye plato del día, bebida y café) y en modalidad Take Away sale $15.000 (incluye plato del día y bebida). También podés pedirlo por delivery desde las 12 hs escribiéndonos por WhatsApp.",
    },
    {
      q: "¿Qué opciones tienen para desayunar o entrenar (Fit)?",
      a: "Un servicio de café excepcional, medialunas, tostón con palta y huevo, pancake fit y batidos de proteína (10% OFF para las personas de Gym Mode On).",
    },
  ],

  // Reseñas Reales de Comensales en Google Maps (5 estrellas verificadas)
  reviews: [
    {
      id: 1,
      author: "Barbara Prada",
      avatarImg: "/images/reviews/barbara.png",
      initials: "BP",
      avatarBg: "#E8ECE0",
      avatarColor: "#1B4860",
      isLocalGuide: true,
      subtitle: "Local Guide · 30 reseñas · 10 fotos",
      date: "Hace 8 meses",
      rating: 5,
      tag: "«Si hubiera 10 estrellas, se las pondríamos»",
      categories: ["burgers", "tragos", "atencion", "local_guide"],
      helpfulCount: 8,
      paragraphs: [
        "Conocimos Bois de casualidad, salíamos de un recital y estábamos buscando donde cenar medio tarde. Vimos las reseñas y nos acercamos.",
        "La verdad, si hubiera 10 estrellas, se las pondríamos: las burgers son riquísimas, las papas increíbles, la cerveza y los tragos nos encantaron también.",
        "Pero lo que más destacamos es la excelente y cálida atención. Recomendable por donde lo mires, se transformará en un must cada vez que visitemos Mardel. ¡Los felicito!"
      ],
      text: "Conocimos Bois de casualidad, salíamos de un recital y estábamos buscando donde cenar medio tarde. Vimos las reseñas y nos acercamos. La verdad, si hubiera 10 estrellas, se las pondríamos: las burgers son riquísimas, las papas increíbles, la cerveza y los tragos nos encantaron también. Pero lo que más destacamos es la excelente y cálida atención. Recomendable por donde lo mires, se transformará en un must cada vez que visitemos Mardel. ¡Los felicito!",
    },
    {
      id: 2,
      author: "Antonella Michielin",
      avatarImg: "/images/reviews/antonella.png",
      initials: "AM",
      avatarBg: "#FDF5D8",
      avatarColor: "#854D0E",
      isLocalGuide: true,
      subtitle: "Local Guide · 51 reseñas · 19 fotos",
      date: "Hace 10 meses",
      rating: 5,
      tag: "Burgers, Papas «Un Mil» & Aperol",
      categories: ["burgers", "tragos", "atencion", "local_guide"],
      helpfulCount: 12,
      paragraphs: [
        "Exquisita la hamburguesa, si cerrás los ojos se disfruta el doble. Las papas un mil.",
        "Encima quería pedir un aperol y no le tenía ni un poco de fe, pero me dejaron sin palabras. La birra es de La Paloma.",
        "Una esquina muy exclusiva, cada detalle está muy bien ejecutado. Todo es precioso, el baño, la música y la atención es lo que más se destaca. Lo recomendaría y volvería sin dudas. Agradecida por esta joyita local."
      ],
      text: "Exquisita la hamburguesa, si cerrás los ojos se disfruta el doble. Las papas un mil. Encima quería pedir un aperol y no le tenía ni un poco de fe, pero me dejaron sin palabras. La birra es de La Paloma. Una esquina muy exclusiva, cada detalle está muy bien ejecutado. Todo es precioso, el baño, la música y la atención es lo que más se destaca. Lo recomendaría y volvería sin dudas. Agradecida por esta joyita local.",
    },
    {
      id: 3,
      author: "Tobias Vidal",
      avatarImg: "/images/reviews/tobias.png",
      initials: "TV",
      avatarBg: "#E0EBF0",
      avatarColor: "#1B4860",
      isLocalGuide: true,
      subtitle: "Local Guide · 16 reseñas · 6 fotos",
      date: "Hace 10 meses",
      rating: 5,
      tag: "Calidad Humana & Barra de Tragos",
      categories: ["tragos", "atencion", "local_guide"],
      helpfulCount: 6,
      paragraphs: [
        "Quiero sumar algo que para mí tiene muchísimo valor: la calidad humana de este espacio es única. Hacía mucho que no salía a un lugar y la pasaba tan bien.",
        "Fui por un trago y la vibra del lugar me llevó a terminar tomando cuatro 🥴 😄. De verdad, se los recomiendo."
      ],
      text: "Quiero sumar algo que para mí tiene muchísimo valor: la calidad humana de este espacio es única. Hacía mucho que no salía a un lugar y la pasaba tan bien. Fui por un trago y la vibra del lugar me llevó a terminar tomando cuatro 🥴 😄. De verdad, se los recomiendo.",
    },
    {
      id: 4,
      author: "Gabriel Franco",
      avatarImg: "/images/reviews/gabriel.png",
      initials: "GF",
      avatarBg: "#F3F2E2",
      avatarColor: "#1B4860",
      isLocalGuide: false,
      subtitle: "8 reseñas · 2 fotos",
      date: "Hace 8 meses",
      rating: 5,
      tag: "«Las burgas, 10 puntos, todo a tope»",
      categories: ["burgers", "atencion"],
      helpfulCount: 5,
      paragraphs: [
        "Las burgas, 10 puntos, pan, contenido, carne, todo a tope. El ambiente del lugar es muy cálido y lindo.",
        "Pd: el baño estaba más hermoso que el de mi casa, excelente y bien merecidas las 5 estrellas. ¡Muy recomendable!"
      ],
      text: "Las burgas, 10 puntos, pan, contenido, carne, todo a tope. El ambiente del lugar es muy cálido y lindo. Pd: el baño estaba más hermoso que el de mi casa, excelente y bien merecidas las 5 estrellas. ¡Muy recomendable!",
    },
    {
      id: 5,
      author: "Matias Peloso",
      avatarImg: "/images/reviews/matias.png",
      initials: "MP",
      avatarBg: "#E5EBD5",
      avatarColor: "#2D4A22",
      isLocalGuide: false,
      subtitle: "5 reseñas",
      date: "Hace 8 meses",
      rating: 5,
      tag: "Atención Rápida & Súper Abundante",
      categories: ["burgers", "atencion"],
      helpfulCount: 4,
      paragraphs: [
        "Vinimos con mi novia por unas buenas hamburguesas y encontramos más que eso!!",
        "La MVP es todo lo que está bien y te deja más que lleno, sobre todo la atención y lo rápido que llegó a la mesa, volvería felizmente a comer acá!!"
      ],
      text: "Vinimos con mi novia por unas buenas hamburguesas y encontramos más que eso!! La MVP es todo lo que está bien y te deja más que lleno, sobre todo la atención y lo rápido que llegó a la mesa, volvería felizmente a comer acá!!",
    },
    {
      id: 6,
      author: "Desty 9",
      avatarImg: "/images/reviews/desty.png",
      initials: "D9",
      avatarBg: "#1B4860",
      avatarColor: "#FEFBE6",
      isLocalGuide: true,
      subtitle: "Local Guide · 33 reseñas · 48 fotos",
      date: "Hace 7 meses",
      rating: 5,
      tag: "Sándwich de Ternera & Burgers 10 Puntos",
      categories: ["burgers", "cantina", "local_guide"],
      helpfulCount: 6,
      paragraphs: [
        "Que rico el sándwich de ternera desmenuzada, las hamburguesas tambien 10 puntos"
      ],
      text: "Que rico el sándwich de ternera desmenuzada, las hamburguesas tambien 10 puntos",
    },
    {
      id: 7,
      author: "Gastón Zentner",
      avatarImg: "/images/reviews/gaston.png",
      initials: "GZ",
      avatarBg: "#1E3A8A",
      avatarColor: "#DBEAFE",
      isLocalGuide: true,
      subtitle: "Local Guide · 402 reseñas · 178 fotos",
      date: "Hace 3 meses",
      rating: 5,
      tag: "Lomitos, Burgers & Panes Caseros",
      categories: ["burgers", "cantina", "local_guide"],
      helpfulCount: 15,
      paragraphs: [
        "Muy buenas Hamburguesas y lomitos. Todo con panes caseros. Riquísimo todo."
      ],
      text: "Muy buenas Hamburguesas y lomitos. Todo con panes caseros. Riquísimo todo.",
    },
    {
      id: 8,
      author: "María Oliver",
      avatarImg: "/images/reviews/maria.png",
      initials: "M",
      avatarBg: "#00897B",
      avatarColor: "#FFFFFF",
      isLocalGuide: false,
      subtitle: "3 reseñas",
      date: "Hace 8 meses",
      rating: 5,
      tag: "De Café a Cena y Desayuno: «Un Imprescindible»",
      categories: ["cafeteria", "burgers", "atencion"],
      helpfulCount: 9,
      paragraphs: [
        "Increíble lugar! Vinimos primero por un café y terminamos regresando para cenar unas hamburguesas buenísimas.",
        "Nos gustó tanto que al día siguiente repetimos para desayunar unos huevos con panceta espectaculares.",
        "Comida deliciosa, buen ambiente y servicio de 10! Un imprescindible de la zona!"
      ],
      text: "Increíble lugar! Vinimos primero por un café y terminamos regresando para cenar unas hamburguesas buenísimas. Nos gustó tanto que al día siguiente repetimos para desayunar unos huevos con panceta espectaculares. Comida deliciosa, buen ambiente y servicio de 10! Un imprescindible de la zona!",
    },
    {
      id: 9,
      author: "Anselmo Gomez",
      avatarImg: "/images/reviews/anselmo.png",
      initials: "A",
      avatarBg: "#795548",
      avatarColor: "#FFFFFF",
      isLocalGuide: false,
      subtitle: "15 reseñas · 1 foto",
      date: "Hace 6 meses",
      rating: 5,
      tag: "Milanesa Napolitana Gigante, Papas & Burger",
      categories: ["burgers", "cantina"],
      helpfulCount: 11,
      paragraphs: [
        "La milanesa a la napolitana exquisita y un tamaño para que un gordo como yo se llene.",
        "Mención honorífica para las papas que es insulto llamarlas guarnición, son un plato principal, crocancia perfecta.",
        "La hamburguesa maravillosa, se la pidió mi mujer y yo le dí un buen bocado y era un manjar. Es más, hasta la limonada fue sublime. Precios muy buenos también"
      ],
      text: "La milanesa a la napolitana exquisita y un tamaño para que un gordo como yo se llene. Mención honorífica para las papas que es insulto llamarlas guarnición, son un plato principal, crocancia perfecta. La hamburguesa maravillosa, se la pidió mi mujer y yo le dí un buen bocado y era un manjar. Es más, hasta la limonada fue sublime. Precios muy buenos también",
    },
  ],

  // Sección de Instagram (con las 2 cuentas oficiales: @boisburgers y @boiscantina)
  instagram: {
    accounts: [
      {
        handle: "@boisburgers",
        label: "Seguinos en @boisburgers",
        url: "https://www.instagram.com/boisburgers/",
      },
      {
        handle: "@boiscantina",
        label: "Seguinos en @boiscantina",
        url: "https://www.instagram.com/boiscantina/",
      },
    ],
    sectionTitle: "Seguinos en Instagram",
    sectionSubtitle:
      "Enterate de nuestras promos y plancitos en nuestras redes sociales.",
    posts: [
      {
        id: 1,
        image:
          "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
        caption: "Classic BS con nuestras papas fritas crocantes «un mil» y Coca de vidrio bien helada 🔥🍔",
        likes: "642",
        tag: "@boisburgers · Classic BS",
        url: "https://www.instagram.com/boisburgers/",
      },
      {
        id: 2,
        image:
          "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80",
        caption: "Bacon BBQ con extra provoleta. También disponible con pan sin gluten (Sin TACC) o medallón vegano 🛵",
        likes: "589",
        tag: "@boisburgers · Sin TACC & Vegano",
        url: "https://www.instagram.com/boisburgers/",
      },
      {
        id: 3,
        image:
          "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80",
        caption: "Promos y descuentos todos los días en burgers, lomitos, especiales de pollo y ternera, tequeños y dedos de pollo 🧀✨",
        likes: "478",
        tag: "@boisburgers · Promos Diarias",
        url: "https://www.instagram.com/boisburgers/",
      },
      {
        id: 4,
        image:
          "https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=800&q=80",
        caption: "Cerveza La Paloma, Patagonia, Nicasia Red Blend, Tanqueray, Jack Daniel's y todos los eventos deportivos 🍹🍻",
        likes: "412",
        tag: "@boiscantina · Barra & Eventos",
        url: "https://www.instagram.com/boiscantina/",
      },
      {
        id: 5,
        image:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
        caption: "De lunes a viernes un nuevo menú ejecutivo rico y súper abundante con bebida incluida 🍽️",
        likes: "365",
        tag: "@boiscantina · Ejecutivo",
        url: "https://www.instagram.com/boiscantina/",
      },
      {
        id: 6,
        image:
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
        caption: "Post-entreno o merienda: tostón con palta y huevo, pancake fit, batidos de proteína y buen café (10% OFF para las personas de Gym Mode On) ☕🥑",
        likes: "334",
        tag: "@boiscantina · Fit & Café",
        url: "https://www.instagram.com/boiscantina/",
      },
    ],
  },
};

// Helper para armar el link de WhatsApp compatible con WhatsApp Business y estándar (api.whatsapp.com)
export function getWhatsAppUrl(customMessage) {
  const text = encodeURIComponent(
    customMessage || SITE_CONFIG.contact.defaultWhatsappMessage
  );
  return `https://api.whatsapp.com/send?phone=${SITE_CONFIG.contact.whatsappPhone}&text=${text}`;
}

// ============================================================================
// CALCULADORA DE ESTADO EN TIEMPO REAL (HUSO HORARIO ARGENTINA: Mar del Plata)
// Lunes a Viernes: 07:30 a 00:00 hs de corrido
// Sábados: 09:00 a 00:00 hs de corrido
// Domingos: 19:00 a 00:00 hs
// Delivery: 12:00 a 15:30 hs (Lun a Sáb) y 19:00 a 23:30 hs (Lun a Dom)
// ============================================================================
export function getBoisLiveStatus() {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Argentina/Buenos_Aires",
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    }).formatToParts(now);

    const map = {};
    for (const p of parts) {
      map[p.type] = p.value;
    }

    const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const day = dayMap[map.weekday] ?? now.getDay();
    const hour = parseInt(map.hour, 10) % 24;
    const minute = parseInt(map.minute, 10) || 0;
    const mins = hour * 60 + minute;

    let isOpen = false;
    let detail = "";

    if (day >= 1 && day <= 5) {
      // Lunes a Viernes: 07:30 (450) a 24:00 (1440)
      if (mins >= 450 && mins < 1440) {
        isOpen = true;
        detail = "De corrido hasta las 00 hs";
      } else {
        isOpen = false;
        detail = "Abrimos hoy a las 7:30 hs";
      }
    } else if (day === 6) {
      // Sábados: 09:00 (540) a 24:00 (1440) de corrido
      if (mins >= 540 && mins < 1440) {
        isOpen = true;
        detail = "De corrido hasta las 00 hs";
      } else {
        isOpen = false;
        detail = "Abrimos hoy a las 9 hs";
      }
    } else {
      // Domingos: 19:00 (1140) a 24:00 (1440)
      if (mins >= 1140 && mins < 1440) {
        isOpen = true;
        detail = "Hasta las 00 hs";
      } else {
        isOpen = false;
        detail = "Domingos de 19 a 00 hs";
      }
    }

    // Estado del Delivery: 12:00-15:30 (Lun a Sáb) y 19:00-23:30 (Lun a Dom)
    const isDeliveryMidday = day >= 1 && day <= 6 && mins >= 720 && mins < 930;
    const isDeliveryNight = mins >= 1140 && mins < 1410;
    const isDeliveryOpen = isDeliveryMidday || isDeliveryNight;

    return {
      isOpen,
      label: isOpen ? "ABIERTO" : "CERRADO",
      detail,
      day,
      isDeliveryOpen,
      activeDeliveryShift: isDeliveryMidday
        ? "midday"
        : isDeliveryNight
        ? "night"
        : null,
      deliveryLabel: isDeliveryOpen
        ? "Activo ahora"
        : "Fuera de turno",
    };
  } catch {
    return {
      isOpen: true,
      label: "ABIERTO",
      detail: "Lun a Vie 7:30 a 00 hs · Sáb 9 a 00 hs · Dom 19 a 00 hs",
      day: new Date().getDay(),
      isDeliveryOpen: true,
      activeDeliveryShift: null,
      deliveryLabel: "12 a 15:30 y 19 a 23:30 hs",
    };
  }
}
