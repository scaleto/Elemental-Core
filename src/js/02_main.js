/**
 * ==========================================================================
 * ELEMENTAL CORE v2.0 — App Bootstrap, Navigation, Unified Search & Info
 * ==========================================================================
 */

let isAppInitialized = false;

function setupLanguageSwitcher() {
  const buttons = document.querySelectorAll('.lang-btn');
  if (!buttons.length) return;

  const activeLang = I18n.getLang();
  document.documentElement.lang = activeLang;
  I18n.syncLangButtons(activeLang);

  buttons.forEach(btn => {
    btn.addEventListener('click', async () => {
      const targetLang = btn.dataset.lang === 'es' ? 'es' : 'en';
      if (targetLang === I18n.getLang()) return;
      await I18n.setLang(targetLang);
    });
  });
}

async function initApp() {
  if (isAppInitialized) return;
  isAppInitialized = true;

  const initialLang = I18n.getLang();
  document.documentElement.lang = initialLang;
  I18n.syncLangButtons(initialLang);
  I18n.applyDOMTranslations(document);
  setupLanguageSwitcher();

  const loadingOverlay = document.getElementById('loading-overlay');
  if (loadingOverlay) loadingOverlay.classList.remove('hidden');

  // Global ESC key modal dismissal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const infoModal = document.getElementById('app-info-modal');
      if (infoModal && !infoModal.classList.contains('hidden')) {
        infoModal.classList.add('hidden');
        document.body.style.overflow = '';
        return;
      }
      const elemModal = document.getElementById('element-modal');
      if (elemModal && !elemModal.classList.contains('hidden')) {
        ElementModalUI.close();
      }
    }
  });

  try {
    await DataLayer.loadDatabase();

    if (I18n.getLang() === 'es') {
      try {
        await DataLayer.loadSpanishOverlay();
      } catch (overlayErr) {
        console.warn('[App] Could not preload Spanish data overlay:', overlayErr);
      }
    }

    I18n.applyDOMTranslations(document);
    setupNavigation();
    setupSearch();
    setupAppInfoModal();

    PeriodicTableUI.render();
    setupPeriodicTableFilters();

    if (loadingOverlay) loadingOverlay.classList.add('hidden');
    console.log(`[App] Elemental Core v2.0 initialized (local mode, lang=${I18n.getLang()}).`);
  } catch (error) {
    console.error('[App] Critical initialization error:', error);
    if (loadingOverlay) loadingOverlay.classList.add('hidden');

    const errorBanner = document.createElement('div');
    errorBanner.id = 'init-error-banner';
    errorBanner.style.cssText = 'position:fixed;top:0;left:0;right:0;padding:16px 24px;background:rgba(244,63,94,0.18);border-bottom:2px solid var(--accent-red);color:#fecdd3;z-index:9999;display:flex;align-items:center;gap:14px;backdrop-filter:blur(10px);';
    errorBanner.innerHTML = `
      <span style="font-size:1.4rem;">⚠️</span>
      <div style="flex:1;">
        <strong style="color:#fda4af;">${ToastUI.escapeHtml(I18n.t('error.loadTitle'))}</strong>
        <p style="margin:3px 0 0;font-size:0.86rem;">${ToastUI.escapeHtml(error.message || error)}</p>
      </div>
      <button onclick="location.reload()" style="background:var(--accent-red);color:#fff;border:none;padding:7px 16px;border-radius:8px;font-weight:700;">${ToastUI.escapeHtml(I18n.t('error.reload'))}</button>
      <button onclick="this.parentElement.remove()" style="background:transparent;border:1px solid rgba(255,255,255,0.25);color:#fff;padding:7px 14px;border-radius:8px;">${ToastUI.escapeHtml(I18n.t('error.close'))}</button>
    `;
    document.body.prepend(errorBanner);
  }
}

/**
 * Centralized primary view switcher (globally exported)
 */
