import { FORMATS, LAYOUTS, PALETTES } from './data/presets.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Splits a bullet like "Flyer + texto · $8.000" into { label, price }
 * when there is a trailing price segment after "·" or "|".
 */
function parseBullet(rawText) {
  const clean = String(rawText ?? '').trim();
  if (!clean) return { label: '', price: '' };

  const sepMatch = clean.match(/^(.+?)\s*[·|]\s*(\$\s*[\d.,]+.*)$/);
  if (sepMatch) {
    return { label: sepMatch[1].trim(), price: sepMatch[2].trim() };
  }
  return { label: clean, price: '' };
}

const WHATSAPP_SVG = `
  <svg class="fx-wa-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.82 14.01c-.25.7-1.44 1.34-2 1.42-.52.08-1.18.11-1.91-.12-.44-.14-1.01-.33-1.74-.64-3.06-1.32-5.06-4.41-5.21-4.61-.15-.2-1.24-1.65-1.24-3.15s.79-2.23 1.07-2.54c.28-.3.61-.38.81-.38.2 0 .41.01.59.01.19 0 .44-.07.69.53.25.61.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.46.54-.15.15-.31.32-.13.62.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.36.07.12.07.73-.18 1.43z"/>
  </svg>
`;

const CHECK_SVG = `
  <svg class="fx-check" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M4.5 10.4L8.3 14.1L15.6 6.4" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`;

function renderWatermark(enabled) {
  if (!enabled) return '';
  return `
    <div class="flyer-watermark" aria-hidden="true">
      <div class="flyer-watermark-grid">
        ${Array.from({ length: 12 })
          .map(() => `<span class="flyer-watermark-stamp">MUESTRA</span>`)
          .join('')}
      </div>
    </div>
  `;
}

/* ---------- Piezas reutilizables (cada estilo las ubica distinto) ---------- */

function textOf(state) {
  return {
    brand: state.brand.trim(),
    badge: state.badge.trim(),
    title: state.title.trim(),
    subtitle: state.subtitle.trim(),
    contact: state.contact.trim(),
    bullets: state.bullets.map(parseBullet).filter((b) => b.label.length > 0),
  };
}

const brandTag = (t, cls = '') =>
  t.brand ? `<div class="fx-brand ${cls}"><span class="fx-brand-mark"></span><span>${escapeHtml(t.brand)}</span></div>` : '';

const badgeTag = (t, cls = '') => (t.badge ? `<div class="fx-badge ${cls}">${escapeHtml(t.badge)}</div>` : '');

const titleTag = (t, cls = '') => (t.title ? `<h1 class="fx-title ${cls}">${escapeHtml(t.title)}</h1>` : '');

const subtitleTag = (t, cls = '') => (t.subtitle ? `<p class="fx-sub ${cls}">${escapeHtml(t.subtitle)}</p>` : '');

const contactTag = (t, cls = '') =>
  t.contact ? `<div class="fx-contact ${cls}">${WHATSAPP_SVG}<span>${escapeHtml(t.contact)}</span></div>` : '';

/** Viñetas como chips compactos en una sola fila (no tapan la foto). */
function chipsTag(t, cls = '') {
  if (!t.bullets.length) return '';
  return `<ul class="fx-chips ${cls}">${t.bullets
    .map(
      (b) =>
        `<li class="fx-chip">${CHECK_SVG}<span>${escapeHtml(b.label)}${
          b.price ? ` <b class="fx-chip-price">${escapeHtml(b.price)}</b>` : ''
        }</span></li>`
    )
    .join('')}</ul>`;
}

/** Viñetas en línea separadas por puntos (lo más liviano posible). */
function inlineTag(t, cls = '') {
  if (!t.bullets.length) return '';
  return `<p class="fx-inline ${cls}">${t.bullets
    .map((b) => `<span>${escapeHtml(b.label)}${b.price ? ` ${escapeHtml(b.price)}` : ''}</span>`)
    .join('<i class="fx-dot"></i>')}</p>`;
}

