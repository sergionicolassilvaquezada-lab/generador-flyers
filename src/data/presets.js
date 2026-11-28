export const FORMATS = {
  square: {
    id: 'square',
    label: '1080 × 1080',
    sublabel: 'Cuadrado · FB / ML / Yapo',
    width: 1080,
    height: 1080,
  },
  vertical: {
    id: 'vertical',
    label: '1080 × 1920',
    sublabel: 'Vertical · Estados WhatsApp',
    width: 1080,
    height: 1920,
  },
};

export const BRAND_SUGGESTIONS = [
  'Aviso Pro',
  'Punto Claro Diseño',
  'Gráfica Directa',
  'Buen Look Digital',
  'Trazo Limpio',
];

export const AGENCY_PRICE_PACKS = {
  fb: {
    id: 'fb',
    label: 'Precios FB / WhatsApp',
    bullets: [
      '1 Flyer claro + texto de venta · $8.000',
      'Combo FB + WhatsApp + texto · $10.000',
      'Pack 2 Avisos distintos + textos · $15.000',
    ],
    contact: 'WhatsApp +56 9 0000 0000 · Listo hoy',
  },
  ml: {
    id: 'ml',
    label: 'Precios Mercado Libre',
    bullets: [
      '1 Flyer claro + texto de venta · $10.000',
      'Combo FB + WhatsApp + texto · $12.000',
      'Pack 2 Avisos distintos + textos · $18.000',
    ],
    contact: 'Coordinamos directo por chat interno · 100% Digital',
  },
};