function switchView(viewId) {
  const navButtons = document.querySelectorAll('#main-nav button');
  const views = document.querySelectorAll('.view');

  const navMap = {
    'periodic-table-view': 'nav-table',
    'laboratory-view': 'nav-lab',
    'comparison-view': 'nav-compare'
  };

  views.forEach(v => v.classList.add('hidden'));
  const targetView = document.getElementById(viewId);
  if (targetView) targetView.classList.remove('hidden');

  navButtons.forEach(b => b.classList.remove('active'));
  const activeNavBtn = document.getElementById(navMap[viewId]);
  if (activeNavBtn) activeNavBtn.classList.add('active');

  AppStore.setState({ currentView: viewId });

  if (viewId === 'laboratory-view' && typeof LaboratoryUI !== 'undefined') {
    if (!LaboratoryUI.isInitialized) {
      LaboratoryUI.init();
    } else if (LaboratoryUI.refreshViewer) {
      LaboratoryUI.refreshViewer();
    }
  }
  if (viewId === 'comparison-view' && typeof ComparisonModeUI !== 'undefined' && !ComparisonModeUI.isInitialized) {
    ComparisonModeUI.init();
  }
}

window.switchView = switchView;

function setupNavigation() {
  document.getElementById('nav-table')?.addEventListener('click', () => switchView('periodic-table-view'));
  document.getElementById('nav-lab')?.addEventListener('click', () => switchView('laboratory-view'));
  document.getElementById('nav-compare')?.addEventListener('click', () => switchView('comparison-view'));
}

/**
 * Unified Global Search: Elements (from 1 character!) + Molecular Library + Keyboard Navigation
 */
function setupSearch() {
  const searchInput = document.getElementById('global-search');
  const resultsContainer = document.getElementById('search-results');
  if (!searchInput || !resultsContainer) return;

  let searchTimeout;
  let focusedIndex = -1;

  searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    focusedIndex = -1;
    searchTimeout = setTimeout(() => performSearch(e.target.value), 180);
  });

  searchInput.addEventListener('keydown', (e) => {
    const items = resultsContainer.querySelectorAll('.search-result-item');
    if (resultsContainer.classList.contains('hidden') || items.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      focusedIndex = (focusedIndex + 1) % items.length;
      updateFocused(items, focusedIndex);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      focusedIndex = (focusedIndex - 1 + items.length) % items.length;
      updateFocused(items, focusedIndex);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = focusedIndex >= 0 ? items[focusedIndex] : items[0];
      if (target) target.click();
    } else if (e.key === 'Escape') {
      resultsContainer.classList.add('hidden');
      searchInput.blur();
    }
  });

  // "/" shortcut to focus global search from anywhere
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === '/') {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
      resultsContainer.classList.add('hidden');
    }
  });
}

function updateFocused(items, idx) {
  items.forEach((it, i) => it.classList.toggle('focused', i === idx));
  items[idx]?.scrollIntoView({ block: 'nearest' });
}

