import { FORMATS, PALETTES } from './data/presets.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Splits a bullet like "Flyer Express + texto · $8.000" into { label, price }
 * when there is a trailing price segment after "·" or "|".
 */
function parseBullet(rawText) {
  const clean = String(rawText ?? '').trim();
  if (!clean) return { label: '', price: '' };

  const sepMatch = clean.match(/^(.+?)\s*[·|]\s*(\$\s*[\d.,]+.*)$/);
  if (sepMatch) {
    return {
      label: sepMatch[1].trim(),
      price: sepMatch[2].trim(),
    };
  }
  return { label: clean, price: '' };
}

const WHATSAPP_SVG = `
  <svg class="flyer-wa-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.82 14.01c-.25.7-1.44 1.34-2 1.42-.52.08-1.18.11-1.91-.12-.44-.14-1.01-.33-1.74-.64-3.06-1.32-5.06-4.41-5.21-4.61-.15-.2-1.24-1.65-1.24-3.15s.79-2.23 1.07-2.54c.28-.3.61-.38.81-.38.2 0 .41.01.59.01.19 0 .44-.07.69.53.25.61.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.46.54-.15.15-.31.32-.13.62.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.36.07.12.07.73-.18 1.43z"/>
  </svg>
`;

const CHECK_SVG = `
  <svg class="flyer-check-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <circle cx="10" cy="10" r="9" fill="currentColor" fill-opacity="0.16"/>
    <path d="M6.2 10.3L8.8 12.9L14.1 7.4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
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

function renderBulletsList(bullets) {
  const activeBullets = bullets.map(parseBullet).filter((b) => b.label.length > 0);
  if (!activeBullets.length) return '';
  return `
    <ul class="flyer-bullets">
      ${activeBullets
        .map(
          (item) => `
        <li class="flyer-bullet-row ${item.price ? 'has-price' : ''}">
          <span class="flyer-bullet-left">
            ${CHECK_SVG}
            <span class="flyer-bullet-label">${escapeHtml(item.label)}</span>
          </span>
          ${item.price ? `<span class="flyer-bullet-price">${escapeHtml(item.price)}</span>` : ''}
        </li>
      `
        )
        .join('')}
    </ul>
  `;
}

function renderHeaderBlock(state, extraClass = '') {
  const brand = state.brand.trim();
  const badge = state.badge.trim();
  if (!brand && !badge) return '';
  return `
    <header class="flyer-block-header ${extraClass}">
      ${
        brand
          ? `<div class="flyer-brand-pill">
              <span class="flyer-brand-dot" aria-hidden="true"></span>
              <span class="flyer-brand-text">${escapeHtml(brand)}</span>
            </div>`
          : '<div></div>'
      }
      ${
        badge
          ? `<div class="flyer-offer-badge">${escapeHtml(badge)}</div>`
          : ''
      }
    </header>
  `;
}

function renderHeroBlock(state) {
  const title = state.title.trim();
  const subtitle = state.subtitle.trim();
  if (!title && !subtitle) return '';
  return `
    <div class="flyer-block-hero">
      ${title ? `<h1 class="flyer-title">${escapeHtml(title)}</h1>` : ''}
      ${subtitle ? `<p class="flyer-subtitle">${escapeHtml(subtitle)}</p>` : ''}
    </div>
  `;
}

function renderContactBlock(state) {
  const contact = state.contact.trim();
  if (!contact) return '';
  return `
    <footer class="flyer-block-contact">
      ${WHATSAPP_SVG}
      <span class="flyer-contact-text">${escapeHtml(contact)}</span>
    </footer>
  `;
}

export function renderFlyerMarkup(state, resolvedBgSrc) {
  const format = FORMATS[state.format] || FORMATS.square;
  const palette = PALETTES.find((p) => p.id === state.paletteId) || PALETTES[0];

  const styleTokens = Object.entries(palette.vars)
    .map(([key, val]) => `${key}: ${val};`)
    .join(' ');

  const overlayAlpha = Math.max(0, Math.min(0.92, (Number(state.overlay) || 0) / 100)).toFixed(2);
  const hasPhoto = Boolean(state.usePhoto && resolvedBgSrc);

  let innerContent = '';

  if (state.layout === 'agency') {
    innerContent = `
      <div class="flyer-safe-area flyer-layout-agency">
        ${renderHeaderBlock(state)}
        <div class="flyer-agency-main">
          ${renderHeroBlock(state)}
          <div class="flyer-bullets-card">
            ${renderBulletsList(state.bullets)}
          </div>
        </div>
        ${renderContactBlock(state)}
      </div>
    `;
  } else if (state.layout === 'tech') {
    innerContent = `
      <div class="flyer-safe-area flyer-layout-tech">
        ${renderHeaderBlock(state, 'is-floating')}
        <div class="flyer-tech-spacer"></div>
        <section class="flyer-tech-sheet">
          <div class="flyer-sheet-accent-bar" aria-hidden="true"></div>
          ${renderHeroBlock(state)}
          <div class="flyer-bullets-card">
            ${renderBulletsList(state.bullets)}
          </div>
          ${renderContactBlock(state)}
        </section>
      </div>
    `;
  } else if (state.layout === 'garden') {
    innerContent = `
      <div class="flyer-safe-area flyer-layout-garden">
        <div class="flyer-garden-topbar">
          ${renderHeaderBlock(state)}
        </div>
        <div class="flyer-garden-window"></div>
        <section class="flyer-garden-sheet">
          ${renderHeroBlock(state)}
          <div class="flyer-bullets-card">
            ${renderBulletsList(state.bullets)}
          </div>
          ${renderContactBlock(state)}
        </section>
      </div>
    `;
  } else if (state.layout === 'barber') {
    innerContent = `
      <div class="flyer-safe-area flyer-layout-barber">
        <div class="flyer-barber-frame">
          ${renderHeaderBlock(state, 'is-centered')}
          <div class="flyer-barber-center">
            ${renderHeroBlock(state)}
            <div class="flyer-barber-divider" aria-hidden="true"></div>
            <div class="flyer-bullets-card">
              ${renderBulletsList(state.bullets)}
            </div>
          </div>
          ${renderContactBlock(state)}
        </div>
      </div>
    `;
  } else if (state.layout === 'fletes') {
    innerContent = `
      <div class="flyer-safe-area flyer-layout-fletes">
        <section class="flyer-fletes-sheet">
          ${renderHeaderBlock(state)}
          ${renderHeroBlock(state)}
          <div class="flyer-bullets-card">
            ${renderBulletsList(state.bullets)}
          </div>
        </section>
        <div class="flyer-fletes-window"></div>
        ${renderContactBlock(state)}
      </div>
    `;
  } else if (state.layout === 'food') {
    innerContent = `
      <div class="flyer-safe-area flyer-layout-food">
        ${renderHeaderBlock(state, 'is-food-top')}
        <div class="flyer-food-spacer"></div>
        <section class="flyer-food-bottom">
          ${renderHeroBlock(state)}
          <div class="flyer-bullets-card">
            ${renderBulletsList(state.bullets)}
          </div>
          ${renderContactBlock(state)}
        </section>
      </div>
    `;
  }

  return `
    <div
      id="flyer-canvas"
      class="flyer-canvas layout-${escapeHtml(state.layout)} ${hasPhoto ? 'has-photo' : 'no-photo'}"
      data-format="${escapeHtml(format.id)}"
      data-layout="${escapeHtml(state.layout)}"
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
      ${innerContent}
      ${renderWatermark(state.watermark)}
    </div>
  `;
}

/**
 * Computes exact pixel cover geometry for the background <img> so zoom and framing
 * are 100% deterministic in live preview AND html-to-image PNG export.
 */
export function applyCoverImageGeometry(canvasEl, zoomPercent = 100, shiftYPercent = 0) {
  if (!canvasEl) return;
  const img = canvasEl.querySelector('.flyer-bg-img');
  if (!img) return;

  const targetW = canvasEl.offsetWidth || parseInt(canvasEl.style.width, 10) || 1080;
  const targetH = canvasEl.offsetHeight || parseInt(canvasEl.style.height, 10) || 1080;
  const zoom = Math.max(1, Number(zoomPercent || 100) / 100);
  const shiftY = Number(shiftYPercent || 0);

  const positionImage = () => {
    const natW = img.naturalWidth;
    const natH = img.naturalHeight;
    if (!natW || !natH) return;

    const scale = Math.max(targetW / natW, targetH / natH) * zoom;
    const drawW = Math.round(natW * scale);
    const drawH = Math.round(natH * scale);
    const left = Math.round((targetW - drawW) / 2);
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
