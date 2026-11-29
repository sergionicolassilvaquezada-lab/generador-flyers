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
      'Flyer + texto de venta · $8.000',
      'Combo Facebook + WhatsApp · $10.000',
      'Pack 2 avisos distintos · $15.000',
    ],
    contact: 'WhatsApp +56 9 0000 0000',
  },
  ml: {
    id: 'ml',
    label: 'Precios Mercado Libre',
    bullets: [
      'Flyer + texto de venta · $10.000',
      'Combo Facebook + WhatsApp · $12.000',
      'Pack 2 avisos distintos · $18.000',
    ],
    contact: 'Escríbeme por el chat · Listo hoy',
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
      '--flyer-on-dark': '#5EEAD4',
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
      '--flyer-on-dark': '#60A5FA',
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

/**
 * 7 composiciones realmente distintas. Cualquier rubro puede usar cualquier estilo,
 * así dos clientes del mismo pueblo nunca quedan con el mismo aviso.
 */
export const LAYOUTS = [
  { id: 'fade', name: 'Foto + pie degradado', hint: 'Foto grande arriba, texto corto abajo' },
  { id: 'topband', name: 'Titular arriba', hint: 'Banda de color arriba y franja fina abajo' },
  { id: 'side', name: 'Panel lateral', hint: 'Texto a un lado, foto libre al otro' },
  { id: 'stamp', name: 'Marco + sello', hint: 'Sello redondo y franja fina (no usa subtítulo)' },
  { id: 'ticket', name: 'Tarjeta flotante', hint: 'Tarjeta arriba, centro de la foto despejado' },
  { id: 'promo', name: 'Oferta impacto', hint: 'Precio girado y titular gigante' },
  { id: 'agency', name: 'Lista de precios', hint: 'Para mostrar packs con su precio' },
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
    defaultOverlay: 20,
    sceneIdea: 'Fondo oscuro minimalista de estudio de diseño con iluminación dorada sutil y mucho espacio limpio',
    fields: {
      brand: 'Aviso Pro',
      brandPlaceholder: 'Tu marca (ej. Aviso Pro)',
      badge: 'LISTO HOY',
      title: 'TU AVISO VA A VENDER EL DOBLE',
      subtitle: 'Flyers que frenan el scroll y llenan tu WhatsApp de clientes.',
      bullets: [
        'Flyer + texto de venta · $8.000',
        'Combo Facebook + WhatsApp · $10.000',
        'Pack 2 avisos distintos · $15.000',
      ],
      contact: 'WhatsApp +56 9 0000 0000',
    },
  },
  {
    id: 'desbrozadora',
    shortName: '2. Desbrozadora / Pasto',
    category: 'Maestro chasquilla en patio real',
    layout: 'fade',
    defaultPaletteId: 'garden-emerald',
    defaultBg: './backgrounds/plantilla-2-desbrozadora.jpg',
    defaultZoom: 112,
    defaultShiftY: -8,
    defaultOverlay: 0,
    sceneIdea: 'Maestro chileno con careta protectora cortando pasto largo con desbrozadora a bencina en patio de casa chilena',
    fields: {
      brand: 'Maestro Víctor',
      brandPlaceholder: 'Nombre del maestro o servicio',
      badge: 'COTIZA GRATIS',
      title: 'TU PATIO IMPECABLE EN 1 DÍA',
      subtitle: 'Sitios, patios y parcelas. Llego hoy mismo a tu sector.',
      bullets: ['Pasto largo y maleza', 'Orillado parejo', 'Retiro de restos'],
      contact: '+56 9 0000 0000',
    },
  },
  {
    id: 'canones',
    shortName: '3. Cañones y Leña',
    category: 'Limpieza real de cañón con escobillón',
    layout: 'topband',
    defaultPaletteId: 'urban-terracotta',
    defaultBg: './backgrounds/plantilla-3-canones-lena.jpg',
    defaultZoom: 100,
    defaultShiftY: 10,
    defaultOverlay: 0,
    sceneIdea: 'Técnico con guantes y mascarilla limpiando cañón metálico negro de estufa a leña con escobillón deshollinador en casa chilena',
    fields: {
      brand: 'Calor Seguro',
      brandPlaceholder: 'Nombre del servicio',
      badge: 'AGENDA ANTES DEL FRÍO',
      title: 'CAÑÓN LIMPIO, CASA SEGURA',
      subtitle: 'Tu estufa tira como nueva y sin ensuciar tu casa.',
      bullets: ['Cañón, codos y gorro', 'Revisión de tiraje', 'Leña a pedido'],
      contact: '+56 9 0000 0000',
    },
  },
  {
    id: 'aseo',
    shortName: '4. Aseo de Casas',
    category: 'Limpieza a domicilio por día u hora',
    layout: 'ticket',
    defaultPaletteId: 'clean-aqua',
    defaultBg: './backgrounds/plantilla-4-aseo.jpg',
    defaultZoom: 106,
    defaultShiftY: -6,
    defaultOverlay: 0,
    sceneIdea: 'Departamento o casa chilena ordenada y reluciente después del aseo, mesón de cocina limpio con paño de microfibra y rociador',
    fields: {
      brand: 'Sra. Carmen Aseo',
      brandPlaceholder: 'Nombre de la persona o servicio',
      badge: 'CUPOS ESTA SEMANA',
      title: 'TU CASA RELUCIENTE SIN MOVER UN DEDO',
      subtitle: 'Aseo profundo por día o por hora. Confianza total.',
      bullets: ['Cocina y baños a fondo', 'Vidrios y pisos', 'Con referencias'],
      contact: '+56 9 0000 0000',
    },
  },
  {
    id: 'maestro',
    shortName: '5. Gasfitería / Lavadoras',
    category: 'Maestro técnico con llave en terreno',
    layout: 'stamp',
    defaultPaletteId: 'tech-cobalt',
    defaultBg: './backgrounds/plantilla-5-maestro.jpg',
    defaultZoom: 102,
    defaultShiftY: 8,
    defaultOverlay: 0,
    sceneIdea: 'Maestro técnico chileno ajustando llave de agua de lavadora con llave francesa y bolso de herramientas en logia chilena real',
    fields: {
      brand: 'Maestro Don Luis',
      brandPlaceholder: 'Nombre del maestro',
      badge: 'VISITA EN EL DÍA',
      title: 'GASFÍTER EN TU CASA HOY MISMO',
      subtitle: 'Fugas, lavadoras y destapes resueltos a la primera.',
      bullets: ['Fugas y llaves', 'Lavadoras', 'Destapes'],
      contact: '+56 9 0000 0000',
    },
  },
  {
    id: 'fletes',
    shortName: '6. Fletes y Mudanzas',
    category: 'Camioneta para traslados en tu ciudad',
    layout: 'side',
    defaultPaletteId: 'agency-navy',
    defaultBg: './backgrounds/plantilla-6-fletes.jpg',
    defaultZoom: 100,
    defaultShiftY: -4,
    defaultOverlay: 0,
    sceneIdea: 'Camioneta blanca pick-up cargada con cajas de mudanza cerradas y frazadas protectoras en calle residencial chilena de día',
    fields: {
      brand: 'Fletes Express',
      brandPlaceholder: 'Nombre del transporte',
      badge: 'DISPONIBLE HOY',
      title: 'FLETES Y MUDANZAS AL TIRO',
      subtitle: 'Tus cosas llegan enteras y a la hora.',
      bullets: ['Cambios de casa', 'Retiro de compras', 'Carga con amarre'],
      contact: '+56 9 0000 0000',
    },
  },
  {
    id: 'comida',
    shortName: '7. Comida / Completos',
    category: 'Promo del día / colaciones',
    layout: 'promo',
    defaultPaletteId: 'food-fire',
    defaultBg: './backgrounds/plantilla-7-comida.jpg',
    defaultZoom: 106,
    defaultOverlay: 0,
    sceneIdea: 'Dos completos italianos chilenos bien cargados con palta fresca, tomate picado y mayo junto a papas fritas doradas',
    fields: {
      brand: 'Ruta Sabor',
      brandPlaceholder: 'Nombre del local o emprendimiento',
      badge: 'SOLO $8.990',
      title: '2 COMPLETOS + PAPAS + BEBIDA',
      subtitle: 'Los italianos más cargados del sector. Pide antes que se acaben.',
      bullets: ['Pan calentito', 'Retiro sin espera', 'Delivery al sector'],
      contact: 'Pide al +56 9 0000 0000',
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
  const bulletText = bullets.map((b) => `✅ ${b}`).join('\n');

  if (state.templateId === 'propio') {
    const isMl = state.agencyPack === 'ml';
    const p1 = isMl ? '$10.000' : '$8.000';
    const p2 = isMl ? '$12.000' : '$10.000';
    const p3 = isMl ? '$18.000' : '$15.000';

    if (channelId === 'gancho-muestra') {
      return `Hola, ¿qué tal? Vi tu aviso en el grupo y te armé esta muestra con tus datos. Así se ve un aviso que la gente SÍ se detiene a mirar (va con marca de agua "MUESTRA" para que la veas primero).

Con este diseño vas a recibir muchos más mensajes que con el aviso actual. Te lo entrego limpio hoy mismo + el texto de venta listo para pegar por ${p1}, o el combo Facebook + Estado de WhatsApp por ${p2}.

¿Te lo dejo listo con tu número para que empieces a recibir clientes hoy?`;
    }

    if (channelId === 'yapo-ml') {
      return `${title} — ${brand}

¿Publicas y nadie te escribe? El problema no es tu servicio, es tu aviso. Un flyer claro y llamativo hace que te escriban todos los días.

En ${brand} te entregamos un aviso ganador + el texto de venta listo para publicar:
✅ 1 Flyer + texto de venta: ${p1}
✅ Combo Facebook + Estado WhatsApp + texto: ${p2}
✅ Pack 2 avisos distintos + textos: ${p3}

⚡ Listo HOY mismo. Diseño único para tu negocio, nadie más tendrá el mismo.
Ideal para: corte de pasto, cañones, leña, aseo, gasfitería, fletes, comida y cualquier emprendimiento.`;
    }

    if (channelId === 'whatsapp') {
      return `¡Hola! Gracias por escribir 🙌 Te mando ejemplos de avisos que hacemos en ${brand}: claros, llamativos y hechos para que te llegue más gente.

Flyer + texto de venta listo para pegar: ${p1}
Combo Facebook + Estado WhatsApp: ${p2}
Te lo entrego HOY.

Cuéntame, ¿qué servicio o producto quieres vender?`;
    }

    return `🚀 ¿PUBLICAS Y NADIE TE ESCRIBE? Tu aviso es el problema.

Los grupos están llenos de avisos con mucho texto que nadie lee. La gente pasa de largo en 2 segundos. Con un flyer bien hecho, te detienen, te entienden y te escriben.

En ${brand} te hacemos un aviso ganador que te trae clientes:
${bulletText}

⚡ Listo HOY. Diseño único para tu negocio.
👉 Corte de pasto, cañones, aseo, gasfitería, fletes, comida… ¡lo que vendas!

Escríbeme ahora y empieza a recibir mensajes: ${contact}`;
  }

  // Plantillas de clientes (oficios)
  if (channelId === 'gancho-muestra') {
    return `Hola, ¿cómo estás? Vi tu publicación de "${title.toLowerCase()}" y te armé esta muestra para que tu aviso destaque por sobre todos los demás del grupo.

Con un diseño así la gente se detiene, entiende al tiro lo que haces y te escribe. Te lo entrego hoy sin la marca de agua "MUESTRA" + el texto de venta listo para pegar por $8.000 (o $10.000 con el formato para Estados de WhatsApp).

¿Te lo dejo listo con tu número y tu comuna?`;
  }

  if (channelId === 'yapo-ml') {
    return `${title}${badge ? ` — ${badge}` : ''} | ${brand}

${subtitle}

${bulletText}

⭐ El servicio que tus vecinos recomiendan.
📲 Escribe ahora y te respondo al tiro: ${contact}`;
  }

  if (channelId === 'whatsapp') {
    return `¡Hola! Gracias por escribir a ${brand} 🙌

${bulletText}

Mándame una foto o dime tu comuna y te doy el precio al tiro. ¡Tengo horas disponibles esta semana!`;
  }

  return `🔥 ${title}${badge ? ` — ${badge}` : ''}

${subtitle}

${bulletText}

⭐ Trabajo garantizado. Cientos de vecinos ya confían en ${brand}.
⏰ Cupos limitados esta semana, ¡reserva el tuyo!

📲 Escribe AHORA: ${contact}`;
}