function performSearch(query) {
  const container = document.getElementById('search-results');
  if (!container) return;

  const q = String(query || '').trim();
  if (!q) {
    container.classList.add('hidden');
    return;
  }

  const state = AppStore.getState();
  const elements = state.database?.elementos || [];
  const rawMolecules = state.database?.biblioteca_molecular || [];
  const localizedMolecules = I18n.getLocalizedList('biblioteca_molecular', rawMolecules);
  const qLower = q.toLowerCase();

  // Smart element search (allows 1 character for symbols such as H, C, O, N, F, K, W, U)
  const elemMatches = elements
    .map(el => {
      const sym = (el.symbol || '').toLowerCase();
      const es = (el.name_es || '').toLowerCase();
      const en = (el.name_en || '').toLowerCase();
      const idStr = String(el.element_id);

      let score = 0;
      if (sym === qLower || idStr === qLower) score = 100;
      else if (sym.startsWith(qLower)) score = 80;
      else if (en.startsWith(qLower) || es.startsWith(qLower)) score = 70;
      else if (qLower.length >= 2 && (en.includes(qLower) || es.includes(qLower))) score = 50;
      return score > 0 ? { el, score } : null;
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.el.element_id - b.el.element_id)
    .slice(0, 6)
    .map(item => item.el);

  // Bilingual molecular library search (>= 2 characters) across English and Spanish names, formula, and IUPAC name
  const molMatches = qLower.length >= 2
    ? localizedMolecules.filter((locMol, idx) => {
        const baseMol = rawMolecules[idx] || locMol;
        return (
          (locMol.compound_name || '').toLowerCase().includes(qLower) ||
          (baseMol.compound_name || '').toLowerCase().includes(qLower) ||
          (locMol.formula || '').toLowerCase().includes(qLower) ||
          (locMol.iupac_name || '').toLowerCase().includes(qLower) ||
          (baseMol.iupac_name || '').toLowerCase().includes(qLower)
        );
      }).slice(0, 4)
    : [];

  if (elemMatches.length === 0 && molMatches.length === 0) {
    container.innerHTML = `<div style="padding:14px;text-align:center;color:var(--text-muted);font-size:0.85rem;">${ToastUI.escapeHtml(I18n.t('search.noResults', { query: q }))}</div>`;
    container.classList.remove('hidden');
    return;
  }

  let html = '';

  if (elemMatches.length > 0) {
    html += `<div class="search-section-title">${ToastUI.escapeHtml(I18n.t('search.elementsTitle'))}</div>`;
    html += elemMatches.map(el => `
      <div class="search-result-item" data-type="element" data-id="${el.element_id}" role="option">
        <div class="search-result-main">
          <span class="search-symbol-pill">${ToastUI.escapeHtml(el.symbol)}</span>
          <div>
            <strong>${ToastUI.escapeHtml(I18n.getElementName(el))}</strong>
            <div class="search-result-sub">${ToastUI.escapeHtml(ChemUtils.getCategoryName(el.category))} · ${parseFloat(el.atomic_mass || 0).toFixed(2)} u</div>
          </div>
        </div>
        <span class="atomic-number-badge">Z=${el.element_id}</span>
      </div>
    `).join('');
  }

  if (molMatches.length > 0) {
    html += `<div class="search-section-title">${ToastUI.escapeHtml(I18n.t('search.moleculesTitle'))}</div>`;
    html += molMatches.map(m => `
      <div class="search-result-item" data-type="molecule" data-smiles="${ToastUI.escapeHtml(m.smiles || '')}" data-name="${ToastUI.escapeHtml(m.compound_name || '')}" role="option">
        <div class="search-result-main">
          <span class="search-symbol-pill" style="color:var(--accent-green);background:rgba(16,185,129,0.12);">🧪</span>
          <div>
            <strong>${ToastUI.escapeHtml(m.compound_name)}</strong>
            <div class="search-result-sub">${ChemUtils.formatFormula(m.formula)} · ${parseFloat(m.molecular_weight || 0).toFixed(2)} g/mol</div>
          </div>
        </div>
        <span class="atomic-number-badge" style="color:var(--accent-green);">3D</span>
      </div>
    `).join('');
  }

  container.innerHTML = html;
  container.classList.remove('hidden');

  container.querySelectorAll('.search-result-item').forEach(item => {
    item.addEventListener('click', () => {
      const type = item.dataset.type;
      container.classList.add('hidden');
      const input = document.getElementById('global-search');
      if (input) input.value = '';

      if (type === 'element') {
        ElementModalUI.open(parseInt(item.dataset.id, 10));
      } else if (type === 'molecule') {
        switchView('laboratory-view');
        if (typeof LaboratoryUI !== 'undefined' && LaboratoryUI.openMoleculeInLab) {
          LaboratoryUI.openMoleculeInLab(item.dataset.smiles, item.dataset.name);
        }
      }
    });
  });
}

function renderAppInfoModalBody() {
  const db = AppStore.getDatabase() || {};
  const body = document.getElementById('info-modal-body');
  if (!body) return;

  const coverageHeading = I18n.t('info.coverageLocal');
  const engineText = I18n.t('info.engineLocal');

  body.innerHTML = `
    <div>
      <h3 style="font-size:0.95rem;color:var(--accent-cyan);margin-bottom:10px;">${ToastUI.escapeHtml(coverageHeading)}</h3>
      <div class="info-stats-grid">
        <div class="info-stat-box"><div class="info-stat-num">${(db.elementos || []).length}</div><div class="info-stat-label">${ToastUI.escapeHtml(I18n.t('info.statElements'))}</div></div>
        <div class="info-stat-box"><div class="info-stat-num">${(db.biblioteca_molecular || []).length}</div><div class="info-stat-label">${ToastUI.escapeHtml(I18n.t('info.statCompounds'))}</div></div>
        <div class="info-stat-box"><div class="info-stat-num">${(db.geopolitica || []).length}</div><div class="info-stat-label">${ToastUI.escapeHtml(I18n.t('info.statGeo'))}</div></div>
        <div class="info-stat-box"><div class="info-stat-num">${(db.historia || []).length}</div><div class="info-stat-label">${ToastUI.escapeHtml(I18n.t('info.statHistory'))}</div></div>
      </div>
    </div>

    <div>
      <h3 style="font-size:0.95rem;color:var(--accent-cyan);margin-bottom:10px;">${ToastUI.escapeHtml(I18n.t('info.shortcutsTitle'))}</h3>
      <div class="shortcuts-list">
        <div class="shortcut-item"><span>${ToastUI.escapeHtml(I18n.t('info.shortcutSearch'))}</span><kbd>/</kbd></div>
        <div class="shortcut-item"><span>${ToastUI.escapeHtml(I18n.t('info.shortcutNav'))}</span><kbd>← / →</kbd></div>
        <div class="shortcut-item"><span>${ToastUI.escapeHtml(I18n.t('info.shortcutClose'))}</span><kbd>Esc</kbd></div>
        <div class="shortcut-item"><span>${ToastUI.escapeHtml(I18n.t('info.shortcutResults'))}</span><kbd>↑ / ↓ + Enter</kbd></div>
      </div>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;padding-top:12px;border-top:1px solid var(--glass-border);">
      <div style="font-size:0.82rem;color:var(--text-secondary);">
        ${ToastUI.escapeHtml(I18n.t('info.engineLabel'))} <strong>${ToastUI.escapeHtml(engineText)}</strong>
      </div>
      <div style="display:flex;gap:8px;">
        <button id="btn-info-flush-cache" class="element-nav-btn" type="button">${ToastUI.escapeHtml(I18n.t('info.btnRefreshCache'))}</button>
      </div>
    </div>
  `;

  document.getElementById('btn-info-flush-cache')?.addEventListener('click', async () => {
    try {
      await DataLayer.clearCache();
      await DataLayer.loadDatabase();
      if (I18n.getLang() === 'es') {
        await DataLayer.loadSpanishOverlay().catch(() => {});
      }
      PeriodicTableUI.render();
      renderAppInfoModalBody();
      ToastUI.show(
        'success',
        I18n.t('toast.cacheRefreshedTitle'),
        I18n.t('toast.cacheRefreshedLocal')
      );
    } catch (err) {
      ToastUI.show('error', I18n.t('common.errorTitle'), err.message);
    }
  });
}

window.refreshAppInfoModalIfOpen = function() {
  const modal = document.getElementById('app-info-modal');
  if (modal && !modal.classList.contains('hidden')) {
    renderAppInfoModalBody();
  }
};

/**
 * Info Modal, Database Coverage & Keyboard Shortcuts
 */
function setupAppInfoModal() {
  const btn = document.getElementById('btn-app-info');
  const modal = document.getElementById('app-info-modal');
  const closeBtn = document.getElementById('close-info-modal');
  if (!btn || !modal) return;

  btn.addEventListener('click', () => {
    renderAppInfoModalBody();
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  });

  const closeInfo = () => {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  };

  closeBtn?.addEventListener('click', closeInfo);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeInfo();
  });
}

window.addEventListener('DOMContentLoaded', () => {
  initApp();
});
