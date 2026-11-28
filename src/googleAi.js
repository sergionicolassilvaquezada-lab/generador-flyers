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
      'Publicación para Grupos de Facebook en Chile (cercana, directa, clara en 3 segundos, ideal para que maestros, pymes o vecinos escriban al WhatsApp).',
    'gancho-muestra':
      'Mensaje corto y amable por Messenger o WhatsApp para enviarle a alguien que publicó un aviso simple, contándole que le armaste una muestra sin compromiso con marca de agua "MUESTRA" y que por $8.000 se la entregas limpia + texto listo (o por $10.000 el combo cuadrado para Facebook + vertical para Estados de WhatsApp).',
    'yapo-ml':
      'Descripción ordenada y profesional para publicar en Yapo.cl o Mercado Libre Chile (sin relleno, bullets claros, qué incluye y cómo se coordina).',
    whatsapp:
      'Respuesta cordial y humana para contestar cuando un cliente pregunta precio o info por WhatsApp (corta, amable, con llamado a acción claro).',
  };

  const prompt = `Redacta un texto de venta listo para copiar y pegar en español chileno natural (sin sonar como robot, sin exceso de emojis ni palabras rebuscadas).

Canal objetivo: ${channelInstructions[channelId] || channelInstructions.facebook}

Datos exactos del flyer actual:
- Marca o nombre: ${state.brand || 'Sin marca'}
- Etiqueta destacada: ${state.badge || 'Ninguna'}
- Título del servicio/aviso: ${state.title}
- Subtítulo: ${state.subtitle}
- Puntos clave: ${state.bullets.filter(Boolean).join(' | ')}
- Contacto: ${state.contact}

Reglas:
1. Usa máximo 120 palabras, párrafos cortos fáciles de leer en celular.
2. Mantén los precios y datos exactos que aparecen arriba (no inventes precios distintos).
3. Devuelve solo el texto listo para copiar y publicar, sin explicaciones previas.`;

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
          temperature: 0.7,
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