export const PALETTES = [
  {
    id: 'agency-navy',
    name: 'Marino & Amarillo',
    swatches: ['#0B192C', '#FFD23F', '#FFFFFF'],
    vars: {
      '--flyer-bg': '#0B192C',
      '--flyer-surface': 'rgba(12, 29, 51, 0.94)',
      '--flyer-surface-solid': '#0E223D',
      '--flyer-card': 'rgba(19, 43, 74, 0.94)',
      '--flyer-text': '#FFFFFF',
      '--flyer-muted': '#CBD5E1',
      '--flyer-hero-text': '#FFFFFF',
      '--flyer-hero-muted': '#E2E8F0',
      '--flyer-accent': '#FFD23F',
      '--flyer-accent-text': '#0B192C',
      '--flyer-price': '#FFD23F',
      '--flyer-cta': '#FFD23F',
      '--flyer-cta-text': '#0B192C',
      '--flyer-border': 'rgba(255, 210, 63, 0.36)',
      '--flyer-scrim-rgb': '8, 19, 34',
    },
  },
  {
    id: 'garden-emerald',
    name: 'Verde Bosque & Sol',
    swatches: ['#0D3B2A', '#F4D35E', '#FFFFFF'],
    vars: {
      '--flyer-bg': '#0D3B2A',
      '--flyer-surface': 'rgba(13, 59, 42, 0.96)',
      '--flyer-surface-solid': '#0D3B2A',
      '--flyer-card': 'rgba(20, 81, 58, 0.95)',
      '--flyer-text': '#FFFFFF',
      '--flyer-muted': '#D1FAE5',
      '--flyer-hero-text': '#FFFFFF',
      '--flyer-hero-muted': '#E2F8EE',
      '--flyer-accent': '#F4D35E',
      '--flyer-accent-text': '#0D3B2A',
      '--flyer-price': '#F4D35E',
      '--flyer-cta': '#F4D35E',
      '--flyer-cta-text': '#0D3B2A',
      '--flyer-border': 'rgba(244, 211, 94, 0.36)',
      '--flyer-scrim-rgb': '9, 41, 29',
    },
  },
  {
    id: 'urban-terracotta',
    name: 'Carbón & Naranja Vivo',
    swatches: ['#1B1D21', '#F46036', '#FFFFFF'],
    vars: {
      '--flyer-bg': '#1B1D21',
      '--flyer-surface': 'rgba(27, 29, 33, 0.94)',
      '--flyer-surface-solid': '#23262B',
      '--flyer-card': 'rgba(40, 43, 50, 0.94)',
      '--flyer-text': '#FFFFFF',
      '--flyer-muted': '#D1D5DB',
      '--flyer-hero-text': '#FFFFFF',
      '--flyer-hero-muted': '#E5E7EB',
      '--flyer-accent': '#F46036',
      '--flyer-accent-text': '#FFFFFF',
      '--flyer-price': '#F46036',
      '--flyer-cta': '#F46036',
      '--flyer-cta-text': '#FFFFFF',
      '--flyer-border': 'rgba(244, 96, 54, 0.40)',
      '--flyer-scrim-rgb': '20, 22, 26',
    },
  },
  {
    id: 'clean-aqua',
    name: 'Blanco & Verde Agua',
    swatches: ['#FFFFFF', '#0D9488', '#0F172A'],
    vars: {
      '--flyer-bg': '#0F2E2C',
      '--flyer-surface': 'rgba(255, 255, 255, 0.97)',
      '--flyer-surface-solid': '#FFFFFF',
      '--flyer-card': '#ECFDF5',
      '--flyer-text': '#0F172A',
      '--flyer-muted': '#334155',
      '--flyer-hero-text': '#FFFFFF',
      '--flyer-hero-muted': '#E2F8F5',
      '--flyer-accent': '#0D9488',
      '--flyer-accent-text': '#FFFFFF',
      '--flyer-price': '#0D9488',
      '--flyer-cta': '#0D9488',
      '--flyer-cta-text': '#FFFFFF',
      '--flyer-border': 'rgba(13, 148, 136, 0.28)',
      '--flyer-scrim-rgb': '10, 35, 34',
    },
  },
  {
    id: 'tech-cobalt',
    name: 'Blanco & Azul Técnico',
    swatches: ['#FFFFFF', '#0F52BA', '#0A1E36'],
    vars: {
      '--flyer-bg': '#0D2A4D',
      '--flyer-surface': 'rgba(255, 255, 255, 0.97)',
      '--flyer-surface-solid': '#FFFFFF',
      '--flyer-card': '#EEF4FC',
      '--flyer-text': '#0A1E36',
      '--flyer-muted': '#334E68',
      '--flyer-hero-text': '#FFFFFF',
      '--flyer-hero-muted': '#E6EEF8',
      '--flyer-accent': '#0F52BA',
      '--flyer-accent-text': '#FFFFFF',
      '--flyer-price': '#0F52BA',
      '--flyer-cta': '#0F52BA',
      '--flyer-cta-text': '#FFFFFF',
      '--flyer-border': 'rgba(15, 82, 186, 0.24)',
      '--flyer-scrim-rgb': '10, 30, 54',
    },
  },
  {
    id: 'food-fire',
    name: 'Espresso, Rojo & Cheddar',
    swatches: ['#1A0E0C', '#E63946', '#FFB703'],
    vars: {
      '--flyer-bg': '#1A0E0C',
      '--flyer-surface': 'rgba(28, 15, 13, 0.94)',
      '--flyer-surface-solid': '#251310',
      '--flyer-card': 'rgba(46, 23, 19, 0.92)',
      '--flyer-text': '#FFFFFF',
      '--flyer-muted': '#FDE8D7',
      '--flyer-hero-text': '#FFFFFF',
      '--flyer-hero-muted': '#FDE8D7',
      '--flyer-accent': '#FFB703',
      '--flyer-accent-text': '#1A0E0C',
      '--flyer-price': '#FFB703',
      '--flyer-cta': '#E63946',
      '--flyer-cta-text': '#FFFFFF',
      '--flyer-border': 'rgba(255, 183, 3, 0.42)',
      '--flyer-scrim-rgb': '22, 11, 9',
    },
  },
];

