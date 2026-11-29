import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800.css';

import './styles/studio.css';
import './styles/flyer.css';

import {
  AGENCY_PRICE_PACKS,
  BRAND_SUGGESTIONS,
  FORMATS,
  LAYOUTS,
  PALETTES,
  SALES_CHANNELS,
  TEMPLATES,
  buildGeminiMasterPrompt,
  buildLocalSalesCopy,
} from './data/presets.js';
import {
  IMAGE_MODELS,
  TEXT_MODELS,
  buildChileanPhotoPrompt,
  generateBackgroundWithGoogle,
  generateSalesCopyWithGoogle,
  testGoogleConnection,
} from './googleAi.js';
import { applyCoverImageGeometry, renderFlyerMarkup } from './renderFlyer.js';
import { exportFlyerPng } from './exporter.js';

const STORAGE_KEYS = {
  apiKey: 'gf_google_api_key',
  imageModel: 'gf_google_image_model',
  textModel: 'gf_google_text_model',
};

function safeStorageGet(key, fallback = '') {
  try {
    return window.localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function safeStorageSet(key, value) {
  try {
    if (value) {
      window.localStorage.setItem(key, value);
    } else {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignore private browsing quota errors
  }
}

function cloneTemplateState(template, currentFormat = 'square', currentWatermark = false) {
  return {
    templateId: template.id,
    layout: template.layout,
    format: currentFormat,
    paletteId: template.defaultPaletteId,
    brand: template.fields.brand,
    brandPlaceholder: template.fields.brandPlaceholder,
    badge: template.fields.badge,
    title: template.fields.title,
    subtitle: template.fields.subtitle,
    bullets: [...template.fields.bullets],
    contact: template.fields.contact,
    defaultBg: template.defaultBg,
    customBg: null,
    usePhoto: true,
    zoom: template.defaultZoom,
    shiftY: template.defaultShiftY || 0,
    shiftX: template.defaultShiftX || 0,
    overlay: template.defaultOverlay,
    watermark: currentWatermark,
    agencyPack: 'fb',
    sceneIdea: template.sceneIdea,
  };
}

let state = cloneTemplateState(TEMPLATES[0], 'square', false);
let activeTab = 'design';
let activeChannel = 'facebook';
let salesCopyDirty = false;
let toastTimer = null;

function getActiveBgSrc() {
  if (!state.usePhoto) return '';
  return state.customBg || state.defaultBg;
}

function buildAppShell() {
  const app = document.querySelector('#app');
  app.innerHTML = `
    <div class="studio-shell">
      <aside class="editor-panel" aria-label="Panel de edición del flyer">
        <div class="editor-header">
          <div class="editor-brand-row">
            <h1 class="editor-app-title">Generador de Flyers</h1>
            <button type="button" id="btn-reset-template" class="btn-reset-subtle" title="Restaurar textos y colores originales de esta plantilla">
              Restablecer
            </button>
          </div>
          <p class="editor-app-sub">
            Oficios reales de Chile · Máximo 4 bloques cortos y legibles en celular.
          </p>

          <div class="sidebar-tabs" role="tablist" aria-label="Modos de trabajo">
            <button type="button" role="tab" class="sidebar-tab-btn is-active" data-tab="design" aria-selected="true">
              1. Diseñar Flyer
            </button>
            <button type="button" role="tab" class="sidebar-tab-btn" data-tab="ai-copy" aria-selected="false">
              2. Texto + Google IA
            </button>
          </div>
        </div>

        <div class="editor-scroll">
          <!-- TAB 1: DISEÑO DEL FLYER -->
          <div id="tab-design" class="tab-panel">
            <section class="control-section">
              <div class="section-heading">
                <h2 class="section-title">1. Plantilla por rubro</h2>
                <span class="section-hint">7 oficios chilenos</span>
              </div>
              <div class="template-grid" id="template-list">
                ${TEMPLATES.map(
                  (tpl) => `
                  <button
                    type="button"
                    class="template-card-btn"
                    data-template-id="${tpl.id}"
                  >
                    <span class="template-card-meta">
                      <img class="template-thumb" src="${tpl.defaultBg}" alt="" />
                      <span>
                        <span class="template-name">${tpl.shortName}</span>
                        <span class="template-cat">${tpl.category}</span>
                      </span>
                    </span>
                    <span class="template-active-tag" hidden>Activa</span>
                  </button>
                `
                ).join('')}
              </div>
            </section>

            <section class="control-section">
              <div class="section-heading">
                <h2 class="section-title">2. Estilo de diseño</h2>
                <span class="section-hint">Cada cliente con un look distinto</span>
              </div>
              <div class="layout-grid" id="layout-list">
                ${LAYOUTS.map(
                  (lay) => `
                  <button type="button" class="layout-btn" data-layout-id="${lay.id}" title="${lay.hint}">
                    <span class="layout-mini layout-mini-${lay.id}" aria-hidden="true"><i></i><b></b></span>
                    <span class="layout-name">${lay.name}</span>
                  </button>
                `
                ).join('')}
              </div>
              <p class="layout-hint" id="layout-hint"></p>
              <button type="button" id="btn-shuffle-design" class="btn-accent-outline">
                Variar diseño (otro estilo + otros colores)
              </button>
            </section>

            <section class="control-section">
              <div class="section-heading">
                <h2 class="section-title">3. Formato de salida</h2>
              </div>
              <div class="format-grid" id="format-list">
                ${Object.values(FORMATS)
                  .map(
                    (fmt) => `
                  <button
                    type="button"
                    class="format-btn"
                    data-format-id="${fmt.id}"
                  >
                    <span class="format-dim">${fmt.label}</span>
                    <span class="format-desc">${fmt.sublabel}</span>
                  </button>
                `
                  )
                  .join('')}
              </div>
            </section>

            <section class="control-section">
              <div class="section-heading">
                <h2 class="section-title">4. Textos del flyer</h2>
                <span class="section-hint">Menos palabras = más clientes</span>
              </div>

              <div class="field-stack">
                <div class="field-row-2">
                  <div class="field-group">
                    <label class="field-label" for="input-brand">Nombre de marca</label>
                    <input id="input-brand" class="field-input" type="text" maxlength="32" />
                  </div>
                  <div class="field-group">
                    <label class="field-label" for="input-badge">Etiqueta / Precio</label>
                    <input id="input-badge" class="field-input" type="text" maxlength="26" placeholder="Ej: SOLO $8.990" />
                  </div>
                </div>

                <div id="agency-helpers" class="field-stack" hidden>
                  <div class="quick-chips" id="brand-chips" aria-label="Nombres sugeridos">
                    ${BRAND_SUGGESTIONS.map(
                      (name) =>
                        `<button type="button" class="quick-chip-btn" data-brand-name="${name}">${name}</button>`
                    ).join('')}
                  </div>
                  <div class="pack-switcher" id="agency-pack-switcher" aria-label="Lista de precios">
                    <button type="button" class="pack-btn" data-pack="fb">${AGENCY_PRICE_PACKS.fb.label}</button>
                    <button type="button" class="pack-btn" data-pack="ml">${AGENCY_PRICE_PACKS.ml.label}</button>
                  </div>
                </div>

                <div class="field-group">
                  <label class="field-label" for="input-title">Título principal</label>
                  <input id="input-title" class="field-input" type="text" maxlength="48" />
                </div>

                <div class="field-group">
                  <label class="field-label" for="input-subtitle">Subtítulo corto</label>
                  <textarea id="input-subtitle" class="field-textarea" rows="2" maxlength="80"></textarea>
                </div>

                <div class="field-group">
                  <label class="field-label" for="input-bullet-1">3 viñetas de 2 a 4 palabras (usa "· $valor" para precio)</label>
                  <input id="input-bullet-1" class="field-input" type="text" maxlength="40" placeholder="Viñeta 1" />
                  <input id="input-bullet-2" class="field-input" type="text" maxlength="40" placeholder="Viñeta 2" />
                  <input id="input-bullet-3" class="field-input" type="text" maxlength="40" placeholder="Viñeta 3" />
                </div>

                <div class="field-group">
                  <label class="field-label" for="input-contact">WhatsApp / contacto</label>
                  <input id="input-contact" class="field-input" type="text" maxlength="60" placeholder="Ej: WhatsApp +56 9 1234 5678" />
                </div>
              </div>
            </section>

            <section class="control-section">
              <div class="section-heading">
                <h2 class="section-title">5. Paleta de colores</h2>
              </div>
              <div class="palette-grid" id="palette-list">
                ${PALETTES.map(
                  (pal) => `
                  <button
                    type="button"
                    class="palette-btn"
                    data-palette-id="${pal.id}"
                  >
                    <span class="swatch-dots">
                      ${pal.swatches
                        .map((hex) => `<span class="swatch-dot" style="background-color: ${hex};"></span>`)
                        .join('')}
                    </span>
                    <span class="palette-name">${pal.name}</span>
                  </button>
                `
                ).join('')}
              </div>
            </section>

            <section class="control-section">
              <div class="section-heading">
                <h2 class="section-title">6. Foto de fondo</h2>
              </div>
              <div class="bg-actions-row">
                <label class="btn-upload" for="input-bg-file">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="17 8 12 3 7 8"/>
                    <line x1="12" y1="3" x2="12" y2="15"/>
                  </svg>
                  <span id="upload-label">Subir foto desde mi PC / Celular</span>
                </label>
                <input id="input-bg-file" type="file" accept="image/*" hidden />
                <button type="button" id="btn-bg-default" class="btn-secondary-sm">Foto base</button>
                <button type="button" id="btn-bg-none" class="btn-secondary-sm">Sin foto</button>
              </div>

              <button type="button" id="btn-jump-google-ai" class="btn-accent-outline">
                Crear foto con Google IA o copiar prompt para Flow
              </button>

              <div class="slider-group">
                <div class="slider-header">
                  <label for="range-zoom">Zoom de la foto</label>
                  <span class="slider-value" id="val-zoom">100%</span>
                </div>
                <input id="range-zoom" class="range-input" type="range" min="100" max="220" step="1" />
              </div>

              <div class="slider-group">
                <div class="slider-header">
                  <label for="range-shift-y">Mover foto arriba / abajo</label>
                  <span class="slider-value" id="val-shift-y">0</span>
                </div>
                <input id="range-shift-y" class="range-input" type="range" min="-30" max="30" step="1" />
              </div>

              <div class="slider-group">
                <div class="slider-header">
                  <label for="range-shift-x">Mover foto izquierda / derecha</label>
                  <span class="slider-value" id="val-shift-x">0</span>
                </div>
                <input id="range-shift-x" class="range-input" type="range" min="-30" max="30" step="1" />
              </div>

              <div class="slider-group">
                <div class="slider-header">
                  <label for="range-overlay">Oscurecimiento para lectura</label>
                  <span class="slider-value" id="val-overlay">40%</span>
                </div>
                <input id="range-overlay" class="range-input" type="range" min="0" max="90" step="1" />
              </div>
            </section>

            <section class="control-section">
              <div class="section-heading">
                <h2 class="section-title">7. Protección de muestra</h2>
              </div>
              <label class="switch-row" for="toggle-watermark">
                <span class="switch-copy">
                  <span class="switch-title">Marca de agua "MUESTRA"</span>
                  <span class="switch-sub">Para mandar previos antes del pago final</span>
                </span>
                <input id="toggle-watermark" class="switch-input" type="checkbox" />
              </label>
            </section>
          </div>

          <!-- TAB 2: TEXTO DE VENTA + GOOGLE AI STUDIO & FLOW -->
          <div id="tab-ai-copy" class="tab-panel" hidden>
            <section class="control-section">
              <div class="section-heading">
                <h2 class="section-title">Texto de venta listo para publicar</h2>
                <span class="section-hint">Se adapta al flyer</span>
              </div>

              <div class="channel-pills" id="sales-channel-list">
                ${SALES_CHANNELS.map(
                  (ch) => `
                  <button type="button" class="channel-pill-btn" data-channel-id="${ch.id}">
                    ${ch.label}
                  </button>
                `
                ).join('')}
              </div>

              <textarea id="sales-copy-output" class="sales-copy-box" aria-label="Texto de venta listo"></textarea>

              <div class="bg-actions-row">
                <button type="button" id="btn-copy-sales-text" class="btn-primary-panel" style="flex: 1;">
                  Copiar texto listo
                </button>
                <button type="button" id="btn-refresh-local-copy" class="btn-secondary-sm" title="Volver a armar el texto con los datos actuales del flyer">
                  Actualizar
                </button>
              </div>

              <button type="button" id="btn-ai-improve-copy" class="btn-accent-outline">
                Mejorar y redactar variante con Gemini (Google AI)
              </button>
              <p class="api-status-note" id="copy-ai-status"></p>
            </section>

            <section class="control-section">
              <div class="section-heading">
                <h2 class="section-title">Trabajar gratis desde Gemini normal</h2>
                <span class="section-hint">Sin gastar créditos</span>
              </div>
              <div class="ai-card">
                <p class="api-status-note" style="margin: 0;">
                  Copia este contexto una vez y pégalo en un chat nuevo de Gemini: sabrá tus precios, tus 3 formatos (incluida tarjeta 9×5 cm) y te redactará textos y prompts para cualquier cliente.
                </p>
                <div class="bg-actions-row">
                  <button type="button" id="btn-copy-gemini-master" class="btn-primary-panel" style="flex: 1;">
                    Copiar Prompt Maestro para Gemini
                  </button>
                  <a class="external-pill-link" href="https://gemini.google.com/app" target="_blank" rel="noopener noreferrer">
                    Abrir Gemini ↗
                  </a>
                </div>
              </div>
            </section>

            <section class="control-section">
              <div class="section-heading">
                <h2 class="section-title">Foto real con Google AI Studio / Flow</h2>
              </div>

              <div class="ai-card">
                <div class="field-group">
                  <label class="field-label" for="input-scene-idea">¿Qué oficio o escena chilena quieres generar?</label>
                  <textarea
                    id="input-scene-idea"
                    class="field-textarea"
                    rows="3"
                    placeholder="Ej: Maestro chileno picando leña con hacha en patio de casa del sur de Chile..."
                  ></textarea>
                </div>

                <div class="field-group">
                  <label class="field-label" for="select-image-model">Modelo de imagen Google</label>
                  <select id="select-image-model" class="field-select">
                    ${IMAGE_MODELS.map((m) => `<option value="${m.id}">${m.label}</option>`).join('')}
                  </select>
                </div>

                <button type="button" id="btn-ai-generate-image" class="btn-primary-panel">
                  Generar foto con Google AI Studio y aplicarla
                </button>

                <button type="button" id="btn-copy-flow-prompt" class="btn-accent-outline">
                  Copiar prompt chileno optimizado para Google Flow
                </button>

                <div class="inline-links-row">
                  <a class="external-pill-link" href="https://labs.google/fx/tools/flow" target="_blank" rel="noopener noreferrer">
                    Abrir Google Flow ↗
                  </a>
                  <a class="external-pill-link" href="https://aistudio.google.com/" target="_blank" rel="noopener noreferrer">
                    Abrir AI Studio ↗
                  </a>
                </div>

                <p class="api-status-note" id="image-ai-status">
                  Si generas la imagen en Flow o Gemini Pro, descárgala y súbela en la pestaña "1. Diseñar Flyer".
                </p>
              </div>
            </section>

            <section class="control-section">
              <div class="section-heading">
                <h2 class="section-title">Tu conexión Google AI Studio</h2>
                <span class="section-hint">Solo en tu navegador</span>
              </div>

              <div class="ai-card">
                <div class="field-group">
                  <label class="field-label" for="input-google-key">API Key de Google AI Studio</label>
                  <input
                    id="input-google-key"
                    class="field-input"
                    type="password"
                    autocomplete="off"
                    placeholder="AIza..."
                  />
                </div>

                <div class="field-group">
                  <label class="field-label" for="select-text-model">Modelo de texto Gemini</label>
                  <select id="select-text-model" class="field-select">
                    ${TEXT_MODELS.map((m) => `<option value="${m.id}">${m.label}</option>`).join('')}
                  </select>
                </div>

                <div class="bg-actions-row">
                  <button type="button" id="btn-test-google-key" class="btn-secondary-sm" style="flex: 1;">
                    Probar conexión
                  </button>
                  <a class="external-pill-link" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">
                    Obtener API Key ↗
                  </a>
                </div>

                <p class="api-status-note" id="key-ai-status">
                  Tu clave se guarda únicamente en este dispositivo (localStorage).
                </p>
              </div>
            </section>
          </div>
        </div>
      </aside>

      <main class="preview-panel" aria-label="Vista previa y exportación">
        <div class="preview-toolbar">
          <div class="preview-info">
            <span class="dim-badge" id="toolbar-dim-badge">1080 × 1080 px</span>
            <span class="watermark-pill" id="toolbar-wm-pill" hidden>Con marca "MUESTRA"</span>
          </div>
          <div class="preview-actions">
            <button type="button" id="btn-export-png" class="btn-export">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              <span id="export-btn-label">Descargar PNG Alta Calidad</span>
            </button>
          </div>
        </div>

        <div class="preview-stage" id="preview-stage">
          <div class="preview-scaler-box" id="preview-scaler-box">
            <div class="preview-scaler-inner" id="preview-scaler-inner"></div>
          </div>
        </div>
      </main>
    </div>

    <div class="export-toast" id="export-toast" role="status" aria-live="polite"></div>
  `;
}

function setStatusNote(selector, text, tone = '') {
  const el = document.querySelector(selector);
  if (!el) return;
  el.textContent = text;
  el.classList.remove('is-ok', 'is-err');
  if (tone === 'ok') el.classList.add('is-ok');
  if (tone === 'err') el.classList.add('is-err');
}

function switchTab(tabId) {
  activeTab = tabId;
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    const isThis = btn.dataset.tab === tabId;
    btn.classList.toggle('is-active', isThis);
    btn.setAttribute('aria-selected', String(isThis));
  });
  document.querySelector('#tab-design').hidden = tabId !== 'design';
  document.querySelector('#tab-ai-copy').hidden = tabId !== 'ai-copy';
}

function refreshSalesCopyIfClean() {
  if (salesCopyDirty) return;
  const box = document.querySelector('#sales-copy-output');
  if (box) {
    box.value = buildLocalSalesCopy(state, activeChannel);
  }
}

function syncControlsFromState() {
  document.querySelectorAll('[data-template-id]').forEach((btn) => {
    const active = btn.dataset.templateId === state.templateId;
    btn.classList.toggle('is-active', active);
    const tag = btn.querySelector('.template-active-tag');
    if (tag) tag.hidden = !active;
  });

  document.querySelectorAll('[data-format-id]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.formatId === state.format);
  });

  document.querySelectorAll('[data-layout-id]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.layoutId === state.layout);
  });
  const activeLayout = LAYOUTS.find((l) => l.id === state.layout);
  document.querySelector('#layout-hint').textContent = activeLayout ? activeLayout.hint : '';

  document.querySelectorAll('[data-palette-id]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.paletteId === state.paletteId);
  });

  document.querySelectorAll('[data-channel-id]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.channelId === activeChannel);
  });

  const brandInput = document.querySelector('#input-brand');
  brandInput.value = state.brand;
  brandInput.placeholder = state.brandPlaceholder || 'Nombre de marca';
  document.querySelector('#input-badge').value = state.badge;
  document.querySelector('#input-title').value = state.title;
  document.querySelector('#input-subtitle').value = state.subtitle;
  document.querySelector('#input-bullet-1').value = state.bullets[0] || '';
  document.querySelector('#input-bullet-2').value = state.bullets[1] || '';
  document.querySelector('#input-bullet-3').value = state.bullets[2] || '';
  document.querySelector('#input-contact').value = state.contact;
  document.querySelector('#input-scene-idea').value = state.sceneIdea || '';

  const agencyHelpers = document.querySelector('#agency-helpers');
  agencyHelpers.hidden = state.templateId !== 'propio';
  document.querySelectorAll('[data-brand-name]').forEach((chip) => {
    chip.classList.toggle('is-active', chip.dataset.brandName === state.brand.trim());
  });
  document.querySelectorAll('[data-pack]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.pack === state.agencyPack);
  });

  document.querySelector('#range-zoom').value = String(state.zoom);
  document.querySelector('#val-zoom').textContent = `${state.zoom}%`;
  document.querySelector('#range-shift-y').value = String(state.shiftY);
  document.querySelector('#val-shift-y').textContent = String(state.shiftY);
  document.querySelector('#range-shift-x').value = String(state.shiftX);
  document.querySelector('#val-shift-x').textContent = String(state.shiftX);
  document.querySelector('#range-overlay').value = String(state.overlay);
  document.querySelector('#val-overlay').textContent = `${state.overlay}%`;
  document.querySelector('#btn-bg-default').classList.toggle('is-active', state.usePhoto && !state.customBg);
  document.querySelector('#btn-bg-none').classList.toggle('is-active', !state.usePhoto);
  document.querySelector('#upload-label').textContent = state.customBg
    ? 'Cambiar foto subida'
    : 'Subir foto desde mi PC / Celular';

  document.querySelector('#toggle-watermark').checked = Boolean(state.watermark);
  document.querySelector('#toolbar-wm-pill').hidden = !state.watermark;

  const fmt = FORMATS[state.format] || FORMATS.square;
  const fmtNames = { square: 'Cuadrado', vertical: 'Vertical', card: 'Tarjeta 9×5 cm' };
  document.querySelector('#toolbar-dim-badge').textContent = `${fmt.width} × ${fmt.height} px · ${
    fmtNames[fmt.id] || fmt.label
  }`;

  refreshSalesCopyIfClean();
}

