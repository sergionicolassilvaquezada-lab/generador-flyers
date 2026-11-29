import { toPng } from 'html-to-image';
import { FORMATS } from './data/presets.js';
import { applyCoverImageGeometry, renderFlyerMarkup } from './renderFlyer.js';

import inter400Url from '@fontsource/inter/files/inter-latin-400-normal.woff2?url';
import inter500Url from '@fontsource/inter/files/inter-latin-500-normal.woff2?url';
import inter600Url from '@fontsource/inter/files/inter-latin-600-normal.woff2?url';
import inter700Url from '@fontsource/inter/files/inter-latin-700-normal.woff2?url';

import jakarta500Url from '@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-500-normal.woff2?url';
import jakarta600Url from '@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-600-normal.woff2?url';
import jakarta700Url from '@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff2?url';
import jakarta800Url from '@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-800-normal.woff2?url';

import space500Url from '@fontsource/space-grotesk/files/space-grotesk-latin-500-normal.woff2?url';
import space700Url from '@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2?url';

import barlow600Url from '@fontsource/barlow-condensed/files/barlow-condensed-latin-600-normal.woff2?url';
import barlow700Url from '@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2?url';
import barlow800Url from '@fontsource/barlow-condensed/files/barlow-condensed-latin-800-normal.woff2?url';

const FONT_DEFINITIONS = [
  { family: 'Inter', weight: 400, url: inter400Url },
  { family: 'Inter', weight: 500, url: inter500Url },
  { family: 'Inter', weight: 600, url: inter600Url },
  { family: 'Inter', weight: 700, url: inter700Url },
  { family: 'Plus Jakarta Sans', weight: 500, url: jakarta500Url },
  { family: 'Plus Jakarta Sans', weight: 600, url: jakarta600Url },
  { family: 'Plus Jakarta Sans', weight: 700, url: jakarta700Url },
  { family: 'Plus Jakarta Sans', weight: 800, url: jakarta800Url },
  { family: 'Space Grotesk', weight: 500, url: space500Url },
  { family: 'Space Grotesk', weight: 700, url: space700Url },
  { family: 'Barlow Condensed', weight: 600, url: barlow600Url },
  { family: 'Barlow Condensed', weight: 700, url: barlow700Url },
  { family: 'Barlow Condensed', weight: 800, url: barlow800Url },
];

const dataUrlCache = new Map();
let cachedFontEmbedCss = null;

async function fetchAsDataUrl(src) {
  if (!src) return '';
  if (src.startsWith('data:')) return src;
  if (dataUrlCache.has(src)) return dataUrlCache.get(src);

  const response = await fetch(src);
  if (!response.ok) {
    throw new Error(`No se pudo cargar recurso (${response.status}): ${src}`);
  }
  const blob = await response.blob();
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result || ''));
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
  dataUrlCache.set(src, dataUrl);
  return dataUrl;
}

async function getEmbeddedFontCss() {
  if (cachedFontEmbedCss) return cachedFontEmbedCss;

  const rules = await Promise.all(
    FONT_DEFINITIONS.map(async (font) => {
      const dataUrl = await fetchAsDataUrl(font.url);
      return `
        @font-face {
          font-family: '${font.family}';
          font-style: normal;
          font-weight: ${font.weight};
          font-display: swap;
          src: url('${dataUrl}') format('woff2');
        }
      `;
    })
  );

  cachedFontEmbedCss = rules.join('\n');
  return cachedFontEmbedCss;
}

function slugify(value) {
  return String(value || 'flyer')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 36);
}

export async function exportFlyerPng(state, rawBgSrc) {
  const format = FORMATS[state.format] || FORMATS.square;
  await document.fonts.ready;

  const [fontEmbedCSS, resolvedBg] = await Promise.all([
    getEmbeddedFontCss(),
    state.usePhoto && rawBgSrc ? fetchAsDataUrl(rawBgSrc) : Promise.resolve(''),
  ]);

  const sandbox = document.createElement('div');
  sandbox.setAttribute('aria-hidden', 'true');
  sandbox.style.position = 'fixed';
  sandbox.style.left = '-16000px';
  sandbox.style.top = '0';
  sandbox.style.width = `${format.width}px`;
  sandbox.style.height = `${format.height}px`;
  sandbox.style.pointerEvents = 'none';
  sandbox.style.zIndex = '-1';
  sandbox.innerHTML = renderFlyerMarkup(state, resolvedBg);

  document.body.appendChild(sandbox);

  try {
    const exportNode = sandbox.querySelector('#flyer-canvas');
    const img = exportNode.querySelector('.flyer-bg-img');

    if (img) {
      if (!img.complete) {
        await new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
        });
      }
      if (typeof img.decode === 'function') {
        await img.decode().catch(() => {});
      }
      applyCoverImageGeometry(exportNode, state.zoom, state.shiftY, state.shiftX);
    }

    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

    const pngDataUrl = await toPng(exportNode, {
      width: format.width,
      height: format.height,
      pixelRatio: 1,
      cacheBust: false,
      skipAutoScale: true,
      fontEmbedCSS,
    });

    const slug = slugify(state.brand || state.templateId || 'flyer');
    const watermarkTag = state.watermark ? '-muestra' : '';
    const filename = `flyer-${slug}-${format.width}x${format.height}${watermarkTag}.png`;

    const link = document.createElement('a');
    link.download = filename;
    link.href = pngDataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return { filename, width: format.width, height: format.height, dataUrl: pngDataUrl };
  } finally {
    document.body.removeChild(sandbox);
  }
}