export const TEMPLATES = [
  {
    id: 'propio',
    shortName: '1. Mi Anuncio',
    category: 'Vender flyers a $8.000 / $10.000',
    layout: 'agency',
    defaultPaletteId: 'agency-navy',
    defaultBg: './backgrounds/plantilla-1-agencia.jpg',
    defaultZoom: 105,
    defaultOverlay: 45,
    sceneIdea: 'Fondo oscuro minimalista de estudio de diseño con iluminación dorada sutil y mucho espacio limpio',
    fields: {
      brand: 'Aviso Pro',
      brandPlaceholder: 'Tu marca (ej. Aviso Pro)',
      badge: 'ENTREGA < 24 HRS',
      title: 'QUE TU AVISO NO SE VEA SIMPLE',
      subtitle: 'Diseños claros que frenan el scroll y traen mensajes reales. Cero textos enredados.',
      bullets: [
        '1 Flyer claro + texto de venta · $8.000',
        'Combo FB + WhatsApp + texto · $10.000',
        'Pack 2 Avisos distintos + textos · $15.000',
      ],
      contact: 'WhatsApp +56 9 0000 0000 · Listo hoy',
    },
  },
  {
    id: 'desbrozadora',
    shortName: '2. Desbrozadora / Pasto',
    category: 'Maestro chasquilla en patio real',
    layout: 'garden',
    defaultPaletteId: 'garden-emerald',
    defaultBg: './backgrounds/plantilla-2-desbrozadora.jpg',
    defaultZoom: 112,
    defaultShiftY: -8,
    defaultOverlay: 18,
    sceneIdea: 'Maestro chileno con careta protectora cortando pasto largo con desbrozadora a bencina en patio de casa chilena',
    fields: {
      brand: 'Maestro Víctor',
      brandPlaceholder: 'Nombre del maestro o servicio',
      badge: 'PRESUPUESTO GRATIS',
      title: 'CORTE DE PASTO CON DESBROZADORA',
      subtitle: 'Limpieza de sitios, patios y parcelas. Trabajo rápido y parejo en tu sector.',
      bullets: [
        'Desbroce de pasto largo y maleza',
        'Orillado limpio y retiro de restos',
        'Envía foto por WhatsApp y cotiza hoy',
      ],
      contact: 'Agenda hoy · +56 9 0000 0000',
    },
  },
  {
    id: 'canones',
    shortName: '3. Cañones y Leña',
    category: 'Limpieza real de cañón con escobillón',
    layout: 'food',
    defaultPaletteId: 'urban-terracotta',
    defaultBg: './backgrounds/plantilla-3-canones-lena.jpg',
    defaultZoom: 108,
    defaultShiftY: -8,
    defaultOverlay: 22,
    sceneIdea: 'Técnico con guantes y mascarilla limpiando cañón metálico negro de estufa a leña con escobillón deshollinador en casa chilena',
    fields: {
      brand: 'Calor Seguro',
      brandPlaceholder: 'Nombre del servicio',
      badge: 'LIMPIEZA PROFUNDA',
      title: 'LIMPIEZA DE CAÑONES Y ESTUFAS',
      subtitle: 'Deshollinado completo a domicilio con paño protector. Sin ensuciar tu casa.',
      bullets: [
        'Limpieza de cañón, codos y gorro',
        'Revisión de tiraje y sellado seguro',
        'Picado y ordenado de leña opcional',
      ],
      contact: 'WhatsApp +56 9 0000 0000',
    },
  },
  {
    id: 'aseo',
    shortName: '4. Aseo de Casas',
    category: 'Limpieza a domicilio por día u hora',
    layout: 'tech',
    defaultPaletteId: 'clean-aqua',
    defaultBg: './backgrounds/plantilla-4-aseo.jpg',
    defaultZoom: 106,
    defaultShiftY: -6,
    defaultOverlay: 12,
    sceneIdea: 'Departamento o casa chilena ordenada y reluciente después del aseo, mesón de cocina limpio con paño de microfibra y rociador',
    fields: {
      brand: 'Sra. Carmen Aseo',
      brandPlaceholder: 'Nombre de la persona o servicio',
      badge: 'POR DÍA O HORA',
      title: 'ASEO DE CASAS Y DEPARTAMENTOS',
      subtitle: 'Limpieza profunda, ordenada y confiable. Casas particulares y oficinas.',
      bullets: [
        'Cocina, baños, vidrios y pisos a fondo',
        'Aseo general por día o media jornada',
        'Responsabilidad y buenas referencias',
      ],
      contact: 'Reserva por WhatsApp · +56 9 0000 0000',
    },
  },
  {
    id: 'maestro',
    shortName: '5. Gasfitería / Lavadoras',
    category: 'Maestro técnico con llave en terreno',
    layout: 'tech',
    defaultPaletteId: 'tech-cobalt',
    defaultBg: './backgrounds/plantilla-5-maestro.jpg',
    defaultZoom: 102,
    defaultShiftY: -2,
    defaultOverlay: 12,
    sceneIdea: 'Maestro técnico chileno ajustando llave de agua de lavadora con llave francesa y bolso de herramientas en logia chilena real',
    fields: {
      brand: 'Maestro Don Luis',
      brandPlaceholder: 'Nombre del maestro',
      badge: 'VISITA EN EL DÍA',
      title: 'GASFITERÍA Y LAVADORAS',
      subtitle: 'Arreglos rápidos en tu hogar. Presupuesto claro antes de empezar y garantía.',
      bullets: [
        'Fugas de agua, llaves, WC y cañerías',
        'Instalación y reparación de lavadoras',
        'Destape de desagües y mantención general',
      ],
      contact: 'WhatsApp +56 9 0000 0000',
    },
  },
  {
    id: 'fletes',
    shortName: '6. Fletes y Mudanzas',
    category: 'Camioneta para traslados en tu ciudad',
    layout: 'fletes',
    defaultPaletteId: 'agency-navy',
    defaultBg: './backgrounds/plantilla-6-fletes.jpg',
    defaultZoom: 108,
    defaultShiftY: 8,
    defaultOverlay: 14,
    sceneIdea: 'Camioneta blanca pick-up cargada con cajas de mudanza cerradas y frazadas protectoras en calle residencial chilena de día',
    fields: {
      brand: 'Fletes Express',
      brandPlaceholder: 'Nombre del transporte',
      badge: 'COTIZA AL TIRO',
      title: 'FLETES Y MUDANZAS EN TU COMUNA',
      subtitle: 'Traslados seguros, puntuales y cuidadosos. Camioneta amplia disponible hoy.',
      bullets: [
        'Cambios de casa, piezas y oficinas',
        'Retiro de compras y electrodomésticos',
        'Carguío cuidadoso con frazadas y amarre',
      ],
      contact: 'Cotiza por WhatsApp · +56 9 0000 0000',
    },
  },
  {
    id: 'comida',
    shortName: '7. Comida / Completos',
    category: 'Promo del día / colaciones',
    layout: 'food',
    defaultPaletteId: 'food-fire',
    defaultBg: './backgrounds/plantilla-7-comida.jpg',
    defaultZoom: 106,
    defaultOverlay: 32,
    sceneIdea: 'Dos completos italianos chilenos bien cargados con palta fresca, tomate picado y mayo junto a papas fritas doradas',
    fields: {
      brand: 'Ruta Sabor',
      brandPlaceholder: 'Nombre del local o emprendimiento',
      badge: 'SOLO $8.990',
      title: '2 COMPLETOS + PAPAS + BEBIDA',
      subtitle: 'Promo fin de semana: italianos gigantes con palta fresca y papas grandes.',
      bullets: [
        'Preparados al momento, pan calentito',
        'Retiro rápido sin esperas',
        'Delivery directo en todo el sector',
      ],
      contact: 'Pide al WhatsApp · +56 9 0000 0000',
    },
  },
];