/** Lista con precios a la derecha (para "Mi Anuncio"). */
function priceListTag(t) {
  if (!t.bullets.length) return '';
  return `<ul class="fx-pricelist">${t.bullets
    .map(
      (b) => `<li class="fx-price-row">
        <span class="fx-price-label">${escapeHtml(b.label)}</span>
        ${b.price ? `<span class="fx-price-val">${escapeHtml(b.price)}</span>` : ''}
      </li>`
    )
    .join('')}</ul>`;
}

/** Lista vertical simple con guion de color (panel lateral). */
function dashListTag(t) {
  if (!t.bullets.length) return '';
  return `<ul class="fx-dashlist">${t.bullets
    .map((b) => `<li><span>${escapeHtml(b.label)}${b.price ? ` · ${escapeHtml(b.price)}` : ''}</span></li>`)
    .join('')}</ul>`;
}

/* ---------- 7 composiciones distintas ---------- */

const LAYOUT_RENDERERS = {
  // 1. Lista de precios editorial (ideal para tu propio aviso)
  agency: (t) => `
    <div class="fx-area">
      <div class="fx-row-top">${brandTag(t)}${badgeTag(t)}</div>
      <div class="fx-bottom">
        ${titleTag(t)}
        ${subtitleTag(t)}
        ${priceListTag(t)}
        ${contactTag(t)}
      </div>
    </div>`,

  // 2. Foto limpia arriba + pie degradado con chips
  fade: (t) => `
    <div class="fx-area">
      <div class="fx-row-top">${brandTag(t)}${badgeTag(t)}</div>
      <div class="fx-bottom">
        ${titleTag(t)}
        ${subtitleTag(t)}
        ${chipsTag(t)}
        ${contactTag(t)}
      </div>
    </div>`,

  // 3. Panel lateral sólido con corte diagonal; la foto queda libre al otro lado
  side: (t) => `
    <div class="fx-side-panel">
      <div class="fx-side-inner">
        <div class="fx-side-head">${brandTag(t)}${badgeTag(t)}</div>
        <div class="fx-side-main">
          ${titleTag(t)}
          ${subtitleTag(t)}
          ${dashListTag(t)}
        </div>
        ${contactTag(t)}
      </div>
    </div>`,

  // 4. Marco fino + sello redondo en la esquina + franja inferior delgada
  stamp: (t) => `
    <div class="fx-frame" aria-hidden="true"></div>
    <div class="fx-area">
      <div class="fx-row-top">${brandTag(t)}</div>
      ${t.badge ? `<div class="fx-seal"><div class="fx-seal-ring"><span>${escapeHtml(t.badge)}</span></div></div>` : ''}
      <div class="fx-ribbon">
        <div class="fx-ribbon-text">
          ${titleTag(t)}
          ${inlineTag(t)}
        </div>
        ${contactTag(t)}
      </div>
    </div>`,

  // 5. Tarjeta flotante arriba + chips y WhatsApp abajo; centro despejado
  ticket: (t) => `
    <div class="fx-area">
      <div class="fx-ticket">
        ${badgeTag(t, 'fx-ticket-tab')}
        ${brandTag(t)}
        ${titleTag(t)}
        ${subtitleTag(t)}
      </div>
      <div class="fx-ticket-foot">
        ${chipsTag(t)}
        ${contactTag(t)}
      </div>
    </div>`,

  // 6. Oferta de impacto: sticker girado + titular gigante abajo
  promo: (t) => `
    <div class="fx-area">
      <div class="fx-row-top">${brandTag(t)}${badgeTag(t, 'fx-burst')}</div>
      <div class="fx-bottom">
        ${titleTag(t)}
        ${subtitleTag(t)}
        <div class="fx-promo-foot">
          ${contactTag(t)}
          ${inlineTag(t)}
        </div>
      </div>
    </div>`,

  // 7. Banda de color arriba con titular + franja fina abajo
  topband: (t) => `
    <div class="fx-band">
      ${brandTag(t)}
      ${titleTag(t)}
      ${subtitleTag(t)}
      ${badgeTag(t, 'fx-band-badge')}
    </div>
    <div class="fx-strip">
      ${inlineTag(t)}
      ${contactTag(t)}
    </div>`,
};

