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
  card: {
    id: 'card',
    label: 'Tarjeta 9 × 5 cm',
    sublabel: '1260 × 700 · Lista para imprenta',
    width: 1260,
    height: 700,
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
      'Flyer + texto vendedor · $8.000',
      'Combo Facebook + WhatsApp · $10.000',
      'Pack Full + Tarjeta imprenta · $15.000',
    ],
    contact: 'WhatsApp +56 9 0000 0000',
  },
  ml: {
    id: 'ml',
    label: 'Precios Mercado Libre',
    bullets: [
      'Flyer + texto vendedor · $10.000',
      'Combo Facebook + WhatsApp · $12.000',
      'Pack Full + Tarjeta imprenta · $18.000',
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
        'Flyer + texto vendedor · $8.000',
        'Combo Facebook + WhatsApp · $10.000',
        'Pack Full + Tarjeta imprenta · $15.000',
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
      return `¡Hola! ¿Cómo estás? 👋 Vi tu publicación en el grupo y te armé esta muestra con tus datos para que veas cómo puede lucir tu trabajo (va con marca de agua "MUESTRA" solo de vista previa).

🔥 Con una imagen así la gente SÍ frena en el celular, entiende al tiro tu servicio y te escribe mucho más. Tú dedícate a hacer lo que mejor sabes hacer, nosotros nos encargamos de atraer a tus clientes 💪

✅ Flyer en alta calidad + texto vendedor listo para copiar: ${p1}
✅ Combo Facebook + Estado de WhatsApp + texto: ${p2}
✅ Pack Full + Tarjeta de presentación lista para imprenta: ${p3}

📲 Trabajo 100% digital (te dejamos todo listo para publicar desde tu casa o llevar directo a una imprenta). ¿Le ponemos tu número para dejártelo listo hoy mismo?`;
    }

    if (channelId === 'yapo-ml') {
      return `🚀 DALE OTRA PERSPECTIVA A TU TRABAJO Y CONSIGUE MÁS CLIENTES — ${brand}

¿Cansado de publicar y que casi nadie pregunte? 😓 El problema no es tu trabajo, es cómo se ve tu aviso. Mándanos tu foto (o cuéntanos qué haces) y nosotros hacemos todo el resto.

Tú dedícate a lo que mejor sabes hacer, nosotros nos enfocamos en atraer tus clientes 🎯 Nos adaptamos a CUALQUIER rubro, oficio o negocio:

✅ Flyer profesional + texto vendedor listo: ${p1}
✅ Combo Facebook + Estado WhatsApp + texto: ${p2}
✅ Pack Full + Diseño de Tarjeta de Presentación (9×5 cm): ${p3}

💡 Servicio 100% DIGITAL (no entregamos papel físico): recibes tus archivos en alta resolución en tu celular, listos para publicar desde la comodidad de tu casa o llevar directo a cualquier imprenta por un módico precio.
⚡ Entrega HOY mismo. Diseño único para que no te veas igual a tu competencia.`;
    }

    if (channelId === 'whatsapp') {
      return `¡Hola! Qué bueno que me escribes 🙌✨ En ${brand} nos encargamos de darle otra imagen a tu trabajo para que consigas muchos más clientes, mientras tú solo te dedicas a lo tuyo.

Solo me mandas una foto de tu pega (o me cuentas qué ofreces) y yo hago todo el resto 🔥:
✅ Flyer + texto vendedor listo: ${p1}
✅ Combo Facebook + Estado WhatsApp: ${p2}
✅ Pack Full + Tarjeta de presentación lista para imprenta: ${p3}

📲 Es 100% digital (listo hoy mismo para publicar desde tu casa o imprimir en cualquier imprenta). Cuéntame, ¿a qué rubro te dedicas?`;
    }

    return `🔥 ¿CANSADO DE NO ENCONTRAR CLIENTES? ¡Déjanos ayudarte con tu imagen y empieza a llenar tu WhatsApp! 📲💥

Si publicas y la gente pasa de largo, tu aviso te está haciendo perder plata. Dale otra perspectiva a tu trabajo con una publicidad que se vea profesional, clara y vendedora desde el primer segundo 🚀

📸 ¡SOLO ENVÍANOS TU FOTO Y NOSOTROS HACEMOS EL RESTO!
Nosotros nos enfocamos en atraer tus clientes mientras tú solo te dedicas a hacer lo que mejor sabes hacer 🛠️✨

🌎 Nos adaptamos a CUALQUIER rubro u oficio (jardinería, aseo, gasfitería, fletes, cañones, comida, pymes y más):
${bulletText}

🪪 ¡También dejamos lista tu TARJETA DE PRESENTACIÓN por un módico precio!
💻 Trabajo 100% DIGITAL (no entregamos papel): te dejamos todo listo en alta calidad para publicar desde la comodidad de tu casa o llevar directo a cualquier imprenta.

📩 Escríbeme AHORA y recibe tu publicidad hoy mismo 👉 ${contact}`;
  }

  // Plantillas de clientes (oficios)
  if (channelId === 'gancho-muestra') {
    return `¡Hola! ¿Cómo estás? 👋 Vi tu aviso de "${title.toLowerCase()}" y te preparé esta muestra para que veas otra perspectiva de tu trabajo en redes (tiene marca de agua "MUESTRA" por mientras).

🔥 Con un diseño así tus vecinos frenan al tiro y te escriben directo. Tú dedícate a tu pega, yo te dejo lista la publicidad + el texto vendedor por $8.000 (o $10.000 con formato para Estados de WhatsApp, y si quieres te dejo lista también tu tarjeta de presentación digital para imprenta 🙌).

¿Le ajustamos tu teléfono y comuna para entregártelo hoy mismo?`;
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

export function buildGeminiMasterPrompt(state) {
  const brand = state?.brand?.trim() || 'Aviso Pro';
  return `Actúa como mi socio experto en ventas, publicidad directa y diseño para oficios y pymes en Chile.

CONTEXTO DE MI NEGOCIO ("${brand}"):
- Vendo diseño de publicidad 100% digital (no entrego papel físico: entrego archivos PNG en alta resolución listos para publicar desde casa o llevar a cualquier imprenta).
- Mi herramienta web propia ya está funcionando en línea aquí: https://sergionicolassilvaquezada-lab.github.io/generador-flyers/
- Mi herramienta exporta en 3 formatos exactos:
  1) Cuadrado 1080×1080 (Facebook, Marketplace, Yapo, Mercado Libre)
  2) Vertical 1080×1920 (Estados de WhatsApp / Historias)
  3) Tarjeta de presentación 9×5 cm en 1260×700 px (lista para imprenta)
- Tiene 7 estilos visuales intercambiables y marca de agua "MUESTRA" para mandar previos antes del pago.
- Mis precios en Chile:
  • $8.000: 1 Flyer profesional + texto vendedor listo para copiar y pegar.
  • $10.000: Combo Flyer Cuadrado (FB) + Vertical (Estados WhatsApp) + texto vendedor.
  • $15.000: Pack Full (Combo FB + WhatsApp + Diseño de Tarjeta de Presentación 9×5 cm lista para imprenta + textos).

REGLAS CUANDO TE PIDA UN ENCARGO DE UN CLIENTE:
Cada vez que yo te diga el rubro o los datos de un cliente (ej: "me habló una señora que hace aseo", "un maestro que limpia cañones", "alguien que vende colaciones"), entrégame SIEMPRE todo ordenado así:
1. TEXTOS CORTOS PARA PEGAR EN MI GENERADOR (sin pasarse de largo):
   - Nombre / Marca sugerida (2-3 palabras)
   - Etiqueta / Oferta corta (máx 3 palabras, ej: VISITA HOY / COTIZA GRATIS)
   - Título principal potente y vendedor (máx 6 palabras)
   - Subtítulo directo al beneficio (1 línea corta)
   - 3 viñetas cortísimas (2 a 4 palabras cada una)
2. TEXTO DE VENTA CON EMOJIS Y GANCHO FUERTE para que mi cliente publique en Grupos de Facebook y WhatsApp (tono chileno natural, persuasivo y directo a cerrar ventas).
3. PROMPT DE FOTO REAL CHILENA (si el cliente no me mandó buena foto) para generar la imagen de fondo en Gemini / Google Flow: escena cotidiana chilena real haciendo el trabajo, buena luz, y recalcando CERO TEXTO, CERO LETRAS Y CERO NÚMEROS dentro de la foto.

Confírmame en 2 líneas que entendiste mi negocio y pregúntame cuál es el primer cliente o publicación que vamos a sacar hoy.`;
}