function hydrateStoredGoogleSettings() {
  const savedKey = safeStorageGet(STORAGE_KEYS.apiKey, '');
  const savedImgModel = safeStorageGet(STORAGE_KEYS.imageModel, IMAGE_MODELS[0].id);
  const savedTextModel = safeStorageGet(STORAGE_KEYS.textModel, TEXT_MODELS[0].id);

  document.querySelector('#input-google-key').value = savedKey;
  if (IMAGE_MODELS.some((m) => m.id === savedImgModel)) {
    document.querySelector('#select-image-model').value = savedImgModel;
  }
  if (TEXT_MODELS.some((m) => m.id === savedTextModel)) {
    document.querySelector('#select-text-model').value = savedTextModel;
  }
}

function updatePreviewScale() {
  const stage = document.querySelector('#preview-stage');
  const box = document.querySelector('#preview-scaler-box');
  const inner = document.querySelector('#preview-scaler-inner');
  if (!stage || !box || !inner) return;

  const fmt = FORMATS[state.format] || FORMATS.square;
  const pad = window.innerWidth <= 1024 ? 28 : 48;
  const availW = Math.max(240, stage.clientWidth - pad);
  const availH = Math.max(240, stage.clientHeight - pad);

  const scale = Math.min(availW / fmt.width, availH / fmt.height, 1);

  box.style.width = `${Math.round(fmt.width * scale)}px`;
  box.style.height = `${Math.round(fmt.height * scale)}px`;
  inner.style.width = `${fmt.width}px`;
  inner.style.height = `${fmt.height}px`;
  inner.style.transform = `scale(${scale})`;
}