export function renderFlyerMarkup(state, resolvedBgSrc) {
  const format = FORMATS[state.format] || FORMATS.square;
  const palette = PALETTES.find((p) => p.id === state.paletteId) || PALETTES[0];
  const layoutId = LAYOUT_RENDERERS[state.layout] ? state.layout : LAYOUTS[0].id;

  const styleTokens = Object.entries(palette.vars)
    .map(([key, val]) => `${key}: ${val};`)
    .join(' ');

  const overlayAlpha = Math.max(0, Math.min(0.92, (Number(state.overlay) || 0) / 100)).toFixed(2);
  const hasPhoto = Boolean(state.usePhoto && resolvedBgSrc);
  const inner = LAYOUT_RENDERERS[layoutId](textOf(state));

  return `
    <div
      id="flyer-canvas"
      class="flyer-canvas layout-${layoutId} ${hasPhoto ? 'has-photo' : 'no-photo'}"
      data-format="${escapeHtml(format.id)}"
      data-layout="${layoutId}"
      style="width: ${format.width}px; height: ${format.height}px; ${styleTokens} --flyer-overlay-alpha: ${overlayAlpha};"
    >
      <div class="flyer-bg-frame">
        <div class="flyer-ambient-bg" aria-hidden="true"></div>
        ${
          hasPhoto
            ? `<img class="flyer-bg-img" src="${escapeHtml(resolvedBgSrc)}" alt="" crossorigin="anonymous" />`
            : ''
        }
        <div class="flyer-scrim" aria-hidden="true"></div>
        <div class="flyer-scrim-gradient" aria-hidden="true"></div>
      </div>
      <div class="fx-layer">${inner}</div>
      ${renderWatermark(state.watermark)}
    </div>
  `;
}

/**
 * Computes exact pixel cover geometry for the background <img> so zoom and framing
 * are 100% deterministic in live preview AND html-to-image PNG export.
 * shiftX / shiftY are percentages (-50..50) that move the photo inside the frame.
 */
export function applyCoverImageGeometry(canvasEl, zoomPercent = 100, shiftYPercent = 0, shiftXPercent = 0) {
  if (!canvasEl) return;
  const img = canvasEl.querySelector('.flyer-bg-img');
  if (!img) return;

  const targetW = canvasEl.offsetWidth || parseInt(canvasEl.style.width, 10) || 1080;
  const targetH = canvasEl.offsetHeight || parseInt(canvasEl.style.height, 10) || 1080;
  const zoom = Math.max(1, Number(zoomPercent || 100) / 100);
  const shiftY = Number(shiftYPercent || 0);
  const shiftX = Number(shiftXPercent || 0);

  const positionImage = () => {
    const natW = img.naturalWidth;
    const natH = img.naturalHeight;
    if (!natW || !natH) return;

    const baseScale = Math.max(targetW / natW, targetH / natH) * zoom;
    const reqW = targetW * (1 + (2 * Math.abs(shiftX)) / 100);
    const reqH = targetH * (1 + (2 * Math.abs(shiftY)) / 100);
    const scale = Math.max(baseScale, reqW / natW, reqH / natH);

    const drawW = Math.round(natW * scale);
    const drawH = Math.round(natH * scale);

    const maxSlackX = Math.max(0, drawW - targetW);
    const rawLeft = Math.round((targetW - drawW) / 2 + targetW * (shiftX / 100));
    const left = Math.max(-maxSlackX, Math.min(0, rawLeft));

    const maxSlackY = Math.max(0, drawH - targetH);
    const rawTop = Math.round((targetH - drawH) / 2 + targetH * (shiftY / 100));
    const top = Math.max(-maxSlackY, Math.min(0, rawTop));

    img.style.width = `${drawW}px`;
    img.style.height = `${drawH}px`;
    img.style.left = `${left}px`;
    img.style.top = `${top}px`;
  };

  if (img.complete && img.naturalWidth > 0) {
    positionImage();
  } else {
    img.addEventListener('load', positionImage, { once: true });
  }
}