export const SALES_CHANNELS = [
  { id: 'facebook', label: 'Publicación Grupos Facebook' },
  { id: 'gancho-muestra', label: 'Mensaje Gancho (mandar Muestra)' },
  { id: 'yapo-ml', label: 'Aviso Yapo / Mercado Libre' },
  { id: 'whatsapp', label: 'Respuesta rápida WhatsApp' },
];

export function buildLocalSalesCopy(state, channelId) {
  const brand = state.brand.trim() || 'Tu Negocio';
  const title = state.title.trim() || 'Servicio Profesional';
  const subtitle = state.subtitle.trim();
  const bullets = state.bullets.map((b) => b.trim()).filter(Boolean);
  const badge = state.badge.trim();
  const contact = state.contact.trim() || 'Escríbenos por WhatsApp';
  const bulletText = bullets.map((b) => `• ${b}`).join('\n');

  if (state.templateId === 'propio') {
    if (channelId === 'gancho-muestra') {
      return `Hola, ¿qué tal? Vi tu aviso recién en el grupo y te armé esta muestra de flyer con tus datos para que tu publicación llame más la atención en celular (te la mando con marca de agua "MUESTRA" para que la veas primero).

Si te gusta cómo quedó, hoy mismo te la entrego limpia en alta calidad + el texto de venta listo para publicar por $8.000 (o por $10.000 te entrego el combo completo: cuadrado para Facebook + vertical para Estados de WhatsApp + texto).

¿Le cambiamos algún teléfono o precio para dejártela lista?`;
    }

    if (channelId === 'yapo-ml') {
      const isMl = state.agencyPack === 'ml';
      return `${title} — ${brand}

Dale otra imagen a tu negocio o servicio y deja atrás los avisos planos o los flyers llenos de texto que marean y nadie lee en el celular.

En ${brand} diseñamos flyers claros, ordenados y 100% legibles + el texto de venta redactado listo para copiar y publicar.

Opciones disponibles (entrega hoy mismo / menos de 24 horas):
• 1 Flyer profesional + texto de venta: ${isMl ? '$10.000' : '$8.000'}
• Combo Facebook + Estado WhatsApp + texto: ${isMl ? '$12.000' : '$10.000'}
• Pack 2 Avisos distintos + textos listos: ${isMl ? '$18.000' : '$15.000'}

Ideal para: corte de pasto con desbrozadora, limpieza de cañones, leña, aseo a domicilio, gasfitería, fletes, lavadoras y comida casera.
Servicio 100% digital a todo Chile (incluye hasta 2 ajustes simples).`;
    }

    if (channelId === 'whatsapp') {
      return `Hola, ¿qué tal? Gracias por escribirme. Te mando unos ejemplos para que veas el estilo limpio que hacemos en ${brand} (cero diseños enredados).

Un flyer claro + el texto de venta listo para copiar sale $8.000, y por $10.000 te llevas el combo completo (formato cuadrado para Facebook + vertical para Estados de WhatsApp + texto), listo hoy mismo.

Cuéntame, ¿de qué es tu servicio o qué quieres promocionar?`;
    }

    // facebook default para propio
    return `Que tu aviso no se vea simple: dale otro look a tus publicaciones.

Hoy los grupos están llenos de avisos de puro texto que nadie mira o flyers hechos a la rápida con letras raras que marean. Si tu publicación no se entiende en 3 segundos en el celular, la gente pasa de largo.

En ${brand} te diseñamos flyers claros, ordenados y llamativos + el texto de venta listo para publicar en Facebook y WhatsApp:

${bulletText}

Entrega en el día (incluye hasta 2 ajustes).
Sirve para cualquier oficio: corte de pasto, limpieza de cañones, leña, aseo de casas, gasfitería, fletes, lavadoras, comida casera y pymes.

Escríbeme directo aquí: ${contact}`;
  }

  // Para cualquier plantilla de oficio / cliente (desbrozadora, cañones, aseo, maestro, fletes, comida)
  if (channelId === 'gancho-muestra') {
    return `Hola, ¿cómo estás? Vi tu publicación ofreciendo "${title.toLowerCase()}" y me tomé unos minutos para armarte esta muestra sin compromiso, pensada para que se lea clarito en celular y frene la vista cuando la gente revisa Facebook.

Si te sirve, hoy mismo te la entrego sin la marca de agua "MUESTRA" + el texto de venta redactado listo para copiar por $8.000 (o por $10.000 en los dos formatos: Facebook y Estados de WhatsApp).

¿Te gustaría que le ajustemos tu nombre, comuna o teléfono para dejártelo listo?`;
  }

  if (channelId === 'yapo-ml') {
    return `${title}${badge ? ` (${badge})` : ''} — ${brand}

${subtitle}

¿Qué incluye nuestro servicio?
${bulletText}

Atención responsable, rápida y con trato directo.
${contact}`;
  }

  if (channelId === 'whatsapp') {
    return `Hola, gracias por comunicarte con ${brand}. Realizamos ${title.toLowerCase()}.

${bulletText}

Cuéntanos en qué sector/comuna estás o mándanos una foto para darte el valor exacto al tiro.`;
  }

  // Publicación para Grupos de Facebook para el cliente
  return `${title}${badge ? ` — ${badge}` : ''}

${subtitle}

En ${brand} te ayudamos con:
${bulletText}

Atención seria, puntual y directa en tu sector.
Consultas y reservas directo aquí: ${contact}`;
}
