export const IMAGE_MODELS = [
  {
    id: 'gemini-3-pro-image',
    label: 'Gemini 3 Pro Image (Nano Banana Pro · Máxima calidad)',
  },
  {
    id: 'gemini-nano-banana-2.1',
    label: 'Nano Banana 2.1 (Alta eficiencia · Nuevo)',
  },
  {
    id: 'gemini-3.1-flash-image',
    label: 'Gemini 3.1 Flash Image (Rápido)',
  },
];

export const TEXT_MODELS = [
  { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash (Recomendado)' },
  { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite (Ultra rápido)' },
  { id: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen (Nuevo)' },
];

export function buildChileanPhotoPrompt(sceneSpanish) {
  const cleanScene = String(sceneSpanish || '').trim() || 'oficio o servicio a domicilio en Chile';
  return [
    `Fotografía realista auténtica tomada en Chile: ${cleanScene}.`,
    'Ambiente cotidiano chileno real (no mansión de lujo ni estudio artificial), luz natural limpia, colores reales y nítidos, encuadre vertical 3:4 con aire visual para colocar texto encima.',
    'IMPORTANTE: Cero texto, cero letras, cero números, cero letreros, cero patentes ni marcas de agua dentro de la imagen.',
  ].join(' ');
}

function translateGoogleApiError(status, rawMessage) {
  const msg = String(rawMessage || '');
  const lower = msg.toLowerCase();

  if (status === 400 && lower.includes('api key')) {
    return 'La API Key de Google AI Studio parece inválida. Revísala en aistudio.google.com/apikey.';
  }
  if (status === 403 || lower.includes('billing') || lower.includes('tier') || lower.includes('quota')) {
    return 'Google AI Studio requiere facturación activa o cuota disponible para usar este modelo por API. Tip: usa el botón "Copiar prompt para Google Flow", genera la foto directo en Flow/Gemini Pro y súbela aquí.';
  }
  if (status === 404) {
    return `El modelo seleccionado no está habilitado en tu cuenta (${msg}). Prueba cambiando de modelo o usa Google Flow.`;
  }
  return msg || `Error de conexión con Google (código ${status}).`;
}

export async function testGoogleConnection(apiKey) {
  const key = String(apiKey || '').trim();
  if (!key) throw new Error('Ingresa tu API Key de Google AI Studio primero.');

  const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=100', {
    headers: { 'x-goog-api-key': key },
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(translateGoogleApiError(res.status, errBody?.error?.message));
  }

  const data = await res.json();
  const names = (data.models || []).map((m) => String(m.name || '').replace('models/', ''));
  return {
    totalModels: names.length,
    availableModels: names,
  };
}

export async function generateBackgroundWithGoogle({ apiKey, modelId, sceneIdea, aspectRatio = '3:4' }) {
  const key = String(apiKey || '').trim();
  if (!key) {
    throw new Error('Pega tu API Key de Google AI Studio primero, o usa "Copiar prompt para Google Flow".');
  }

  const prompt = buildChileanPhotoPrompt(sceneIdea);
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    modelId
  )}:generateContent`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': key,
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseModalities: ['IMAGE'],
        imageConfig: {
          aspectRatio,
        },
      },
    }),
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(translateGoogleApiError(response.status, payload?.error?.message));
  }

  const parts = payload?.candidates?.[0]?.content?.parts || [];
  const imagePart = parts.find((p) => p.inlineData?.data);
  if (!imagePart) {
    throw new Error('Google no devolvió una imagen en la respuesta. Intenta reformular la escena o usar Google Flow.');
  }

  const mimeType = imagePart.inlineData.mimeType || 'image/png';
  return `data:${mimeType};base64,${imagePart.inlineData.data}`;
}

export async function generateSalesCopyWithGoogle({ apiKey, textModel, state, channelId }) {
  const key = String(apiKey || '').trim();
  if (!key) {
    throw new Error('Pega tu API Key de Google AI Studio primero para redactar con Gemini.');
  }

  const channelInstructions = {
    facebook:
      'Publicación para Grupos de Facebook en Chile: gancho potente en la primera línea que frene el scroll, beneficio claro, urgencia (cupos limitados, solo esta semana) y llamado a escribir YA al WhatsApp.',
    'gancho-muestra':
      'Mensaje corto por Messenger o WhatsApp para alguien que publicó un aviso simple: dile que le armaste una muestra con marca de agua "MUESTRA", que con ese diseño le van a escribir muchos más clientes, y que por $8.000 se la entregas limpia hoy + texto listo (o $10.000 el combo Facebook + Estado de WhatsApp). Cierra con una pregunta que invite a decir que sí.',
    'yapo-ml':
      'Aviso para Yapo.cl o Mercado Libre Chile: título vendedor, beneficio principal arriba, bullets claros de qué incluye y cierre con urgencia para contactar.',
    whatsapp:
      'Respuesta rápida por WhatsApp cuando un cliente pregunta precio o info: cercana, segura, que transmita que es la mejor opción y que lo empuje a agendar hoy.',
  };

  const prompt = `Eres un copywriter de respuesta directa experto en vender servicios locales en Chile. Redacta un texto de venta AGRESIVO y persuasivo, listo para copiar y pegar, en español chileno natural (cercano, como habla la gente, sin palabras rebuscadas).

Tono: seguro y vendedor, como la publicidad de las grandes marcas. Usa promesas fuertes de resultado (más clientes, trabajo impecable, el mejor del sector, respuesta al tiro), urgencia y prueba social. Nada de frases tímidas ni advertencias.

Canal objetivo: ${channelInstructions[channelId] || channelInstructions.facebook}

Datos exactos del flyer actual:
- Marca o nombre: ${state.brand || 'Sin marca'}
- Etiqueta destacada: ${state.badge || 'Ninguna'}
- Título del servicio/aviso: ${state.title}
- Subtítulo: ${state.subtitle}
- Puntos clave: ${state.bullets.filter(Boolean).join(' | ')}
- Contacto: ${state.contact}

Reglas:
1. Primera línea = gancho que frene el scroll (pregunta o promesa fuerte).
2. Máximo 110 palabras, párrafos cortos fáciles de leer en celular. Puedes usar 3 a 6 emojis útiles (✅ 📲 🔥 ⏰).
3. Mantén los precios, teléfono y nombre exactos de arriba (no inventes precios distintos).
4. Termina con un llamado a la acción directo para escribir al WhatsApp.
5. Devuelve solo el texto listo para publicar, sin explicaciones previas.`;

  const fallbackOrder = [
    textModel,
    ...TEXT_MODELS.map((m) => m.id).filter((id) => id !== textModel),
    'gemini-3-flash-preview',
    'gemini-2.5-flash',
  ];

  let lastError = null;
  for (const model of fallbackOrder) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent`;

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': key,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.85,
        },
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      const text = (data?.candidates?.[0]?.content?.parts || [])
        .map((p) => p.text || '')
        .join('')
        .trim();
      if (text) return { text, modelUsed: model };
    } else {
      lastError = translateGoogleApiError(res.status, data?.error?.message);
      if (res.status !== 404) break;
    }
  }

  throw new Error(lastError || 'No se pudo generar el texto con Gemini.');
}