function renderPreview() {
  const inner = document.querySelector('#preview-scaler-inner');
  if (!inner) return;

  inner.innerHTML = renderFlyerMarkup(state, getActiveBgSrc());
  const canvasEl = inner.querySelector('#flyer-canvas');
  applyCoverImageGeometry(canvasEl, state.zoom, state.shiftY, state.shiftX);
  updatePreviewScale();
}

function showToast(message) {
  const toast = document.querySelector('#export-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 3800);
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
}

function bindEvents() {
  // Tabs izquierda
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.querySelector('#btn-jump-google-ai').addEventListener('click', () => {
    switchTab('ai-copy');
  });

  // Cambiar plantilla
  document.querySelector('#template-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-template-id]');
    if (!btn) return;
    const tpl = TEMPLATES.find((t) => t.id === btn.dataset.templateId);
    if (!tpl) return;
    state = cloneTemplateState(tpl, state.format, state.watermark);
    salesCopyDirty = false;
    syncControlsFromState();
    renderPreview();
  });

  // Restablecer plantilla
  document.querySelector('#btn-reset-template').addEventListener('click', () => {
    const tpl = TEMPLATES.find((t) => t.id === state.templateId) || TEMPLATES[0];
    state = cloneTemplateState(tpl, state.format, state.watermark);
    salesCopyDirty = false;
    document.querySelector('#input-bg-file').value = '';
    syncControlsFromState();
    renderPreview();
    showToast('Plantilla restablecida.');
  });

  // Formato
  document.querySelector('#format-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-format-id]');
    if (!btn) return;
    state.format = btn.dataset.formatId;
    syncControlsFromState();
    renderPreview();
  });

  // Estilo de diseño
  document.querySelector('#layout-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-layout-id]');
    if (!btn) return;
    state.layout = btn.dataset.layoutId;
    syncControlsFromState();
    renderPreview();
  });

  // Variar diseño: otro estilo + otra paleta (para no repetir aviso entre clientes)
  document.querySelector('#btn-shuffle-design').addEventListener('click', () => {
    const pick = (list, current) => {
      const options = list.filter((item) => item.id !== current);
      return options[Math.floor(Math.random() * options.length)].id;
    };
    state.layout = pick(LAYOUTS, state.layout);
    state.paletteId = pick(PALETTES, state.paletteId);
    syncControlsFromState();
    renderPreview();
    const lay = LAYOUTS.find((l) => l.id === state.layout);
    showToast(`Nuevo look: ${lay.name}. Si tapa algo, mueve la foto en la sección 6.`);
  });

  // Paleta
  document.querySelector('#palette-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-palette-id]');
    if (!btn) return;
    state.paletteId = btn.dataset.paletteId;
    syncControlsFromState();
    renderPreview();
  });

  // Chips de marca sugerida (Plantilla 1)
  document.querySelector('#brand-chips').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-brand-name]');
    if (!btn) return;
    state.brand = btn.dataset.brandName;
    syncControlsFromState();
    renderPreview();
  });

  // Selector rápido FB/Yapo vs Mercado Libre (Plantilla 1)
  document.querySelector('#agency-pack-switcher').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-pack]');
    if (!btn) return;
    const pack = AGENCY_PRICE_PACKS[btn.dataset.pack];
    if (!pack) return;
    state.agencyPack = pack.id;
    state.bullets = [...pack.bullets];
    state.contact = pack.contact;
    syncControlsFromState();
    renderPreview();
  });

  // Inputs de texto del flyer
  document.querySelector('#input-brand').addEventListener('input', (e) => {
    state.brand = e.target.value;
    document.querySelectorAll('[data-brand-name]').forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.brandName === state.brand.trim());
    });
    refreshSalesCopyIfClean();
    renderPreview();
  });

  document.querySelector('#input-badge').addEventListener('input', (e) => {
    state.badge = e.target.value;
    refreshSalesCopyIfClean();
    renderPreview();
  });

  document.querySelector('#input-title').addEventListener('input', (e) => {
    state.title = e.target.value;
    refreshSalesCopyIfClean();
    renderPreview();
  });

  document.querySelector('#input-subtitle').addEventListener('input', (e) => {
    state.subtitle = e.target.value;
    refreshSalesCopyIfClean();
    renderPreview();
  });

  [0, 1, 2].forEach((idx) => {
    document.querySelector(`#input-bullet-${idx + 1}`).addEventListener('input', (e) => {
      state.bullets[idx] = e.target.value;
      refreshSalesCopyIfClean();
      renderPreview();
    });
  });

  document.querySelector('#input-contact').addEventListener('input', (e) => {
    state.contact = e.target.value;
    refreshSalesCopyIfClean();
    renderPreview();
  });

  // Subir foto de fondo
  document.querySelector('#input-bg-file').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.customBg = String(reader.result || '');
      state.usePhoto = true;
      state.zoom = 100;
      state.shiftY = 0;
      state.shiftX = 0;
      syncControlsFromState();
      renderPreview();
      showToast('Foto cargada. Ajusta zoom y oscurecimiento si lo necesitas.');
    };
    reader.readAsDataURL(file);
  });

  document.querySelector('#btn-bg-default').addEventListener('click', () => {
    const tpl = TEMPLATES.find((t) => t.id === state.templateId) || TEMPLATES[0];
    state.customBg = null;
    state.usePhoto = true;
    state.zoom = tpl.defaultZoom;
    state.shiftY = tpl.defaultShiftY || 0;
    state.shiftX = tpl.defaultShiftX || 0;
    document.querySelector('#input-bg-file').value = '';
    syncControlsFromState();
    renderPreview();
  });

  document.querySelector('#btn-bg-none').addEventListener('click', () => {
    state.usePhoto = false;
    syncControlsFromState();
    renderPreview();
  });

  document.querySelector('#range-zoom').addEventListener('input', (e) => {
    state.zoom = Number(e.target.value);
    document.querySelector('#val-zoom').textContent = `${state.zoom}%`;
    const canvasEl = document.querySelector('#flyer-canvas');
    applyCoverImageGeometry(canvasEl, state.zoom, state.shiftY, state.shiftX);
  });

  document.querySelector('#range-shift-y').addEventListener('input', (e) => {
    state.shiftY = Number(e.target.value);
    document.querySelector('#val-shift-y').textContent = String(state.shiftY);
    applyCoverImageGeometry(document.querySelector('#flyer-canvas'), state.zoom, state.shiftY, state.shiftX);
  });

  document.querySelector('#range-shift-x').addEventListener('input', (e) => {
    state.shiftX = Number(e.target.value);
    document.querySelector('#val-shift-x').textContent = String(state.shiftX);
    applyCoverImageGeometry(document.querySelector('#flyer-canvas'), state.zoom, state.shiftY, state.shiftX);
  });

  document.querySelector('#range-overlay').addEventListener('input', (e) => {
    state.overlay = Number(e.target.value);
    document.querySelector('#val-overlay').textContent = `${state.overlay}%`;
    const canvasEl = document.querySelector('#flyer-canvas');
    if (canvasEl) {
      canvasEl.style.setProperty('--flyer-overlay-alpha', (state.overlay / 100).toFixed(2));
    }
  });

  document.querySelector('#toggle-watermark').addEventListener('change', (e) => {
    state.watermark = Boolean(e.target.checked);
    document.querySelector('#toolbar-wm-pill').hidden = !state.watermark;
    renderPreview();
  });

  // Tab 2: Canales de Texto de Venta
  document.querySelector('#sales-channel-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-channel-id]');
    if (!btn) return;
    activeChannel = btn.dataset.channelId;
    salesCopyDirty = false;
    syncControlsFromState();
    setStatusNote('#copy-ai-status', '');
  });

  document.querySelector('#sales-copy-output').addEventListener('input', () => {
    salesCopyDirty = true;
  });

  document.querySelector('#btn-refresh-local-copy').addEventListener('click', () => {
    salesCopyDirty = false;
    refreshSalesCopyIfClean();
    setStatusNote('#copy-ai-status', 'Texto actualizado con los datos actuales del flyer.', 'ok');
  });

  document.querySelector('#btn-copy-sales-text').addEventListener('click', async () => {
    const text = document.querySelector('#sales-copy-output').value;
    await copyTextToClipboard(text);
    showToast('Texto de venta copiado al portapapeles.');
  });

  // Google AI Studio settings persistence
  document.querySelector('#input-google-key').addEventListener('input', (e) => {
    safeStorageSet(STORAGE_KEYS.apiKey, e.target.value.trim());
  });

  document.querySelector('#select-image-model').addEventListener('change', (e) => {
    safeStorageSet(STORAGE_KEYS.imageModel, e.target.value);
  });

  document.querySelector('#select-text-model').addEventListener('change', (e) => {
    safeStorageSet(STORAGE_KEYS.textModel, e.target.value);
  });

  document.querySelector('#input-scene-idea').addEventListener('input', (e) => {
    state.sceneIdea = e.target.value;
  });

  // Probar API Key
  document.querySelector('#btn-test-google-key').addEventListener('click', async () => {
    const btn = document.querySelector('#btn-test-google-key');
    const apiKey = document.querySelector('#input-google-key').value.trim();
    btn.disabled = true;
    setStatusNote('#key-ai-status', 'Verificando conexión con Google AI Studio...');
    try {
      const info = await testGoogleConnection(apiKey);
      setStatusNote(
        '#key-ai-status',
        `Conectado con Google AI Studio (${info.totalModels} modelos detectados en tu cuenta).`,
        'ok'
      );
    } catch (err) {
      setStatusNote('#key-ai-status', err.message, 'err');
    } finally {
      btn.disabled = false;
    }
  });

  // Mejorar texto de venta con Gemini
  document.querySelector('#btn-ai-improve-copy').addEventListener('click', async () => {
    const btn = document.querySelector('#btn-ai-improve-copy');
    const apiKey = document.querySelector('#input-google-key').value.trim();
    const textModel = document.querySelector('#select-text-model').value;
    btn.disabled = true;
    btn.textContent = 'Redactando con Gemini...';
    setStatusNote('#copy-ai-status', 'Generando variante persuasiva para Chile...');

    try {
      const res = await generateSalesCopyWithGoogle({
        apiKey,
        textModel,
        state,
        channelId: activeChannel,
      });
      document.querySelector('#sales-copy-output').value = res.text;
      salesCopyDirty = true;
      setStatusNote('#copy-ai-status', `Texto listo generado con ${res.modelUsed}.`, 'ok');
      showToast('Texto de venta redactado con Gemini.');
    } catch (err) {
      setStatusNote('#copy-ai-status', err.message, 'err');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Mejorar y redactar variante con Gemini (Google AI)';
    }
  });

  // Generar imagen de fondo con Google AI Studio
  document.querySelector('#btn-ai-generate-image').addEventListener('click', async () => {
    const btn = document.querySelector('#btn-ai-generate-image');
    const apiKey = document.querySelector('#input-google-key').value.trim();
    const modelId = document.querySelector('#select-image-model').value;
    const sceneIdea = document.querySelector('#input-scene-idea').value.trim();

    btn.disabled = true;
    btn.textContent = 'Generando foto con Google IA...';
    setStatusNote('#image-ai-status', `Creando foto chilena con ${modelId}...`);

    try {
      const dataUrl = await generateBackgroundWithGoogle({
        apiKey,
        modelId,
        sceneIdea,
        aspectRatio: '3:4',
      });
      state.customBg = dataUrl;
      state.usePhoto = true;
      state.zoom = 100;
      state.shiftY = 0;
      state.shiftX = 0;
      syncControlsFromState();
      renderPreview();
      setStatusNote('#image-ai-status', 'Foto generada y aplicada en tu flyer.', 'ok');
      showToast('Foto aplicada al flyer. Ajusta el oscurecimiento si hace falta.');
    } catch (err) {
      setStatusNote('#image-ai-status', err.message, 'err');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Generar foto con Google AI Studio y aplicarla';
    }
  });

  // Copiar prompt listo para Google Flow
  document.querySelector('#btn-copy-flow-prompt').addEventListener('click', async () => {
    const sceneIdea = document.querySelector('#input-scene-idea').value.trim();
    const prompt = buildChileanPhotoPrompt(sceneIdea);
    await copyTextToClipboard(prompt);
    setStatusNote(
      '#image-ai-status',
      'Prompt copiado. Pégalo en Google Flow (o Gemini Pro), descarga la imagen y súbela en "1. Diseñar Flyer".',
      'ok'
    );
    showToast('Prompt para Google Flow copiado.');
  });

  // Copiar Prompt Maestro para trabajar gratis en Gemini normal
  document.querySelector('#btn-copy-gemini-master').addEventListener('click', async () => {
    await copyTextToClipboard(buildGeminiMasterPrompt(state));
    showToast('Prompt Maestro copiado. Pégalo en Gemini para seguir trabajando.');
  });

  // Exportar PNG Alta Calidad
  document.querySelector('#btn-export-png').addEventListener('click', async () => {
    const btn = document.querySelector('#btn-export-png');
    const label = document.querySelector('#export-btn-label');
    const fmt = FORMATS[state.format] || FORMATS.square;

    btn.disabled = true;
    label.textContent = `Exportando ${fmt.width}×${fmt.height}...`;

    try {
      const result = await exportFlyerPng(state, getActiveBgSrc());
      showToast(`Listo: ${result.filename} (${result.width}×${result.height} px)`);
    } catch (err) {
      console.error(err);
      showToast('Hubo un problema al exportar el PNG. Intenta nuevamente.');
    } finally {
      btn.disabled = false;
      label.textContent = 'Descargar PNG Alta Calidad';
    }
  });

  const stage = document.querySelector('#preview-stage');
  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(() => updatePreviewScale());
    observer.observe(stage);
  }
  window.addEventListener('resize', updatePreviewScale);
}

buildAppShell();
hydrateStoredGoogleSettings();
syncControlsFromState();
renderPreview();
bindEvents();

document.fonts?.ready?.then(() => {
  renderPreview();
});
