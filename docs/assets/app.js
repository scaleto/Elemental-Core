/* === src/js/01_core.js === */
/**
 * ==========================================================================
 * ELEMENTAL CORE v2.0 — I18n, AppStore, DataLayer, LibraryLoader, ToastUI & ChemUtils
 * ==========================================================================
 */

// MODULE 0: I18n (Bilingual EN/ES Runtime & Data Overlay Merger)
const I18n = (function() {
  const LANG_STORAGE_KEY = 'elemental_core_lang';
  const dictionaries = { en: {}, es: {} };
  let spanishOverlay = null;

  function readStoredLang() {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'es' ? 'es' : 'en';
    } catch (e) {
      return 'en';
    }
  }

  function writeStoredLang(lang) {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (e) { /* ignore storage restrictions */ }
  }

  let currentLang = readStoredLang();

  function getLang() {
    return currentLang;
  }

  function registerTranslations(enMap, esMap) {
    if (enMap && typeof enMap === 'object') {
      Object.assign(dictionaries.en, enMap);
    }
    if (esMap && typeof esMap === 'object') {
      Object.assign(dictionaries.es, esMap);
    }
  }

  function t(key, vars) {
    let template = dictionaries[currentLang]?.[key];
    if (template === undefined) {
      template = dictionaries.en?.[key];
    }
    if (template === undefined) {
      return key;
    }
    let str = String(template);
    if (vars && typeof vars === 'object') {
      str = str.replace(/\{(\w+)\}/g, (match, k) => (
        vars[k] !== undefined && vars[k] !== null ? String(vars[k]) : match
      ));
    }
    return str;
  }

  function applyDOMTranslations(root) {
    const scope = root && typeof root.querySelectorAll === 'function' ? root : document;

    scope.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    scope.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (key) el.innerHTML = t(key);
    });

    scope.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    scope.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (key) el.setAttribute('title', t(key));
    });

    scope.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', t(key));
    });

    // Keep quick-preset molecule display names synchronized with active language
    scope.querySelectorAll('.lab-preset-btn').forEach(btn => {
      if (btn.dataset.nameEn || btn.dataset.nameEs) {
        btn.dataset.name = currentLang === 'es'
          ? (btn.dataset.nameEs || btn.dataset.nameEn || btn.dataset.name || '')
          : (btn.dataset.nameEn || btn.dataset.nameEs || btn.dataset.name || '');
      }
    });

    if (scope === document) {
      document.title = t('meta.title');
      const descMeta = document.querySelector('meta[name="description"]');
      if (descMeta) descMeta.setAttribute('content', t('meta.description'));
    }
  }

  function syncLangButtons(lang) {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function setSpanishOverlay(overlay) {
    spanishOverlay = overlay && typeof overlay === 'object' ? overlay : null;
  }

  function getSpanishOverlay() {
    return spanishOverlay;
  }

  function getOverlayKeyField(tabKey) {
    if (tabKey === 'geopolitica') return 'geo_id';
    if (tabKey === 'biblioteca_molecular') return 'compound_id';
    if (tabKey === 'config') return 'config_key';
    return 'element_id';
  }

  function getLocalizedRecord(tabKey, record) {
    if (!record || typeof record !== 'object') return record;
    if (currentLang !== 'es' || !spanishOverlay) return record;
    const tabOverlay = spanishOverlay[tabKey];
    if (!tabOverlay) return record;
    const keyVal = record[getOverlayKeyField(tabKey)];
    if (keyVal === undefined || keyVal === null) return record;
    const patch = tabOverlay[String(keyVal)];
    if (!patch || typeof patch !== 'object') return record;
    return { ...record, ...patch };
  }

  function getLocalizedList(tabKey, list) {
    if (!Array.isArray(list)) return [];
    if (currentLang !== 'es' || !spanishOverlay) return list;
    return list.map(item => getLocalizedRecord(tabKey, item));
  }

  function getElementName(el) {
    if (!el) return '';
    return currentLang === 'es'
      ? (el.name_es || el.name_en || '')
      : (el.name_en || el.name_es || '');
  }

  function getSecondaryElementName(el) {
    if (!el) return '';
    return currentLang === 'es'
      ? (el.name_en || '')
      : (el.name_es || '');
  }

  async function setLang(lang) {
    const normalized = lang === 'es' ? 'es' : 'en';
    currentLang = normalized;
    writeStoredLang(normalized);
    document.documentElement.lang = normalized;
    syncLangButtons(normalized);

    if (normalized === 'es' && typeof DataLayer !== 'undefined' && DataLayer.loadSpanishOverlay) {
      try {
        await DataLayer.loadSpanishOverlay();
      } catch (err) {
        console.warn('[I18n] Failed to load Spanish data overlay:', err);
      }
    }

    if (typeof ChemUtils !== 'undefined' && ChemUtils.setLang) {
      ChemUtils.setLang(normalized);
    }

    applyDOMTranslations(document);

    if (typeof PeriodicTableUI !== 'undefined' && PeriodicTableUI?.render) {
      PeriodicTableUI.render();
    }
    if (typeof ElementModalUI !== 'undefined' && ElementModalUI?.rerenderIfOpen) {
      ElementModalUI.rerenderIfOpen();
    }
    if (typeof ComparisonModeUI !== 'undefined' && ComparisonModeUI?.rerenderIfOpen) {
      ComparisonModeUI.rerenderIfOpen();
    }
    if (typeof LaboratoryUI !== 'undefined' && LaboratoryUI?.onLanguageChange) {
      LaboratoryUI.onLanguageChange();
    }
    if (typeof window.refreshAppInfoModalIfOpen === 'function') {
      window.refreshAppInfoModalIfOpen();
    }
  }

  return {
    getLang,
    setLang,
    registerTranslations,
    t,
    applyDOMTranslations,
    syncLangButtons,
    setSpanishOverlay,
    getSpanishOverlay,
    getElementName,
    getSecondaryElementName,
    getLocalizedRecord,
    getLocalizedList
  };
})();

window.I18n = I18n;

// Register base application, shell, search, modal, and toast translations
I18n.registerTranslations(
  {
    'meta.title': 'Elemental Core — Interactive Chemistry Suite',
    'meta.description': 'Elemental Core v2.0: Interactive periodic table with thermal phase simulator, 3D molecular laboratory, atomic comparison, and geopolitical analysis.',
    'header.tagline': 'Interactive Chemistry Observatory',
    'header.navAria': 'Main navigation',
    'header.searchPlaceholder': 'Search element, Z, or molecule...',
    'header.searchAria': 'Search element or molecule',
    'header.searchKbdTitle': 'Press / to search',
    'header.langAria': 'Language',
    'header.infoTitle': 'Project info, DB coverage, and keyboard shortcuts',
    'header.infoAria': 'Info and shortcuts',
    'nav.table': 'Periodic Table',
    'nav.lab': '3D Laboratory',
    'nav.compare': 'Compare (VS)',
    'table.colorModeLabel': 'Color Map',
    'table.colorModeCategory': 'By Category',
    'table.colorModeElectronegativity': 'Electronegativity',
    'table.colorModeState': 'Physical State (T°)',
    'table.colorModeDiscovery': 'Discovery Year',
    'table.colorModeBlock': 'Orbital Block (s, p, d, f)',
    'table.colorModeRadius': 'Atomic Radius',
    'table.phaseAtTemp': 'Phase at T°',
    'table.phaseAria': 'Filter by physical state',
    'table.filterAll': 'All',
    'table.filterSolid': 'Solids',
    'table.filterLiquid': 'Liquids',
    'table.filterGas': 'Gases',
    'table.tempSimTitle': 'Simulate the physical state of all 118 elements by varying temperature',
    'table.tempSimLabel': 'T° Simulator',
    'table.tempSliderAria': 'Temperature in Kelvin',
    'table.advancedFiltersDown': 'Advanced Filters ▼',
    'table.advancedFiltersUp': 'Advanced Filters ▲',
    'table.categoryLabel': 'Category',
    'table.allCategories': 'All categories',
    'table.catAlkali': 'Alkali Metals',
    'table.catAlkaline': 'Alkaline Earth Metals',
    'table.catTransition': 'Transition Metals',
    'table.catPostTransition': 'Post-Transition Metals',
    'table.catMetalloid': 'Metalloids',
    'table.catNonmetal': 'Nonmetals',
    'table.catHalogen': 'Halogens',
    'table.catNoble': 'Noble Gases',
    'table.catLanthanide': 'Lanthanides',
    'table.catActinide': 'Actinides',
    'table.blockLabel': 'Block',
    'table.allBlocks': 'All blocks',
    'table.blockS': 's-block',
    'table.blockP': 'p-block',
    'table.blockD': 'd-block',
    'table.blockF': 'f-block',
    'table.periodLabel': 'Period',
    'table.allPeriods': 'All periods',
    'table.period1': 'Period 1',
    'table.period2': 'Period 2',
    'table.period3': 'Period 3',
    'table.period4': 'Period 4',
    'table.period5': 'Period 5',
    'table.period6': 'Period 6',
    'table.period7': 'Period 7',
    'table.radioactiveOnly': '☢️ Radioactive Only',
    'table.resetFilters': '🔄 Reset Filters',
    'table.gridAria': 'Periodic Table of the Elements',
    'table.legendCategories': 'Categories',
    'table.legendHint': 'Click an item to filter · hover over any element',
    'lab.quickMolecules': 'Quick molecules:',
    'lab.presetWater': 'Water (H₂O)',
    'lab.presetEthanol': 'Ethanol',
    'lab.presetBenzene': 'Benzene',
    'lab.presetCaffeine': 'Caffeine',
    'lab.presetAspirin': 'Aspirin',
    'lab.presetGlucose': 'Glucose',
    'lab.presetDopamine': 'Dopamine',
    'lab.presetSulfuric': 'H₂SO₄',
    'lab.smilesPlaceholder': 'Direct SMILES (e.g. CC(=O)Nc1ccc(O)cc1)...',
    'lab.smilesAria': 'Direct SMILES code',
    'lab.applySmiles': 'Apply SMILES',
    'lab.designTitle': '✏️ 2D Molecular Design',
    'lab.designSubtitle': 'Interactive JSME editor',
    'lab.btnAnalyze': '⚡ Analyze & Render 3D',
    'lab.btnLibrary': '📚 Library',
    'lab.btnNewMolecule': '➕ New Molecule',
    'lab.btnNewMoleculeTitle': 'Create or import from PubChem into the permanent library',
    'lab.btnSave': '💾 Save',
    'lab.btnSaveTitle': 'Save to My Molecules',
    'lab.btnClear': '🧹 Clear',
    'lab.vizTitle': '🧊 3D Visualization',
    'lab.styleLabel': 'Style:',
    'lab.styleBallStick': 'Ball & Stick',
    'lab.styleStick': 'Stick',
    'lab.styleSphere': 'Sphere (CPK)',
    'lab.styleLine': 'Line',
    'lab.styleSurface': 'Surface (VDW)',
    'lab.btnSpin': '🔄 Spin',
    'lab.btnSpinTitle': 'Toggle automatic rotation',
    'lab.btnCenter': '🎯 Center',
    'lab.exportTitle': 'Export Structure',
    'lab.exportSmilesTitle': 'Copy SMILES to clipboard',
    'lab.exportMolTitle': 'Download .mol file',
    'lab.exportSdfTitle': 'Download .sdf file',
    'lab.exportPngTitle': 'Download PNG image',
    'lab.consoleTitle': '🧪 Validation Console & Calculated Properties',
    'lab.consoleSubtitle': 'Valence check, molar mass, and percentage composition',
    'lab.propMw': 'Molecular Weight',
    'lab.propFormula': 'Molecular Formula',
    'lab.propAtoms': 'Atoms / Rings',
    'lab.propComposition': 'Elemental Composition',
    'compare.title': '⚔️ Element Comparator (VS Mode)',
    'compare.subtitle': 'Contrast physical properties, periodic trends, 3D atomic structure, and quantitative battle',
    'compare.suggestedDuels': 'Suggested duels:',
    'compare.elementA': 'Element A',
    'compare.elementB': 'Element B',
    'compare.searchPlaceholder': 'Search symbol, name, or Z...',
    'compare.swapTitle': 'Swap elements',
    'compare.randomTitle': 'Random duel',
    'compare.btnCompare': '⚔️ Compare Elements',
    'compare.similarity': 'Similarity',
    'compare.propsTitle': '📊 Compared Properties',
    'compare.chartsTitle': '📈 Comparative Charts (Normalized 0–100% Scale)',
    'compare.barChartTitle': 'Physical Properties (Actual values in tooltip)',
    'compare.radarChartTitle': 'Chemical & Periodic Profile',
    'compare.models3dTitle': '🔬 Simultaneous 3D Atomic Models',
    'compare.syncRotation': 'Sync orbit rotation',
    'compare.similaritiesTitle': '🟢 Structural & Periodic Similarities',
    'compare.differencesTitle': '🔴 Notable Differences',
    'compare.battleTitle': '🏆 Quantitative Battle Mode',
    'modal.elementDialogAria': 'Element details',
    'modal.closeAria': 'Close modal',
    'modal.tabsAria': 'Element sections',
    'modal.tabDashboard': 'Dashboard',
    'modal.tabHistory': 'History',
    'modal.tabApplications': 'Applications',
    'modal.tabFuture': 'Future',
    'modal.tabGeography': 'Geography',
    'modal.tabProperties': 'Properties',
    'modal.tabAtom3d': '3D Model',
    'modal.tabCompounds': 'Compounds',
    'modal.tabSafety': 'Safety',
    'search.noResults': 'No matches for "{query}"',
    'search.elementsTitle': 'Chemical Elements',
    'search.moleculesTitle': '3D Molecular Library',
    'info.dialogAria': 'Elemental Core Information',
    'info.closeAria': 'Close',
    'info.subtitle': 'Interactive educational chemistry suite powered by IUPAC data and 3D molecular visualization',
    'info.coverageLocal': '📊 Local Database Coverage',
    'info.statElements': 'IUPAC Elements',
    'info.statCompounds': '3D Compounds',
    'info.statGeo': 'Geopolitical Records',
    'info.statHistory': 'History Profiles',
    'info.shortcutsTitle': '⌨️ Keyboard Shortcuts',
    'info.shortcutSearch': 'Focus global search',
    'info.shortcutNav': 'Previous / next element (in modal)',
    'info.shortcutClose': 'Close any modal window',
    'info.shortcutResults': 'Navigate search results',
    'info.engineLabel': 'Engine:',
    'info.engineLocal': 'HTML5 + Local JSON Dataset + Three.js + 3Dmol.js + JSME + Chart.js',
    'info.btnRefreshCache': '🧹 Refresh Cache',
    'common.loadingInit': 'Initializing Chemistry Observatory & Database...',
    'common.errorTitle': 'Error',
    'toast.cacheRefreshedTitle': 'Cache refreshed',
    'toast.cacheRefreshedLocal': 'Local dataset and cache refreshed.',
    'error.loadTitle': 'Failed to load application',
    'error.reload': 'Reload',
    'error.close': 'Close'
  },
  {
    'meta.title': 'Elemental Core — Suite de Química Interactiva',
    'meta.description': 'Elemental Core v2.0: Tabla periódica interactiva con simulador térmico, laboratorio molecular 3D, comparación atómica y análisis geopolítico.',
    'header.tagline': 'Observatorio Químico Interactivo',
    'header.navAria': 'Navegación principal',
    'header.searchPlaceholder': 'Buscar elemento, Z o molécula...',
    'header.searchAria': 'Buscar elemento o molécula',
    'header.searchKbdTitle': 'Presiona / para buscar',
    'header.langAria': 'Idioma',
    'header.infoTitle': 'Información del proyecto, cobertura DB y atajos de teclado',
    'header.infoAria': 'Información y atajos',
    'nav.table': 'Tabla Periódica',
    'nav.lab': 'Laboratorio 3D',
    'nav.compare': 'Comparar (VS)',
    'table.colorModeLabel': 'Mapa de Color',
    'table.colorModeCategory': 'Por Categoría',
    'table.colorModeElectronegativity': 'Electronegatividad',
    'table.colorModeState': 'Estado Físico (T°)',
    'table.colorModeDiscovery': 'Año de Descubrimiento',
    'table.colorModeBlock': 'Bloque Orbital (s, p, d, f)',
    'table.colorModeRadius': 'Radio Atómico',
    'table.phaseAtTemp': 'Fase a T°',
    'table.phaseAria': 'Filtrar por estado físico',
    'table.filterAll': 'Todos',
    'table.filterSolid': 'Sólidos',
    'table.filterLiquid': 'Líquidos',
    'table.filterGas': 'Gases',
    'table.tempSimTitle': 'Simula el estado físico de los 118 elementos variando la temperatura',
    'table.tempSimLabel': 'Simulador T°',
    'table.tempSliderAria': 'Temperatura en Kelvin',
    'table.advancedFiltersDown': 'Filtros Avanzados ▼',
    'table.advancedFiltersUp': 'Filtros Avanzados ▲',
    'table.categoryLabel': 'Categoría',
    'table.allCategories': 'Todas las categorías',
    'table.catAlkali': 'Metales Alcalinos',
    'table.catAlkaline': 'Metales Alcalinotérreos',
    'table.catTransition': 'Metales de Transición',
    'table.catPostTransition': 'Metales Post-Transición',
    'table.catMetalloid': 'Metaloides',
    'table.catNonmetal': 'No Metales',
    'table.catHalogen': 'Halógenos',
    'table.catNoble': 'Gases Nobles',
    'table.catLanthanide': 'Lantánidos',
    'table.catActinide': 'Actínidos',
    'table.blockLabel': 'Bloque',
    'table.allBlocks': 'Todos los bloques',
    'table.blockS': 'Bloque s',
    'table.blockP': 'Bloque p',
    'table.blockD': 'Bloque d',
    'table.blockF': 'Bloque f',
    'table.periodLabel': 'Período',
    'table.allPeriods': 'Todos los períodos',
    'table.period1': 'Período 1',
    'table.period2': 'Período 2',
    'table.period3': 'Período 3',
    'table.period4': 'Período 4',
    'table.period5': 'Período 5',
    'table.period6': 'Período 6',
    'table.period7': 'Período 7',
    'table.radioactiveOnly': '☢️ Solo Radiactivos',
    'table.resetFilters': '🔄 Resetear Filtros',
    'table.gridAria': 'Tabla Periódica de los Elementos',
    'table.legendCategories': 'Categorías',
    'table.legendHint': 'Haz clic en un ítem para filtrar · pasa el cursor sobre cualquier elemento',
    'lab.quickMolecules': 'Moléculas rápidas:',
    'lab.presetWater': 'Agua (H₂O)',
    'lab.presetEthanol': 'Etanol',
    'lab.presetBenzene': 'Benceno',
    'lab.presetCaffeine': 'Cafeína',
    'lab.presetAspirin': 'Aspirina',
    'lab.presetGlucose': 'Glucosa',
    'lab.presetDopamine': 'Dopamina',
    'lab.presetSulfuric': 'H₂SO₄',
    'lab.smilesPlaceholder': 'SMILES directo (ej. CC(=O)Nc1ccc(O)cc1)...',
    'lab.smilesAria': 'Código SMILES directo',
    'lab.applySmiles': 'Aplicar SMILES',
    'lab.designTitle': '✏️ Diseño Molecular 2D',
    'lab.designSubtitle': 'Editor interactivo JSME',
    'lab.btnAnalyze': '⚡ Analizar y Renderizar 3D',
    'lab.btnLibrary': '📚 Biblioteca',
    'lab.btnNewMolecule': '➕ Nueva Molécula',
    'lab.btnNewMoleculeTitle': 'Crear o importar desde PubChem a la biblioteca permanente',
    'lab.btnSave': '💾 Guardar',
    'lab.btnSaveTitle': 'Guardar en Mis Moléculas',
    'lab.btnClear': '🧹 Limpiar',
    'lab.vizTitle': '🧊 Visualización 3D',
    'lab.styleLabel': 'Estilo:',
    'lab.styleBallStick': 'Ball & Stick',
    'lab.styleStick': 'Stick',
    'lab.styleSphere': 'Sphere (CPK)',
    'lab.styleLine': 'Line',
    'lab.styleSurface': 'Surface (VDW)',
    'lab.btnSpin': '🔄 Rotar',
    'lab.btnSpinTitle': 'Activar o pausar rotación automática',
    'lab.btnCenter': '🎯 Centrar',
    'lab.exportTitle': 'Exportar Estructura',
    'lab.exportSmilesTitle': 'Copiar SMILES al portapapeles',
    'lab.exportMolTitle': 'Descargar archivo .mol',
    'lab.exportSdfTitle': 'Descargar archivo .sdf',
    'lab.exportPngTitle': 'Descargar imagen PNG',
    'lab.consoleTitle': '🧪 Consola de Validación y Propiedades Calculadas',
    'lab.consoleSubtitle': 'Verificación de valencias, masa molar y composición porcentual',
    'lab.propMw': 'Peso Molecular',
    'lab.propFormula': 'Fórmula Molecular',
    'lab.propAtoms': 'Átomos / Anillos',
    'lab.propComposition': 'Composición Elemental',
    'compare.title': '⚔️ Comparador Elemental (VS Mode)',
    'compare.subtitle': 'Contrasta propiedades físicas, tendencias periódicas, estructura atómica 3D y batalla cuantitativa',
    'compare.suggestedDuels': 'Duelos sugeridos:',
    'compare.elementA': 'Elemento A',
    'compare.elementB': 'Elemento B',
    'compare.searchPlaceholder': 'Buscar símbolo, nombre o Z...',
    'compare.swapTitle': 'Intercambiar elementos',
    'compare.randomTitle': 'Duelo aleatorio',
    'compare.btnCompare': '⚔️ Comparar Elementos',
    'compare.similarity': 'Similitud',
    'compare.propsTitle': '📊 Propiedades Comparadas',
    'compare.chartsTitle': '📈 Gráficas Comparativas (Escala Normalizada 0–100%)',
    'compare.barChartTitle': 'Propiedades Físicas (Valores reales en tooltip)',
    'compare.radarChartTitle': 'Perfil Químico y Periódico',
    'compare.models3dTitle': '🔬 Modelos Atómicos 3D Simultáneos',
    'compare.syncRotation': 'Sincronizar rotación de órbitas',
    'compare.similaritiesTitle': '🟢 Similitudes Estructurales y Periódicas',
    'compare.differencesTitle': '🔴 Diferencias Destacadas',
    'compare.battleTitle': '🏆 Modo Batalla Cuantitativa',
    'modal.elementDialogAria': 'Detalles del elemento',
    'modal.closeAria': 'Cerrar modal',
    'modal.tabsAria': 'Secciones del elemento',
    'modal.tabDashboard': 'Dashboard',
    'modal.tabHistory': 'Historia',
    'modal.tabApplications': 'Aplicaciones',
    'modal.tabFuture': 'Futuro',
    'modal.tabGeography': 'Geografía',
    'modal.tabProperties': 'Propiedades',
    'modal.tabAtom3d': 'Modelo 3D',
    'modal.tabCompounds': 'Compuestos',
    'modal.tabSafety': 'Seguridad',
    'search.noResults': 'Sin coincidencias para "{query}"',
    'search.elementsTitle': 'Elementos Químicos',
    'search.moleculesTitle': 'Biblioteca Molecular 3D',
    'info.dialogAria': 'Información de Elemental Core',
    'info.closeAria': 'Cerrar',
    'info.subtitle': 'Suite educativa e interactiva de química con datos IUPAC y visualización molecular 3D',
    'info.coverageLocal': '📊 Cobertura de Base de Datos Local',
    'info.statElements': 'Elementos IUPAC',
    'info.statCompounds': 'Compuestos 3D',
    'info.statGeo': 'Registros Geopolíticos',
    'info.statHistory': 'Fichas Históricas',
    'info.shortcutsTitle': '⌨️ Atajos de Teclado',
    'info.shortcutSearch': 'Enfocar buscador global',
    'info.shortcutNav': 'Elemento anterior / siguiente (en modal)',
    'info.shortcutClose': 'Cerrar cualquier ventana modal',
    'info.shortcutResults': 'Navegar resultados de búsqueda',
    'info.engineLabel': 'Motor:',
    'info.engineLocal': 'HTML5 + Base de Datos Local JSON + Three.js + 3Dmol.js + JSME + Chart.js',
    'info.btnRefreshCache': '🧹 Refrescar Caché',
    'common.loadingInit': 'Inicializando Observatorio Químico y Base de Datos...',
    'common.errorTitle': 'Error',
    'toast.cacheRefreshedTitle': 'Caché actualizado',
    'toast.cacheRefreshedLocal': 'Base de datos local y caché recargadas.',
    'error.loadTitle': 'Error al cargar la aplicación',
    'error.reload': 'Recargar',
    'error.close': 'Cerrar'
  }
);


// MODULE 1: AppStore (Single Source of Truth)
const AppStore = (function() {
  let state = {
    database: null,
    currentView: 'periodic-table-view',
    selectedElement: null,
    comparisonElements: [],
    filters: {
      category: 'all',
      state: 'all',
      block: 'all',
      period: 'all',
      radioactive: false
    },
    temperatureK: 298,
    labMolecule: null,
    librariesLoaded: {
      three: false,
      rdkit: false,
      mol3d: false,
      jsme: false
    }
  };

  const listeners = [];

  function notify() {
    listeners.forEach(cb => cb(state));
  }

  function getState() {
    return state;
  }

  function setState(newState) {
    state = { ...state, ...newState };
    notify();
  }

  function subscribe(callback) {
    if (typeof callback !== 'function') return () => {};
    listeners.push(callback);
    return function() {
      const idx = listeners.indexOf(callback);
      if (idx > -1) listeners.splice(idx, 1);
    };
  }

  function getElement(id) {
    if (!state.database || !state.database.elementos) return null;
    const elementId = parseInt(id, 10);
    return state.database.elementos.find(el => Number(el.element_id) === elementId) || null;
  }

  function getRelated(tabKey, elementId) {
    if (!state.database || !Array.isArray(state.database[tabKey])) return null;
    const id = Number(elementId);
    return state.database[tabKey].find(row => Number(row.element_id) === id) || null;
  }

  function getAllRelated(tabKey, elementId) {
    if (!state.database || !Array.isArray(state.database[tabKey])) return [];
    const id = Number(elementId);
    return state.database[tabKey].filter(row => Number(row.element_id) === id);
  }

  function getElementsByFilter() {
    if (!state.database || !state.database.elementos) return [];
    const { category, state: physState, block, period, radioactive } = state.filters;

    return state.database.elementos.filter(el => {
      if (category !== 'all' && ChemUtils.normalizeCategory(el.category) !== category) return false;
      if (physState !== 'all' && ChemUtils.getElementStateAtTemp(el, state.temperatureK) !== physState) return false;
      if (block !== 'all' && String(el.block || '').toLowerCase() !== block) return false;
      if (period !== 'all' && String(el.period_number || el.period || '') !== String(period)) return false;
      if (radioactive === true && !ChemUtils.isRadioactiveElement(el.element_id)) return false;
      return true;
    });
  }

  return {
    getState,
    setState,
    subscribe,
    getElement,
    getRelated,
    getAllRelated,
    getElementsByFilter,
    getDatabase: function() { return state.database; }
  };
})();


// MODULE 2: DataLayer (100% Local Dataset + Browser localStorage)
const DataLayer = (function() {
  const USER_MOLS_KEY = 'elemental_core_user_molecules';
  const CUSTOM_LIB_KEY = 'elemental_core_custom_library';

  let cache = {
    database: null,
    userMolecules: null,
    spanishOverlay: null
  };
  let inflightOverlay = null;

  function readLocalArray(key) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function writeLocalArray(key, list) {
    try {
      window.localStorage.setItem(key, JSON.stringify(list));
      return true;
    } catch (e) {
      return false;
    }
  }

  function mergeCustomLibrary(baseList) {
    const base = Array.isArray(baseList) ? baseList.slice() : [];
    const custom = readLocalArray(CUSTOM_LIB_KEY);
    if (custom.length === 0) return base;

    const existingIds = new Set(base.map(m => String(m.compound_id)));
    custom.forEach(item => {
      if (item && !existingIds.has(String(item.compound_id))) {
        base.push(item);
        existingIds.add(String(item.compound_id));
      }
    });
    return base;
  }

  async function loadDatabase() {
    if (cache.database) return cache.database;

    let rawData = (typeof window !== 'undefined' && window.ELEMENTAL_CORE_DB)
      ? window.ELEMENTAL_CORE_DB
      : null;

    if (!rawData) {
      const res = await fetch('./data/database.json');
      if (!res.ok) {
        throw new Error(`Failed to fetch local database (HTTP ${res.status})`);
      }
      rawData = await res.json();
    }

    const data = {
      ...rawData,
      biblioteca_molecular: mergeCustomLibrary(rawData.biblioteca_molecular),
      success: true,
      mode: 'local'
    };
    cache.database = data;
    AppStore.setState({ database: data });
    return data;
  }

  function loadSpanishOverlayScript() {
    return new Promise((resolve, reject) => {
      if (typeof window !== 'undefined' && window.ELEMENTAL_CORE_ES && typeof window.ELEMENTAL_CORE_ES === 'object') {
        resolve(window.ELEMENTAL_CORE_ES);
        return;
      }
      const script = document.createElement('script');
      script.src = './data/i18n_es.js';
      script.async = true;
      script.onload = () => {
        if (typeof window !== 'undefined' && window.ELEMENTAL_CORE_ES && typeof window.ELEMENTAL_CORE_ES === 'object') {
          resolve(window.ELEMENTAL_CORE_ES);
        } else {
          reject(new Error('Spanish overlay script loaded without ELEMENTAL_CORE_ES'));
        }
      };
      script.onerror = () => {
        script.remove();
        reject(new Error('Failed to load ./data/i18n_es.js'));
      };
      document.head.appendChild(script);
    });
  }

  async function loadSpanishOverlay() {
    if (cache.spanishOverlay) return cache.spanishOverlay;
    const existing = I18n.getSpanishOverlay();
    if (existing) {
      cache.spanishOverlay = existing;
      return existing;
    }
    if (typeof window !== 'undefined' && window.ELEMENTAL_CORE_ES && typeof window.ELEMENTAL_CORE_ES === 'object') {
      cache.spanishOverlay = window.ELEMENTAL_CORE_ES;
      I18n.setSpanishOverlay(window.ELEMENTAL_CORE_ES);
      return window.ELEMENTAL_CORE_ES;
    }
    if (inflightOverlay) return inflightOverlay;

    inflightOverlay = (async () => {
      let overlay = null;
      try {
        const res = await fetch('./data/i18n_es.json');
        if (!res.ok) {
          throw new Error(`Failed to fetch Spanish overlay (HTTP ${res.status})`);
        }
        overlay = await res.json();
      } catch (fetchErr) {
        overlay = await loadSpanishOverlayScript();
      }

      if (overlay && typeof overlay === 'object') {
        cache.spanishOverlay = overlay;
        I18n.setSpanishOverlay(overlay);
      }
      return overlay;
    })().finally(() => {
      inflightOverlay = null;
    });

    return inflightOverlay;
  }

  async function saveMolecule(moleculeData) {
    const list = readLocalArray(USER_MOLS_KEY);
    const entry = {
      ...moleculeData,
      id: moleculeData?.id || `local_${Date.now()}`,
      created_at: moleculeData?.created_at || new Date().toISOString()
    };
    list.unshift(entry);
    if (!writeLocalArray(USER_MOLS_KEY, list)) {
      throw new Error('Unable to save molecule to browser localStorage.');
    }
    cache.userMolecules = null;
    return { success: true, mode: 'local', molecule: entry };
  }

  async function getUserMolecules(forceRefresh = false) {
    if (cache.userMolecules && !forceRefresh) return cache.userMolecules;
    cache.userMolecules = readLocalArray(USER_MOLS_KEY);
    return cache.userMolecules;
  }

  function logUsage() {
    // No-op in 100% local mode
  }

  function clearCache() {
    cache.database = null;
    cache.userMolecules = null;
    cache.spanishOverlay = null;
    return Promise.resolve({ success: true, mode: 'local' });
  }

  async function addMoleculeToLibrary(moleculeData) {
    const list = readLocalArray(CUSTOM_LIB_KEY);
    const nextId = moleculeData?.compound_id || (10000 + list.length + 1);
    const entry = { ...moleculeData, compound_id: nextId };
    list.push(entry);
    if (!writeLocalArray(CUSTOM_LIB_KEY, list)) {
      throw new Error('Unable to save molecule to browser localStorage library.');
    }
    cache.database = null;
    const currentDb = AppStore.getDatabase();
    if (currentDb && Array.isArray(currentDb.biblioteca_molecular)) {
      AppStore.setState({
        database: {
          ...currentDb,
          biblioteca_molecular: [...currentDb.biblioteca_molecular, entry]
        }
      });
    }
    return { success: true, mode: 'local', compound_id: nextId };
  }

  return {
    loadDatabase,
    loadSpanishOverlay,
    saveMolecule,
    getUserMolecules,
    logUsage,
    clearCache,
    addMoleculeToLibrary
  };
})();


// MODULE 3: LibraryLoader (Lazy Loading with in-flight promise cache)
const LibraryLoader = (function() {
  const inflight = {};

  function loadScript(url) {
    if (inflight[url]) return inflight[url];
    const existing = document.querySelector(`script[src="${url}"]`);
    if (existing && existing.dataset.loaded === 'true') {
      return Promise.resolve();
    }

    inflight[url] = new Promise((resolve, reject) => {
      const script = existing || document.createElement('script');
      script.src = url;
      script.async = true;
      script.onload = () => {
        script.dataset.loaded = 'true';
        resolve();
      };
      script.onerror = () => {
        delete inflight[url];
        reject(new Error(`Failed to load external library: ${url}`));
      };
      if (!existing) document.head.appendChild(script);
    });

    return inflight[url];
  }

  async function loadThreeJS() {
    if (typeof window.THREE !== 'undefined' && typeof window.THREE.OrbitControls !== 'undefined') {
      return;
    }
    if (!inflight._threeBundle) {
      inflight._threeBundle = (async () => {
        await loadScript('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js');
        await loadScript('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js');
        const state = AppStore.getState();
        AppStore.setState({ librariesLoaded: { ...state.librariesLoaded, three: true } });
      })().catch(err => {
        delete inflight._threeBundle;
        throw err;
      });
    }
    return inflight._threeBundle;
  }

  async function load3DMol() {
    if (typeof window.$3Dmol !== 'undefined') return;
    if (!inflight._mol3dBundle) {
      inflight._mol3dBundle = (async () => {
        try {
          await loadScript('https://cdnjs.cloudflare.com/ajax/libs/3Dmol/2.0.4/3Dmol-min.js');
        } catch (err) {
          await loadScript('https://3Dmol.org/build/3Dmol-min.js');
        }
        const state = AppStore.getState();
        AppStore.setState({ librariesLoaded: { ...state.librariesLoaded, mol3d: true } });
      })().catch(err => {
        delete inflight._mol3dBundle;
        throw err;
      });
    }
    return inflight._mol3dBundle;
  }

  async function loadJSME() {
    if (typeof window.JSApplet !== 'undefined') return;
    if (!inflight._jsmeBundle) {
      inflight._jsmeBundle = (async () => {
        await loadScript('https://jsme-editor.github.io/dist/jsme/jsme.nocache.js');
        const state = AppStore.getState();
        AppStore.setState({ librariesLoaded: { ...state.librariesLoaded, jsme: true } });
      })().catch(err => {
        delete inflight._jsmeBundle;
        throw err;
      });
    }
    return inflight._jsmeBundle;
  }

  async function loadRDKit() {
    if (typeof window.RDKit !== 'undefined') return;
    await loadScript('https://unpkg.com/@rdkit/rdkit/Code/MinimalLib/dist/RDKit_minimal.js');
    if (window.initRDKitModule) {
      window.RDKit = await window.initRDKitModule();
      const state = AppStore.getState();
      AppStore.setState({ librariesLoaded: { ...state.librariesLoaded, rdkit: true } });
    }
  }

  return { loadThreeJS, load3DMol, loadJSME, loadRDKit };
})();


// MODULE 4: ToastUI (Non-blocking notifications)
const ToastUI = (function() {
  function show(type, title, message, duration = 4200) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      document.body.appendChild(container);
    }

    const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
    const toast = document.createElement('div');
    toast.className = `ec-toast toast-${type || 'info'}`;
    toast.innerHTML = `
      <span style="font-size:1.1rem;line-height:1.2;">${icons[type] || icons.info}</span>
      <div style="flex:1;">
        <span class="ec-toast-title">${escapeHtml(title || '')}</span>
        ${message ? `<span class="ec-toast-msg">${escapeHtml(message)}</span>` : ''}
      </div>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 200ms ease';
      setTimeout(() => toast.remove(), 220);
    }, duration);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  return { show, escapeHtml };
})();


// MODULE 5: ChemUtils (Bilingual shared scientific utilities)
const ChemUtils = (function() {
  let activeLang = null;

  function currentLang() {
    if (activeLang === 'es' || activeLang === 'en') return activeLang;
    return typeof I18n !== 'undefined' && I18n.getLang ? I18n.getLang() : 'en';
  }

  function setLang(lang) {
    activeLang = lang === 'es' ? 'es' : 'en';
  }

  const CATEGORY_META = {
    alkali_metal: {
      cls: 'alkali-metal',
      name: { en: 'Alkali Metal', es: 'Metal Alcalino' },
      plural: { en: 'Alkali Metals', es: 'Metales Alcalinos' },
      color: '#fb7185'
    },
    alkaline_earth_metal: {
      cls: 'alkaline-earth-metal',
      name: { en: 'Alkaline Earth Metal', es: 'Metal Alcalinotérreo' },
      plural: { en: 'Alkaline Earth Metals', es: 'Metales Alcalinotérreos' },
      color: '#fbbf24'
    },
    transition_metal: {
      cls: 'transition-metal',
      name: { en: 'Transition Metal', es: 'Metal de Transición' },
      plural: { en: 'Transition Metals', es: 'Metales de Transición' },
      color: '#c084fc'
    },
    post_transition_metal: {
      cls: 'post-transition-metal',
      name: { en: 'Post-Transition Metal', es: 'Metal Post-Transición' },
      plural: { en: 'Post-Transition Metals', es: 'Metales Post-Transición' },
      color: '#60a5fa'
    },
    metalloid: {
      cls: 'metalloid',
      name: { en: 'Metalloid', es: 'Metaloide' },
      plural: { en: 'Metalloids', es: 'Metaloides' },
      color: '#2dd4bf'
    },
    non_metal: {
      cls: 'nonmetal',
      name: { en: 'Nonmetal', es: 'No Metal' },
      plural: { en: 'Nonmetals', es: 'No Metales' },
      color: '#38bdf8'
    },
    halogen: {
      cls: 'halogen',
      name: { en: 'Halogen', es: 'Halógeno' },
      plural: { en: 'Halogens', es: 'Halógenos' },
      color: '#34d399'
    },
    noble_gas: {
      cls: 'noble-gas',
      name: { en: 'Noble Gas', es: 'Gas Noble' },
      plural: { en: 'Noble Gases', es: 'Gases Nobles' },
      color: '#e879f9'
    },
    lanthanide: {
      cls: 'lanthanide',
      name: { en: 'Lanthanide', es: 'Lantánido' },
      plural: { en: 'Lanthanides', es: 'Lantánidos' },
      color: '#facc15'
    },
    actinide: {
      cls: 'actinide',
      name: { en: 'Actinide', es: 'Actínido' },
      plural: { en: 'Actinides', es: 'Actínidos' },
      color: '#fb923c'
    },
    unknown: {
      cls: 'unknown',
      name: { en: 'Unknown', es: 'Desconocido' },
      plural: { en: 'Unknown', es: 'Desconocido' },
      color: '#64748b'
    }
  };

  const ENUM_TRANSLATIONS = {
    // Research / Future
    very_high: { en: 'Very High', es: 'Muy Alta' },
    high: { en: 'High', es: 'Alta' },
    moderate: { en: 'Moderate', es: 'Moderada' },
    medium: { en: 'Medium', es: 'Media' },
    low: { en: 'Low', es: 'Baja' },
    very_low: { en: 'Very Low', es: 'Muy Baja' },
    booming: { en: 'Booming', es: 'En Auge' },
    growing: { en: 'Growing', es: 'Creciente' },
    stable: { en: 'Stable', es: 'Estable' },
    declining: { en: 'Declining', es: 'Decreciente' },
    exponential: { en: 'Exponential', es: 'Exponencial' },
    skyrocketing: { en: 'Skyrocketing', es: 'Exponencial' },
    rising: { en: 'Rising', es: 'Al Alza' },
    critical: { en: 'Critical', es: 'Crítico' },
    extreme: { en: 'Extreme', es: 'Extremo' },
    none: { en: 'None', es: 'Nula / Inexistente' },
    // Geography
    easy: { en: 'Low', es: 'Baja' },
    unstable: { en: 'Unstable', es: 'Inestable' },
    conflict: { en: 'Conflict Zone', es: 'Zona de Conflicto' },
    // Molecules
    beginner: { en: 'Beginner', es: 'Principiante' },
    intermediate: { en: 'Intermediate', es: 'Intermedio' },
    advanced: { en: 'Advanced', es: 'Avanzado' },
    organic: { en: 'Organic', es: 'Orgánica' },
    inorganic: { en: 'Inorganic', es: 'Inorgánica' },
    // Toxicity
    non_toxic: { en: 'Non-Toxic', es: 'No Tóxico' }
  };

  const COUNTRY_FLAGS = {
    'China': '🇨🇳',
    'United States': '🇺🇸', 'Estados Unidos': '🇺🇸', 'USA': '🇺🇸',
    'India': '🇮🇳',
    'Russia': '🇷🇺', 'Rusia': '🇷🇺',
    'Japan': '🇯🇵', 'Japón': '🇯🇵',
    'Germany': '🇩🇪', 'Alemania': '🇩🇪',
    'United Kingdom': '🇬🇧', 'Reino Unido': '🇬🇧', 'UK': '🇬🇧',
    'France': '🇫🇷', 'Francia': '🇫🇷',
    'Brazil': '🇧🇷', 'Brasil': '🇧🇷',
    'Canada': '🇨🇦', 'Canadá': '🇨🇦',
    'Australia': '🇦🇺',
    'Mexico': '🇲🇽', 'México': '🇲🇽',
    'South Korea': '🇰🇷', 'Corea del Sur': '🇰🇷',
    'Spain': '🇪🇸', 'España': '🇪🇸',
    'Italy': '🇮🇹', 'Italia': '🇮🇹',
    'Turkey': '🇹🇷', 'Turquía': '🇹🇷',
    'Chile': '🇨🇱',
    'Argentina': '🇦🇷',
    'Peru': '🇵🇪', 'Perú': '🇵🇪',
    'South Africa': '🇿🇦', 'Sudáfrica': '🇿🇦',
    'Saudi Arabia': '🇸🇦', 'Arabia Saudita': '🇸🇦',
    'Qatar': '🇶🇦',
    'Algeria': '🇩🇿', 'Argelia': '🇩🇿',
    'Kazakhstan': '🇰🇿', 'Kazajistán': '🇰🇿',
    'Mongolia': '🇲🇳',
    'Indonesia': '🇮🇩',
    'Congo': '🇨🇩', 'Democratic Republic of the Congo': '🇨🇩', 'República Democrática del Congo': '🇨🇩', 'DR Congo': '🇨🇩',
    'Mozambique': '🇲🇿',
    'Namibia': '🇳🇦',
    'Zimbabwe': '🇿🇼', 'Zimbabue': '🇿🇼',
    'Morocco': '🇲🇦', 'Marruecos': '🇲🇦',
    'Israel': '🇮🇱',
    'Belgium': '🇧🇪', 'Bélgica': '🇧🇪',
    'Norway': '🇳🇴', 'Noruega': '🇳🇴',
    'Gabon': '🇬🇦', 'Gabón': '🇬🇦',
    'Vietnam': '🇻🇳',
    'Philippines': '🇵🇭', 'Filipinas': '🇵🇭',
    'Myanmar': '🇲🇲', 'Birmania': '🇲🇲',
    'Madagascar': '🇲🇬',
    'Ukraine': '🇺🇦', 'Ucrania': '🇺🇦',
    'Tajikistan': '🇹🇯', 'Tayikistán': '🇹🇯',
    'Bolivia': '🇧🇴',
    'Poland': '🇵🇱', 'Polonia': '🇵🇱',
    'Sweden': '🇸🇪', 'Suecia': '🇸🇪',
    'Finland': '🇫🇮', 'Finlandia': '🇫🇮',
    'Netherlands': '🇳🇱', 'Países Bajos': '🇳🇱',
    'Switzerland': '🇨🇭', 'Suiza': '🇨🇭',
    'Portugal': '🇵🇹',
    'Thailand': '🇹🇭', 'Tailandia': '🇹🇭',
    'Malaysia': '🇲🇾', 'Malasia': '🇲🇾',
    'Iran': '🇮🇷', 'Irán': '🇮🇷',
    'Oman': '🇴🇲', 'Omán': '🇴🇲',
    'Egypt': '🇪🇬', 'Egipto': '🇪🇬',
    'Guinea': '🇬🇳',
    'Botswana': '🇧🇼', 'Botsuana': '🇧🇼',
    'Zambia': '🇿🇲',
    'Nigeria': '🇳🇬',
    'New Zealand': '🇳🇿', 'Nueva Zelanda': '🇳🇿',
    'Austria': '🇦🇹',
    'Hungary': '🇭🇺', 'Hungría': '🇭🇺'
  };

  function normalizeCategory(cat) {
    const raw = String(cat || '').toLowerCase().trim().replace(/[\s-]+/g, '_');
    if (raw === 'nonmetal') return 'non_metal';
    return CATEGORY_META[raw] ? raw : 'unknown';
  }

  function getCategoryClass(cat) {
    return CATEGORY_META[normalizeCategory(cat)].cls;
  }

  function getCategoryName(cat, plural = false) {
    const lang = currentLang();
    const meta = CATEGORY_META[normalizeCategory(cat)];
    const labelObj = plural ? meta.plural : meta.name;
    return labelObj[lang] || labelObj.en;
  }

  function getCategoryColor(cat) {
    return CATEGORY_META[normalizeCategory(cat)].color;
  }

  function getCategoryEntries() {
    const lang = currentLang();
    return Object.entries(CATEGORY_META)
      .filter(([key]) => key !== 'unknown')
      .map(([key, val]) => ({
        key,
        cls: val.cls,
        color: val.color,
        name: val.name[lang] || val.name.en,
        plural: val.plural[lang] || val.plural.en
      }));
  }

  function translateState(state) {
    const lang = currentLang();
    const s = String(state || '').toLowerCase().trim();
    const map = lang === 'es'
      ? { solid: 'Sólido', liquid: 'Líquido', gas: 'Gas', unknown: 'Desconocido' }
      : { solid: 'Solid', liquid: 'Liquid', gas: 'Gas', unknown: 'Unknown' };
    return map[s] || map.unknown;
  }

  function getStateIcon(state) {
    const s = String(state || '').toLowerCase();
    if (s === 'gas') return '💨';
    if (s === 'liquid') return '💧';
    if (s === 'solid') return '🧊';
    return '❓';
  }

  function translateEnum(val, fallback = 'N/A') {
    if (val === undefined || val === null || val === '') return fallback;
    const lang = currentLang();
    const k = String(val).toLowerCase().trim().replace(/\s+/g, '_');
    const entry = ENUM_TRANSLATIONS[k];
    if (entry) return entry[lang] || entry.en;
    return String(val);
  }

  function parseBoolean(val) {
    if (typeof val === 'boolean') return val;
    if (typeof val === 'number') return val !== 0;
    const s = String(val || '').toLowerCase().trim();
    return s === 'true' || s === '1' || s === 'sí' || s === 'si' || s === 'yes';
  }

  function isRadioactiveElement(z) {
    const num = Number(z);
    return num === 43 || num === 61 || num >= 84;
  }

  function formatFormula(formula) {
    if (!formula) return '--';
    return String(formula).replace(/(\d+)/g, '<sub>$1</sub>');
  }

  function formatElectronConfig(config) {
    if (!config) return 'N/A';
    return String(config).replace(/([spdf])(\d+)/g, '$1<sup>$2</sup>');
  }

  function computeFallbackShells(z) {
    // Approximate shell filling rule for emergency fallback
    const limits = [2, 8, 18, 32, 32, 18, 8];
    const shells = [];
    let rem = Number(z) || 1;
    for (let i = 0; i < limits.length && rem > 0; i++) {
      const take = Math.min(rem, limits[i]);
      shells.push(take);
      rem -= take;
    }
    return shells;
  }

  function parseElectronShells(element) {
    if (!element) return [1];
    const z = Number(element.element_id || element.atomic_number) || 1;
    const raw = element.electron_shells;

    if (raw !== undefined && raw !== null && typeof raw !== 'object') {
      const str = String(raw).trim();
      if (!str.includes('T') && !str.includes('Z')) {
        const parsed = str.split(',').map(s => parseInt(s.trim(), 10)).filter(n => !Number.isNaN(n) && n > 0);
        const sum = parsed.reduce((a, b) => a + b, 0);
        if (parsed.length > 0 && sum === z) {
          return parsed;
        }
      }
    }
    return computeFallbackShells(z);
  }

  function getElementStateAtTemp(element, tempK) {
    if (!element) return 'unknown';
    const T = Number(tempK);
    if (Number.isNaN(T) || Math.abs(T - 298) <= 1) {
      return String(element.state_at_stp || 'unknown').toLowerCase();
    }
    const mp = parseFloat(element.melting_point);
    const bp = parseFloat(element.boiling_point);
    if (!Number.isNaN(bp) && bp > 0 && T >= bp) return 'gas';
    if (!Number.isNaN(mp) && mp > 0 && T >= mp) return 'liquid';
    if (!Number.isNaN(mp) && mp > 0 && T < mp) return 'solid';
    if (!Number.isNaN(bp) && bp > 0 && T < bp) return 'solid';
    return String(element.state_at_stp || 'unknown').toLowerCase();
  }

  function formatPrice(usd) {
    const lang = currentLang();
    const val = parseFloat(usd);
    if (Number.isNaN(val) || val <= 0) {
      return lang === 'es' ? 'Sin mercado comercial' : 'No commercial market';
    }
    if (val < 10) return `$${val.toFixed(2)} / kg`;
    if (val >= 1000) {
      const locale = lang === 'es' ? 'es-MX' : 'en-US';
      return `$${Math.round(val).toLocaleString(locale)} / kg`;
    }
    return `$${val.toFixed(1)} / kg`;
  }

  function formatMassProduction(tonnes) {
    const lang = currentLang();
    const val = parseFloat(tonnes);
    if (Number.isNaN(val) || val <= 0) {
      return lang === 'es' ? 'Trazas de laboratorio' : 'Laboratory traces';
    }
    if (lang === 'es') {
      if (val < 0.1) return `${(val * 1000).toFixed(2)} kg/año`;
      if (val < 1000) return `${Math.round(val).toLocaleString('es-MX')} ton/año`;
      if (val < 1000000) return `${(val / 1000).toFixed(1)} mil ton/año`;
      return `${(val / 1000000).toFixed(1)} M ton/año`;
    }
    if (val < 0.1) return `${(val * 1000).toFixed(2)} kg/yr`;
    if (val < 1000) return `${Math.round(val).toLocaleString('en-US')} t/yr`;
    if (val < 1000000) return `${(val / 1000).toFixed(1)}k t/yr`;
    return `${(val / 1000000).toFixed(1)}M t/yr`;
  }

  function getCountryFlag(countryName) {
    if (!countryName) return '🌍';
    if (COUNTRY_FLAGS[countryName]) return COUNTRY_FLAGS[countryName];
    const base = String(countryName).split('(')[0].split('/')[0].trim();
    return COUNTRY_FLAGS[base] || '🌍';
  }

  function parseFormulaElements(formula) {
    if (!formula) return [];
    const symbols = new Set();
    const regex = /([A-Z][a-z]?)/g;
    let m;
    while ((m = regex.exec(String(formula))) !== null) {
      symbols.add(m[1]);
    }
    return Array.from(symbols);
  }

  return {
    setLang,
    normalizeCategory,
    getCategoryClass,
    getCategoryName,
    getCategoryColor,
    getCategoryEntries,
    translateState,
    getStateIcon,
    translateEnum,
    parseBoolean,
    isRadioactiveElement,
    formatFormula,
    formatElectronConfig,
    parseElectronShells,
    getElementStateAtTemp,
    formatPrice,
    formatMassProduction,
    getCountryFlag,
    parseFormulaElements
  };
})();


/**
 * UTILITY: safeParseJSON
 */
function safeParseJSON(data, fallback) {
  if (fallback === undefined) fallback = [];
  if (data === null || data === undefined || data === '') return fallback;
  if (Array.isArray(data)) return data;
  if (typeof data === 'object') return data;
  if (typeof data === 'string') {
    const trimmed = data.trim();
    if (trimmed.charAt(0) === '[' || trimmed.charAt(0) === '{') {
      try {
        return JSON.parse(trimmed);
      } catch (e) {
        return fallback;
      }
    }
  }
  return fallback;
}

/* === src/js/03_table.js === */
/**
   * ==========================================================================
   * ELEMENTAL CORE v2.0 — IUPAC Periodic Table, Preview Card,
   * Thermal Simulator & Unified Filters
   * ==========================================================================
   */
  if (typeof I18n !== 'undefined' && I18n.registerTranslations) {
    I18n.registerTranslations(
      {
        'table.lanthanides': 'Lanthanides',
        'table.actinides': 'Actinides',
        'table.radioactiveTitle': 'Radioactive element',
        'table.cardAria': '{name} ({symbol}), atomic number {z}',
        'table.antiquity': 'Antiquity',
        'table.stateAtTemp': '{state} at {temp} K',
        'table.electronegativity': 'Electroneg.',
        'table.meltingBoiling': 'Melting / Boiling',
        'table.blockShells': 'Block / Shells',
        'table.discovery': 'Discovery',
        'table.tooltipConfig': 'Config',
        'table.tooltipPhase': 'Phase ({temp} K)',
        'table.tooltipMassHint': 'Mass: {mass} u · Click for full profile',
        'table.legendCategories': 'Chemical Categories',
        'table.legendElectroneg': 'Electronegativity (Pauling Scale)',
        'table.legendEnLow': '0.7 – 1.2 (Low)',
        'table.legendEnMid': '1.2 – 2.0 (Medium)',
        'table.legendEnHigh': '2.0 – 3.0 (High)',
        'table.legendEnVeryHigh': '3.0 – 4.0 (Very High)',
        'table.legendNoData': 'No data',
        'table.legendStateTitle': 'Physical State at {temp} K ({c} °C)',
        'table.stateSolid': 'Solid',
        'table.stateLiquid': 'Liquid',
        'table.stateGas': 'Gas',
        'table.stateUnknown': 'Unknown',
        'table.legendDiscovery': 'Discovery Era',
        'table.legendBlocks': 'Orbital Blocks',
        'table.blockS': 's-block',
        'table.blockP': 'p-block',
        'table.blockD': 'd-block',
        'table.blockF': 'f-block',
        'table.legendRadius': 'Atomic Radius (pm)',
        'table.radiusSmall': '30 – 100 pm (Small)',
        'table.radiusMid': '100 – 180 pm (Medium)',
        'table.radiusLarge': '180 – 260 pm (Large)',
        'table.radiusVeryLarge': '260 – 348 pm (Very Large)',
        'table.advancedFiltersOpen': 'Advanced Filters ▲',
        'table.advancedFiltersClosed': 'Advanced Filters ▼'
      },
      {
        'table.lanthanides': 'Lantánidos',
        'table.actinides': 'Actínidos',
        'table.radioactiveTitle': 'Elemento radiactivo',
        'table.cardAria': '{name} ({symbol}), número atómico {z}',
        'table.antiquity': 'Antigüedad',
        'table.stateAtTemp': '{state} a {temp} K',
        'table.electronegativity': 'Electroneg.',
        'table.meltingBoiling': 'Fusión / Ebull.',
        'table.blockShells': 'Bloque / Capas',
        'table.discovery': 'Descubrimiento',
        'table.tooltipConfig': 'Config',
        'table.tooltipPhase': 'Fase ({temp} K)',
        'table.tooltipMassHint': 'Masa: {mass} u · Clic para ficha completa',
        'table.legendCategories': 'Categorías Químicas',
        'table.legendElectroneg': 'Electronegatividad (Escala de Pauling)',
        'table.legendEnLow': '0.7 – 1.2 (Baja)',
        'table.legendEnMid': '1.2 – 2.0 (Media)',
        'table.legendEnHigh': '2.0 – 3.0 (Alta)',
        'table.legendEnVeryHigh': '3.0 – 4.0 (Muy Alta)',
        'table.legendNoData': 'Sin datos',
        'table.legendStateTitle': 'Estado Físico a {temp} K ({c} °C)',
        'table.stateSolid': 'Sólido',
        'table.stateLiquid': 'Líquido',
        'table.stateGas': 'Gas',
        'table.stateUnknown': 'Desconocido',
        'table.legendDiscovery': 'Época de Descubrimiento',
        'table.legendBlocks': 'Bloques Orbitales',
        'table.blockS': 'Bloque s',
        'table.blockP': 'Bloque p',
        'table.blockD': 'Bloque d',
        'table.blockF': 'Bloque f',
        'table.legendRadius': 'Radio Atómico (pm)',
        'table.radiusSmall': '30 – 100 pm (Pequeño)',
        'table.radiusMid': '100 – 180 pm (Medio)',
        'table.radiusLarge': '180 – 260 pm (Grande)',
        'table.radiusVeryLarge': '260 – 348 pm (Muy Grande)',
        'table.advancedFiltersOpen': 'Filtros Avanzados ▲',
        'table.advancedFiltersClosed': 'Filtros Avanzados ▼'
      }
    );
  }

  const PeriodicTableUI = (function () {
    let currentColorMode = 'category';
    let elementMap = new Map();
    let tooltipEl = null;
    let lastPreviewElementId = null;

    function getTemperatureK() {
      const rawTemp = AppStore.getState().temperatureK;
      return (rawTemp === 0 || Number.isFinite(rawTemp)) ? rawTemp : 298;
    }

    function syncAdvancedFilterToggleLabel() {
      const toggleBtn = document.getElementById('toggle-advanced-filters');
      const advPanel = document.getElementById('advanced-filters');
      if (!toggleBtn || !advPanel) return;
      toggleBtn.textContent = advPanel.classList.contains('hidden')
        ? I18n.t('table.advancedFiltersClosed')
        : I18n.t('table.advancedFiltersOpen');
    }

    /**
     * Renders the complete IUPAC grid (Groups 1-18, Periods 1-7, Preview Card, and f-block series)
     */
    function render() {
      const database = AppStore.getState().database;
      if (!database || !database.elementos) return;

      const elements = I18n.getLocalizedList('elementos', database.elementos);
      const grid = document.getElementById('periodic-table-grid');
      if (!grid) return;

      grid.innerHTML = '';
      elementMap = new Map();
      elements.forEach(el => elementMap.set(String(el.element_id), el));

      // 1. Group Headers (Row 1, Columns 2..19)
      for (let g = 1; g <= 18; g++) {
        const gh = document.createElement('div');
        gh.className = 'grid-group-header';
        gh.textContent = g;
        gh.style.gridColumn = g + 1;
        gh.style.gridRow = 1;
        grid.appendChild(gh);
      }

      // 2. Period Labels (Column 1, Rows 2..8)
      for (let p = 1; p <= 7; p++) {
        const ph = document.createElement('div');
        ph.className = 'grid-period-header';
        ph.textContent = p;
        ph.style.gridColumn = 1;
        ph.style.gridRow = p + 1;
        grid.appendChild(ph);
      }

      // 3. Interactive Preview Card in the central gap (Rows 2..4, Columns 5..13)
      const previewCard = document.createElement('div');
      previewCard.id = 'table-preview-card';
      grid.appendChild(previewCard);
      const initialPreview = (lastPreviewElementId && elementMap.get(String(lastPreviewElementId)))
        || elements.find(e => Number(e.element_id) === 6)
        || elements[0];
      updatePreviewCard(initialPreview);

      // 4. Lanthanide (57-71) and Actinide (89-103) series markers in Column 4 (Group 3 + 1 offset)
      const lanMarker = document.createElement('div');
      lanMarker.className = 'series-marker-cell';
      lanMarker.style.gridColumn = 4;
      lanMarker.style.gridRow = 7;
      lanMarker.innerHTML = `<strong>57–71</strong><span>${ToastUI.escapeHtml(I18n.t('table.lanthanides'))}</span>`;
      lanMarker.addEventListener('click', () => filterByCategoryShortcut('lanthanide'));
      grid.appendChild(lanMarker);

      const actMarker = document.createElement('div');
      actMarker.className = 'series-marker-cell';
      actMarker.style.gridColumn = 4;
      actMarker.style.gridRow = 8;
      actMarker.innerHTML = `<strong>89–103</strong><span>${ToastUI.escapeHtml(I18n.t('table.actinides'))}</span>`;
      actMarker.addEventListener('click', () => filterByCategoryShortcut('actinide'));
      grid.appendChild(actMarker);

      // 5. Render all 118 element cards
      elements.forEach(element => {
        const card = createElementCard(element);
        grid.appendChild(card);
      });

      setColorMode(currentColorMode);
      applyFilters();
      syncAdvancedFilterToggleLabel();
    }

    function createElementCard(element) {
      const id = Number(element.element_id);
      const card = document.createElement('div');
      card.className = `element-card ${ChemUtils.getCategoryClass(element.category)}`;

      // IUPAC coordinates with offset (+1 col for period label, +1 row for group header)
      let col = Number(element.group_number) + 1;
      let row = Number(element.period_number) + 1;

      if (id >= 57 && id <= 71) {
        row = 10;
        col = (id - 54) + 1; // La at col 4 (group 3) .. Lu at col 18
      } else if (id >= 89 && id <= 103) {
        row = 11;
        col = (id - 86) + 1;
      }

      card.style.gridColumn = col;
      card.style.gridRow = row;

      const isRad = ChemUtils.isRadioactiveElement(id);
      const displayName = I18n.getElementName(element);
      const radTitle = ToastUI.escapeHtml(I18n.t('table.radioactiveTitle'));

      card.innerHTML = `
      <div class="card-top-row">
        <span class="atomic-number">${id}</span>
        ${isRad ? `<span class="rad-dot" title="${radTitle}">☢</span>` : ''}
      </div>
      <span class="symbol">${element.symbol}</span>
      <span class="name">${ToastUI.escapeHtml(displayName)}</span>
      <span class="mass">${parseFloat(element.atomic_mass || 0).toFixed(2)}</span>
    `;

      card.dataset.elementId = id;
      card.dataset.category = ChemUtils.normalizeCategory(element.category);
      card.dataset.state = String(element.state_at_stp || 'unknown').toLowerCase();
      card.dataset.block = String(element.block || '').toLowerCase();
      card.dataset.period = String(element.period_number || '');
      card.dataset.radioactive = isRad ? 'true' : 'false';

      card.addEventListener('click', () => ElementModalUI.open(id));
      card.addEventListener('mouseenter', (e) => {
        updatePreviewCard(element);
        showTooltip(e, element);
      });
      card.addEventListener('mouseleave', hideTooltip);
      card.addEventListener('focus', () => updatePreviewCard(element));
      card.addEventListener('dragstart', (e) => e.preventDefault());

      card.setAttribute('role', 'gridcell');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', I18n.t('table.cardAria', {
        name: displayName,
        symbol: element.symbol,
        z: id
      }));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          ElementModalUI.open(id);
        }
      });

      return card;
    }

    /**
     * Updates the central preview card with real-time info (including phase at current temperature)
     */
    function updatePreviewCard(element) {
      const preview = document.getElementById('table-preview-card');
      if (!preview || !element) return;

      lastPreviewElementId = element.element_id;
      const tempK = getTemperatureK();
      const phase = ChemUtils.getElementStateAtTemp(element, tempK);
      const catColor = ChemUtils.getCategoryColor(element.category);
      const hist = I18n.getLocalizedRecord('historia', AppStore.getRelated('historia', element.element_id));
      const discYear = element.discovery_year !== undefined && element.discovery_year !== ''
        ? Number(element.discovery_year)
        : Number(hist?.discovery_year || 0);
      const discLabel = discYear === 0 ? I18n.t('table.antiquity') : discYear;

      const primaryName = I18n.getElementName(element);
      const secondaryName = I18n.getSecondaryElementName(element);
      const stateBadgeText = I18n.t('table.stateAtTemp', {
        state: ChemUtils.translateState(phase),
        temp: tempK
      });

      preview.innerHTML = `
      <div class="preview-tile" style="border-color:${catColor};background:${catColor}18;">
        <span class="preview-z">${element.element_id}</span>
        <span class="preview-sym" style="color:${catColor};">${element.symbol}</span>
        <span class="preview-mass">${parseFloat(element.atomic_mass || 0).toFixed(3)} u</span>
      </div>
      <div class="preview-details">
        <div class="preview-header-row">
          <span class="preview-name">${ToastUI.escapeHtml(primaryName)}</span>
          ${secondaryName ? `<span style="color:var(--text-muted);font-size:0.86rem;font-style:italic;">(${ToastUI.escapeHtml(secondaryName)})</span>` : ''}
          <span class="preview-badge" style="color:${catColor};border-color:${catColor}55;background:${catColor}18;">${ToastUI.escapeHtml(ChemUtils.getCategoryName(element.category))}</span>
          <span class="preview-badge">${ChemUtils.getStateIcon(phase)} ${ToastUI.escapeHtml(stateBadgeText)}</span>
        </div>
        <div class="preview-metrics">
          <div class="preview-metric">
            <span class="preview-metric-lbl">${ToastUI.escapeHtml(I18n.t('table.electronegativity'))}</span>
            <span class="preview-metric-val">${element.electronegativity || 'N/A'}</span>
          </div>
          <div class="preview-metric">
            <span class="preview-metric-lbl">${ToastUI.escapeHtml(I18n.t('table.meltingBoiling'))}</span>
            <span class="preview-metric-val">${element.melting_point || '--'} / ${element.boiling_point || '--'} K</span>
          </div>
          <div class="preview-metric">
            <span class="preview-metric-lbl">${ToastUI.escapeHtml(I18n.t('table.blockShells'))}</span>
            <span class="preview-metric-val">${String(element.block || '-').toUpperCase()} · ${element.electron_shells || '--'}</span>
          </div>
          <div class="preview-metric">
            <span class="preview-metric-lbl">${ToastUI.escapeHtml(I18n.t('table.discovery'))}</span>
            <span class="preview-metric-val">${discLabel}</span>
          </div>
        </div>
      </div>
    `;
    }

    function showTooltip(event, element) {
      if (!tooltipEl) {
        tooltipEl = document.createElement('div');
        tooltipEl.id = 'element-tooltip';
        tooltipEl.className = 'tooltip';
        document.body.appendChild(tooltipEl);
      }

      const tempK = getTemperatureK();
      const phase = ChemUtils.getElementStateAtTemp(element, tempK);
      const primaryName = I18n.getElementName(element);
      const massFormatted = parseFloat(element.atomic_mass || 0).toFixed(3);

      tooltipEl.innerHTML = `
      <strong>${ToastUI.escapeHtml(primaryName)} (${element.symbol}) · Z=${element.element_id}</strong>
      <div>${ToastUI.escapeHtml(I18n.t('table.tooltipConfig'))}: <span class="mono">${ChemUtils.formatElectronConfig(element.electron_config)}</span></div>
      <div>${ToastUI.escapeHtml(I18n.t('table.tooltipPhase', { temp: tempK }))}: ${ChemUtils.getStateIcon(phase)} ${ToastUI.escapeHtml(ChemUtils.translateState(phase))}</div>
      <div>${ToastUI.escapeHtml(I18n.t('table.tooltipMassHint', { mass: massFormatted }))}</div>
    `;

      tooltipEl.style.display = 'block';
      tooltipEl.style.opacity = '0';

      const rect = event.currentTarget.getBoundingClientRect();
      const tRect = tooltipEl.getBoundingClientRect();

      let top = rect.bottom + 8;
      let left = rect.left + rect.width / 2 - tRect.width / 2;
      if (left + tRect.width > window.innerWidth - 10) left = window.innerWidth - tRect.width - 10;
      if (left < 10) left = 10;
      if (top + tRect.height > window.innerHeight - 10) top = rect.top - tRect.height - 8;

      tooltipEl.style.top = top + 'px';
      tooltipEl.style.left = left + 'px';
      requestAnimationFrame(() => { if (tooltipEl) tooltipEl.style.opacity = '1'; });
    }

    function hideTooltip() {
      if (tooltipEl) tooltipEl.style.display = 'none';
    }

    function setColorMode(mode) {
      currentColorMode = mode;
      const cards = document.querySelectorAll('.element-card');
      const tempK = getTemperatureK();

      cards.forEach(card => {
        const el = elementMap.get(card.dataset.elementId);
        if (!el) return;

        const wasDimmed = card.classList.contains('element-dimmed');
        card.className = `element-card ${wasDimmed ? 'element-dimmed' : ''}`;
        card.style.background = '';
        card.style.borderColor = '';

        switch (mode) {
          case 'category':
            card.classList.add(ChemUtils.getCategoryClass(el.category));
            break;
          case 'electronegativity':
            applyGradientColor(card, el.electronegativity, 0.7, 4.0, 220, 0);
            break;
          case 'state':
            applyStateColor(card, ChemUtils.getElementStateAtTemp(el, tempK));
            break;
          case 'discovery': {
            const hist = AppStore.getRelated('historia', el.element_id);
            const yr = (el.discovery_year !== undefined && el.discovery_year !== '')
              ? Number(el.discovery_year)
              : Number(hist?.discovery_year ?? NaN);
            if (Number.isNaN(yr)) {
              card.style.background = 'rgba(30, 41, 59, 0.85)';
            } else if (yr === 0) {
              card.style.background = 'linear-gradient(145deg, rgba(245, 158, 11, 0.35), rgba(15, 23, 42, 0.9))';
              card.style.borderColor = '#f59e0b';
            } else {
              applyGradientColor(card, yr, 1669, 2010, 35, 270);
            }
            break;
          }
          case 'block': {
            const blockColors = { s: '#fb7185', p: '#38bdf8', d: '#c084fc', f: '#facc15' };
            const c = blockColors[String(el.block || '').toLowerCase()] || '#64748b';
            card.style.background = `linear-gradient(145deg, ${c}38, rgba(15, 23, 42, 0.9))`;
            card.style.borderColor = `${c}88`;
            break;
          }
          case 'atomic_radius':
            applyGradientColor(card, el.atomic_radius, 30, 348, 195, 330);
            break;
        }
      });

      renderLegend(mode);
    }

    function applyGradientColor(card, val, min, max, hueStart, hueEnd) {
      const num = parseFloat(val);
      if (Number.isNaN(num) || num <= 0) {
        card.style.background = 'rgba(30, 41, 59, 0.8)';
        card.style.borderColor = 'rgba(148, 163, 184, 0.2)';
        return;
      }
      const t = Math.max(0, Math.min(1, (num - min) / (max - min)));
      const hue = Math.round(hueStart + (hueEnd - hueStart) * t);
      card.style.background = `linear-gradient(145deg, hsla(${hue}, 82%, 52%, 0.32), rgba(15, 23, 42, 0.92))`;
      card.style.borderColor = `hsla(${hue}, 82%, 60%, 0.65)`;
    }

    function applyStateColor(card, phase) {
      const colors = { solid: '#38bdf8', liquid: '#fb7185', gas: '#34d399', unknown: '#64748b' };
      const c = colors[phase] || colors.unknown;
      card.style.background = `linear-gradient(145deg, ${c}38, rgba(15, 23, 42, 0.92))`;
      card.style.borderColor = `${c}88`;
    }

    /**
     * Unified filters with visual dimming (.element-dimmed) to preserve the IUPAC layout
     */
    function applyFilters() {
      const state = AppStore.getState();
      const { category, state: physState, block, period, radioactive } = state.filters;
      const tempK = getTemperatureK();

      const cards = document.querySelectorAll('.element-card');
      let visibleCount = 0;

      cards.forEach(card => {
        const el = elementMap.get(card.dataset.elementId);
        if (!el) return;

        let matches = true;
        const dynamicPhase = ChemUtils.getElementStateAtTemp(el, tempK);
        card.dataset.state = dynamicPhase;

        if (physState !== 'all' && dynamicPhase !== physState) matches = false;
        if (category !== 'all' && card.dataset.category !== category) matches = false;
        if (block !== 'all' && card.dataset.block !== block) matches = false;
        if (period !== 'all' && card.dataset.period !== String(period)) matches = false;
        if (radioactive === true && card.dataset.radioactive !== 'true') matches = false;

        card.classList.toggle('element-dimmed', !matches);
        if (matches) visibleCount++;
      });

      const badge = document.getElementById('visible-elements-badge');
      if (badge) {
        badge.textContent = `${visibleCount} / ${cards.length}`;
        badge.style.borderColor = visibleCount < cards.length ? 'var(--accent-orange)' : 'rgba(56,189,248,0.3)';
        badge.style.color = visibleCount < cards.length ? 'var(--accent-orange)' : 'var(--accent-cyan)';
      }
    }

    function filterByCategoryShortcut(catKey) {
      const catSelect = document.getElementById('filter-category');
      const current = AppStore.getState().filters.category;
      const nextCat = current === catKey ? 'all' : catKey;
      if (catSelect) catSelect.value = nextCat;
      AppStore.setState({ filters: { ...AppStore.getState().filters, category: nextCat } });
      applyFilters();
      renderLegend(currentColorMode);
    }

    function renderLegend(mode) {
      const legendContainer = document.querySelector('#legend .legend-items');
      const legendTitle = document.querySelector('#legend h3');
      if (!legendContainer) return;

      const activeMode = mode || currentColorMode;
      let title = I18n.t('table.legendCategories');
      let items = [];

      if (activeMode === 'category') {
        items = ChemUtils.getCategoryEntries().map(e => ({
          name: e.plural,
          color: e.color,
          filterKey: 'category',
          filterVal: e.key
        }));
      } else if (activeMode === 'electronegativity') {
        title = I18n.t('table.legendElectroneg');
        items = [
          { name: I18n.t('table.legendEnLow'), color: 'hsl(220, 82%, 52%)' },
          { name: I18n.t('table.legendEnMid'), color: 'hsl(145, 82%, 52%)' },
          { name: I18n.t('table.legendEnHigh'), color: 'hsl(65, 82%, 52%)' },
          { name: I18n.t('table.legendEnVeryHigh'), color: 'hsl(0, 82%, 52%)' },
          { name: I18n.t('table.legendNoData'), color: '#334155' }
        ];
      } else if (activeMode === 'state') {
        const tempK = getTemperatureK();
        title = I18n.t('table.legendStateTitle', { temp: tempK, c: Math.round(tempK - 273.15) });
        items = [
          { name: I18n.t('table.stateSolid'), color: '#38bdf8', filterKey: 'state', filterVal: 'solid' },
          { name: I18n.t('table.stateLiquid'), color: '#fb7185', filterKey: 'state', filterVal: 'liquid' },
          { name: I18n.t('table.stateGas'), color: '#34d399', filterKey: 'state', filterVal: 'gas' },
          { name: I18n.t('table.stateUnknown'), color: '#64748b' }
        ];
      } else if (activeMode === 'discovery') {
        title = I18n.t('table.legendDiscovery');
        items = [
          { name: I18n.t('table.antiquity'), color: '#f59e0b' },
          { name: '1669 – 1800', color: 'hsl(60, 82%, 52%)' },
          { name: '1800 – 1900', color: 'hsl(150, 82%, 52%)' },
          { name: '1900 – 1960', color: 'hsl(210, 82%, 52%)' },
          { name: '1960 – 2010', color: 'hsl(270, 82%, 52%)' }
        ];
      } else if (activeMode === 'block') {
        title = I18n.t('table.legendBlocks');
        items = [
          { name: I18n.t('table.blockS'), color: '#fb7185', filterKey: 'block', filterVal: 's' },
          { name: I18n.t('table.blockP'), color: '#38bdf8', filterKey: 'block', filterVal: 'p' },
          { name: I18n.t('table.blockD'), color: '#c084fc', filterKey: 'block', filterVal: 'd' },
          { name: I18n.t('table.blockF'), color: '#facc15', filterKey: 'block', filterVal: 'f' }
        ];
      } else if (activeMode === 'atomic_radius') {
        title = I18n.t('table.legendRadius');
        items = [
          { name: I18n.t('table.radiusSmall'), color: 'hsl(195, 82%, 52%)' },
          { name: I18n.t('table.radiusMid'), color: 'hsl(245, 82%, 52%)' },
          { name: I18n.t('table.radiusLarge'), color: 'hsl(295, 82%, 52%)' },
          { name: I18n.t('table.radiusVeryLarge'), color: 'hsl(330, 82%, 52%)' }
        ];
      }

      if (legendTitle) legendTitle.textContent = title;
      const filters = AppStore.getState().filters;

      legendContainer.innerHTML = items.map(item => {
        const isActive = item.filterKey && filters[item.filterKey] === item.filterVal;
        return `
        <div class="legend-item ${isActive ? 'active' : ''}"
             data-fkey="${item.filterKey || ''}"
             data-fval="${item.filterVal || ''}">
          <div class="legend-color" style="background:${item.color}"></div>
          <span>${ToastUI.escapeHtml(item.name)}</span>
        </div>
      `;
      }).join('');

      legendContainer.querySelectorAll('.legend-item').forEach(el => {
        const fkey = el.dataset.fkey;
        const fval = el.dataset.fval;
        if (!fkey) return;

        el.addEventListener('click', () => {
          if (fkey === 'category') filterByCategoryShortcut(fval);
          else if (fkey === 'block') {
            const sel = document.getElementById('filter-block');
            const next = filters.block === fval ? 'all' : fval;
            if (sel) sel.value = next;
            AppStore.setState({ filters: { ...AppStore.getState().filters, block: next } });
            applyFilters();
            renderLegend(currentColorMode);
          } else if (fkey === 'state') {
            const next = filters.state === fval ? 'all' : fval;
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === next));
            AppStore.setState({ filters: { ...AppStore.getState().filters, state: next } });
            applyFilters();
            renderLegend(currentColorMode);
          }
        });
      });
    }

    function refreshPreviewIfActive() {
      if (lastPreviewElementId && elementMap.has(String(lastPreviewElementId))) {
        updatePreviewCard(elementMap.get(String(lastPreviewElementId)));
      }
    }

    return { render, setColorMode, applyFilters, updatePreviewCard, refreshPreviewIfActive, syncAdvancedFilterToggleLabel };
  })();

  /**
   * Configures filter controls, color mode selector, and Thermal Simulator
   */
  function setupPeriodicTableFilters() {
    const colorModeSelect = document.getElementById('color-mode');
    if (colorModeSelect) {
      colorModeSelect.addEventListener('change', (e) => PeriodicTableUI.setColorMode(e.target.value));
    }

    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cur = AppStore.getState().filters;
        AppStore.setState({ filters: { ...cur, state: btn.dataset.filter } });
        PeriodicTableUI.applyFilters();
      });
    });

    // Temperature Simulator (0 K - 6000 K)
    const tempSlider = document.getElementById('temp-slider');
    const tempDisplay = document.getElementById('temp-display');
    const tempPresetBtns = document.querySelectorAll('.temp-preset-btn');

    function updateTemperature(valK) {
      const parsed = parseInt(valK, 10);
      const T = Math.max(0, Math.min(6000, Number.isNaN(parsed) ? 298 : parsed));
      const C = Math.round(T - 273.15);
      if (tempSlider) tempSlider.value = T;
      if (tempDisplay) tempDisplay.textContent = `${T} K (${C} °C)`;
      tempPresetBtns.forEach(b => b.classList.toggle('active', Number(b.dataset.temp) === T));

      AppStore.setState({ temperatureK: T });
      if (colorModeSelect && colorModeSelect.value === 'state') {
        PeriodicTableUI.setColorMode('state');
      }
      PeriodicTableUI.applyFilters();
      PeriodicTableUI.refreshPreviewIfActive();
    }

    if (tempSlider) {
      tempSlider.addEventListener('input', (e) => updateTemperature(e.target.value));
    }
    tempPresetBtns.forEach(btn => {
      btn.addEventListener('click', () => updateTemperature(btn.dataset.temp));
    });

    // Advanced Filters
    const toggleBtn = document.getElementById('toggle-advanced-filters');
    const advPanel = document.getElementById('advanced-filters');
    if (toggleBtn && advPanel) {
      toggleBtn.addEventListener('click', () => {
        advPanel.classList.toggle('hidden');
        PeriodicTableUI.syncAdvancedFilterToggleLabel();
      });
    }

    const catSel = document.getElementById('filter-category');
    const blkSel = document.getElementById('filter-block');
    const perSel = document.getElementById('filter-period');
    const radChk = document.getElementById('filter-radioactive');
    const resetBtn = document.getElementById('reset-filters-btn');

    const syncAdvancedFilters = () => {
      const cur = AppStore.getState().filters;
      AppStore.setState({
        filters: {
          ...cur,
          category: catSel ? catSel.value : 'all',
          block: blkSel ? blkSel.value : 'all',
          period: perSel ? perSel.value : 'all',
          radioactive: radChk ? radChk.checked : false
        }
      });
      PeriodicTableUI.applyFilters();
    };

    catSel?.addEventListener('change', syncAdvancedFilters);
    blkSel?.addEventListener('change', syncAdvancedFilters);
    perSel?.addEventListener('change', syncAdvancedFilters);
    radChk?.addEventListener('change', syncAdvancedFilters);

    resetBtn?.addEventListener('click', () => {
      if (catSel) catSel.value = 'all';
      if (blkSel) blkSel.value = 'all';
      if (perSel) perSel.value = 'all';
      if (radChk) radChk.checked = false;

      filterButtons.forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
      if (colorModeSelect) colorModeSelect.value = 'category';

      AppStore.setState({
        filters: { category: 'all', state: 'all', block: 'all', period: 'all', radioactive: false }
      });
      updateTemperature(298);
      PeriodicTableUI.setColorMode('category');
      PeriodicTableUI.applyFilters();
    });
  }

/* === src/js/04_modals.js === */
/**
 * ==========================================================================
 * ELEMENTAL CORE v2.0 — Element Modal (9 Tabs + SVG Map + 3D Bohr Atom)
 * and Chemical SMILES Validator (118 elements + ionic support)
 * ==========================================================================
 */
if (typeof I18n !== 'undefined' && I18n.registerTranslations) {
  I18n.registerTranslations(
    {
      'modal.tabs.dashboard': 'Dashboard',
      'modal.tabs.history': 'History',
      'modal.tabs.applications': 'Applications',
      'modal.tabs.future': 'Future',
      'modal.tabs.geography': 'Geography',
      'modal.tabs.properties': 'Properties',
      'modal.tabs.atom-3d': '3D Model',
      'modal.tabs.compounds': 'Compounds',
      'modal.tabs.safety': 'Safety',

      'modal.header.periodGroup': 'Period <strong>{period}</strong>, Group <strong>{group}</strong>',
      'modal.header.mass': 'Mass:',
      'modal.header.config': 'Config:',
      'modal.header.compareTitle': 'Compare {symbol} in VS Mode',
      'modal.header.compareBtn': '⚔️ Compare',
      'modal.header.prevTitle': 'Previous (#{id} {symbol})',
      'modal.header.nextTitle': 'Next (#{id} {symbol})',

      'modal.common.na': 'N/A',
      'modal.common.yes': 'Yes',
      'modal.common.no': 'No',
      'modal.common.unknown': 'Unknown',
      'modal.common.notSpecified': 'Not specified',
      'modal.common.notAvailable': 'Not available',
      'modal.common.noInfo': 'No information available',

      'modal.dashboard.atomicMass': 'Atomic Mass',
      'modal.dashboard.state25': 'State (25 °C)',
      'modal.dashboard.category': 'Category',
      'modal.dashboard.meltingPoint': 'Melting Point',
      'modal.dashboard.boilingPoint': 'Boiling Point',
      'modal.dashboard.density': 'Density',
      'modal.dashboard.electronegativity': 'Electronegativity',
      'modal.dashboard.paulingScale': 'Pauling Scale',
      'modal.dashboard.firstIonization': '1st Ionization Energy',
      'modal.dashboard.atomicRadius': 'Atomic Radius',
      'modal.dashboard.covalentPrefix': 'Covalent: {val} pm',
      'modal.dashboard.electronConfig': '⚛️ Electron Configuration',
      'modal.dashboard.valenceElectrons': 'Valence Electrons',
      'modal.dashboard.group': 'Group',
      'modal.dashboard.period': 'Period',
      'modal.dashboard.block': 'Block',
      'modal.dashboard.nfpaTitle': '⚠️ NFPA 704 Hazard Classification',
      'modal.dashboard.nfpaFire': 'Flammability',
      'modal.dashboard.nfpaHealth': 'Health',
      'modal.dashboard.nfpaReactivity': 'Reactivity',
      'modal.dashboard.nfpaSpecial': 'Special',
      'modal.dashboard.nfpaScale': '<strong>Scale:</strong> 0 Minimal · 1 Slight · 2 Moderate · 3 Serious · 4 Severe',
      'modal.dashboard.nfpaSpecialLegend': '<strong>Special:</strong> W Reacts with water · OX Oxidizer · RAD Radioactive',
      'modal.dashboard.shellLabel': 'Shell {name}',

      'modal.history.noData': '📚 Historical Information Not Available',
      'modal.history.timelineTitle': '📅 Discovery Milestone',
      'modal.history.antiquity': 'Known since Antiquity',
      'modal.history.discoverers': 'Discoverer(s):',
      'modal.history.location': 'Location:',
      'modal.history.method': 'Method:',
      'modal.history.narrativeTitle': '📖 Discovery History',
      'modal.history.narrativeFallback': 'Narrative not available.',
      'modal.history.etymologyTitle': '📝 Etymology & Name Origin',
      'modal.history.meaning': 'Meaning',
      'modal.history.linguisticOrigin': 'Linguistic Origin',
      'modal.history.historicalUses': '🏺 Historical Uses',
      'modal.history.usesFallback': 'Information not available.',
      'modal.history.didYouKnow': '💡 Did You Know?',
      'modal.history.noFacts': 'No trivia recorded.',
      'modal.history.culturalImpact': '🌍 Cultural & Scientific Impact',

      'modal.apps.noData': '💼 Economic Information Not Available',
      'modal.apps.overviewTitle': '💰 Element Economy & Industry',
      'modal.apps.refPrice': 'Reference Price',
      'modal.apps.volatility': 'Volatility: {val}',
      'modal.apps.globalProd': 'Global Production',
      'modal.apps.trend': 'Trend: {val}',
      'modal.apps.strategicImportance': 'Strategic Importance',
      'modal.apps.recyclability': 'Recyclability',
      'modal.apps.recyclingRate': 'Global recycling rate: {val}%',
      'modal.apps.chartTitle': '📊 Sectoral Usage Breakdown',
      'modal.apps.chartDefaultSector': 'Sector',
      'modal.apps.mainAppsTitle': '🔧 Main Applications',
      'modal.apps.industryFallback': 'Industry',
      'modal.apps.noDesc': 'No description',
      'modal.apps.producersTitle': '🌎 Major Producing Countries / Hubs',
      'modal.apps.criticalUses': '🎯 Critical Uses',
      'modal.apps.consumerProducts': '🛒 Everyday Products',
      'modal.apps.emergingMarkets': '🚀 Emerging Markets',
      'modal.apps.supplyRisk': '⚠️ Supply Risk',

      'modal.future.noData': '🔮 Future Projections Not Available',
      'modal.future.overviewTitle': '🔬 Scientific Research Landscape',
      'modal.future.rdActivity': 'R&D Activity',
      'modal.future.funding': 'Funding',
      'modal.future.breakthrough': 'Breakthrough Potential',
      'modal.future.publications': 'Publications (5 yrs)',
      'modal.future.patents': 'Recent Patents',
      'modal.future.activeLines': '🎯 Active Research Lines',
      'modal.future.activeBadge': 'Active',
      'modal.future.emergingTech': '🚀 Emerging Technologies',
      'modal.future.nanotech': '💻 Nanotechnology',
      'modal.future.quantum': '⚛️ Quantum Computing',
      'modal.future.cleanEnergy': '🌱 Clean Energy',
      'modal.future.biomed': '🏥 Biomedicine',
      'modal.future.space': '🛸 Space Exploration',
      'modal.future.sustainability': '♻️ Sustainability & Circular Economy',
      'modal.future.envChallenges': '🌍 Environmental Challenges',
      'modal.future.circularEconomy': '🔄 Circular Economy',
      'modal.future.substitutes': '🔍 Substitutes Under Study',
      'modal.future.forecastTitle': '📈 Demand & Scarcity Forecast',
      'modal.future.futureDemand': 'Future Demand',
      'modal.future.scarcityRisk': 'Scarcity Risk',
      'modal.future.recentAdvances': '🔬 Recent Breakthroughs',
      'modal.future.recentLabel': 'Recent',

      'modal.geo.mapTitle': '🗺️ Geopolitical Map of Production & Reserves',
      'modal.geo.mapAria': 'World map of production and reserves',
      'modal.geo.topProducers': '🏆 Top Global Producers',
      'modal.geo.countryProfiles': '🌍 Geopolitical Profiles by Country / Hub',
      'modal.geo.reserves': 'Reserves',
      'modal.geo.noNaturalReserves': 'No natural reserves',
      'modal.geo.globalShare': '% Global Share',
      'modal.geo.annualProd': 'Annual Production',
      'modal.geo.difficulty': 'Difficulty',
      'modal.geo.envImpact': 'Environmental Impact',
      'modal.geo.stability': 'Stability',
      'modal.geo.depositSource': 'Deposit / Source:',
      'modal.geo.method': 'Method:',
      'modal.geo.companies': 'Actors / Companies:',
      'modal.geo.strategicContext': '📊 Strategic Supply Context',
      'modal.geo.supplyRisk': 'Supply Risk',
      'modal.geo.substitutability': 'Substitutability',
      'modal.geo.strategicImportance': 'Strategic Importance',
      'modal.geo.tipProduction': 'Production: {prod} ({pct}%)',
      'modal.geo.tipReserves': 'Reserves: {res}',
      'modal.geo.tipStability': 'Stability: {stab}',

      'modal.props.atomicTitle': '⚛️ Atomic Properties',
      'modal.props.atomicNumber': 'Atomic Number (Z)',
      'modal.props.atomicMass': 'Atomic Mass',
      'modal.props.electronConfig': 'Electron Configuration',
      'modal.props.electronsPerShell': 'Electrons per Shell',
      'modal.props.valenceElectrons': 'Valence Electrons',
      'modal.props.atomicRadius': 'Atomic Radius',
      'modal.props.covalentRadius': 'Covalent Radius',
      'modal.props.vdwRadius': 'Van der Waals Radius',
      'modal.props.chemicalTitle': '🧪 Chemical Properties',
      'modal.props.electronegativity': 'Electronegativity (Pauling)',
      'modal.props.oxidationStates': 'Oxidation States',
      'modal.props.mostStableOx': 'Most Stable State',
      'modal.props.preferredBond': 'Preferred Bond Type',
      'modal.props.electronAffinity': 'Electron Affinity',
      'modal.props.firstIonization': '1st Ionization Energy',
      'modal.props.coordNumbers': 'Coordination Numbers',
      'modal.props.physicalTitle': '🌡️ Physical & Thermal Properties',
      'modal.props.stateStp': 'State at 25 °C (STP)',
      'modal.props.density': 'Density',
      'modal.props.meltingPoint': 'Melting Point',
      'modal.props.boilingPoint': 'Boiling Point',
      'modal.props.crystalStructure': 'Crystal Structure',
      'modal.props.thermalCond': 'Thermal Conductivity',
      'modal.props.electricalCond': 'Electrical Conductivity',
      'modal.props.valenceTitle': '🔗 Valence, Hybridization & Geometry',
      'modal.props.maxBonds': 'Maximum Bonds',
      'modal.props.typicalBonds': 'Typical Bonds',
      'modal.props.doubleBond': 'Forms Double Bond',
      'modal.props.tripleBond': 'Forms Triple Bond',
      'modal.props.aromaticChar': 'Aromatic Character',
      'modal.props.lonePairs': 'Lone Pairs',
      'modal.props.hybridization': 'Hybridization',
      'modal.props.bondAngles': 'Bond Angles',
      'modal.props.molGeometry': 'Molecular Geometry',
      'modal.props.isotopesTitle': '☢️ Key Isotopes',
      'modal.props.refIsotope': 'Reference isotope:',
      'modal.props.radioactive': 'Radioactive:',
      'modal.props.halfLife': 'Half-life:',
      'modal.props.stable': 'Stable',
      'modal.props.decay': 'Decay:',
      'modal.props.massNum': 'Mass No. (A)',
      'modal.props.natAbundance': 'Natural Abundance (%)',
      'modal.props.halfLifeCol': 'Half-Life',
      'modal.props.decayCol': 'Decay',
      'modal.props.ionizationTitle': '⚡ Successive Ionization Energies',
      'modal.props.ordinalSuffix': '{n}th',

      'modal.compounds.title': '🧬 Compounds with {name} ({symbol})',
      'modal.compounds.count': 'Found <strong>{count}</strong> compounds available for 3D visualization',
      'modal.compounds.fallbackName': 'Compound',
      'modal.compounds.aromatic': '⭕ Aromatic',
      'modal.compounds.uses': 'Uses:',
      'modal.compounds.note': 'Note:',
      'modal.compounds.open3d': '🧊 Open in 3D Lab',
      'modal.compounds.empty': 'No compounds with {name} are registered in the curated library.',
      'modal.compounds.emptyHint': 'You can add new compounds from the 3D Molecular Lab.',
      'modal.compounds.footer': '<strong>Note:</strong> Click "Open in 3D Lab" on any card to load it directly into the molecular editor and 3D viewer.',

      'modal.safety.noData': '⚠️ Safety Information Not Available',
      'modal.safety.dangerTitle': '⚠️ Overall Hazard Level (SDS)',
      'modal.safety.classification': 'Classification: <strong>{val}</strong>',
      'modal.safety.routesTitle': '🚪 Exposure Routes',
      'modal.safety.routeInhalation': 'Inhalation',
      'modal.safety.routeIngestion': 'Ingestion',
      'modal.safety.routeSkin': 'Skin Contact',
      'modal.safety.routeEye': 'Eye Contact',
      'modal.safety.routeWound': 'Wounds / Radiation',
      'modal.safety.healthEffects': '🏥 Health Effects',
      'modal.safety.acuteEffects': '⚡ Acute Effects',
      'modal.safety.chronicEffects': '⏳ Chronic Effects',
      'modal.safety.targetOrgans': '🎯 Target Organs:',
      'modal.safety.toxClassTitle': '🏷️ Toxicological Classification',
      'modal.safety.carcinogenic': 'Carcinogenic',
      'modal.safety.teratogenic': 'Teratogenic',
      'modal.safety.mutagenic': 'Mutagenic',
      'modal.safety.ld50Oral': 'Oral LD50',
      'modal.safety.exposureLimitsTitle': '📊 Occupational Exposure Limits',
      'modal.safety.agency': 'Agency',
      'modal.safety.limitVal': 'Limit Value',
      'modal.safety.precautionsTitle': '🛡️ Handling Precautions',
      'modal.safety.ppeTitle': '🦺 Personal Protective Equipment (PPE)',
      'modal.safety.firstAidTitle': '🚑 First Aid',
      'modal.safety.storageTitle': '📦 Storage & Disposal',
      'modal.safety.storageLabel': 'Storage:',
      'modal.safety.disposalLabel': 'Disposal:',
      'modal.safety.reactivityTitle': '⚗️ Reactivity & Fire',
      'modal.safety.fireHazard': '🔥 Fire Hazard',
      'modal.safety.reactivityHazard': '💥 Reactivity',
      'modal.safety.incompatible': '⚠️ Incompatibilities',
      'modal.safety.toxNonToxic': 'NON-TOXIC / INERT',
      'modal.safety.toxLow': 'LOW TOXICITY',
      'modal.safety.toxModerate': 'MODERATE TOXICITY',
      'modal.safety.toxHigh': 'HIGH TOXICITY',
      'modal.safety.toxExtreme': 'EXTREME HAZARD',
      'modal.safety.toxUnspecified': 'NOT SPECIFIED',

      'modal.atom3d.controlsTitle': '🎛️ 3D Atom Controls',
      'modal.atom3d.animation': 'Animation',
      'modal.atom3d.pauseOrbits': '⏸️ Pause Orbits',
      'modal.atom3d.resumeOrbits': '▶️ Resume Orbits',
      'modal.atom3d.autoRotate': '🔄 Auto-Rotate',
      'modal.atom3d.visibleLayers': 'Visible Layers',
      'modal.atom3d.showNucleus': 'Show Nucleus',
      'modal.atom3d.showOrbits': 'Show Orbits',
      'modal.atom3d.showElectrons': 'Show Electrons',
      'modal.atom3d.shellLabels': 'Shell Labels',
      'modal.atom3d.cameraView': 'Camera & View',
      'modal.atom3d.explodeView': '💥 Exploded View',
      'modal.atom3d.normalView': '🧲 Normal View',
      'modal.atom3d.resetCamera': '🎥 Reset Camera',
      'modal.atom3d.orbitalSpeed': 'Orbital Speed',
      'modal.atom3d.subatomicComp': 'Subatomic Composition',
      'modal.atom3d.protons': 'Protons (Z)',
      'modal.atom3d.neutrons': 'Neutrons (~)',
      'modal.atom3d.electrons': 'Electrons',
      'modal.atom3d.shells': 'Shells',
      'modal.atom3d.loadingWebgl': 'Loading WebGL engine...',
      'modal.atom3d.loadError': 'Could not load Three.js: {msg}',

      'validator.emptyOrInvalid': 'Empty or invalid SMILES',
      'validator.unclosedBracket': 'Unclosed bracket in SMILES',
      'validator.valenceExceeded': '{symbol} (pos {pos}): valence {valence} exceeds maximum {max}',
      'validator.unusualValence': '{symbol} (pos {pos}): unusual valence {valence}',
      'validator.invalidSmiles': 'Invalid SMILES'
    },
    {
      'modal.tabs.dashboard': 'Dashboard',
      'modal.tabs.history': 'Historia',
      'modal.tabs.applications': 'Aplicaciones',
      'modal.tabs.future': 'Futuro',
      'modal.tabs.geography': 'Geografía',
      'modal.tabs.properties': 'Propiedades',
      'modal.tabs.atom-3d': 'Modelo 3D',
      'modal.tabs.compounds': 'Compuestos',
      'modal.tabs.safety': 'Seguridad',

      'modal.header.periodGroup': 'Período <strong>{period}</strong>, Grupo <strong>{group}</strong>',
      'modal.header.mass': 'Masa:',
      'modal.header.config': 'Conf:',
      'modal.header.compareTitle': 'Comparar {symbol} en Modo VS',
      'modal.header.compareBtn': '⚔️ Comparar',
      'modal.header.prevTitle': 'Anterior (#{id} {symbol})',
      'modal.header.nextTitle': 'Siguiente (#{id} {symbol})',

      'modal.common.na': 'N/A',
      'modal.common.yes': 'Sí',
      'modal.common.no': 'No',
      'modal.common.unknown': 'Desconocido',
      'modal.common.notSpecified': 'No especificado',
      'modal.common.notAvailable': 'No disponible',
      'modal.common.noInfo': 'Sin información',

      'modal.dashboard.atomicMass': 'Masa Atómica',
      'modal.dashboard.state25': 'Estado (25 °C)',
      'modal.dashboard.category': 'Categoría',
      'modal.dashboard.meltingPoint': 'Punto de Fusión',
      'modal.dashboard.boilingPoint': 'Punto de Ebullición',
      'modal.dashboard.density': 'Densidad',
      'modal.dashboard.electronegativity': 'Electronegatividad',
      'modal.dashboard.paulingScale': 'Escala de Pauling',
      'modal.dashboard.firstIonization': '1ª Energía Ionización',
      'modal.dashboard.atomicRadius': 'Radio Atómico',
      'modal.dashboard.covalentPrefix': 'Covalente: {val} pm',
      'modal.dashboard.electronConfig': '⚛️ Configuración Electrónica',
      'modal.dashboard.valenceElectrons': 'Electrones Valencia',
      'modal.dashboard.group': 'Grupo',
      'modal.dashboard.period': 'Período',
      'modal.dashboard.block': 'Bloque',
      'modal.dashboard.nfpaTitle': '⚠️ Clasificación de Peligrosidad NFPA 704',
      'modal.dashboard.nfpaFire': 'Inflamabilidad',
      'modal.dashboard.nfpaHealth': 'Salud',
      'modal.dashboard.nfpaReactivity': 'Reactividad',
      'modal.dashboard.nfpaSpecial': 'Especial',
      'modal.dashboard.nfpaScale': '<strong>Escala:</strong> 0 Mínimo · 1 Ligero · 2 Moderado · 3 Serio · 4 Severo',
      'modal.dashboard.nfpaSpecialLegend': '<strong>Especial:</strong> W Reacciona con agua · OX Oxidante · RAD Radiactivo',
      'modal.dashboard.shellLabel': 'Capa {name}',

      'modal.history.noData': '📚 Información Histórica No Disponible',
      'modal.history.timelineTitle': '📅 Hito de Descubrimiento',
      'modal.history.antiquity': 'Conocido desde la Antigüedad',
      'modal.history.discoverers': 'Descubridor(es):',
      'modal.history.location': 'Lugar:',
      'modal.history.method': 'Método:',
      'modal.history.narrativeTitle': '📖 Historia del Descubrimiento',
      'modal.history.narrativeFallback': 'Narrativa no disponible.',
      'modal.history.etymologyTitle': '📝 Etimología y Origen del Nombre',
      'modal.history.meaning': 'Significado',
      'modal.history.linguisticOrigin': 'Origen Lingüístico',
      'modal.history.historicalUses': '🏺 Usos Históricos',
      'modal.history.usesFallback': 'Información no disponible.',
      'modal.history.didYouKnow': '💡 ¿Sabías Qué?',
      'modal.history.noFacts': 'No hay curiosidades registradas.',
      'modal.history.culturalImpact': '🌍 Impacto Cultural y Científico',

      'modal.apps.noData': '💼 Información Económica No Disponible',
      'modal.apps.overviewTitle': '💰 Economía e Industria del Elemento',
      'modal.apps.refPrice': 'Precio Referencial',
      'modal.apps.volatility': 'Volatilidad: {val}',
      'modal.apps.globalProd': 'Producción Global',
      'modal.apps.trend': 'Tendencia: {val}',
      'modal.apps.strategicImportance': 'Importancia Estratégica',
      'modal.apps.recyclability': 'Reciclabilidad',
      'modal.apps.recyclingRate': 'Tasa global de reciclaje: {val}%',
      'modal.apps.chartTitle': '📊 Distribución Sectorial de Usos',
      'modal.apps.chartDefaultSector': 'Sector',
      'modal.apps.mainAppsTitle': '🔧 Aplicaciones Principales',
      'modal.apps.industryFallback': 'Industria',
      'modal.apps.noDesc': 'Sin descripción',
      'modal.apps.producersTitle': '🌎 Principales Países / Centros Productores',
      'modal.apps.criticalUses': '🎯 Usos Críticos',
      'modal.apps.consumerProducts': '🛒 Productos Cotidianos',
      'modal.apps.emergingMarkets': '🚀 Mercados Emergentes',
      'modal.apps.supplyRisk': '⚠️ Riesgo de Suministro',

      'modal.future.noData': '🔮 Proyecciones Futuras No Disponibles',
      'modal.future.overviewTitle': '🔬 Panorama de Investigación Científica',
      'modal.future.rdActivity': 'Actividad I+D',
      'modal.future.funding': 'Inversión',
      'modal.future.breakthrough': 'Potencial Disruptivo',
      'modal.future.publications': 'Publicaciones (5 años)',
      'modal.future.patents': 'Patentes Recientes',
      'modal.future.activeLines': '🎯 Líneas de Investigación Activas',
      'modal.future.activeBadge': 'Activa',
      'modal.future.emergingTech': '🚀 Tecnologías Emergentes',
      'modal.future.nanotech': '💻 Nanotecnología',
      'modal.future.quantum': '⚛️ Computación Cuántica',
      'modal.future.cleanEnergy': '🌱 Energías Limpias',
      'modal.future.biomed': '🏥 Biomedicina',
      'modal.future.space': '🛸 Exploración Espacial',
      'modal.future.sustainability': '♻️ Sostenibilidad y Economía Circular',
      'modal.future.envChallenges': '🌍 Desafíos Ambientales',
      'modal.future.circularEconomy': '🔄 Economía Circular',
      'modal.future.substitutes': '🔍 Sustitutos en Estudio',
      'modal.future.forecastTitle': '📈 Pronóstico de Demanda y Escasez',
      'modal.future.futureDemand': 'Demanda Futura',
      'modal.future.scarcityRisk': 'Riesgo de Escasez',
      'modal.future.recentAdvances': '🔬 Avances Recientes',
      'modal.future.recentLabel': 'Reciente',

      'modal.geo.mapTitle': '🗺️ Mapa Geopolítico de Producción y Reservas',
      'modal.geo.mapAria': 'Mapa mundial de producción y reservas',
      'modal.geo.topProducers': '🏆 Principales Productores Mundiales',
      'modal.geo.countryProfiles': '🌍 Fichas Geopolíticas por País / Centro',
      'modal.geo.reserves': 'Reservas',
      'modal.geo.noNaturalReserves': 'Sin reservas naturales',
      'modal.geo.globalShare': '% Cuota Global',
      'modal.geo.annualProd': 'Producción Anual',
      'modal.geo.difficulty': 'Dificultad',
      'modal.geo.envImpact': 'Impacto Ambiental',
      'modal.geo.stability': 'Estabilidad',
      'modal.geo.depositSource': 'Yacimiento / Fuente:',
      'modal.geo.method': 'Método:',
      'modal.geo.companies': 'Actores / Empresas:',
      'modal.geo.strategicContext': '📊 Contexto Estratégico de Suministro',
      'modal.geo.supplyRisk': 'Riesgo de Suministro',
      'modal.geo.substitutability': 'Sustituibilidad',
      'modal.geo.strategicImportance': 'Importancia Estratégica',
      'modal.geo.tipProduction': 'Producción: {prod} ({pct}%)',
      'modal.geo.tipReserves': 'Reservas: {res}',
      'modal.geo.tipStability': 'Estabilidad: {stab}',

      'modal.props.atomicTitle': '⚛️ Propiedades Atómicas',
      'modal.props.atomicNumber': 'Número Atómico (Z)',
      'modal.props.atomicMass': 'Masa Atómica',
      'modal.props.electronConfig': 'Configuración Electrónica',
      'modal.props.electronsPerShell': 'Electrones por Capa',
      'modal.props.valenceElectrons': 'Electrones de Valencia',
      'modal.props.atomicRadius': 'Radio Atómico',
      'modal.props.covalentRadius': 'Radio Covalente',
      'modal.props.vdwRadius': 'Radio de Van der Waals',
      'modal.props.chemicalTitle': '🧪 Propiedades Químicas',
      'modal.props.electronegativity': 'Electronegatividad (Pauling)',
      'modal.props.oxidationStates': 'Estados de Oxidación',
      'modal.props.mostStableOx': 'Estado Más Estable',
      'modal.props.preferredBond': 'Tipo de Enlace Preferido',
      'modal.props.electronAffinity': 'Afinidad Electrónica',
      'modal.props.firstIonization': '1ª Energía de Ionización',
      'modal.props.coordNumbers': 'Números de Coordinación',
      'modal.props.physicalTitle': '🌡️ Propiedades Físicas y Térmicas',
      'modal.props.stateStp': 'Estado a 25 °C (STP)',
      'modal.props.density': 'Densidad',
      'modal.props.meltingPoint': 'Punto de Fusión',
      'modal.props.boilingPoint': 'Punto de Ebullición',
      'modal.props.crystalStructure': 'Estructura Cristalina',
      'modal.props.thermalCond': 'Conductividad Térmica',
      'modal.props.electricalCond': 'Conductividad Eléctrica',
      'modal.props.valenceTitle': '🔗 Valencia, Hibridación y Geometría',
      'modal.props.maxBonds': 'Máximo de Enlaces',
      'modal.props.typicalBonds': 'Enlaces Típicos',
      'modal.props.doubleBond': 'Forma Enlace Doble',
      'modal.props.tripleBond': 'Forma Enlace Triple',
      'modal.props.aromaticChar': 'Carácter Aromático',
      'modal.props.lonePairs': 'Pares Solitarios',
      'modal.props.hybridization': 'Hibridación',
      'modal.props.bondAngles': 'Ángulos de Enlace',
      'modal.props.molGeometry': 'Geometría Molecular',
      'modal.props.isotopesTitle': '☢️ Isótopos Principales',
      'modal.props.refIsotope': 'Isótopo de referencia:',
      'modal.props.radioactive': 'Radiactivo:',
      'modal.props.halfLife': 'Vida media:',
      'modal.props.stable': 'Estable',
      'modal.props.decay': 'Decaimiento:',
      'modal.props.massNum': 'Núm. Másico (A)',
      'modal.props.natAbundance': 'Abundancia Natural (%)',
      'modal.props.halfLifeCol': 'Vida Media',
      'modal.props.decayCol': 'Decaimiento',
      'modal.props.ionizationTitle': '⚡ Energías de Ionización Sucesivas',
      'modal.props.ordinalSuffix': '{n}ª',

      'modal.compounds.title': '🧬 Compuestos con {name} ({symbol})',
      'modal.compounds.count': 'Se encontraron <strong>{count}</strong> compuestos disponibles para visualización 3D',
      'modal.compounds.fallbackName': 'Compuesto',
      'modal.compounds.aromatic': '⭕ Aromático',
      'modal.compounds.uses': 'Usos:',
      'modal.compounds.note': 'Nota:',
      'modal.compounds.open3d': '🧊 Abrir en Laboratorio 3D',
      'modal.compounds.empty': 'No hay compuestos registrados con {name} en la biblioteca curada.',
      'modal.compounds.emptyHint': 'Puedes añadir nuevos compuestos desde el Laboratorio Molecular 3D.',
      'modal.compounds.footer': '<strong>Nota:</strong> Haz clic en "Abrir en Laboratorio 3D" en cualquier tarjeta para cargarla automáticamente en el editor y visor molecular.',

      'modal.safety.noData': '⚠️ Información de Seguridad No Disponible',
      'modal.safety.dangerTitle': '⚠️ Nivel de Peligrosidad General (SDS)',
      'modal.safety.classification': 'Clasificación: <strong>{val}</strong>',
      'modal.safety.routesTitle': '🚪 Vías de Exposición',
      'modal.safety.routeInhalation': 'Inhalación',
      'modal.safety.routeIngestion': 'Ingestión',
      'modal.safety.routeSkin': 'Contacto Dérmico',
      'modal.safety.routeEye': 'Contacto Ocular',
      'modal.safety.routeWound': 'Heridas / Radiación',
      'modal.safety.healthEffects': '🏥 Efectos sobre la Salud',
      'modal.safety.acuteEffects': '⚡ Efectos Agudos',
      'modal.safety.chronicEffects': '⏳ Efectos Crónicos',
      'modal.safety.targetOrgans': '🎯 Órganos Diana:',
      'modal.safety.toxClassTitle': '🏷️ Clasificación Toxicológica',
      'modal.safety.carcinogenic': 'Carcinogénico',
      'modal.safety.teratogenic': 'Teratogénico',
      'modal.safety.mutagenic': 'Mutagénico',
      'modal.safety.ld50Oral': 'DL50 Oral',
      'modal.safety.exposureLimitsTitle': '📊 Límites de Exposición Ocupacional',
      'modal.safety.agency': 'Organismo',
      'modal.safety.limitVal': 'Valor Límite',
      'modal.safety.precautionsTitle': '🛡️ Precauciones de Manejo',
      'modal.safety.ppeTitle': '🦺 Equipo de Protección Personal (EPP)',
      'modal.safety.firstAidTitle': '🚑 Primeros Auxilios',
      'modal.safety.storageTitle': '📦 Almacenamiento y Disposición',
      'modal.safety.storageLabel': 'Almacenamiento:',
      'modal.safety.disposalLabel': 'Disposición:',
      'modal.safety.reactivityTitle': '⚗️ Reactividad e Incendio',
      'modal.safety.fireHazard': '🔥 Peligro de Incendio',
      'modal.safety.reactivityHazard': '💥 Reactividad',
      'modal.safety.incompatible': '⚠️ Incompatibilidades',
      'modal.safety.toxNonToxic': 'NO TÓXICO / INERTE',
      'modal.safety.toxLow': 'TOXICIDAD BAJA',
      'modal.safety.toxModerate': 'TOXICIDAD MODERADA',
      'modal.safety.toxHigh': 'TOXICIDAD ALTA',
      'modal.safety.toxExtreme': 'PELIGRO EXTREMO',
      'modal.safety.toxUnspecified': 'NO ESPECIFICADO',

      'modal.atom3d.controlsTitle': '🎛️ Controles del Átomo 3D',
      'modal.atom3d.animation': 'Animación',
      'modal.atom3d.pauseOrbits': '⏸️ Pausar Órbitas',
      'modal.atom3d.resumeOrbits': '▶️ Reanudar Órbitas',
      'modal.atom3d.autoRotate': '🔄 Auto-Rotación',
      'modal.atom3d.visibleLayers': 'Capas Visibles',
      'modal.atom3d.showNucleus': 'Mostrar Núcleo',
      'modal.atom3d.showOrbits': 'Mostrar Órbitas',
      'modal.atom3d.showElectrons': 'Mostrar Electrones',
      'modal.atom3d.shellLabels': 'Etiquetas de Capas',
      'modal.atom3d.cameraView': 'Cámara y Vista',
      'modal.atom3d.explodeView': '💥 Vista Explosión',
      'modal.atom3d.normalView': '🧲 Vista Normal',
      'modal.atom3d.resetCamera': '🎥 Reset Cámara',
      'modal.atom3d.orbitalSpeed': 'Velocidad Orbital',
      'modal.atom3d.subatomicComp': 'Composición Subatómica',
      'modal.atom3d.protons': 'Protones (Z)',
      'modal.atom3d.neutrons': 'Neutrones (~)',
      'modal.atom3d.electrons': 'Electrones',
      'modal.atom3d.shells': 'Capas',
      'modal.atom3d.loadingWebgl': 'Cargando motor WebGL...',
      'modal.atom3d.loadError': 'No se pudo cargar Three.js: {msg}',

      'validator.emptyOrInvalid': 'SMILES vacío o inválido',
      'validator.unclosedBracket': 'Corchete no cerrado en SMILES',
      'validator.valenceExceeded': '{symbol} (pos {pos}): valencia {valence} excede máximo {max}',
      'validator.unusualValence': '{symbol} (pos {pos}): valencia inusual {valence}',
      'validator.invalidSmiles': 'SMILES inválido'
    }
  );
}

const ElementModalUI = (function() {
  let currentElementId = null;
  let closeListenersAttached = false;
  let keyNavAttached = false;

  // Coordinates (lon, lat) for equirectangular SVG world map markers (viewBox 1000x500)
  // Includes both English and Spanish country names so markers render identically in EN & ES
  const COUNTRY_COORDS = {
    'United States': [-98, 39], 'Estados Unidos': [-98, 39],
    'Canada': [-106, 56], 'Canadá': [-106, 56],
    'Mexico': [-102, 23], 'México': [-102, 23],
    'Brazil': [-51, -14], 'Brasil': [-51, -14],
    'Chile': [-71, -30],
    'Peru': [-75, -10], 'Perú': [-75, -10],
    'Argentina': [-64, -34],
    'United Kingdom': [-2, 54], 'Reino Unido': [-2, 54],
    'France': [2, 46], 'Francia': [2, 46],
    'Germany': [10, 51], 'Alemania': [10, 51],
    'Spain': [-4, 40], 'España': [-4, 40],
    'Italy': [12.5, 42.5], 'Italia': [12.5, 42.5],
    'Belgium': [4.5, 50.8], 'Bélgica': [4.5, 50.8],
    'Norway': [10, 62], 'Noruega': [10, 62],
    'Turkey': [35, 39], 'Turquía': [35, 39],
    'Ukraine': [31, 49], 'Ucrania': [31, 49],
    'Morocco': [-6, 32], 'Marruecos': [-6, 32],
    'Algeria': [3, 28], 'Argelia': [3, 28],
    'Congo': [23, -3], 'DR Congo': [23, -3],
    'Democratic Republic of the Congo': [23, -3], 'República Democrática del Congo': [23, -3],
    'Gabon': [11.6, -0.8], 'Gabón': [11.6, -0.8],
    'Mozambique': [35, -18],
    'South Africa': [24, -29], 'Sudáfrica': [24, -29],
    'Zimbabwe': [29, -19], 'Zimbabue': [29, -19],
    'Namibia': [17, -22],
    'Madagascar': [47, -19],
    'Israel': [35, 31],
    'Qatar': [51.2, 25.3],
    'Saudi Arabia': [45, 24], 'Arabia Saudita': [45, 24],
    'Russia': [95, 60], 'Rusia': [95, 60],
    'Kazakhstan': [67, 48], 'Kazajistán': [67, 48],
    'Tajikistan': [71, 38.8], 'Tayikistán': [71, 38.8],
    'Mongolia': [103, 46],
    'India': [78, 21],
    'China': [104, 35],
    'Myanmar': [96, 21], 'Birmania': [96, 21],
    'Vietnam': [107, 16],
    'Japan': [138, 36], 'Japón': [138, 36],
    'South Korea': [128, 36], 'Corea del Sur': [128, 36],
    'Philippines': [122, 13], 'Filipinas': [122, 13],
    'Indonesia': [117, -2],
    'Australia': [134, -25]
  };

  function getLocaleString() {
    return I18n.getLang() === 'es' ? 'es-MX' : 'en-US';
  }

  function formatIonizationOrdinal(n) {
    if (I18n.getLang() === 'es') return `${n}ª`;
    const mod100 = n % 100;
    if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
    const mod10 = n % 10;
    if (mod10 === 1) return `${n}st`;
    if (mod10 === 2) return `${n}nd`;
    if (mod10 === 3) return `${n}rd`;
    return `${n}th`;
  }

  function applyModalTabLabels(modal) {
    if (!modal) return;
    if (typeof I18n !== 'undefined' && I18n.applyDOMTranslations) {
      I18n.applyDOMTranslations(modal);
    }
    modal.querySelectorAll('.modal-tabs .tab-btn[data-tab]').forEach(btn => {
      const key = `modal.tabs.${btn.dataset.tab}`;
      const translated = I18n.t(key);
      if (translated && translated !== key) {
        btn.textContent = translated;
      }
    });
  }

  function open(elementId, preserveTab = false) {
    currentElementId = Number(elementId);
    const rawElement = AppStore.getElement(currentElementId);
    const element = I18n.getLocalizedRecord('elementos', rawElement);
    if (!element) return;

    const modal = document.getElementById('element-modal');
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    // Clean up previous 3D model when switching elements
    const prevViewer = document.getElementById('atom-3d-viewer');
    if (prevViewer && typeof prevViewer.cleanup === 'function') {
      prevViewer.cleanup();
    }

    renderElementHeader(element);

    let activeTabName = 'dashboard';
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.tab-content');

    if (preserveTab) {
      const activeBtn = document.querySelector('.modal-tabs .tab-btn.active');
      if (activeBtn && activeBtn.dataset.tab) activeTabName = activeBtn.dataset.tab;
    } else {
      tabs.forEach(btn => btn.classList.remove('active'));
      contents.forEach(content => content.classList.add('hidden'));
      document.querySelector('[data-tab="dashboard"]')?.classList.add('active');
      document.getElementById('tab-dashboard')?.classList.remove('hidden');
    }

    loadTabContent(activeTabName, element);
    setupTabSwitching();
    applyModalTabLabels(modal);
    setupCloseListeners(modal);
    setupKeyNavigation();

    AppStore.setState({ selectedElement: currentElementId });
    DataLayer.logUsage('view_element', currentElementId);
  }

  function rerenderIfOpen() {
    const modal = document.getElementById('element-modal');
    if (!modal || modal.classList.contains('hidden') || !currentElementId) return;
    open(currentElementId, true);
  }

  function renderElementHeader(element) {
    const headerContainer = document.getElementById('modal-element-header');
    if (!headerContainer || !element) return;

    const atomicNum = Number(element.element_id) || 1;
    const prevId = atomicNum > 1 ? atomicNum - 1 : 118;
    const nextId = atomicNum < 118 ? atomicNum + 1 : 1;
    const prevElem = I18n.getLocalizedRecord('elementos', AppStore.getElement(prevId));
    const nextElem = I18n.getLocalizedRecord('elementos', AppStore.getElement(nextId));

    const primaryName = I18n.getElementName(element);
    const secondaryName = I18n.getSecondaryElementName(element);
    const catColor = ChemUtils.getCategoryColor(element.category);
    const categoryText = ChemUtils.getCategoryName(element.category);
    const stateText = ChemUtils.translateState(element.state_at_stp);
    const stateIcon = ChemUtils.getStateIcon(element.state_at_stp);
    const massText = element.atomic_mass ? parseFloat(element.atomic_mass).toFixed(3) : '--';
    const period = element.period_number || '-';
    const group = element.group_number || '-';

    headerContainer.style.setProperty('--cat-accent', catColor);
    headerContainer.innerHTML = `
      <div class="element-header-identity">
        <div class="element-header-tile" style="border-color:${catColor};">
          <span class="element-header-z">${atomicNum}</span>
          <span class="element-header-symbol" style="color:${catColor};">${element.symbol}</span>
        </div>
        <div class="element-header-info">
          <div class="element-header-title-row">
            <h2 class="element-header-name">${ToastUI.escapeHtml(primaryName)}</h2>
            ${secondaryName ? `<span class="element-header-en">(${ToastUI.escapeHtml(secondaryName)})</span>` : ''}
            <span class="element-header-badge cat-badge">${ToastUI.escapeHtml(categoryText)}</span>
            <span class="element-header-badge state-badge">${stateIcon} ${ToastUI.escapeHtml(stateText)}</span>
          </div>
          <div class="element-header-subtext">
            <span>${I18n.t('modal.header.periodGroup', { period, group })}</span>
            <span class="header-bullet">•</span>
            <span>${ToastUI.escapeHtml(I18n.t('modal.header.mass'))} <strong>${massText} u</strong></span>
            <span class="header-bullet">•</span>
            <span>${ToastUI.escapeHtml(I18n.t('modal.header.config'))} <strong class="mono">${ChemUtils.formatElectronConfig(element.electron_config)}</strong></span>
          </div>
        </div>
      </div>

      <div class="element-header-nav">
        <button id="modal-compare-element" class="element-nav-btn compare-quick-btn" type="button" title="${ToastUI.escapeHtml(I18n.t('modal.header.compareTitle', { symbol: element.symbol }))}">
          ${ToastUI.escapeHtml(I18n.t('modal.header.compareBtn'))}
        </button>
        <button id="modal-prev-element" class="element-nav-btn" type="button" title="${ToastUI.escapeHtml(I18n.t('modal.header.prevTitle', { id: prevId, symbol: prevElem?.symbol || '' }))}">
          ◀ #${prevId} ${prevElem?.symbol || ''}
        </button>
        <button id="modal-next-element" class="element-nav-btn" type="button" title="${ToastUI.escapeHtml(I18n.t('modal.header.nextTitle', { id: nextId, symbol: nextElem?.symbol || '' }))}">
          #${nextId} ${nextElem?.symbol || ''} ▶
        </button>
      </div>
    `;

    document.getElementById('modal-compare-element')?.addEventListener('click', (e) => {
      e.stopPropagation();
      close();
      if (typeof ComparisonModeUI !== 'undefined' && ComparisonModeUI.openWith) {
        ComparisonModeUI.openWith(atomicNum);
      }
    });

    document.getElementById('modal-prev-element')?.addEventListener('click', (e) => {
      e.stopPropagation();
      open(prevId, true);
    });

    document.getElementById('modal-next-element')?.addEventListener('click', (e) => {
      e.stopPropagation();
      open(nextId, true);
    });
  }

  function setupCloseListeners(modal) {
    if (closeListenersAttached || !modal) return;
    closeListenersAttached = true;

    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });

    modal.querySelector('.close-modal')?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      close();
    });
  }

  function setupKeyNavigation() {
    if (keyNavAttached) return;
    keyNavAttached = true;

    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const modal = document.getElementById('element-modal');
      if (!modal || modal.classList.contains('hidden') || !currentElementId) return;

      if (e.key === 'ArrowLeft') {
        open(currentElementId > 1 ? currentElementId - 1 : 118, true);
      } else if (e.key === 'ArrowRight') {
        open(currentElementId < 118 ? currentElementId + 1 : 1, true);
      }
    });
  }

  function close() {
    const modal = document.getElementById('element-modal');
    if (modal) modal.classList.add('hidden');
    document.body.style.overflow = '';

    const viewerContainer = document.getElementById('atom-3d-viewer');
    if (viewerContainer && typeof viewerContainer.cleanup === 'function') {
      viewerContainer.cleanup();
    }

    currentElementId = null;
    AppStore.setState({ selectedElement: null });
  }

  function setupTabSwitching() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
      const newBtn = btn.cloneNode(true);
      btn.parentNode.replaceChild(newBtn, btn);
    });

    const modal = document.getElementById('element-modal');
    applyModalTabLabels(modal);

    const freshButtons = document.querySelectorAll('.tab-btn');
    freshButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const tabName = btn.dataset.tab;

        const viewerContainer = document.getElementById('atom-3d-viewer');
        if (tabName !== 'atom-3d' && viewerContainer && typeof viewerContainer.cleanup === 'function') {
          viewerContainer.cleanup();
        }

        freshButtons.forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(tc => tc.classList.add('hidden'));

        btn.classList.add('active');
        document.getElementById('tab-' + tabName)?.classList.remove('hidden');

        const element = I18n.getLocalizedRecord('elementos', AppStore.getElement(currentElementId));
        loadTabContent(tabName, element);
      });
    });
  }

  function loadTabContent(tabName, element) {
    if (!element) return;
    switch (tabName) {
      case 'dashboard': renderDashboard(element); break;
      case 'history': renderHistory(element); break;
      case 'applications': renderApplications(element); break;
      case 'future': renderFuture(element); break;
      case 'geography': renderGeography(element); break;
      case 'properties': renderProperties(element); break;
      case 'atom-3d': render3DAtom(element); break;
      case 'compounds': renderCompounds(element); break;
      case 'safety': renderSafety(element); break;
    }
  }

  function renderDashboard(element) {
    const container = document.getElementById('tab-dashboard');
    const chemData = I18n.getLocalizedRecord('quimica_avanzada', AppStore.getRelated('quimica_avanzada', element.element_id)) || {};
    const catColor = ChemUtils.getCategoryColor(element.category);
    const shells = ChemUtils.parseElectronShells(element);
    const na = I18n.t('modal.common.na');
    const primaryName = I18n.getElementName(element);
    const secondaryName = I18n.getSecondaryElementName(element);

    container.innerHTML = `
      <div class="dashboard-layout">
        <div class="identity-card" style="--cat-accent:${catColor};">
          <div class="element-watermark">${element.element_id}</div>
          <div class="element-symbol-large">${element.symbol}</div>
          <h1 class="element-name">${ToastUI.escapeHtml(primaryName)}</h1>
          <p class="element-name-en">${ToastUI.escapeHtml(secondaryName || '')}</p>
          <div class="element-mass"><span class="label">${ToastUI.escapeHtml(I18n.t('modal.dashboard.atomicMass'))}</span><span class="value">${parseFloat(element.atomic_mass).toFixed(4)} u</span></div>
          <div class="element-state"><span class="label">${ToastUI.escapeHtml(I18n.t('modal.dashboard.state25'))}</span><span class="value">${ToastUI.escapeHtml(ChemUtils.translateState(element.state_at_stp))}</span></div>
          <div class="element-category"><span class="label">${ToastUI.escapeHtml(I18n.t('modal.dashboard.category'))}</span><span class="value">${ToastUI.escapeHtml(ChemUtils.getCategoryName(element.category))}</span></div>
        </div>

        <div class="properties-grid">
          <div class="property-card">
            <div class="property-icon">🌡️</div>
            <h3>${ToastUI.escapeHtml(I18n.t('modal.dashboard.meltingPoint'))}</h3>
            <p class="property-value">${element.melting_point ? element.melting_point + ' K' : na}</p>
            <p class="property-celsius">${element.melting_point ? (element.melting_point - 273.15).toFixed(2) + ' °C' : ''}</p>
          </div>
          <div class="property-card">
            <div class="property-icon">💨</div>
            <h3>${ToastUI.escapeHtml(I18n.t('modal.dashboard.boilingPoint'))}</h3>
            <p class="property-value">${element.boiling_point ? element.boiling_point + ' K' : na}</p>
            <p class="property-celsius">${element.boiling_point ? (element.boiling_point - 273.15).toFixed(2) + ' °C' : ''}</p>
          </div>
          <div class="property-card">
            <div class="property-icon">⚖️</div>
            <h3>${ToastUI.escapeHtml(I18n.t('modal.dashboard.density'))}</h3>
            <p class="property-value">${element.density ? element.density + ' g/cm³' : na}</p>
          </div>
          <div class="property-card">
            <div class="property-icon">⚡</div>
            <h3>${ToastUI.escapeHtml(I18n.t('modal.dashboard.electronegativity'))}</h3>
            <p class="property-value">${element.electronegativity || na}</p>
            <p class="property-note">${ToastUI.escapeHtml(I18n.t('modal.dashboard.paulingScale'))}</p>
          </div>
          <div class="property-card">
            <div class="property-icon">🔋</div>
            <h3>${ToastUI.escapeHtml(I18n.t('modal.dashboard.firstIonization'))}</h3>
            <p class="property-value">${element.first_ionization ? element.first_ionization + ' kJ/mol' : na}</p>
          </div>
          <div class="property-card">
            <div class="property-icon">📏</div>
            <h3>${ToastUI.escapeHtml(I18n.t('modal.dashboard.atomicRadius'))}</h3>
            <p class="property-value">${element.atomic_radius ? element.atomic_radius + ' pm' : na}</p>
            <p class="property-note">${element.covalent_radius ? ToastUI.escapeHtml(I18n.t('modal.dashboard.covalentPrefix', { val: element.covalent_radius })) : ''}</p>
          </div>
        </div>

        <div class="electron-config-section">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.dashboard.electronConfig'))}</h2>
          <div class="config-notation">${ChemUtils.formatElectronConfig(element.electron_config)}</div>
          <div class="electron-shells-visual">${renderElectronShells(shells)}</div>
          <div class="config-details">
            <div class="config-item"><span class="config-label">${ToastUI.escapeHtml(I18n.t('modal.dashboard.valenceElectrons'))}</span><span class="config-value">${chemData.valence_electrons ?? na}</span></div>
            <div class="config-item"><span class="config-label">${ToastUI.escapeHtml(I18n.t('modal.dashboard.group'))}</span><span class="config-value">${element.group_number || na}</span></div>
            <div class="config-item"><span class="config-label">${ToastUI.escapeHtml(I18n.t('modal.dashboard.period'))}</span><span class="config-value">${element.period_number || na}</span></div>
            <div class="config-item"><span class="config-label">${ToastUI.escapeHtml(I18n.t('modal.dashboard.block'))}</span><span class="config-value">${element.block ? element.block.toUpperCase() : na}</span></div>
          </div>
        </div>

        <div class="nfpa-section">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.dashboard.nfpaTitle'))}</h2>
          <div class="nfpa-diamond">
            <div class="nfpa-top nfpa-fire"><span class="nfpa-number">${chemData.nfpa_fire || 0}</span><span class="nfpa-label">${ToastUI.escapeHtml(I18n.t('modal.dashboard.nfpaFire'))}</span></div>
            <div class="nfpa-left nfpa-health"><span class="nfpa-number">${chemData.nfpa_health || 0}</span><span class="nfpa-label">${ToastUI.escapeHtml(I18n.t('modal.dashboard.nfpaHealth'))}</span></div>
            <div class="nfpa-right nfpa-reactivity"><span class="nfpa-number">${chemData.nfpa_reactivity || 0}</span><span class="nfpa-label">${ToastUI.escapeHtml(I18n.t('modal.dashboard.nfpaReactivity'))}</span></div>
            <div class="nfpa-bottom nfpa-special"><span class="nfpa-number" style="font-size:${String(chemData.nfpa_special || '').length > 3 ? '0.85rem' : '1.2rem'};">${chemData.nfpa_special || '-'}</span><span class="nfpa-label">${ToastUI.escapeHtml(I18n.t('modal.dashboard.nfpaSpecial'))}</span></div>
          </div>
          <div class="nfpa-legend">
            <p>${I18n.t('modal.dashboard.nfpaScale')}</p>
            <p style="margin-top:4px;font-size:0.78rem;color:var(--text-muted);">${I18n.t('modal.dashboard.nfpaSpecialLegend')}</p>
          </div>
        </div>
      </div>
    `;
  }

  function renderHistory(element) {
    const container = document.getElementById('tab-history');
    const history = I18n.getLocalizedRecord('historia', AppStore.getRelated('historia', element.element_id));

    if (!history) {
      container.innerHTML = `<div class="no-data"><h2>${ToastUI.escapeHtml(I18n.t('modal.history.noData'))}</h2></div>`;
      return;
    }

    const interestingFacts = safeParseJSON(history.interesting_facts);
    const yearDisplay = Number(history.discovery_year) === 0 ? I18n.t('modal.history.antiquity') : history.discovery_year;
    const unknown = I18n.t('modal.common.unknown');
    const notSpec = I18n.t('modal.common.notSpecified');
    const notAvail = I18n.t('modal.common.notAvailable');

    container.innerHTML = `
      <div class="history-layout">
        <div class="discovery-timeline">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.history.timelineTitle'))}</h2>
          <div class="timeline">
            <div class="timeline-item">
              <div class="timeline-marker"></div>
              <div class="timeline-content">
                <div class="timeline-year">${ToastUI.escapeHtml(String(yearDisplay))}</div>
                <div class="timeline-event">
                  <p><strong>${ToastUI.escapeHtml(I18n.t('modal.history.discoverers'))}</strong> ${ToastUI.escapeHtml(history.discoverers || unknown)}</p>
                  <p><strong>${ToastUI.escapeHtml(I18n.t('modal.history.location'))}</strong> ${ToastUI.escapeHtml(history.discovery_location || unknown)}</p>
                  <p><strong>${ToastUI.escapeHtml(I18n.t('modal.history.method'))}</strong> ${ToastUI.escapeHtml(history.discovery_method || notSpec)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="discovery-narrative">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.history.narrativeTitle'))}</h2>
          <div class="narrative-content">${ToastUI.escapeHtml(history.discovery_narrative || I18n.t('modal.history.narrativeFallback'))}</div>
        </div>

        <div class="etymology-section">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.history.etymologyTitle'))}</h2>
          <div class="etymology-content">
            <div class="etymology-item"><h3>${ToastUI.escapeHtml(I18n.t('modal.history.meaning'))}</h3><p>${ToastUI.escapeHtml(history.name_meaning || notAvail)}</p></div>
            <div class="etymology-item"><h3>${ToastUI.escapeHtml(I18n.t('modal.history.linguisticOrigin'))}</h3><p>${ToastUI.escapeHtml(history.name_origin || notAvail)}</p></div>
          </div>
        </div>

        <div class="historical-uses-section">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.history.historicalUses'))}</h2>
          <div class="uses-content">${ToastUI.escapeHtml(history.historical_uses || I18n.t('modal.history.usesFallback'))}</div>
        </div>

        <div class="fun-facts-section">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.history.didYouKnow'))}</h2>
          <div class="facts-grid">
            ${interestingFacts.length > 0 ? interestingFacts.map((fact, idx) => `
              <div class="fact-card"><div class="fact-number">${idx + 1}</div><p>${ToastUI.escapeHtml(fact)}</p></div>
            `).join('') : `<p>${ToastUI.escapeHtml(I18n.t('modal.history.noFacts'))}</p>`}
          </div>
        </div>

        ${history.cultural_significance ? `
          <div class="cultural-section">
            <h2>${ToastUI.escapeHtml(I18n.t('modal.history.culturalImpact'))}</h2>
            <p>${ToastUI.escapeHtml(history.cultural_significance)}</p>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderApplications(element) {
    const container = document.getElementById('tab-applications');
    const economy = I18n.getLocalizedRecord('economia', AppStore.getRelated('economia', element.element_id));

    if (!economy) {
      container.innerHTML = `<div class="no-data"><h2>${ToastUI.escapeHtml(I18n.t('modal.apps.noData'))}</h2></div>`;
      return;
    }

    const applications = safeParseJSON(economy.main_applications);
    const producers = safeParseJSON(economy.main_producers);
    const notSpec = I18n.t('modal.common.notSpecified');

    container.innerHTML = `
      <div class="applications-layout">
        <div class="economy-overview">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.apps.overviewTitle'))}</h2>
          <div class="economy-stats">
            <div class="stat-card stat-highlight">
              <div class="stat-icon">💵</div>
              <div class="stat-content">
                <h3>${ToastUI.escapeHtml(I18n.t('modal.apps.refPrice'))}</h3>
                <p class="stat-value">${ToastUI.escapeHtml(ChemUtils.formatPrice(economy.price_per_kg))}</p>
                <p class="stat-label">${ToastUI.escapeHtml(I18n.t('modal.apps.volatility', { val: ChemUtils.translateEnum(economy.price_volatility) }))}</p>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon">🏭</div>
              <div class="stat-content">
                <h3>${ToastUI.escapeHtml(I18n.t('modal.apps.globalProd'))}</h3>
                <p class="stat-value">${ToastUI.escapeHtml(ChemUtils.formatMassProduction(economy.global_production))}</p>
                <p class="stat-label">${ToastUI.escapeHtml(I18n.t('modal.apps.trend', { val: ChemUtils.translateEnum(economy.market_trend) }))}</p>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon">⭐</div>
              <div class="stat-content" style="width:100%;">
                <h3>${ToastUI.escapeHtml(I18n.t('modal.apps.strategicImportance'))}</h3>
                <p class="stat-value">${economy.strategic_importance || 0} / 10</p>
                <div class="importance-bar"><div class="importance-fill" style="width:${(economy.strategic_importance || 0) * 10}%"></div></div>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon">♻️</div>
              <div class="stat-content">
                <h3>${ToastUI.escapeHtml(I18n.t('modal.apps.recyclability'))}</h3>
                <p class="stat-value">${economy.recyclability_score || 0} / 10</p>
                <p class="stat-label">${ToastUI.escapeHtml(I18n.t('modal.apps.recyclingRate', { val: economy.recycling_rate || 0 }))}</p>
              </div>
            </div>
          </div>
        </div>

        ${applications.length > 0 ? `
          <div class="usage-chart-section">
            <h2>${ToastUI.escapeHtml(I18n.t('modal.apps.chartTitle'))}</h2>
            <div class="chart-container"><canvas id="usage-pie-chart"></canvas></div>
          </div>
        ` : ''}

        <div class="applications-list">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.apps.mainAppsTitle'))}</h2>
          <div class="applications-grid">
            ${applications.map(app => `
              <div class="application-card">
                <div class="app-header">
                  <h3>${ToastUI.escapeHtml(app.industry || I18n.t('modal.apps.industryFallback'))}</h3>
                  <span class="app-percentage">${app.percentage || 0}%</span>
                </div>
                <p class="app-description">${ToastUI.escapeHtml(app.use_description || I18n.t('modal.apps.noDesc'))}</p>
                <div class="app-bar"><div class="app-bar-fill" style="width:${app.percentage || 0}%"></div></div>
              </div>
            `).join('')}
          </div>
        </div>

        ${producers.length > 0 ? `
          <div class="producers-section">
            <h2>${ToastUI.escapeHtml(I18n.t('modal.apps.producersTitle'))}</h2>
            <div class="producers-list">
              ${producers.map((country, idx) => `
                <div class="producer-item">
                  <span class="producer-rank">#${idx + 1}</span>
                  <span>${ChemUtils.getCountryFlag(country)} ${ToastUI.escapeHtml(country)}</span>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div class="additional-info">
          <div class="info-card"><h3>${ToastUI.escapeHtml(I18n.t('modal.apps.criticalUses'))}</h3><p>${ToastUI.escapeHtml(economy.critical_uses || notSpec)}</p></div>
          <div class="info-card"><h3>${ToastUI.escapeHtml(I18n.t('modal.apps.consumerProducts'))}</h3><p>${ToastUI.escapeHtml(economy.consumer_products || notSpec)}</p></div>
          <div class="info-card"><h3>${ToastUI.escapeHtml(I18n.t('modal.apps.emergingMarkets'))}</h3><p>${ToastUI.escapeHtml(economy.emerging_markets || notSpec)}</p></div>
          <div class="info-card"><h3>${ToastUI.escapeHtml(I18n.t('modal.apps.supplyRisk'))}</h3><p class="risk-${economy.supply_risk}">${ToastUI.escapeHtml(ChemUtils.translateEnum(economy.supply_risk))}</p></div>
        </div>
      </div>
    `;

    if (applications.length > 0) {
      setTimeout(() => renderUsageChart(applications), 60);
    }
  }

  function renderUsageChart(applications) {
    const canvas = document.getElementById('usage-pie-chart');
    if (!canvas || typeof Chart === 'undefined') return;
    if (window.usageChartInstance) window.usageChartInstance.destroy();

    const defaultSector = I18n.t('modal.apps.chartDefaultSector');
    window.usageChartInstance = new Chart(canvas.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: applications.map(a => a.industry || defaultSector),
        datasets: [{
          data: applications.map(a => a.percentage || 0),
          backgroundColor: ['#38bdf8', '#a78bfa', '#10b981', '#f59e0b', '#fb7185', '#2dd4bf'],
          borderColor: '#0c1322',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { color: '#94a3b8', font: { size: 12, family: 'Inter' }, padding: 14 } },
          tooltip: {
            backgroundColor: '#0c1322',
            titleColor: '#38bdf8',
            bodyColor: '#f1f5f9',
            borderColor: 'rgba(56,189,248,0.4)',
            borderWidth: 1,
            callbacks: { label: ctx => `${ctx.label}: ${ctx.parsed}%` }
          }
        }
      }
    });
  }

  function renderFuture(element) {
    const container = document.getElementById('tab-future');
    const future = I18n.getLocalizedRecord('futuro', AppStore.getRelated('futuro', element.element_id));

    if (!future) {
      container.innerHTML = `<div class="no-data"><h2>${ToastUI.escapeHtml(I18n.t('modal.future.noData'))}</h2></div>`;
      return;
    }

    const researchAreas = safeParseJSON(future.active_research_areas);
    const recentDiscoveries = safeParseJSON(future.recent_discoveries);
    const noInfo = I18n.t('modal.common.noInfo');
    const locale = getLocaleString();

    container.innerHTML = `
      <div class="future-layout">
        <div class="research-overview">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.future.overviewTitle'))}</h2>
          <div class="research-stats">
            <div class="research-stat">
              <div class="stat-circle" data-level="${future.research_activity}"><span class="stat-level">${ToastUI.escapeHtml(ChemUtils.translateEnum(future.research_activity))}</span></div>
              <p class="stat-label">${ToastUI.escapeHtml(I18n.t('modal.future.rdActivity'))}</p>
            </div>
            <div class="research-stat"><div class="stat-icon">💰</div><p class="stat-value">${ToastUI.escapeHtml(ChemUtils.translateEnum(future.funding_trends))}</p><p class="stat-label">${ToastUI.escapeHtml(I18n.t('modal.future.funding'))}</p></div>
            <div class="research-stat"><div class="stat-icon">⚡</div><p class="stat-value">${future.breakthrough_potential || 0}/10</p><p class="stat-label">${ToastUI.escapeHtml(I18n.t('modal.future.breakthrough'))}</p></div>
            <div class="research-stat"><div class="stat-icon">📄</div><p class="stat-value">${Number(future.scientific_publications || 0).toLocaleString(locale)}</p><p class="stat-label">${ToastUI.escapeHtml(I18n.t('modal.future.publications'))}</p></div>
            <div class="research-stat"><div class="stat-icon">📋</div><p class="stat-value">${Number(future.patents_filed || 0).toLocaleString(locale)}</p><p class="stat-label">${ToastUI.escapeHtml(I18n.t('modal.future.patents'))}</p></div>
          </div>
        </div>

        ${researchAreas.length > 0 ? `
          <div class="research-areas-section">
            <h2>${ToastUI.escapeHtml(I18n.t('modal.future.activeLines'))}</h2>
            <div class="research-areas-grid">
              ${researchAreas.map(area => `<div class="research-area-card"><h3>${ToastUI.escapeHtml(area)}</h3><div class="area-badge">${ToastUI.escapeHtml(I18n.t('modal.future.activeBadge'))}</div></div>`).join('')}
            </div>
          </div>
        ` : ''}

        <div class="emerging-apps-section">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.future.emergingTech'))}</h2>
          <div class="emerging-content">
            <div class="emerging-card"><h3>${ToastUI.escapeHtml(I18n.t('modal.future.nanotech'))}</h3><p>${ToastUI.escapeHtml(future.nanotechnology_uses || noInfo)}</p></div>
            <div class="emerging-card"><h3>${ToastUI.escapeHtml(I18n.t('modal.future.quantum'))}</h3><p>${ToastUI.escapeHtml(future.quantum_computing_relevance || noInfo)}</p></div>
            <div class="emerging-card"><h3>${ToastUI.escapeHtml(I18n.t('modal.future.cleanEnergy'))}</h3><p>${ToastUI.escapeHtml(future.renewable_energy_role || noInfo)}</p></div>
            <div class="emerging-card"><h3>${ToastUI.escapeHtml(I18n.t('modal.future.biomed'))}</h3><p>${ToastUI.escapeHtml(future.medical_innovations || noInfo)}</p></div>
            <div class="emerging-card"><h3>${ToastUI.escapeHtml(I18n.t('modal.future.space'))}</h3><p>${ToastUI.escapeHtml(future.space_exploration_uses || noInfo)}</p></div>
          </div>
        </div>

        <div class="sustainability-section">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.future.sustainability'))}</h2>
          <div class="sustainability-grid">
            <div class="sustainability-card"><h3>${ToastUI.escapeHtml(I18n.t('modal.future.envChallenges'))}</h3><p>${ToastUI.escapeHtml(future.sustainability_challenges || noInfo)}</p></div>
            <div class="sustainability-card"><h3>${ToastUI.escapeHtml(I18n.t('modal.future.circularEconomy'))}</h3><p>${ToastUI.escapeHtml(future.circular_economy_potential || noInfo)}</p></div>
            <div class="sustainability-card"><h3>${ToastUI.escapeHtml(I18n.t('modal.future.substitutes'))}</h3><p>${ToastUI.escapeHtml(future.substitution_research || noInfo)}</p></div>
          </div>
        </div>

        <div class="forecast-section">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.future.forecastTitle'))}</h2>
          <div class="forecast-content">
            <div class="forecast-item"><span class="forecast-label">${ToastUI.escapeHtml(I18n.t('modal.future.futureDemand'))}</span><span class="forecast-value forecast-${future.future_demand_forecast}">${ToastUI.escapeHtml(ChemUtils.translateEnum(future.future_demand_forecast))}</span></div>
            <div class="forecast-item"><span class="forecast-label">${ToastUI.escapeHtml(I18n.t('modal.future.scarcityRisk'))}</span><span class="forecast-value risk-${future.scarcity_risk}">${ToastUI.escapeHtml(ChemUtils.translateEnum(future.scarcity_risk))}</span></div>
          </div>
        </div>

        ${recentDiscoveries.length > 0 ? `
          <div class="discoveries-section">
            <h2>${ToastUI.escapeHtml(I18n.t('modal.future.recentAdvances'))}</h2>
            <div class="discoveries-timeline">
              ${recentDiscoveries.map(d => `
                <div class="discovery-item">
                  <div class="discovery-year">${ToastUI.escapeHtml(String(d.year || I18n.t('modal.future.recentLabel')))}</div>
                  <div class="discovery-content"><h4>${ToastUI.escapeHtml(d.discovery || '')}</h4><p>${ToastUI.escapeHtml(d.impact || '')}</p></div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  /**
   * Builds an equirectangular SVG world map (1000x500) with interactive country markers
   */
  function buildWorldMapSVG(geoData) {
    // Simplified continental vector paths in equirectangular projection x=(lon+180)*2.778, y=(90-lat)*2.778
    const landPaths = [
      // North & Central America
      'M45,65 L140,42 L265,45 L335,75 L318,108 L280,122 L255,152 L222,175 L235,205 L268,225 L252,232 L212,202 L182,175 L155,148 L120,125 L82,102 L48,92 Z',
      // Greenland
      'M342,24 L425,22 L440,56 L395,86 L352,72 Z',
      // South America
      'M268,228 L315,222 L368,255 L396,288 L382,340 L345,388 L312,438 L295,436 L286,375 L278,312 L264,262 Z',
      // Europe
      'M472,115 L495,78 L552,65 L615,72 L608,118 L575,134 L540,136 L516,142 L485,144 L474,128 Z',
      // Africa
      'M468,158 L538,154 L592,168 L618,205 L638,224 L615,282 L584,344 L554,348 L532,306 L522,258 L482,242 L456,204 Z',
      // Madagascar
      'M622,286 L638,284 L636,322 L620,320 Z',
      // Mainland Asia
      'M598,68 L745,52 L895,58 L955,82 L912,118 L875,138 L852,172 L818,205 L784,218 L758,195 L728,228 L698,196 L655,192 L625,172 L592,155 L588,125 Z',
      // Japan
      'M872,126 L892,122 L898,152 L878,162 Z',
      // Indonesia / Philippines
      'M800,242 L858,244 L868,266 L802,262 Z M832,202 L848,202 L850,226 L834,226 Z',
      // Australia + New Zealand
      'M812,292 L886,282 L918,318 L904,362 L852,356 L810,336 Z M942,356 L962,344 L966,376 L944,386 Z'
    ];

    const markersHtml = geoData.map((geo, idx) => {
      const coords = COUNTRY_COORDS[geo.country_name];
      if (!coords) return '';
      const x = ((coords[0] + 180) * (1000 / 360)).toFixed(1);
      const y = ((90 - coords[1]) * (500 / 180)).toFixed(1);
      const pct = Math.max(8, Number(geo.production_percentage) || 20);
      const r = Math.min(13, 5 + pct * 0.12).toFixed(1);
      const pulseR = (Number(r) + 7).toFixed(1);

      return `
        <g class="geo-marker-group" data-geo-idx="${idx}">
          <circle class="geo-marker-pulse" cx="${x}" cy="${y}" r="${pulseR}"></circle>
          <circle class="geo-marker-dot" cx="${x}" cy="${y}" r="${r}"></circle>
          <text class="geo-marker-label" x="${Number(x) + 12}" y="${Number(y) + 4}">${ToastUI.escapeHtml(geo.country_name)} (${geo.production_percentage || '--'}%)</text>
        </g>
      `;
    }).join('');

    return `
      <div class="geo-svg-wrapper">
        <svg class="geo-svg-map" viewBox="0 0 1000 500" role="img" aria-label="${ToastUI.escapeHtml(I18n.t('modal.geo.mapAria'))}">
          <line class="geo-map-grid" x1="0" y1="250" x2="1000" y2="250"/>
          <line class="geo-map-grid" x1="500" y1="0" x2="500" y2="500"/>
          <line class="geo-map-grid" x1="0" y1="125" x2="1000" y2="125"/>
          <line class="geo-map-grid" x1="0" y1="375" x2="1000" y2="375"/>
          ${landPaths.map(d => `<path class="geo-map-land" d="${d}"/>`).join('')}
          ${markersHtml}
        </svg>
        <div id="geo-map-tooltip" class="tooltip" style="display:none;"></div>
      </div>
    `;
  }

  function formatReserveMass(tonnes) {
    return ChemUtils.formatMassProduction(tonnes).replace(/\/(año|year|yr)\b/i, '').trim();
  }

  function renderGeography(element) {
    const container = document.getElementById('tab-geography');
    const geoData = I18n.getLocalizedList('geopolitica', AppStore.getAllRelated('geopolitica', element.element_id));
    const economy = I18n.getLocalizedRecord('economia', AppStore.getRelated('economia', element.element_id));
    const producers = safeParseJSON(economy?.main_producers);
    const na = I18n.t('modal.common.na');

    container.innerHTML = `
      <div class="geography-layout">
        <div class="geo-map-card">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.geo.mapTitle'))}</h2>
          ${buildWorldMapSVG(geoData)}
        </div>

        ${producers.length > 0 ? `
          <div class="top-producers-section">
            <h2>${ToastUI.escapeHtml(I18n.t('modal.geo.topProducers'))}</h2>
            <div class="producers-ranking">
              ${producers.map((country, idx) => `
                <div class="producer-rank-card">
                  <div class="rank-number">#${idx + 1}</div>
                  <div class="country-flag">${ChemUtils.getCountryFlag(country)}</div>
                  <div class="country-name">${ToastUI.escapeHtml(country)}</div>
                  <div class="rank-bar"><div class="rank-fill" style="width:${Math.max(20, 100 - idx * 18)}%"></div></div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${geoData.length > 0 ? `
          <div class="geo-details-section">
            <h2>${ToastUI.escapeHtml(I18n.t('modal.geo.countryProfiles'))}</h2>
            <div class="geo-cards-grid">
              ${geoData.map(geo => `
                <div class="geo-card">
                  <div class="geo-header"><h3>${ChemUtils.getCountryFlag(geo.country_name)} ${ToastUI.escapeHtml(geo.country_name)}</h3></div>
                  <div class="geo-stats">
                    <div class="geo-stat"><span class="geo-label">${ToastUI.escapeHtml(I18n.t('modal.geo.reserves'))}</span><span class="geo-value">${Number(geo.reserves_tonnes) > 0 ? ToastUI.escapeHtml(formatReserveMass(geo.reserves_tonnes)) : ToastUI.escapeHtml(I18n.t('modal.geo.noNaturalReserves'))}</span></div>
                    <div class="geo-stat"><span class="geo-label">${ToastUI.escapeHtml(I18n.t('modal.geo.globalShare'))}</span><span class="geo-value">${geo.production_percentage ?? geo.reserves_percentage ?? na}%</span></div>
                    <div class="geo-stat"><span class="geo-label">${ToastUI.escapeHtml(I18n.t('modal.geo.annualProd'))}</span><span class="geo-value">${ToastUI.escapeHtml(ChemUtils.formatMassProduction(geo.annual_production))}</span></div>
                    <div class="geo-stat"><span class="geo-label">${ToastUI.escapeHtml(I18n.t('modal.geo.difficulty'))}</span><span class="geo-value difficulty-${geo.extraction_difficulty}">${ToastUI.escapeHtml(ChemUtils.translateEnum(geo.extraction_difficulty))}</span></div>
                    <div class="geo-stat"><span class="geo-label">${ToastUI.escapeHtml(I18n.t('modal.geo.envImpact'))}</span><span class="geo-value">${geo.environmental_impact || 0} / 10</span></div>
                    <div class="geo-stat"><span class="geo-label">${ToastUI.escapeHtml(I18n.t('modal.geo.stability'))}</span><span class="geo-value stability-${geo.political_stability}">${ToastUI.escapeHtml(ChemUtils.translateEnum(geo.political_stability))}</span></div>
                  </div>
                  <div style="font-size:0.82rem;color:var(--text-secondary);"><strong>${ToastUI.escapeHtml(I18n.t('modal.geo.depositSource'))}</strong> ${ToastUI.escapeHtml(geo.deposit_type || na)}</div>
                  <div style="font-size:0.82rem;color:var(--text-secondary);margin-top:4px;"><strong>${ToastUI.escapeHtml(I18n.t('modal.geo.method'))}</strong> ${ToastUI.escapeHtml(geo.mining_method || na)}</div>
                  ${geo.major_companies ? `<div class="geo-companies"><strong>${ToastUI.escapeHtml(I18n.t('modal.geo.companies'))}</strong> ${ToastUI.escapeHtml(geo.major_companies)}</div>` : ''}
                  ${geo.geopolitical_notes ? `<div class="geo-notes">${ToastUI.escapeHtml(geo.geopolitical_notes)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${economy ? `
          <div class="geo-additional-info">
            <h2>${ToastUI.escapeHtml(I18n.t('modal.geo.strategicContext'))}</h2>
            <div class="context-grid">
              <div class="context-card"><h3>${ToastUI.escapeHtml(I18n.t('modal.geo.supplyRisk'))}</h3><p class="risk-${economy.supply_risk}">${ToastUI.escapeHtml(ChemUtils.translateEnum(economy.supply_risk))}</p></div>
              <div class="context-card"><h3>${ToastUI.escapeHtml(I18n.t('modal.geo.substitutability'))}</h3><p>${ToastUI.escapeHtml(ChemUtils.translateEnum(economy.substitutability))}</p></div>
              <div class="context-card"><h3>${ToastUI.escapeHtml(I18n.t('modal.geo.strategicImportance'))}</h3><p>${economy.strategic_importance || 0} / 10</p></div>
            </div>
          </div>
        ` : ''}
      </div>
    `;

    // Interactive tooltip over SVG map markers
    const mapTip = document.getElementById('geo-map-tooltip');
    container.querySelectorAll('.geo-marker-group').forEach(grp => {
      const g = geoData[Number(grp.dataset.geoIdx)];
      if (!g || !mapTip) return;
      grp.addEventListener('mouseenter', (e) => {
        const resText = Number(g.reserves_tonnes) > 0 ? formatReserveMass(g.reserves_tonnes) : na;
        mapTip.innerHTML = `
          <strong>${ChemUtils.getCountryFlag(g.country_name)} ${ToastUI.escapeHtml(g.country_name)}</strong>
          <div>${ToastUI.escapeHtml(I18n.t('modal.geo.tipProduction', { prod: ChemUtils.formatMassProduction(g.annual_production), pct: g.production_percentage ?? '--' }))}</div>
          <div>${ToastUI.escapeHtml(I18n.t('modal.geo.tipReserves', { res: resText }))}</div>
          <div>${ToastUI.escapeHtml(I18n.t('modal.geo.tipStability', { stab: ChemUtils.translateEnum(g.political_stability) }))}</div>
        `;
        mapTip.style.display = 'block';
        mapTip.style.left = Math.min(window.innerWidth - 260, e.clientX + 14) + 'px';
        mapTip.style.top = Math.max(10, e.clientY - 70) + 'px';
      });
      grp.addEventListener('mouseleave', () => { mapTip.style.display = 'none'; });
    });
  }

  function renderProperties(element) {
    const container = document.getElementById('tab-properties');
    const chemData = I18n.getLocalizedRecord('quimica_avanzada', AppStore.getRelated('quimica_avanzada', element.element_id)) || {};
    const valenciaData = I18n.getLocalizedRecord('valencia_enlaces', AppStore.getRelated('valencia_enlaces', element.element_id)) || {};
    const isotopes = safeParseJSON(chemData.isotopes_data);
    const ionizationEnergies = safeParseJSON(chemData.ionization_energies);
    const maxIon = ionizationEnergies.length > 0 ? Math.max(...ionizationEnergies) : 1;
    const na = I18n.t('modal.common.na');
    const yesTxt = I18n.t('modal.common.yes');
    const noTxt = I18n.t('modal.common.no');
    const locale = getLocaleString();

    container.innerHTML = `
      <div class="properties-layout">
        <div class="properties-section">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.props.atomicTitle'))}</h2>
          <table class="properties-table"><tbody>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.atomicNumber'))}</td><td class="prop-value">${element.element_id}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.atomicMass'))}</td><td class="prop-value">${parseFloat(element.atomic_mass).toFixed(4)} u</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.electronConfig'))}</td><td class="prop-value">${ChemUtils.formatElectronConfig(element.electron_config)}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.electronsPerShell'))}</td><td class="prop-value">${ChemUtils.parseElectronShells(element).join(', ')}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.valenceElectrons'))}</td><td class="prop-value">${chemData.valence_electrons ?? na}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.atomicRadius'))}</td><td class="prop-value">${element.atomic_radius ? element.atomic_radius + ' pm' : na}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.covalentRadius'))}</td><td class="prop-value">${element.covalent_radius ? element.covalent_radius + ' pm' : na}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.vdwRadius'))}</td><td class="prop-value">${element.van_der_waals_radius ? element.van_der_waals_radius + ' pm' : na}</td></tr>
          </tbody></table>
        </div>

        <div class="properties-section">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.props.chemicalTitle'))}</h2>
          <table class="properties-table"><tbody>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.electronegativity'))}</td><td class="prop-value">${element.electronegativity || na}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.oxidationStates'))}</td><td class="prop-value">${ToastUI.escapeHtml(chemData.oxidation_states || na)}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.mostStableOx'))}</td><td class="prop-value">${ToastUI.escapeHtml(String(chemData.most_stable_oxidation ?? na))}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.preferredBond'))}</td><td class="prop-value">${ToastUI.escapeHtml(chemData.preferred_bond_type || na)}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.electronAffinity'))}</td><td class="prop-value">${chemData.electron_affinity !== undefined && chemData.electron_affinity !== '' ? chemData.electron_affinity + ' kJ/mol' : na}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.firstIonization'))}</td><td class="prop-value">${element.first_ionization ? element.first_ionization + ' kJ/mol' : na}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.coordNumbers'))}</td><td class="prop-value">${ToastUI.escapeHtml(String(chemData.coordination_numbers ?? na))}</td></tr>
          </tbody></table>
        </div>

        <div class="properties-section">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.props.physicalTitle'))}</h2>
          <table class="properties-table"><tbody>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.stateStp'))}</td><td class="prop-value">${ToastUI.escapeHtml(ChemUtils.translateState(element.state_at_stp))}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.density'))}</td><td class="prop-value">${element.density ? element.density + ' g/cm³' : na}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.meltingPoint'))}</td><td class="prop-value">${element.melting_point ? `${element.melting_point} K (${(element.melting_point - 273.15).toFixed(2)} °C)` : na}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.boilingPoint'))}</td><td class="prop-value">${element.boiling_point ? `${element.boiling_point} K (${(element.boiling_point - 273.15).toFixed(2)} °C)` : na}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.crystalStructure'))}</td><td class="prop-value">${ToastUI.escapeHtml(element.crystal_structure || na)}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.thermalCond'))}</td><td class="prop-value">${element.thermal_conductivity ? element.thermal_conductivity + ' W/m·K' : na}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.electricalCond'))}</td><td class="prop-value">${element.electrical_conductivity ? element.electrical_conductivity + ' MS/m' : na}</td></tr>
          </tbody></table>
        </div>

        <div class="properties-section">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.props.valenceTitle'))}</h2>
          <table class="properties-table"><tbody>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.maxBonds'))}</td><td class="prop-value">${valenciaData.max_bonds ?? na}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.typicalBonds'))}</td><td class="prop-value">${valenciaData.typical_bonds ?? na}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.doubleBond'))}</td><td class="prop-value">${ChemUtils.parseBoolean(valenciaData.can_form_double_bond) ? yesTxt : noTxt}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.tripleBond'))}</td><td class="prop-value">${ChemUtils.parseBoolean(valenciaData.can_form_triple_bond) ? yesTxt : noTxt}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.aromaticChar'))}</td><td class="prop-value">${ChemUtils.parseBoolean(valenciaData.can_be_aromatic) ? yesTxt : noTxt}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.lonePairs'))}</td><td class="prop-value">${valenciaData.lone_pairs ?? 0}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.hybridization'))}</td><td class="prop-value">${ToastUI.escapeHtml(valenciaData.hybridization_states || na)}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.bondAngles'))}</td><td class="prop-value">${valenciaData.bond_angles ? ToastUI.escapeHtml(valenciaData.bond_angles + '°') : na}</td></tr>
            <tr><td class="prop-label">${ToastUI.escapeHtml(I18n.t('modal.props.molGeometry'))}</td><td class="prop-value">${ToastUI.escapeHtml(valenciaData.molecular_geometry || na)}</td></tr>
          </tbody></table>
        </div>

        ${isotopes.length > 0 ? `
          <div class="isotopes-section">
            <h2>${ToastUI.escapeHtml(I18n.t('modal.props.isotopesTitle'))}</h2>
            <div class="isotopes-note">
              <span><strong>${ToastUI.escapeHtml(I18n.t('modal.props.refIsotope'))}</strong> ${ToastUI.escapeHtml(chemData.most_stable_isotope || na)}</span>
              <span><strong>${ToastUI.escapeHtml(I18n.t('modal.props.radioactive'))}</strong> ${ChemUtils.parseBoolean(chemData.radioactive) ? yesTxt : noTxt}</span>
              <span><strong>${ToastUI.escapeHtml(I18n.t('modal.props.halfLife'))}</strong> ${ToastUI.escapeHtml(chemData.half_life || I18n.t('modal.props.stable'))}</span>
              ${chemData.decay_mode && chemData.decay_mode !== '-' ? `<span><strong>${ToastUI.escapeHtml(I18n.t('modal.props.decay'))}</strong> ${ToastUI.escapeHtml(chemData.decay_mode)}</span>` : ''}
            </div>
            <table class="isotopes-table">
              <thead><tr><th>${ToastUI.escapeHtml(I18n.t('modal.props.massNum'))}</th><th>${ToastUI.escapeHtml(I18n.t('modal.props.natAbundance'))}</th><th>${ToastUI.escapeHtml(I18n.t('modal.props.halfLifeCol'))}</th><th>${ToastUI.escapeHtml(I18n.t('modal.props.decayCol'))}</th></tr></thead>
              <tbody>
                ${isotopes.map(iso => `
                  <tr>
                    <td class="mono"><strong>${iso.mass_number}${element.symbol}</strong></td>
                    <td>
                      <div class="abundance-bar-wrap">
                        <span class="mono" style="min-width:58px;">${iso.abundance ?? 0}%</span>
                        <div class="abundance-bar"><div class="abundance-fill" style="width:${Math.min(100, Number(iso.abundance) || 0)}%"></div></div>
                      </div>
                    </td>
                    <td>${ToastUI.escapeHtml(iso.half_life || na)}</td>
                    <td class="mono">${ToastUI.escapeHtml(iso.decay_mode || '-')}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}

        ${ionizationEnergies.length > 0 ? `
          <div class="ionization-section">
            <h2>${ToastUI.escapeHtml(I18n.t('modal.props.ionizationTitle'))}</h2>
            <div class="ionization-chart">
              ${ionizationEnergies.map((energy, idx) => {
                const ev = (Number(energy) * 0.010364).toFixed(2);
                const pct = ((Number(energy) / maxIon) * 100).toFixed(1);
                return `
                  <div class="ionization-bar">
                    <span class="ionization-label">${formatIonizationOrdinal(idx + 1)}</span>
                    <div class="ionization-bar-bg"><div class="ionization-bar-fill" style="width:${pct}%"></div></div>
                    <span class="ionization-value">${Number(energy).toLocaleString(locale)} kJ/mol (${ev} eV)</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderCompounds(element) {
    const container = document.getElementById('tab-compounds');
    const database = AppStore.getState().database || {};
    const allCompounds = I18n.getLocalizedList('biblioteca_molecular', database.biblioteca_molecular || []);
    const targetZ = Number(element.element_id);
    const primaryName = I18n.getElementName(element);
    const na = I18n.t('modal.common.na');

    const compounds = allCompounds.filter(compound => {
      if (compound.elements_composition) {
        const ids = String(compound.elements_composition).split(',').map(x => parseInt(x.trim(), 10));
        if (ids.includes(targetZ)) return true;
      }
      if (compound.formula) {
        const syms = ChemUtils.parseFormulaElements(compound.formula);
        if (syms.includes(element.symbol)) return true;
      }
      return false;
    });

    container.innerHTML = `
      <div class="compounds-layout">
        <div class="compounds-header">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.compounds.title', { name: primaryName, symbol: element.symbol }))}</h2>
          <p class="compounds-count">${I18n.t('modal.compounds.count', { count: compounds.length })}</p>
        </div>

        ${compounds.length > 0 ? `
          <div class="compounds-grid">
            ${compounds.map(compound => {
              const isAromatic = ChemUtils.parseBoolean(compound.has_aromatic_ring);
              const cname = compound.compound_name || I18n.t('modal.compounds.fallbackName');
              return `
                <div class="compound-card">
                  <div>
                    <div class="compound-header">
                      <h3>${ToastUI.escapeHtml(cname)}</h3>
                      <span class="compound-difficulty difficulty-${compound.difficulty_level}">${ToastUI.escapeHtml(ChemUtils.translateEnum(compound.difficulty_level))}</span>
                    </div>
                    <div class="compound-formula">${ChemUtils.formatFormula(compound.formula)}</div>
                    ${compound.iupac_name ? `<div class="compound-iupac">IUPAC: ${ToastUI.escapeHtml(compound.iupac_name)}</div>` : ''}
                    <div class="compound-info" style="margin-top:10px;">
                      <div class="compound-stat"><span>⚖️ ${compound.molecular_weight ? parseFloat(compound.molecular_weight).toFixed(2) + ' g/mol' : na}</span></div>
                      <div class="compound-stat"><span>🏷️ ${ToastUI.escapeHtml(ChemUtils.translateEnum(compound.structure_type))}</span></div>
                      ${isAromatic ? `<div class="compound-stat"><span>${ToastUI.escapeHtml(I18n.t('modal.compounds.aromatic'))}</span></div>` : ''}
                    </div>
                    ${compound.main_uses ? `<div class="compound-uses" style="margin-top:8px;"><strong>${ToastUI.escapeHtml(I18n.t('modal.compounds.uses'))}</strong> ${ToastUI.escapeHtml(compound.main_uses)}</div>` : ''}
                    ${compound.educational_notes ? `<div class="compound-notes" style="margin-top:8px;"><strong>${ToastUI.escapeHtml(I18n.t('modal.compounds.note'))}</strong> ${ToastUI.escapeHtml(compound.educational_notes)}</div>` : ''}
                    ${compound.smiles ? `<div class="compound-smiles" style="margin-top:8px;"><strong>SMILES:</strong> <code>${ToastUI.escapeHtml(compound.smiles)}</code></div>` : ''}
                  </div>
                  <div class="compound-actions" style="margin-top:8px;">
                    <button class="btn-view-3d" type="button" data-smiles="${ToastUI.escapeHtml(compound.smiles || '')}" data-name="${ToastUI.escapeHtml(cname)}">
                      ${ToastUI.escapeHtml(I18n.t('modal.compounds.open3d'))}
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        ` : `
          <div class="no-compounds">
            <p>${ToastUI.escapeHtml(I18n.t('modal.compounds.empty', { name: primaryName }))}</p>
            <p style="margin-top:6px;font-size:0.86rem;">${ToastUI.escapeHtml(I18n.t('modal.compounds.emptyHint'))}</p>
          </div>
        `}

        <div class="compounds-footer">
          ${I18n.t('modal.compounds.footer')}
        </div>
      </div>
    `;

    container.querySelectorAll('.btn-view-3d').forEach(btn => {
      btn.addEventListener('click', () => {
        const smiles = btn.dataset.smiles;
        const name = btn.dataset.name;
        close();
        if (typeof switchView === 'function') switchView('laboratory-view');
        if (typeof LaboratoryUI !== 'undefined' && LaboratoryUI.openMoleculeInLab) {
          LaboratoryUI.openMoleculeInLab(smiles, name);
        }
      });
    });
  }

  function renderSafety(element) {
    const container = document.getElementById('tab-safety');
    const safety = I18n.getLocalizedRecord('toxicidad', AppStore.getRelated('toxicidad', element.element_id));

    if (!safety) {
      container.innerHTML = `<div class="no-data"><h2>${ToastUI.escapeHtml(I18n.t('modal.safety.noData'))}</h2></div>`;
      return;
    }

    const exposureLimits = safeParseJSON(safety.exposure_limits, {});
    const isTera = ChemUtils.parseBoolean(safety.teratogenic);
    const isMuta = ChemUtils.parseBoolean(safety.mutagenic);
    const carcStr = String(safety.carcinogenic || I18n.t('modal.common.no'));
    const carcLower = carcStr.toLowerCase().trim();
    const isCarc = carcLower !== 'no' && carcLower !== 'false' && carcLower !== 'none';
    const notSpec = I18n.t('modal.common.notSpecified');
    const na = I18n.t('modal.common.na');
    const yesTxt = I18n.t('modal.common.yes');
    const noTxt = I18n.t('modal.common.no');

    const routeIcons = { inhalation: '👃', ingestion: '🍴', skin: '🖐️', eye: '👁️', wound: '🩹' };
    const routeNames = {
      inhalation: I18n.t('modal.safety.routeInhalation'),
      ingestion: I18n.t('modal.safety.routeIngestion'),
      skin: I18n.t('modal.safety.routeSkin'),
      eye: I18n.t('modal.safety.routeEye'),
      wound: I18n.t('modal.safety.routeWound')
    };

    container.innerHTML = `
      <div class="safety-layout">
        <div class="danger-level-section">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.safety.dangerTitle'))}</h2>
          <div class="danger-indicator danger-${safety.toxicity_level}">
            <div class="danger-icon">${safety.toxicity_level === 'non_toxic' ? '🛡️' : '☠️'}</div>
            <div class="danger-text">
              <h3>${ToastUI.escapeHtml(getToxicityLabel(safety.toxicity_level))}</h3>
              <p>${I18n.t('modal.safety.classification', { val: ToastUI.escapeHtml(ChemUtils.translateEnum(safety.toxicity_level)) })}</p>
            </div>
          </div>
        </div>

        <div class="exposure-routes-section">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.safety.routesTitle'))}</h2>
          <div class="routes-grid">
            ${safety.exposure_routes ? safety.exposure_routes.split(',').map(r => {
              const k = r.trim().toLowerCase();
              return `<div class="route-card"><div class="route-icon">${routeIcons[k] || '⚠️'}</div><div class="route-name">${ToastUI.escapeHtml(routeNames[k] || r.trim())}</div></div>`;
            }).join('') : `<p>${ToastUI.escapeHtml(notSpec)}</p>`}
          </div>
        </div>

        <div class="health-effects-section">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.safety.healthEffects'))}</h2>
          <div class="effects-grid">
            <div class="effect-card acute"><h3>${ToastUI.escapeHtml(I18n.t('modal.safety.acuteEffects'))}</h3><p>${ToastUI.escapeHtml(safety.acute_effects || notSpec)}</p></div>
            <div class="effect-card chronic"><h3>${ToastUI.escapeHtml(I18n.t('modal.safety.chronicEffects'))}</h3><p>${ToastUI.escapeHtml(safety.chronic_effects || notSpec)}</p></div>
          </div>
          ${safety.target_organs ? `<div class="target-organs"><strong>${ToastUI.escapeHtml(I18n.t('modal.safety.targetOrgans'))}</strong> ${ToastUI.escapeHtml(safety.target_organs)}</div>` : ''}
        </div>

        <div class="hazard-classifications">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.safety.toxClassTitle'))}</h2>
          <div class="classifications-grid">
            <div class="classification-item"><span class="classification-label">${ToastUI.escapeHtml(I18n.t('modal.safety.carcinogenic'))}</span><span class="classification-value ${isCarc ? 'hazard-yes' : 'hazard-no'}">${ToastUI.escapeHtml(carcStr)}</span></div>
            <div class="classification-item"><span class="classification-label">${ToastUI.escapeHtml(I18n.t('modal.safety.teratogenic'))}</span><span class="classification-value ${isTera ? 'hazard-yes' : 'hazard-no'}">${isTera ? yesTxt : noTxt}</span></div>
            <div class="classification-item"><span class="classification-label">${ToastUI.escapeHtml(I18n.t('modal.safety.mutagenic'))}</span><span class="classification-value ${isMuta ? 'hazard-yes' : 'hazard-no'}">${isMuta ? yesTxt : noTxt}</span></div>
            ${Number(safety.ld50_oral) > 0 ? `<div class="classification-item"><span class="classification-label">${ToastUI.escapeHtml(I18n.t('modal.safety.ld50Oral'))}</span><span class="classification-value mono">${safety.ld50_oral} mg/kg</span></div>` : ''}
          </div>
        </div>

        ${Object.keys(exposureLimits).length > 0 ? `
          <div class="exposure-limits-section">
            <h2>${ToastUI.escapeHtml(I18n.t('modal.safety.exposureLimitsTitle'))}</h2>
            <table class="limits-table">
              <thead><tr><th>${ToastUI.escapeHtml(I18n.t('modal.safety.agency'))}</th><th>${ToastUI.escapeHtml(I18n.t('modal.safety.limitVal'))}</th></tr></thead>
              <tbody>
                ${Object.entries(exposureLimits).map(([org, limit]) => `<tr><td>${ToastUI.escapeHtml(org.replace(/_/g, ' '))}</td><td><code>${ToastUI.escapeHtml(limit)}</code></td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}

        <div class="safety-precautions-section"><h2>${ToastUI.escapeHtml(I18n.t('modal.safety.precautionsTitle'))}</h2><p class="precautions-content">${ToastUI.escapeHtml(safety.safety_precautions || notSpec)}</p></div>

        ${safety.protective_equipment ? `
          <div class="ppe-section">
            <h2>${ToastUI.escapeHtml(I18n.t('modal.safety.ppeTitle'))}</h2>
            <div class="ppe-items">
              ${safety.protective_equipment.split(',').map(item => `<div class="ppe-item"><span class="ppe-icon">✓</span><span>${ToastUI.escapeHtml(item.trim())}</span></div>`).join('')}
            </div>
          </div>
        ` : ''}

        <div class="first-aid-section"><h2>${ToastUI.escapeHtml(I18n.t('modal.safety.firstAidTitle'))}</h2><p class="first-aid-content">${ToastUI.escapeHtml(safety.first_aid || notSpec)}</p></div>
        <div class="storage-section"><h2>${ToastUI.escapeHtml(I18n.t('modal.safety.storageTitle'))}</h2><p style="color:var(--text-secondary);margin-bottom:8px;"><strong>${ToastUI.escapeHtml(I18n.t('modal.safety.storageLabel'))}</strong> ${ToastUI.escapeHtml(safety.storage_requirements || na)}</p><p style="color:var(--text-secondary);"><strong>${ToastUI.escapeHtml(I18n.t('modal.safety.disposalLabel'))}</strong> ${ToastUI.escapeHtml(safety.disposal_method || na)}</p></div>

        <div class="reactivity-section">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.safety.reactivityTitle'))}</h2>
          <div class="reactivity-grid">
            <div class="reactivity-item"><h3>${ToastUI.escapeHtml(I18n.t('modal.safety.fireHazard'))}</h3><p>${ToastUI.escapeHtml(safety.fire_hazard || na)}</p></div>
            <div class="reactivity-item"><h3>${ToastUI.escapeHtml(I18n.t('modal.safety.reactivityHazard'))}</h3><p>${ToastUI.escapeHtml(safety.reactivity_hazards || na)}</p></div>
            ${safety.incompatible_materials ? `<div class="reactivity-item"><h3>${ToastUI.escapeHtml(I18n.t('modal.safety.incompatible'))}</h3><p>${ToastUI.escapeHtml(safety.incompatible_materials)}</p></div>` : ''}
          </div>
        </div>
      </div>
    `;
  }

  function getToxicityLabel(level) {
    const map = {
      non_toxic: 'modal.safety.toxNonToxic',
      low: 'modal.safety.toxLow',
      moderate: 'modal.safety.toxModerate',
      high: 'modal.safety.toxHigh',
      extreme: 'modal.safety.toxExtreme'
    };
    return I18n.t(map[level] || 'modal.safety.toxUnspecified');
  }

  async function render3DAtom(element) {
    const container = document.getElementById('tab-atom-3d');
    const z = Number(element.element_id) || 1;
    const mass = parseFloat(element.atomic_mass) || z * 2;
    const neutrons = Math.max(0, Math.round(mass - z));
    const shells = ChemUtils.parseElectronShells(element);

    container.innerHTML = `
      <div class="atom-3d-layout">
        <div class="atom-controls-panel">
          <h2>${ToastUI.escapeHtml(I18n.t('modal.atom3d.controlsTitle'))}</h2>
          <div class="control-group">
            <h3>${ToastUI.escapeHtml(I18n.t('modal.atom3d.animation'))}</h3>
            <button id="btn-toggle-animation" class="control-btn active" type="button">${ToastUI.escapeHtml(I18n.t('modal.atom3d.pauseOrbits'))}</button>
            <button id="btn-toggle-rotation" class="control-btn active" type="button">${ToastUI.escapeHtml(I18n.t('modal.atom3d.autoRotate'))}</button>
          </div>
          <div class="control-group">
            <h3>${ToastUI.escapeHtml(I18n.t('modal.atom3d.visibleLayers'))}</h3>
            <label class="control-checkbox"><input type="checkbox" id="chk-show-nucleus" checked><span>${ToastUI.escapeHtml(I18n.t('modal.atom3d.showNucleus'))}</span></label>
            <label class="control-checkbox"><input type="checkbox" id="chk-show-orbits" checked><span>${ToastUI.escapeHtml(I18n.t('modal.atom3d.showOrbits'))}</span></label>
            <label class="control-checkbox"><input type="checkbox" id="chk-show-electrons" checked><span>${ToastUI.escapeHtml(I18n.t('modal.atom3d.showElectrons'))}</span></label>
            <label class="control-checkbox"><input type="checkbox" id="chk-show-labels" checked><span>${ToastUI.escapeHtml(I18n.t('modal.atom3d.shellLabels'))}</span></label>
          </div>
          <div class="control-group">
            <h3>${ToastUI.escapeHtml(I18n.t('modal.atom3d.cameraView'))}</h3>
            <button id="btn-explode-view" class="control-btn" type="button">${ToastUI.escapeHtml(I18n.t('modal.atom3d.explodeView'))}</button>
            <button id="btn-reset-camera" class="control-btn" type="button">${ToastUI.escapeHtml(I18n.t('modal.atom3d.resetCamera'))}</button>
          </div>
          <div class="control-group">
            <h3>${ToastUI.escapeHtml(I18n.t('modal.atom3d.orbitalSpeed'))}</h3>
            <input type="range" id="slider-speed" min="0.1" max="5.0" step="0.1" value="1.0">
            <span id="speed-value">1.0x</span>
          </div>
          <div class="atom-info-panel">
            <h3>${ToastUI.escapeHtml(I18n.t('modal.atom3d.subatomicComp'))}</h3>
            <div class="info-item"><span class="info-label">${ToastUI.escapeHtml(I18n.t('modal.atom3d.protons'))}</span><span class="info-value">${z}</span></div>
            <div class="info-item"><span class="info-label">${ToastUI.escapeHtml(I18n.t('modal.atom3d.neutrons'))}</span><span class="info-value">${neutrons}</span></div>
            <div class="info-item"><span class="info-label">${ToastUI.escapeHtml(I18n.t('modal.atom3d.electrons'))}</span><span class="info-value">${z}</span></div>
            <div class="info-item"><span class="info-label">${ToastUI.escapeHtml(I18n.t('modal.atom3d.shells'))}</span><span class="info-value">${shells.join(', ')}</span></div>
          </div>
        </div>
        <div id="atom-3d-viewer" class="atom-3d-viewer">
          <div class="viewer-loading"><div class="loading-spinner"></div><p style="color:var(--text-secondary);font-size:0.85rem;">${ToastUI.escapeHtml(I18n.t('modal.atom3d.loadingWebgl'))}</p></div>
        </div>
      </div>
    `;

    try {
      await LibraryLoader.loadThreeJS();
      requestAnimationFrame(() => {
        const viewerContainer = document.getElementById('atom-3d-viewer');
        if (viewerContainer) initializeAtom3D(element, viewerContainer, shells, z, neutrons);
      });
    } catch (err) {
      const vc = document.getElementById('atom-3d-viewer');
      if (vc) vc.innerHTML = `<div class="no-data"><p>${ToastUI.escapeHtml(I18n.t('modal.atom3d.loadError', { msg: err.message }))}</p></div>`;
    }
  }

  function initializeAtom3D(element, container, shells, protons, neutrons) {
    if (!container || typeof THREE === 'undefined') return;
    if (typeof container.cleanup === 'function') container.cleanup();
    container.innerHTML = '';

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;

    let scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060a14);

    const camera = new THREE.PerspectiveCamera(65, width / height, 0.1, 1000);
    const maxRadius = 2.5 + shells.length * 1.9;
    camera.position.set(0, maxRadius * 0.45, Math.max(14, maxRadius * 1.45));

    let renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const l1 = new THREE.PointLight(0x38bdf8, 1.2, 120); l1.position.set(14, 14, 14); scene.add(l1);
    const l2 = new THREE.PointLight(0xfb7185, 0.7, 120); l2.position.set(-12, -10, 12); scene.add(l2);

    const nucleusGroup = new THREE.Group();
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.75, 24, 24),
      new THREE.MeshPhongMaterial({ color: 0xf43f5e, emissive: 0x991b1b, emissiveIntensity: 0.45, shininess: 80 })
    );
    nucleusGroup.add(core);

    const particleCount = Math.min(protons + neutrons, 44);
    const pGeo = new THREE.SphereGeometry(0.11, 10, 10);
    const pMat = new THREE.MeshPhongMaterial({ color: 0xfb7185, emissive: 0xbe123c, emissiveIntensity: 0.35 });
    const nMat = new THREE.MeshPhongMaterial({ color: 0x94a3b8, emissive: 0x334155, emissiveIntensity: 0.2 });

    for (let i = 0; i < particleCount; i++) {
      const mesh = new THREE.Mesh(pGeo, i % 2 === 0 ? pMat : nMat);
      const phi = Math.acos(-1 + (2 * i) / particleCount);
      const theta = Math.sqrt(particleCount * Math.PI) * phi;
      const r = 0.62;
      mesh.position.set(r * Math.cos(theta) * Math.sin(phi), r * Math.sin(theta) * Math.sin(phi), r * Math.cos(phi));
      nucleusGroup.add(mesh);
    }
    scene.add(nucleusGroup);

    const shellNames = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];
    const electronGroups = [];
    const orbitRings = [];
    const labels = [];

    shells.forEach((electronCount, sIdx) => {
      const r = 2.4 + sIdx * 1.9;
      const tiltX = Math.PI / 2 + ((sIdx % 3) - 1) * 0.25;
      const tiltY = ((sIdx % 2) === 0 ? 1 : -1) * 0.22;

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.032, 12, 96),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.42 })
      );
      ring.rotation.x = tiltX;
      ring.rotation.y = tiltY;
      orbitRings.push(ring);
      scene.add(ring);

      const eGroup = new THREE.Group();
      eGroup.rotation.x = tiltX - Math.PI / 2;
      eGroup.rotation.y = tiltY;

      const eGeo = new THREE.SphereGeometry(0.15, 14, 14);
      const eMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      for (let i = 0; i < electronCount; i++) {
        const ang = (i / electronCount) * Math.PI * 2;
        const eMesh = new THREE.Mesh(eGeo, eMat);
        eMesh.position.set(Math.cos(ang) * r, 0, Math.sin(ang) * r);
        eMesh.userData = { angle: ang, radius: r, speed: 0.022 / (sIdx + 1) };
        eGroup.add(eMesh);
      }
      electronGroups.push(eGroup);
      scene.add(eGroup);

      // Shell sprite label
      const cvs = document.createElement('canvas');
      cvs.width = 220; cvs.height = 100;
      const ctx = cvs.getContext('2d');
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 38px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(shellNames[sIdx] || `n=${sIdx + 1}`, 110, 42);
      ctx.fillStyle = '#f1f5f9';
      ctx.font = '24px monospace';
      ctx.fillText(`${electronCount} e⁻`, 110, 76);
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cvs), transparent: true }));
      sprite.position.set(r + 0.9, 0.4, 0);
      sprite.scale.set(2.1, 1.0, 1);
      labels.push(sprite);
      scene.add(sprite);
    });

    const animState = {
      isPaused: false, autoRotate: true, isExploded: false, electronSpeed: 1.0,
      showNucleus: true, showOrbits: true, showElectrons: true
    };

    let controls = null;
    if (typeof THREE.OrbitControls !== 'undefined') {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 1.6;
    }

    let animId = null;
    function animate() {
      animId = requestAnimationFrame(animate);
      if (!animState.isPaused) {
        if (animState.showNucleus) {
          nucleusGroup.rotation.y += 0.006 * animState.electronSpeed;
          nucleusGroup.rotation.x += 0.003 * animState.electronSpeed;
        }
        electronGroups.forEach(group => {
          group.children.forEach(child => {
            if (child.userData.angle !== undefined) {
              child.userData.angle += child.userData.speed * animState.electronSpeed;
              const rad = animState.isExploded ? child.userData.radius * 1.38 : child.userData.radius;
              child.position.set(Math.cos(child.userData.angle) * rad, 0, Math.sin(child.userData.angle) * rad);
            }
          });
        });
      }
      if (controls) controls.update();
      else if (animState.autoRotate && !animState.isPaused) scene.rotation.y += 0.004;
      renderer.render(scene, camera);
    }
    animate();

    document.getElementById('btn-toggle-animation')?.addEventListener('click', function() {
      animState.isPaused = !animState.isPaused;
      this.textContent = animState.isPaused ? I18n.t('modal.atom3d.resumeOrbits') : I18n.t('modal.atom3d.pauseOrbits');
      this.classList.toggle('active', !animState.isPaused);
    });

    document.getElementById('btn-toggle-rotation')?.addEventListener('click', function() {
      animState.autoRotate = !animState.autoRotate;
      if (controls) controls.autoRotate = animState.autoRotate;
      this.classList.toggle('active', animState.autoRotate);
    });

    document.getElementById('btn-explode-view')?.addEventListener('click', function() {
      animState.isExploded = !animState.isExploded;
      this.classList.toggle('active', animState.isExploded);
      this.textContent = animState.isExploded ? I18n.t('modal.atom3d.normalView') : I18n.t('modal.atom3d.explodeView');
      nucleusGroup.position.y = animState.isExploded ? -2.2 : 0;
    });

    document.getElementById('btn-reset-camera')?.addEventListener('click', () => {
      camera.position.set(0, maxRadius * 0.45, Math.max(14, maxRadius * 1.45));
      camera.lookAt(0, 0, 0);
      if (controls) controls.reset();
    });

    document.getElementById('slider-speed')?.addEventListener('input', (e) => {
      animState.electronSpeed = parseFloat(e.target.value);
      const sv = document.getElementById('speed-value');
      if (sv) sv.textContent = animState.electronSpeed.toFixed(1) + 'x';
    });

    document.getElementById('chk-show-nucleus')?.addEventListener('change', (e) => {
      animState.showNucleus = e.target.checked;
      nucleusGroup.visible = e.target.checked;
    });
    document.getElementById('chk-show-orbits')?.addEventListener('change', (e) => {
      orbitRings.forEach(o => { o.visible = e.target.checked; });
    });
    document.getElementById('chk-show-electrons')?.addEventListener('change', (e) => {
      electronGroups.forEach(g => { g.visible = e.target.checked; });
    });
    document.getElementById('chk-show-labels')?.addEventListener('change', (e) => {
      labels.forEach(l => { l.visible = e.target.checked; });
    });

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    };

    window.addEventListener('resize', onResize);
    let resizeObs = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObs = new ResizeObserver(onResize);
      resizeObs.observe(container);
    }

    container.cleanup = () => {
      window.removeEventListener('resize', onResize);
      if (resizeObs) resizeObs.disconnect();
      if (animId) cancelAnimationFrame(animId);
      if (controls) controls.dispose();
      if (renderer) {
        renderer.dispose();
        renderer = null;
      }
      if (scene) {
        scene.clear();
        scene = null;
      }
      container.cleanup = null;
    };
  }

  function renderElectronShells(shells) {
    if (!shells || shells.length === 0) return `<p>${ToastUI.escapeHtml(I18n.t('modal.common.notAvailable'))}</p>`;
    const names = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];
    return `<div class="shells-container">` + shells.map((e, i) => `
      <div class="shell-item">
        <div class="shell-circle" style="width:${42 + i * 16}px;height:${42 + i * 16}px;"><span class="shell-name">${names[i] || 'n' + (i + 1)}</span></div>
        <div class="shell-info"><span>${ToastUI.escapeHtml(I18n.t('modal.dashboard.shellLabel', { name: names[i] || (i + 1) }))}</span><span class="shell-electrons">${e} e⁻</span></div>
      </div>
    `).join('') + `</div>`;
  }

  return { open, close, rerenderIfOpen };
})();


/**
 * ==========================================================================
 * CHEMICAL VALIDATOR (Supports 118 elements from AppStore and ionic compounds)
 * ==========================================================================
 */
const ChemicalValidator = (function() {
  const VALENCE_TABLE = {
    H: [1], D: [1], T: [1], C: [4], N: [3, 5], O: [2], F: [1],
    P: [3, 5], S: [2, 4, 6], Cl: [1, 3, 5, 7], Br: [1, 3, 5, 7], I: [1, 3, 5, 7],
    B: [3], Si: [4], Se: [2, 4, 6], As: [3, 5],
    Li: [1], Na: [1], K: [1], Rb: [1], Cs: [1],
    Mg: [2], Ca: [2], Ba: [2], Al: [3], Fe: [2, 3], Cu: [1, 2], Zn: [2]
  };

  const FALLBACK_MASSES = {
    H: 1.008, D: 2.014, T: 3.016, He: 4.0026, Li: 6.94, Be: 9.012, B: 10.81, C: 12.011,
    N: 14.007, O: 15.999, F: 18.998, Ne: 20.18, Na: 22.99, Mg: 24.305, Al: 26.982, Si: 28.085,
    P: 30.974, S: 32.06, Cl: 35.45, Ar: 39.948, K: 39.098, Ca: 40.078, Fe: 55.845, Cu: 63.546,
    Zn: 65.38, As: 74.922, Se: 78.96, Br: 79.904, Ag: 107.87, I: 126.90, Ba: 137.33, Au: 196.97, Hg: 200.59, Pb: 207.2
  };

  const BOND_ORDERS = { '-': 1, '=': 2, '#': 3, ':': 1.5, '': 1 };

  function getAtomicMass(symbol) {
    const db = AppStore.getDatabase();
    if (db && db.elementos) {
      const found = db.elementos.find(e => e.symbol === symbol);
      if (found && found.atomic_mass) return parseFloat(found.atomic_mass);
    }
    return FALLBACK_MASSES[symbol] || 0;
  }

  function parseSMILES(smiles) {
    if (!smiles || typeof smiles !== 'string') {
      return { valid: false, error: I18n.t('validator.emptyOrInvalid') };
    }

    const cleaned = smiles.trim();
    const atoms = [];
    const bonds = [];
    const rings = {};
    const branches = [];
    let currentAtomIndex = -1;
    let pendingBondChar = '';
    let componentCount = 1;
    let i = 0;

    while (i < cleaned.length) {
      const ch = cleaned[i];
      if (ch === '@' || ch === '/' || ch === '\\') { i++; continue; }

      // Separator for ionic fragments or mixtures (e.g., [Na+].[Cl-])
      if (ch === '.') {
        currentAtomIndex = -1;
        pendingBondChar = '';
        componentCount++;
        i++;
        continue;
      }

      if (ch === '(') { branches.push(currentAtomIndex); i++; continue; }
      if (ch === ')') { currentAtomIndex = branches.pop(); i++; continue; }

      if (ch >= '0' && ch <= '9') {
        const ringNum = ch;
        if (rings[ringNum] !== undefined) {
          const fromIdx = rings[ringNum].atomIndex;
          const bondOrder = rings[ringNum].bondChar ? (BOND_ORDERS[rings[ringNum].bondChar] || 1) : null;
          let finalOrder = bondOrder || ((atoms[fromIdx]?.aromatic && atoms[currentAtomIndex]?.aromatic) ? 1.5 : 1);
          bonds.push({ from: fromIdx, to: currentAtomIndex, order: finalOrder, isRing: true });
          delete rings[ringNum];
        } else {
          rings[ringNum] = { atomIndex: currentAtomIndex, bondChar: pendingBondChar };
          pendingBondChar = '';
        }
        i++; continue;
      }

      if (ch === '%') {
        const ringNum = cleaned.substr(i + 1, 2);
        if (rings[ringNum] !== undefined) {
          const fromIdx = rings[ringNum].atomIndex;
          const finalOrder = (atoms[fromIdx]?.aromatic && atoms[currentAtomIndex]?.aromatic) ? 1.5 : 1;
          bonds.push({ from: fromIdx, to: currentAtomIndex, order: finalOrder, isRing: true });
          delete rings[ringNum];
        } else {
          rings[ringNum] = { atomIndex: currentAtomIndex, bondChar: pendingBondChar };
          pendingBondChar = '';
        }
        i += 3; continue;
      }

      if (ch === '-' || ch === '=' || ch === '#' || ch === ':') {
        pendingBondChar = ch;
        i++; continue;
      }

      if (ch === '[') {
        const endBracket = cleaned.indexOf(']', i);
        if (endBracket === -1) return { valid: false, error: I18n.t('validator.unclosedBracket') };
        const atomInfo = parseBracketedAtom(cleaned.substring(i + 1, endBracket));
        const prevIndex = currentAtomIndex;
        currentAtomIndex = atoms.length;
        atoms.push(atomInfo);
        if (prevIndex >= 0) {
          let order = pendingBondChar ? (BOND_ORDERS[pendingBondChar] || 1) : ((atoms[prevIndex].aromatic && atomInfo.aromatic) ? 1.5 : 1);
          bonds.push({ from: prevIndex, to: currentAtomIndex, order });
        }
        pendingBondChar = '';
        i = endBracket + 1;
        continue;
      }

      if (ch >= 'A' && ch <= 'Z') {
        let symbol = ch;
        if (i + 1 < cleaned.length) {
          const next = cleaned[i + 1];
          if (next >= 'a' && next <= 'z' && next !== 'c' && next !== 'n' && next !== 'o' && next !== 's' && next !== 'p') {
            symbol += next;
            i++;
          }
        }
        const prevIndex = currentAtomIndex;
        currentAtomIndex = atoms.length;
        atoms.push({ symbol, charge: 0, hCount: null, aromatic: false });
        if (prevIndex >= 0) {
          bonds.push({ from: prevIndex, to: currentAtomIndex, order: pendingBondChar ? (BOND_ORDERS[pendingBondChar] || 1) : 1 });
        }
        pendingBondChar = '';
        i++; continue;
      }

      if (ch >= 'a' && ch <= 'z') {
        const symbol = ch.toUpperCase();
        const prevIndex = currentAtomIndex;
        currentAtomIndex = atoms.length;
        atoms.push({ symbol, charge: 0, hCount: null, aromatic: true });
        if (prevIndex >= 0) {
          let order = pendingBondChar ? (BOND_ORDERS[pendingBondChar] || 1) : (atoms[prevIndex].aromatic ? 1.5 : 1);
          bonds.push({ from: prevIndex, to: currentAtomIndex, order });
        }
        pendingBondChar = '';
        i++; continue;
      }

      i++;
    }

    atoms.forEach((atom, idx) => {
      if (!atom.aromatic) return;
      const hasExoDouble = bonds.some(b => (b.from === idx || b.to === idx) && b.order === 2);
      if (hasExoDouble) {
        bonds.forEach(b => { if ((b.from === idx || b.to === idx) && b.order === 1.5) b.order = 1.0; });
      }
      if (atom.symbol === 'N') {
        const conn = bonds.filter(b => b.from === idx || b.to === idx);
        if (conn.length >= 3) conn.forEach(b => { if (b.order === 1.5) b.order = 1.0; });
      }
    });

    calculateImplicitHydrogens(atoms, bonds);

    return {
      valid: atoms.length > 0,
      atoms,
      bonds,
      componentCount,
      ringCount: Math.max(0, bonds.length - atoms.length + componentCount)
    };
  }

  function parseBracketedAtom(content) {
    let symbol = '', charge = 0, hCount = 0, aromatic = false, i = 0;
    while (i < content.length && content[i] >= '0' && content[i] <= '9') i++;
    if (i < content.length) {
      if (content[i] >= 'a' && content[i] <= 'z') {
        aromatic = true; symbol = content[i].toUpperCase(); i++;
      } else if (content[i] >= 'A' && content[i] <= 'Z') {
        symbol = content[i]; i++;
        if (i < content.length && content[i] >= 'a' && content[i] <= 'z') { symbol += content[i]; i++; }
      }
    }
    while (i < content.length) {
      const c = content[i];
      if (c === 'H') {
        i++;
        if (i < content.length && content[i] >= '0' && content[i] <= '9') { hCount = parseInt(content[i], 10); i++; }
        else hCount = 1;
      } else if (c === '+' || c === '-') {
        const sign = c === '+' ? 1 : -1;
        i++;
        if (i < content.length && content[i] >= '0' && content[i] <= '9') { charge = sign * parseInt(content[i], 10); i++; }
        else {
          let cnt = 1;
          while (i < content.length && content[i] === c) { cnt++; i++; }
          charge = sign * cnt;
        }
      } else { i++; }
    }
    return { symbol, charge, hCount, aromatic };
  }

  function calculateImplicitHydrogens(atoms, bonds) {
    atoms.forEach((atom, idx) => {
      if (atom.hCount !== null) return;
      const valences = VALENCE_TABLE[atom.symbol];
      if (!valences) { atom.hCount = 0; return; }
      let bondSum = 0;
      bonds.forEach(b => { if (b.from === idx || b.to === idx) bondSum += b.order; });
      const target = valences.find(v => v >= bondSum) || valences[valences.length - 1];
      atom.hCount = Math.max(0, target - bondSum - Math.abs(atom.charge));
    });
  }

  function validateValences(structure) {
    const warnings = [], errors = [];
    structure.atoms.forEach((atom, idx) => {
      const valences = VALENCE_TABLE[atom.symbol];
      if (!valences) return;
      // Ions with explicit charge in brackets (e.g. [Na+], [Cl-], [Ca+2], [O-]) are valid by design
      if (atom.charge !== 0) return;

      let bondSum = (atom.hCount || 0);
      structure.bonds.forEach(b => { if (b.from === idx || b.to === idx) bondSum += b.order; });
      if (atom.symbol === 'C' && atom.aromatic && bondSum >= 4.4 && (atom.hCount || 0) === 0) bondSum = 4.0;
      if (atom.symbol === 'N' && atom.aromatic && bondSum >= 3.8 && (atom.hCount || 0) === 1) bondSum = 3.0;

      const isValid = valences.some(v => Math.abs(v - bondSum) < 0.5);
      if (!isValid) {
        const maxVal = Math.max(...valences);
        if (bondSum > maxVal) {
          errors.push(I18n.t('validator.valenceExceeded', {
            symbol: atom.symbol,
            pos: idx + 1,
            valence: bondSum.toFixed(1),
            max: maxVal
          }));
        } else {
          warnings.push(I18n.t('validator.unusualValence', {
            symbol: atom.symbol,
            pos: idx + 1,
            valence: bondSum.toFixed(1)
          }));
        }
      }
    });
    return { errors, warnings };
  }

  function calculateFormula(structure) {
    const counts = {};
    structure.atoms.forEach(atom => {
      counts[atom.symbol] = (counts[atom.symbol] || 0) + 1;
      if (atom.hCount) counts['H'] = (counts['H'] || 0) + atom.hCount;
    });
    let formula = '';
    if (counts['C']) { formula += 'C' + (counts['C'] > 1 ? counts['C'] : ''); delete counts['C']; }
    if (counts['H']) { formula += 'H' + (counts['H'] > 1 ? counts['H'] : ''); delete counts['H']; }
    Object.keys(counts).sort().forEach(sym => { formula += sym + (counts[sym] > 1 ? counts[sym] : ''); });
    return formula;
  }

  function calculateMolecularWeight(structure) {
    let mw = 0;
    structure.atoms.forEach(atom => {
      mw += getAtomicMass(atom.symbol);
      if (atom.hCount) mw += getAtomicMass('H') * atom.hCount;
    });
    return mw;
  }

  function validate(smiles) {
    const parsed = parseSMILES(smiles);
    if (!parsed.valid) {
      const fallbackErr = parsed.error || I18n.t('validator.invalidSmiles');
      return { valid: false, error: fallbackErr, errors: [fallbackErr], properties: null };
    }

    const valenceCheck = validateValences(parsed);
    const formula = calculateFormula(parsed);
    const molecularWeight = calculateMolecularWeight(parsed);
    let totalAtoms = parsed.atoms.length;
    parsed.atoms.forEach(a => { totalAtoms += (a.hCount || 0); });

    return {
      valid: valenceCheck.errors.length === 0,
      errors: valenceCheck.errors,
      warnings: valenceCheck.warnings,
      properties: {
        formula,
        molecularWeight,
        numAtoms: totalAtoms,
        numHeavyAtoms: parsed.atoms.length,
        numBonds: parsed.bonds.length,
        ringCount: parsed.ringCount
      },
      structure: parsed
    };
  }

  return { validate, parseSMILES, calculateFormula, calculateMolecularWeight, getAtomicMass };
})();

/* === src/js/05_lab.js === */
/**
 * ==========================================================================
 * ELEMENTAL CORE v2.0 — 3D Molecular Lab (JSME + 3Dmol + Library)
 * ==========================================================================
 */
if (typeof I18n !== 'undefined' && I18n.registerTranslations) {
  I18n.registerTranslations(
    {
      'lab.defaultMoleculeName': 'Caffeine',
      'lab.initStart': 'Initializing 3D Molecular Lab...',
      'lab.webglReady': 'WebGL 3Dmol.js engine ready',
      'lab.mol3dWarning': '3Dmol.js could not be preloaded',
      'lab.initError': 'Error initializing laboratory: {msg}',
      'lab.jsmeLoadingTitle': 'Loading 2D JSME molecular editor...',
      'lab.jsmeLoadingSubtitle': 'The 3D viewer is already active on the right.',
      'lab.jsmeOfflineTitle': '⚠️ 2D JSME Editor in offline mode',
      'lab.jsmeOfflineDesc': 'Use the <strong>direct SMILES</strong> field above or load molecules from the Library to view them in 3D.',
      'lab.jsmeUnavailableLog': '2D JSME editor unavailable; use direct SMILES or Library.',
      'lab.jsmeLoadedLog': '2D JSME molecular editor loaded',
      'lab.jsmeInitFailLog': 'JSME editor could not be instantiated; use direct SMILES or Library.',
      'lab.drawOrEnterSmiles': 'Draw a structure or enter a SMILES string to analyze.',
      'lab.analyzingStructure': 'Analyzing structure: {smiles}',
      'lab.invalidStructure': 'Invalid structure',
      'lab.validStructure': 'Valid · {formula} ({mw} g/mol)',
      'lab.sourceCache': '3D Memory Cache',
      'lab.sourceLocalGen': 'Local 3D Generator',
      'lab.viewerUnavailable': '3D viewer is not available in this browser.',
      'lab.generating3D': 'Generating 3D geometry...',
      'lab.no3DConformation': 'Could not obtain a 3D conformation for this SMILES.',
      'lab.rendered3D': '3D model rendered ({source})',
      'lab.render3DError': 'Error rendering 3D model: {msg}',
      'lab.atomsAndRings': '{atoms} atoms · {rings} rings',
      'lab.workspaceCleared': 'Workspace cleared.',
      'lab.loadingMolecule': 'Loading molecule: {name}',
      'lab.noStructureTitle': 'No structure',
      'lab.noStructureMsg': 'Analyze or draw a molecule before saving it.',
      'lab.defaultSaveNameFormula': 'Molecule {formula}',
      'lab.defaultSaveName': 'My Molecule',
      'lab.saveModalTitle': '💾 Save to My Molecules',
      'lab.saveDescLocal': 'Will be stored locally in browser localStorage',
      'lab.saveNameLabel': 'Descriptive name',
      'lab.cancel': 'Cancel',
      'lab.save': 'Save',
      'lab.savedLogLocal': 'Molecule "{name}" saved to localStorage.',
      'lab.savedToastTitleLocal': 'Saved locally',
      'lab.savedToastMsg': '"{name}" added to My Molecules.',
      'lab.saveErrorLog': 'Error saving: {msg}',
      'lab.saveErrorTitle': 'Save error',
      'lab.smilesStructureName': 'SMILES Structure',

      'lab.libEmptyTitle': 'Empty library',
      'lab.libEmptyMsg': 'No loaded molecules were found.',
      'lab.libCatAll': 'All',
      'lab.libCatInorganic': 'Inorganics & Salts',
      'lab.libCatPharma': 'Pharmaceuticals',
      'lab.libCatBio': 'Biomolecules',
      'lab.libCatNeuro': 'Neurotransmitters',
      'lab.libCatNucleo': 'DNA/RNA Bases',
      'lab.libCatAlkaloid': 'Alkaloids & Aromas',
      'lab.libCatAromatic': 'Aromatics',
      'lab.libTitle': '🧬 Molecular Library',
      'lab.libSubtitleLocal': 'Explore {count} curated compounds and your molecules saved in localStorage',
      'lab.libNewMoleculeBtn': '➕ New Molecule',
      'lab.libTabCatalog': '📚 Main Catalog ({count})',
      'lab.libTabUser': '⭐ My Saved',
      'lab.libSearchPlaceholder': '🔍 Search by name, formula, or category...',
      'lab.libFooterHint': '⚡ Click any card to load it into the 3D laboratory',
      'lab.libCountSaved': 'Showing {count} saved molecules',
      'lab.libNoSaved': 'No molecules saved yet in My Molecules. Use the "💾 Save" button in the lab.',
      'lab.libUnnamed': 'Unnamed',
      'lab.libUserBadge': 'User',
      'lab.libLoadAction': 'Load ➔',
      'lab.libCountCatalog': 'Showing {filtered} of {total} molecules',
      'lab.libNoMatches': 'No matches for "{query}".',
      'lab.libFallbackCompound': 'Compound',
      'lab.libFallbackOrganic': 'Organic',
      'lab.libLoadingSaved': 'Loading your saved molecules...',

      'lab.addTitle': '🧪 Register New Molecule',
      'lab.addSubtitleLocal': 'Import from PubChem or enter a SMILES string to save it permanently in localStorage',
      'lab.addPubchemLabel': '🔍 Quick import from PubChem (Optional)',
      'lab.addPubchemPlaceholder': 'English or common name (e.g., Penicillin, Caffeine, Morphine, Resveratrol...)',
      'lab.addSearchBtn': 'Search',
      'lab.addDrawnQuestion': 'Did you draw the structure in the 2D editor?',
      'lab.addImportFromEditor': '🎨 Import from 2D editor',
      'lab.addNameLabel': 'Compound Name *',
      'lab.addNamePlaceholder': 'e.g., Salicylic Acid',
      'lab.addCategoryLabel': 'Category',
      'lab.addCatAnalgesic': 'Pharmaceuticals & Analgesics',
      'lab.addCatCarbohydrate': 'Biomolecules & Metabolism',
      'lab.addCatNeurotransmitter': 'Neurotransmitters & Hormones',
      'lab.addCatInorganic': 'Inorganics & Salts',
      'lab.addCatAromatic': 'Aromatic Compounds',
      'lab.addCatAlkaloid': 'Alkaloids & Aromas',
      'lab.addCatCustom': 'Custom',
      'lab.addSmilesLabel': 'SMILES Code *',
      'lab.addSmilesWaiting': 'Waiting for SMILES',
      'lab.addSmilesValid': '✓ Valid',
      'lab.addSmilesInvalid': '✗ Valence error',
      'lab.addFormula': 'Formula',
      'lab.addMolarMass': 'Molar Mass',
      'lab.addHeavyAtoms': 'Heavy Atoms',
      'lab.addRings': 'Rings',
      'lab.addIupac': 'IUPAC Name',
      'lab.addOptional': 'Optional',
      'lab.addLevel': 'Level',
      'lab.addDiffBeginner': 'Beginner',
      'lab.addDiffIntermediate': 'Intermediate',
      'lab.addDiffAdvanced': 'Advanced',
      'lab.addUsesLabel': 'Main Uses',
      'lab.addUsesPlaceholder': 'e.g., Analgesic, organic synthesis...',
      'lab.addNotesLabel': 'Educational Notes',
      'lab.addNotesPlaceholder': 'Chemical or structural observations...',
      'lab.addSubmitBtn': '💾 Save to Library',
      'lab.addPubchemQuerying': 'Querying PubChem for "{query}"...',
      'lab.addPubchemNotFoundErr': 'Compound not found in PubChem',
      'lab.addPubchemEmptyErr': 'Empty response from PubChem',
      'lab.addPubchemImported': '✓ Imported: {title} ({formula})',
      'lab.addPubchemNotFoundStatus': 'Not found: {msg}',
      'lab.addEmptyEditorTitle': 'Empty editor',
      'lab.addEmptyEditorMsg': 'Draw a structure in the 2D editor first.',
      'lab.addRequiredErr': 'Name and SMILES are required.',
      'lab.addSavingBtn': '⏳ Saving...',
      'lab.addRegisteredTitle': 'Molecule registered',
      'lab.addRegisteredMsg': '"{name}" was permanently added to the library.',
      'lab.addSaveError': 'Error saving molecule',

      'lab.exportDownloaded': 'File "{filename}" downloaded.',
      'lab.exportNoMolTitle': 'No molecule',
      'lab.exportNoMolMsg': 'Analyze a structure first.',
      'lab.exportSmilesCopied': 'SMILES copied',
      'lab.exportMolError': 'Could not export MOL file.',
      'lab.exportSdfError': 'Could not export SDF file.',
      'lab.exportViewerNotReady': 'Viewer not ready',
      'lab.exportLoadFirst': 'Load a 3D structure first.',
      'lab.exportPngDone': 'PNG image exported.',
      'lab.exportPngError': 'PNG Error',
      'common.error': 'Error'
    },
    {
      'lab.defaultMoleculeName': 'Cafeína',
      'lab.initStart': 'Inicializando Laboratorio Molecular 3D...',
      'lab.webglReady': 'Motor WebGL 3Dmol.js listo',
      'lab.mol3dWarning': '3Dmol.js no pudo precargarse',
      'lab.initError': 'Error al inicializar laboratorio: {msg}',
      'lab.jsmeLoadingTitle': 'Cargando editor molecular 2D JSME...',
      'lab.jsmeLoadingSubtitle': 'El visor 3D ya está activo a la derecha.',
      'lab.jsmeOfflineTitle': '⚠️ Editor 2D JSME en modo sin conexión',
      'lab.jsmeOfflineDesc': 'Usa el campo de <strong>SMILES directo</strong> superior o carga moléculas desde la Biblioteca para visualizarlas en 3D.',
      'lab.jsmeUnavailableLog': 'Editor 2D JSME no disponible; usa SMILES directo o Biblioteca.',
      'lab.jsmeLoadedLog': 'Editor molecular 2D JSME cargado',
      'lab.jsmeInitFailLog': 'Editor JSME no pudo instanciarse; usa SMILES directo o Biblioteca.',
      'lab.drawOrEnterSmiles': 'Dibuja una estructura o ingresa un SMILES para analizar.',
      'lab.analyzingStructure': 'Analizando estructura: {smiles}',
      'lab.invalidStructure': 'Estructura inválida',
      'lab.validStructure': 'Válida · {formula} ({mw} g/mol)',
      'lab.sourceCache': 'Caché de Memoria 3D',
      'lab.sourceLocalGen': 'Generador 3D Local',
      'lab.viewerUnavailable': 'Visualizador 3D no disponible en este navegador.',
      'lab.generating3D': 'Generando geometría 3D...',
      'lab.no3DConformation': 'No se pudo obtener conformación 3D para este SMILES.',
      'lab.rendered3D': 'Modelo 3D renderizado ({source})',
      'lab.render3DError': 'Error renderizando modelo 3D: {msg}',
      'lab.atomsAndRings': '{atoms} átomos · {rings} anillos',
      'lab.workspaceCleared': 'Área de trabajo limpiada.',
      'lab.loadingMolecule': 'Cargando molécula: {name}',
      'lab.noStructureTitle': 'Sin estructura',
      'lab.noStructureMsg': 'Analiza o dibuja una molécula antes de guardarla.',
      'lab.defaultSaveNameFormula': 'Molécula {formula}',
      'lab.defaultSaveName': 'Mi Molécula',
      'lab.saveModalTitle': '💾 Guardar en Mis Moléculas',
      'lab.saveDescLocal': 'Se almacenará localmente en localStorage del navegador',
      'lab.saveNameLabel': 'Nombre descriptivo',
      'lab.cancel': 'Cancelar',
      'lab.save': 'Guardar',
      'lab.savedLogLocal': 'Molécula "{name}" guardada en localStorage.',
      'lab.savedToastTitleLocal': 'Guardado localmente',
      'lab.savedToastMsg': '"{name}" añadida a Mis Moléculas.',
      'lab.saveErrorLog': 'Error al guardar: {msg}',
      'lab.saveErrorTitle': 'Error al guardar',
      'lab.smilesStructureName': 'Estructura SMILES',

      'lab.libEmptyTitle': 'Biblioteca vacía',
      'lab.libEmptyMsg': 'No se encontraron moléculas cargadas.',
      'lab.libCatAll': 'Todas',
      'lab.libCatInorganic': 'Inorgánicas y Sales',
      'lab.libCatPharma': 'Fármacos',
      'lab.libCatBio': 'Biomoléculas',
      'lab.libCatNeuro': 'Neurotransmisores',
      'lab.libCatNucleo': 'Bases ADN/ARN',
      'lab.libCatAlkaloid': 'Alcaloides y Aromas',
      'lab.libCatAromatic': 'Aromáticos',
      'lab.libTitle': '🧬 Biblioteca Molecular',
      'lab.libSubtitleLocal': 'Explora {count} compuestos curados y tus moléculas guardadas en localStorage',
      'lab.libNewMoleculeBtn': '➕ Nueva Molécula',
      'lab.libTabCatalog': '📚 Catálogo Principal ({count})',
      'lab.libTabUser': '⭐ Mis Guardadas',
      'lab.libSearchPlaceholder': '🔍 Buscar por nombre, fórmula o categoría...',
      'lab.libFooterHint': '⚡ Haz clic en cualquier tarjeta para cargarla en el laboratorio 3D',
      'lab.libCountSaved': 'Mostrando {count} moléculas guardadas',
      'lab.libNoSaved': 'Aún no hay moléculas guardadas en Mis Moléculas. Usa el botón "💾 Guardar" en el laboratorio.',
      'lab.libUnnamed': 'Sin nombre',
      'lab.libUserBadge': 'Usuario',
      'lab.libLoadAction': 'Cargar ➔',
      'lab.libCountCatalog': 'Mostrando {filtered} de {total} moléculas',
      'lab.libNoMatches': 'Sin coincidencias para "{query}".',
      'lab.libFallbackCompound': 'Compuesto',
      'lab.libFallbackOrganic': 'Orgánica',
      'lab.libLoadingSaved': 'Cargando tus moléculas guardadas...',

      'lab.addTitle': '🧪 Registrar Nueva Molécula',
      'lab.addSubtitleLocal': 'Importa desde PubChem o ingresa un SMILES para guardarlo permanentemente en localStorage',
      'lab.addPubchemLabel': '🔍 Importación rápida desde PubChem (Opcional)',
      'lab.addPubchemPlaceholder': 'Nombre en inglés o común (ej. Penicillin, Caffeine, Morphine, Resveratrol...)',
      'lab.addSearchBtn': 'Buscar',
      'lab.addDrawnQuestion': '¿Dibujaste la estructura en el editor 2D?',
      'lab.addImportFromEditor': '🎨 Importar del editor 2D',
      'lab.addNameLabel': 'Nombre del Compuesto *',
      'lab.addNamePlaceholder': 'ej. Ácido Salicílico',
      'lab.addCategoryLabel': 'Categoría',
      'lab.addCatAnalgesic': 'Fármacos y Analgésicos',
      'lab.addCatCarbohydrate': 'Biomoléculas y Metabolismo',
      'lab.addCatNeurotransmitter': 'Neurotransmisores y Hormonas',
      'lab.addCatInorganic': 'Inorgánicas y Sales',
      'lab.addCatAromatic': 'Compuestos Aromáticos',
      'lab.addCatAlkaloid': 'Alcaloides y Aromas',
      'lab.addCatCustom': 'Personalizado',
      'lab.addSmilesLabel': 'Código SMILES *',
      'lab.addSmilesWaiting': 'Esperando SMILES',
      'lab.addSmilesValid': '✓ Válida',
      'lab.addSmilesInvalid': '✗ Error en valencia',
      'lab.addFormula': 'Fórmula',
      'lab.addMolarMass': 'Peso Molar',
      'lab.addHeavyAtoms': 'Átomos Pesados',
      'lab.addRings': 'Anillos',
      'lab.addIupac': 'Nombre IUPAC',
      'lab.addOptional': 'Opcional',
      'lab.addLevel': 'Nivel',
      'lab.addDiffBeginner': 'Principiante',
      'lab.addDiffIntermediate': 'Intermedio',
      'lab.addDiffAdvanced': 'Avanzado',
      'lab.addUsesLabel': 'Usos Principales',
      'lab.addUsesPlaceholder': 'ej. Analgésico, síntesis orgánica...',
      'lab.addNotesLabel': 'Notas Educativas',
      'lab.addNotesPlaceholder': 'Observaciones químicas o estructurales...',
      'lab.addSubmitBtn': '💾 Guardar en Biblioteca',
      'lab.addPubchemQuerying': 'Consultando PubChem para "{query}"...',
      'lab.addPubchemNotFoundErr': 'Compuesto no encontrado en PubChem',
      'lab.addPubchemEmptyErr': 'Respuesta vacía de PubChem',
      'lab.addPubchemImported': '✓ Importado: {title} ({formula})',
      'lab.addPubchemNotFoundStatus': 'No encontrado: {msg}',
      'lab.addEmptyEditorTitle': 'Editor vacío',
      'lab.addEmptyEditorMsg': 'Dibuja primero una estructura en el editor 2D.',
      'lab.addRequiredErr': 'Nombre y SMILES son obligatorios.',
      'lab.addSavingBtn': '⏳ Guardando...',
      'lab.addRegisteredTitle': 'Molécula registrada',
      'lab.addRegisteredMsg': '"{name}" se añadió permanentemente a la biblioteca.',
      'lab.addSaveError': 'Error guardando molécula',

      'lab.exportDownloaded': 'Archivo "{filename}" descargado.',
      'lab.exportNoMolTitle': 'Sin molécula',
      'lab.exportNoMolMsg': 'Analiza una estructura primero.',
      'lab.exportSmilesCopied': 'SMILES copiado',
      'lab.exportMolError': 'No se pudo exportar archivo MOL.',
      'lab.exportSdfError': 'No se pudo exportar archivo SDF.',
      'lab.exportViewerNotReady': 'Visor no listo',
      'lab.exportLoadFirst': 'Carga una estructura 3D primero.',
      'lab.exportPngDone': 'Imagen PNG exportada.',
      'lab.exportPngError': 'Error PNG',
      'common.error': 'Error'
    }
  );
}

const LaboratoryUI = (function() {
  let jsmeApplet = null;
  let viewer3D = null;
  let currentMolecule = null;
  let lastMolBlock = null;
  let isInitialized = false;
  let initPromise = null;
  let listenersAttached = false;
  let isSpinning = false;
  let pendingMoleculeToLoad = null;
  let activeRenderRequestId = 0;
  let lastProgrammaticSmiles = '';
  let editorStatusState = null; // 'loading' | 'offline' | 'ready'
  const sdfMemoryCache = {};

  /**
   * Instant V2000 3D geometries for frequent molecules, inorganic salts, and presets.
   */
  const BUILTIN_3D_SDFS = {
    'O': [
      'Water (H2O)', '  ElementalCore3D', '',
      '  3  2  0  0  0  0  0  0  0  0999 V2000',
      '    0.0000    0.0000    0.1173 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.0000    0.7572   -0.4692 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.0000   -0.7572   -0.4692 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '  1  2  1  0  0  0  0',
      '  1  3  1  0  0  0  0',
      'M  END', '$$$$'
    ].join('\n'),
    'C': [
      'Methane (CH4)', '  ElementalCore3D', '',
      '  5  4  0  0  0  0  0  0  0  0999 V2000',
      '    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.6287    0.6287    0.6287 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -0.6287   -0.6287    0.6287 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -0.6287    0.6287   -0.6287 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.6287   -0.6287   -0.6287 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '  1  2  1  0  0  0  0',
      '  1  3  1  0  0  0  0',
      '  1  4  1  0  0  0  0',
      '  1  5  1  0  0  0  0',
      'M  END', '$$$$'
    ].join('\n'),
    'N': [
      'Ammonia (NH3)', '  ElementalCore3D', '',
      '  4  3  0  0  0  0  0  0  0  0999 V2000',
      '    0.0000    0.0000    0.1165 N   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.9377    0.0000   -0.2718 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -0.4689    0.8121   -0.2718 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -0.4689   -0.8121   -0.2718 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '  1  2  1  0  0  0  0',
      '  1  3  1  0  0  0  0',
      '  1  4  1  0  0  0  0',
      'M  END', '$$$$'
    ].join('\n'),
    'O=C=O': [
      'Carbon Dioxide (CO2)', '  ElementalCore3D', '',
      '  3  2  0  0  0  0  0  0  0  0999 V2000',
      '    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '    1.1620    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -1.1620    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '  1  2  2  0  0  0  0',
      '  1  3  2  0  0  0  0',
      'M  END', '$$$$'
    ].join('\n'),
    'S': [
      'Hydrogen Sulfide (H2S)', '  ElementalCore3D', '',
      '  3  2  0  0  0  0  0  0  0  0999 V2000',
      '    0.0000    0.0000    0.1030 S   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.0000    0.9616   -0.8240 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.0000   -0.9616   -0.8240 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '  1  2  1  0  0  0  0',
      '  1  3  1  0  0  0  0',
      'M  END', '$$$$'
    ].join('\n'),
    'OO': [
      'Hydrogen Peroxide (H2O2)', '  ElementalCore3D', '',
      '  4  3  0  0  0  0  0  0  0  0999 V2000',
      '   -0.7370    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.7370    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -0.9200    0.9250   -0.1500 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.9200   -0.3400    0.8620 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '  1  2  1  0  0  0  0',
      '  1  3  1  0  0  0  0',
      '  2  4  1  0  0  0  0',
      'M  END', '$$$$'
    ].join('\n'),
    'Cl': [
      'Hydrogen Chloride (HCl)', '  ElementalCore3D', '',
      '  2  1  0  0  0  0  0  0  0  0999 V2000',
      '    0.0000    0.0000    0.0000 Cl  0  0  0  0  0  0  0  0  0  0  0  0',
      '    1.2750    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '  1  2  1  0  0  0  0',
      'M  END', '$$$$'
    ].join('\n'),
    'F': [
      'Hydrogen Fluoride (HF)', '  ElementalCore3D', '',
      '  2  1  0  0  0  0  0  0  0  0999 V2000',
      '    0.0000    0.0000    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.9170    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '  1  2  1  0  0  0  0',
      'M  END', '$$$$'
    ].join('\n'),
    'C=O': [
      'Formaldehyde (CH2O)', '  ElementalCore3D', '',
      '  4  3  0  0  0  0  0  0  0  0999 V2000',
      '    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '    1.2080    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -0.5940    0.9460    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -0.5940   -0.9460    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '  1  2  2  0  0  0  0',
      '  1  3  1  0  0  0  0',
      '  1  4  1  0  0  0  0',
      'M  END', '$$$$'
    ].join('\n'),
    'O=S=O': [
      'Sulfur Dioxide (SO2)', '  ElementalCore3D', '',
      '  3  2  0  0  0  0  0  0  0  0999 V2000',
      '    0.0000    0.0000    0.3690 S   0  0  0  0  0  0  0  0  0  0  0  0',
      '    1.2360    0.0000   -0.3690 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -1.2360    0.0000   -0.3690 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '  1  2  2  0  0  0  0',
      '  1  3  2  0  0  0  0',
      'M  END', '$$$$'
    ].join('\n'),
    'O=[Si]=O': [
      'Silicon Dioxide (SiO2)', '  ElementalCore3D', '',
      '  3  2  0  0  0  0  0  0  0  0999 V2000',
      '    0.0000    0.0000    0.0000 Si  0  0  0  0  0  0  0  0  0  0  0  0',
      '    1.5100    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -1.5100    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '  1  2  2  0  0  0  0',
      '  1  3  2  0  0  0  0',
      'M  END', '$$$$'
    ].join('\n'),
    '[O-][O+]=O': [
      'Ozone (O3)', '  ElementalCore3D', '',
      '  3  2  0  0  0  0  0  0  0  0999 V2000',
      '    0.0000    0.0000    0.4400 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '    1.0840    0.0000   -0.2200 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -1.0840    0.0000   -0.2200 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '  1  2  2  0  0  0  0',
      '  1  3  1  0  0  0  0',
      'M  CHG  2   1   1   3  -1',
      'M  END', '$$$$'
    ].join('\n'),
    '[Na+].[Cl-]': [
      'Sodium Chloride (NaCl)', '  ElementalCore3D', '',
      '  2  0  0  0  0  0  0  0  0  0999 V2000',
      '   -1.1800    0.0000    0.0000 Na  0  3  0  0  0  0  0  0  0  0  0  0',
      '    1.1800    0.0000    0.0000 Cl  0  5  0  0  0  0  0  0  0  0  0  0',
      'M  CHG  2   1   1   2  -1',
      'M  END', '$$$$'
    ].join('\n'),
    '[Na+].[OH-]': [
      'Sodium Hydroxide (NaOH)', '  ElementalCore3D', '',
      '  3  1  0  0  0  0  0  0  0  0999 V2000',
      '   -1.4500    0.0000    0.0000 Na  0  3  0  0  0  0  0  0  0  0  0  0',
      '    0.9000    0.0000    0.0000 O   0  5  0  0  0  0  0  0  0  0  0  0',
      '    1.8600    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '  2  3  1  0  0  0  0',
      'M  CHG  2   1   1   2  -1',
      'M  END', '$$$$'
    ].join('\n'),
    '[Na+].OC(=O)[O-]': [
      'Sodium Bicarbonate (NaHCO3)', '  ElementalCore3D', '',
      '  6  4  0  0  0  0  0  0  0  0999 V2000',
      '   -1.9500   -0.0500    0.0000 Na  0  3  0  0  0  0  0  0  0  0  0  0',
      '    1.6900    1.1000    0.2500 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '    1.0500   -0.0400   -0.0500 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '    1.5200   -1.1200    0.3000 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.0000   -0.0100   -0.6700 O   0  5  0  0  0  0  0  0  0  0  0  0',
      '    2.5200    1.0200    0.7400 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '  2  3  1  0  0  0  0',
      '  3  4  2  0  0  0  0',
      '  3  5  1  0  0  0  0',
      '  2  6  1  0  0  0  0',
      'M  CHG  2   1   1   5  -1',
      'M  END', '$$$$'
    ].join('\n'),
    '[Ca+2].[O-]C(=O)[O-]': [
      'Calcium Carbonate (CaCO3)', '  ElementalCore3D', '',
      '  5  3  0  0  0  0  0  0  0  0999 V2000',
      '   -1.8500    0.0000    0.0000 Ca  0  2  0  0  0  0  0  0  0  0  0  0',
      '    0.3000    0.8700    0.4500 O   0  5  0  0  0  0  0  0  0  0  0  0',
      '    1.0500    0.0000    0.0200 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '    2.0800    0.3200   -0.5600 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.7700   -1.1800    0.1800 O   0  5  0  0  0  0  0  0  0  0  0  0',
      '  2  3  1  0  0  0  0',
      '  3  4  2  0  0  0  0',
      '  3  5  1  0  0  0  0',
      'M  CHG  3   1   2   2  -1   5  -1',
      'M  END', '$$$$'
    ].join('\n'),
    'FS(F)(F)(F)(F)F': [
      'Sulfur Hexafluoride (SF6)', '  ElementalCore3D', '',
      '  7  6  0  0  0  0  0  0  0  0999 V2000',
      '   -1.1384    0.0000    1.1384 F   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.0000    0.0000    0.0000 S   0  0  0  0  0  0  0  0  0  0  0  0',
      '    1.1384    0.0000   -1.1384 F   0  0  0  0  0  0  0  0  0  0  0  0',
      '    1.1384    0.0000    1.1384 F   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -1.1384    0.0000   -1.1384 F   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.0000   -1.6100    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.0000    1.6100    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0',
      '  1  2  1  0  0  0  0',
      '  2  3  1  0  0  0  0',
      '  2  4  1  0  0  0  0',
      '  2  5  1  0  0  0  0',
      '  2  6  1  0  0  0  0',
      '  2  7  1  0  0  0  0',
      'M  END', '$$$$'
    ].join('\n'),
    'OB(O)O': [
      'Boric Acid (H3BO3)', '  ElementalCore3D', '',
      '  7  6  0  0  0  0  0  0  0  0999 V2000',
      '    0.3142    1.3590   -0.0285 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -0.0180   -0.0214   -0.0067 B   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -1.3797   -0.4238    0.0109 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '    1.0114   -0.9995   -0.0027 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '    1.1540    1.5682    0.4029 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -2.0073    0.3119    0.0065 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '    1.9050   -0.6301   -0.0157 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '  1  2  1  0  0  0  0',
      '  2  3  1  0  0  0  0',
      '  2  4  1  0  0  0  0',
      '  1  5  1  0  0  0  0',
      '  3  6  1  0  0  0  0',
      '  4  7  1  0  0  0  0',
      'M  END', '$$$$'
    ].join('\n'),
    'CCO': [
      'Ethanol (C2H5OH)', '  ElementalCore3D', '',
      '  9  8  0     0  0  0  0  0  0999 V2000',
      '   -1.1712    0.2997    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -0.0463   -0.5665    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '    1.2175    0.2668    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -0.0958   -1.2120    0.8819 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -0.0952   -1.1938   -0.8946 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '    2.1050   -0.3720   -0.0177 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '    1.2426    0.9307   -0.8704 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '    1.2616    0.9052    0.8886 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -1.1291    0.8364    0.8099 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '  1  2  1  0  0  0  0',
      '  1  9  1  0  0  0  0',
      '  2  3  1  0  0  0  0',
      '  2  4  1  0  0  0  0',
      '  2  5  1  0  0  0  0',
      '  3  6  1  0  0  0  0',
      '  3  7  1  0  0  0  0',
      '  3  8  1  0  0  0  0',
      'M  END', '$$$$'
    ].join('\n'),
    'c1ccccc1': [
      'Benzene (C6H6)', '  ElementalCore3D', '',
      ' 12 12  0     0  0  0  0  0  0999 V2000',
      '   -1.2131   -0.6884    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -1.2028    0.7064    0.0001 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -0.0103   -1.3948    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.0104    1.3948   -0.0001 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '    1.2028   -0.7063    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '    1.2131    0.6884    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -2.1577   -1.2244    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -2.1393    1.2564    0.0001 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -0.0184   -2.4809   -0.0001 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.0184    2.4808    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '    2.1394   -1.2563    0.0001 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '    2.1577    1.2245    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '  1  2  2  0  0  0  0',
      '  1  3  1  0  0  0  0',
      '  1  7  1  0  0  0  0',
      '  2  4  1  0  0  0  0',
      '  2  8  1  0  0  0  0',
      '  3  5  2  0  0  0  0',
      '  3  9  1  0  0  0  0',
      '  4  6  2  0  0  0  0',
      '  4 10  1  0  0  0  0',
      '  5  6  1  0  0  0  0',
      '  5 11  1  0  0  0  0',
      '  6 12  1  0  0  0  0',
      'M  END', '$$$$'
    ].join('\n'),
    'OS(=O)(=O)O': [
      'Sulfuric Acid (H2SO4)', '  ElementalCore3D', '',
      '  7  6  0     0  0  0  0  0  0999 V2000',
      '    0.0002   -0.0002   -0.1181 S   0  0  0  0  0  0  0  0  0  0  0  0',
      '    1.2744    0.0355    0.8975 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -1.2765   -0.0326    0.8949 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -0.0336    1.2577   -0.8391 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.0354   -1.2604   -0.8351 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '    1.2111    0.6912    1.6312 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -1.2148   -0.6859    1.6307 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '  1  2  1  0  0  0  0',
      '  1  3  1  0  0  0  0',
      '  1  4  2  0  0  0  0',
      '  1  5  2  0  0  0  0',
      '  2  6  1  0  0  0  0',
      '  3  7  1  0  0  0  0',
      'M  END', '$$$$'
    ].join('\n'),
    'CN1C=NC2=C1C(=O)N(C(=O)N2C)C': [
      'Caffeine (C8H10N4O2)', '  ElementalCore3D', '',
      ' 24 25  0     0  0  0  0  0  0999 V2000',
      '    0.4700    2.5688    0.0006 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -3.1271   -0.4436   -0.0003 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -0.9686   -1.3125    0.0000 N   0  0  0  0  0  0  0  0  0  0  0  0',
      '    2.2182    0.1412   -0.0003 N   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -1.3477    1.0797   -0.0001 N   0  0  0  0  0  0  0  0  0  0  0  0',
      '    1.4119   -1.9372    0.0002 N   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.8579    0.2592   -0.0008 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.3897   -1.0264   -0.0004 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.0307    1.4220   -0.0006 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -1.9061   -0.2495   -0.0004 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '    2.5032   -1.1998    0.0003 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -1.4276   -2.6960    0.0008 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '    3.1926    1.2061    0.0003 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -2.2969    2.1881    0.0007 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '    3.5163   -1.5787    0.0008 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -1.0451   -3.1973   -0.8937 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -2.5186   -2.7596    0.0011 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -1.0447   -3.1963    0.8957 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '    4.1992    0.7801    0.0002 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '    3.0468    1.8092   -0.8992 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '    3.0466    1.8083    0.9004 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -1.8087    3.1651   -0.0003 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -2.9322    2.1027    0.8881 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '   -2.9346    2.1021   -0.8849 H   0  0  0  0  0  0  0  0  0  0  0  0',
      '  1  9  2  0  0  0  0',
      '  2 10  2  0  0  0  0',
      '  3  8  1  0  0  0  0',
      '  3 10  1  0  0  0  0',
      '  3 12  1  0  0  0  0',
      '  4  7  1  0  0  0  0',
      '  4 11  1  0  0  0  0',
      '  4 13  1  0  0  0  0',
      '  5  9  1  0  0  0  0',
      '  5 10  1  0  0  0  0',
      '  5 14  1  0  0  0  0',
      '  6  8  1  0  0  0  0',
      '  6 11  2  0  0  0  0',
      '  7  8  2  0  0  0  0',
      '  7  9  1  0  0  0  0',
      ' 11 15  1  0  0  0  0',
      ' 12 16  1  0  0  0  0',
      ' 12 17  1  0  0  0  0',
      ' 12 18  1  0  0  0  0',
      ' 13 19  1  0  0  0  0',
      ' 13 20  1  0  0  0  0',
      ' 13 21  1  0  0  0  0',
      ' 14 22  1  0  0  0  0',
      ' 14 23  1  0  0  0  0',
      ' 14 24  1  0  0  0  0',
      'M  END', '$$$$'
    ].join('\n')
  };

  async function init() {
    if (isInitialized && viewer3D) {
      refreshViewer();
      return;
    }
    if (initPromise) return initPromise;

    const labView = document.getElementById('laboratory-view');
    if (!labView) return;

    isInitialized = true;
    initPromise = (async () => {
      try {
        setupEventListeners();
        logMessage('info', I18n.t('lab.initStart'));

        const viewerReady = await waitFor3DMol();
        if (viewerReady && typeof $3Dmol !== 'undefined') {
          logMessage('success', I18n.t('lab.webglReady'));
        } else {
          logMessage('warning', I18n.t('lab.mol3dWarning'));
        }

        await setup3DViewer();

        if (pendingMoleculeToLoad) {
          const { smiles, name } = pendingMoleculeToLoad;
          pendingMoleculeToLoad = null;
          loadMolecule(smiles, name);
        } else {
          // Default welcome molecule so the 3D viewer is alive from the start
          loadMolecule('CN1C=NC2=C1C(=O)N(C(=O)N2C)C', I18n.t('lab.defaultMoleculeName'));
        }

        // Load JSME without blocking initial 3D viewer rendering
        await setupEditor();
      } catch (error) {
        if (!viewer3D) isInitialized = false;
        logMessage('error', I18n.t('lab.initError', { msg: error?.message || error }));
      } finally {
        initPromise = null;
      }
    })();

    return initPromise;
  }

  /**
   * External entry point (from Compounds Tab or Global Search)
   */
  function openMoleculeInLab(smiles, name) {
    if (!smiles) return;
    if (!viewer3D) {
      pendingMoleculeToLoad = { smiles, name };
      if (!isInitialized) init();
      return;
    }
    refreshViewer();
    loadMolecule(smiles, name);
  }

  async function waitFor3DMol(timeoutMs = 5000) {
    if (typeof $3Dmol !== 'undefined') return true;
    try {
      await LibraryLoader.load3DMol();
    } catch (e) { /* retry via polling */ }
    if (typeof $3Dmol !== 'undefined') return true;

    return new Promise((resolve) => {
      const start = Date.now();
      const timer = setInterval(() => {
        if (typeof $3Dmol !== 'undefined') {
          clearInterval(timer);
          resolve(true);
        } else if (Date.now() - start >= timeoutMs) {
          clearInterval(timer);
          resolve(false);
        }
      }, 80);
    });
  }

  async function waitForJSME(timeoutMs = 6000) {
    if (typeof JSApplet !== 'undefined') return true;
    try {
      await LibraryLoader.loadJSME();
    } catch (e) {
      return false;
    }
    if (typeof JSApplet !== 'undefined') return true;

    return new Promise((resolve) => {
      const start = Date.now();
      const timer = setInterval(() => {
        if (typeof JSApplet !== 'undefined') {
          clearInterval(timer);
          resolve(true);
        } else if (Date.now() - start >= timeoutMs) {
          clearInterval(timer);
          resolve(false);
        }
      }, 100);
    });
  }

  function renderEditorPlaceholder(mode) {
    const editorContainer = document.getElementById('editor-container');
    if (!editorContainer) return null;
    if (mode === 'loading') {
      const jsmeDiv = document.getElementById('jsme-editor') || document.createElement('div');
      jsmeDiv.id = 'jsme-editor';
      jsmeDiv.style.width = '100%';
      jsmeDiv.style.height = '380px';
      jsmeDiv.innerHTML = `
        <div id="jsme-loading-placeholder" style="padding:36px;text-align:center;color:#94a3b8;background:#0c1322;height:380px;display:flex;flex-direction:column;justify-content:center;gap:8px;">
          <strong>${ToastUI.escapeHtml(I18n.t('lab.jsmeLoadingTitle'))}</strong>
          <span style="font-size:0.82rem;">${ToastUI.escapeHtml(I18n.t('lab.jsmeLoadingSubtitle'))}</span>
        </div>
      `;
      if (!jsmeDiv.parentNode) {
        editorContainer.innerHTML = '';
        editorContainer.appendChild(jsmeDiv);
      }
      return jsmeDiv;
    } else if (mode === 'offline') {
      editorContainer.innerHTML = `
        <div id="jsme-offline-placeholder" style="padding:36px;text-align:center;color:var(--accent-orange);background:#0c1322;height:380px;display:flex;flex-direction:column;justify-content:center;">
          <h3>${ToastUI.escapeHtml(I18n.t('lab.jsmeOfflineTitle'))}</h3>
          <p style="color:var(--text-secondary);margin-top:8px;font-size:0.88rem;">${I18n.t('lab.jsmeOfflineDesc')}</p>
        </div>
      `;
    }
    return null;
  }

  async function setupEditor() {
    const editorContainer = document.getElementById('editor-container');
    if (!editorContainer) return;

    editorStatusState = 'loading';
    const jsmeDiv = renderEditorPlaceholder('loading');

    const jsmeReady = await waitForJSME(6000);
    if (!jsmeReady || typeof JSApplet === 'undefined') {
      editorStatusState = 'offline';
      renderEditorPlaceholder('offline');
      logMessage('warning', I18n.t('lab.jsmeUnavailableLog'));
      return;
    }

    jsmeDiv.innerHTML = '';
    try {
      jsmeApplet = new JSApplet.JSME('jsme-editor', '100%', '380px', {
        options: 'query,hydrogens,depict'
      });
      editorStatusState = 'ready';
      logMessage('success', I18n.t('lab.jsmeLoadedLog'));

      if (currentMolecule && jsmeApplet.readGenericMolecularInput) {
        setTimeout(() => {
          try {
            if (currentMolecule && jsmeApplet) {
              lastProgrammaticSmiles = currentMolecule;
              jsmeApplet.readGenericMolecularInput(currentMolecule);
            }
          } catch (e) { /* silent */ }
        }, 400);
      }

      setTimeout(() => {
        const originalAlert = window.alert;
        window.alert = function(msg) {
          if (msg && msg.toString().includes('Invalid callback name')) return;
          if (originalAlert) originalAlert.apply(window, arguments);
        };
        try {
          if (jsmeApplet.setAfterMoleculeChangedCallback) {
            jsmeApplet.setAfterMoleculeChangedCallback(onJSMEChange);
          } else if (jsmeApplet.setCallBack) {
            jsmeApplet.setCallBack('AfterMoleculeChanged', 'jsme_onchange_proxy');
          }
        } catch (e) { /* silent */ } finally {
          setTimeout(() => { window.alert = originalAlert; }, 200);
        }
      }, 1500);
    } catch (error) {
      logMessage('warning', I18n.t('lab.jsmeInitFailLog'));
    }
  }

  function applyExplicitViewerDimensions(container3D) {
    if (!container3D) return { w: 680, h: 380 };
    container3D.style.width = '100%';
    container3D.style.height = '380px';
    container3D.style.minHeight = '380px';
    container3D.style.position = 'relative';
    const w = container3D.clientWidth || container3D.offsetWidth || 680;
    const h = container3D.clientHeight || container3D.offsetHeight || 380;
    return { w, h };
  }

  async function setup3DViewer() {
    const container3D = document.getElementById('3dmol-container');
    if (!container3D) return false;

    const ok = await waitFor3DMol(5000);
    if (!ok || typeof $3Dmol === 'undefined') return false;

    container3D.innerHTML = '';
    const { w, h } = applyExplicitViewerDimensions(container3D);
    viewer3D = $3Dmol.createViewer(container3D, {
      backgroundColor: '#060a14',
      antialias: true,
      width: w,
      height: h
    });
    if (viewer3D) {
      if (viewer3D.setWidth && w > 0) viewer3D.setWidth(w);
      if (viewer3D.setHeight && h > 0) viewer3D.setHeight(h);
      if (viewer3D.resize) viewer3D.resize();
    }
    return !!viewer3D;
  }

  function refreshViewer() {
    const container3D = document.getElementById('3dmol-container');
    if (!container3D) return;
    applyExplicitViewerDimensions(container3D);

    if (!viewer3D) {
      setup3DViewer().then((ok) => {
        if (ok && currentMolecule) render3DMolecule(currentMolecule);
      });
      return;
    }

    const schedule = typeof requestAnimationFrame === 'function'
      ? requestAnimationFrame
      : (fn => setTimeout(fn, 0));

    schedule(() => {
      if (!viewer3D) return;
      const { w, h } = applyExplicitViewerDimensions(container3D);
      if (viewer3D.setWidth && w > 0) viewer3D.setWidth(w);
      if (viewer3D.setHeight && h > 0) viewer3D.setHeight(h);
      if (viewer3D.resize) viewer3D.resize();
      if (viewer3D.zoomTo) viewer3D.zoomTo();
      if (viewer3D.render) viewer3D.render();
    });
  }

  let jsmeDebounceTimer = null;
  function onJSMEChange() {
    clearTimeout(jsmeDebounceTimer);
    jsmeDebounceTimer = setTimeout(() => {
      const smiles = jsmeApplet ? jsmeApplet.smiles() : '';
      const trimmed = smiles ? smiles.trim() : '';
      if (!trimmed) return;
      if (trimmed === lastProgrammaticSmiles && currentMolecule) {
        lastProgrammaticSmiles = '';
        return;
      }
      const inp = document.getElementById('lab-smiles-input');
      if (inp) inp.value = trimmed;
      analyzeMolecule(trimmed);
    }, 800);
  }

  async function analyzeMolecule(overrideSmiles) {
    let smiles = overrideSmiles || '';
    if (!smiles && jsmeApplet) {
      try { smiles = jsmeApplet.smiles(); } catch (e) { smiles = ''; }
    }
    if (!smiles) {
      smiles = document.getElementById('lab-smiles-input')?.value?.trim() || '';
    }

    if (!smiles || !smiles.trim()) {
      logMessage('warning', I18n.t('lab.drawOrEnterSmiles'));
      return;
    }

    const cleanSmiles = smiles.trim();
    const inp = document.getElementById('lab-smiles-input');
    if (inp) inp.value = cleanSmiles;

    logMessage('info', I18n.t('lab.analyzingStructure', { smiles: cleanSmiles }));
    const validation = ChemicalValidator.validate(cleanSmiles);

    if (!validation.valid) {
      logMessage('error', (validation.errors && validation.errors.join('; ')) || validation.error || I18n.t('lab.invalidStructure'));
      return;
    }

    if (validation.warnings?.length) {
      validation.warnings.forEach(w => logMessage('warning', w));
    }

    currentMolecule = cleanSmiles;
    logMessage('success', I18n.t('lab.validStructure', {
      formula: validation.properties.formula,
      mw: validation.properties.molecularWeight.toFixed(3)
    }));

    displayProperties(validation.properties);
    return render3DMolecule(cleanSmiles);
  }

  async function fetchTextWithTimeout(url, timeoutMs = 5000) {
    if (typeof fetch !== 'function') return null;
    let controller = null;
    let timerId = null;
    try {
      const opts = {};
      if (typeof AbortController !== 'undefined') {
        controller = new AbortController();
        opts.signal = controller.signal;
        timerId = setTimeout(() => controller.abort(), timeoutMs);
      }
      const resp = await fetch(url, opts);
      if (!resp || !resp.ok) return null;
      return await resp.text();
    } catch (e) {
      return null;
    } finally {
      if (timerId) clearTimeout(timerId);
    }
  }

  /**
   * Procedural V2000 3D coordinate generator (Tier 3 offline/custom fallback)
   */
  function generateProcedural3DSDF(smiles) {
    if (!smiles || typeof ChemicalValidator === 'undefined') return null;
    const parsed = ChemicalValidator.parseSMILES(smiles);
    if (!parsed || !parsed.valid || !parsed.atoms || parsed.atoms.length === 0) return null;

    const nodes = parsed.atoms.map((a, idx) => ({
      id: idx,
      symbol: a.symbol || 'C',
      charge: a.charge || 0,
      aromatic: !!a.aromatic,
      x: 0, y: 0, z: 0
    }));
    const edges = parsed.bonds.map(b => ({
      a: b.from,
      b: b.to,
      order: b.order || 1
    }));

    // Add implicit hydrogen atoms for manageable molecules
    if (nodes.length <= 80) {
      parsed.atoms.forEach((a, idx) => {
        const hCount = Math.min(8, Math.max(0, Math.round(a.hCount || 0)));
        for (let h = 0; h < hCount; h++) {
          const hIdx = nodes.length;
          nodes.push({ id: hIdx, symbol: 'H', charge: 0, aromatic: false, x: 0, y: 0, z: 0 });
          edges.push({ a: idx, b: hIdx, order: 1 });
        }
      });
    }

    const n = nodes.length;
    if (n === 0 || n > 999 || edges.length > 999) return null;

    const adj = Array.from({ length: n }, () => []);
    edges.forEach(e => {
      adj[e.a].push({ to: e.b, order: e.order });
      adj[e.b].push({ to: e.a, order: e.order });
    });

    // Initial placement by connected components and BFS with 3D perturbation
    const visited = new Array(n).fill(false);
    const compId = new Array(n).fill(0);
    let compIdx = 0;

    for (let start = 0; start < n; start++) {
      if (visited[start]) continue;
      visited[start] = true;
      compId[start] = compIdx;
      const offsetX = compIdx * 3.4;
      nodes[start].x = offsetX;
      nodes[start].y = 0;
      nodes[start].z = 0;

      const queue = [{ id: start, depth: 0, parent: -1 }];
      while (queue.length > 0) {
        const cur = queue.shift();
        const neighbors = adj[cur.id];
        let branchIdx = 0;
        for (let k = 0; k < neighbors.length; k++) {
          const nb = neighbors[k].to;
          if (visited[nb]) continue;
          visited[nb] = true;
          compId[nb] = compIdx;

          const baseAngle = cur.parent >= 0
            ? Math.atan2(nodes[cur.id].y - nodes[cur.parent].y, nodes[cur.id].x - nodes[cur.parent].x)
            : 0;
          const spread = (branchIdx % 2 === 0 ? 1 : -1) * (Math.PI / 3 + 0.35 * Math.floor(branchIdx / 2));
          const ang = baseAngle + spread;
          const blen = nodes[nb].symbol === 'H' ? 1.09 : 1.50;
          nodes[nb].x = nodes[cur.id].x + Math.cos(ang) * blen;
          nodes[nb].y = nodes[cur.id].y + Math.sin(ang) * blen;
          nodes[nb].z = nodes[cur.id].z + ((branchIdx + cur.depth) % 2 === 0 ? 0.55 : -0.55) + 0.12 * Math.sin(nb * 1.7);
          branchIdx++;
          queue.push({ id: nb, depth: cur.depth + 1, parent: cur.id });
        }
      }
      compIdx++;
    }

    const bondTargetLen = (e) => {
      if (nodes[e.a].symbol === 'H' || nodes[e.b].symbol === 'H') return 1.09;
      if (e.order >= 3) return 1.21;
      if (e.order >= 2) return 1.34;
      if (e.order === 1.5) return 1.40;
      return 1.52;
    };

    const idealAngleCos = (cIdx) => {
      const inc = adj[cIdx];
      const hasTriple = inc.some(x => x.order >= 3);
      const doubleCount = inc.filter(x => x.order >= 2).length;
      if (hasTriple || doubleCount >= 2) return -1.0; // 180° (sp)
      if (doubleCount === 1 || nodes[cIdx].aromatic) return -0.5; // 120° (sp2)
      return -1 / 3; // 109.47° (sp3)
    };

    // Precompute 1-3 angular pairs
    const anglePairs = [];
    for (let c = 0; c < n; c++) {
      const inc = adj[c];
      if (inc.length < 2) continue;
      const cosT = idealAngleCos(c);
      for (let i = 0; i < inc.length; i++) {
        for (let j = i + 1; j < inc.length; j++) {
          const d1 = bondTargetLen({ a: c, b: inc[i].to, order: inc[i].order });
          const d2 = bondTargetLen({ a: c, b: inc[j].to, order: inc[j].order });
          const target13 = Math.sqrt(Math.max(0.5, d1 * d1 + d2 * d2 - 2 * d1 * d2 * cosT));
          anglePairs.push({ i: inc[i].to, j: inc[j].to, target: target13 });
        }
      }
    }

    // 3D relaxation via bond springs, VSEPR angles, and steric repulsion
    const fx = new Float64Array(n);
    const fy = new Float64Array(n);
    const fz = new Float64Array(n);
    const iters = n <= 60 ? 140 : 90;

    for (let it = 0; it < iters; it++) {
      fx.fill(0); fy.fill(0); fz.fill(0);

      for (let eIdx = 0; eIdx < edges.length; eIdx++) {
        const e = edges[eIdx];
        const dx = nodes[e.b].x - nodes[e.a].x;
        const dy = nodes[e.b].y - nodes[e.a].y;
        const dz = nodes[e.b].z - nodes[e.a].z;
        const dist = Math.hypot(dx, dy, dz) || 0.001;
        const target = bondTargetLen(e);
        const f = 0.28 * (dist - target) / dist;
        fx[e.a] += f * dx; fy[e.a] += f * dy; fz[e.a] += f * dz;
        fx[e.b] -= f * dx; fy[e.b] -= f * dy; fz[e.b] -= f * dz;
      }

      for (let p = 0; p < anglePairs.length; p++) {
        const pair = anglePairs[p];
        const dx = nodes[pair.j].x - nodes[pair.i].x;
        const dy = nodes[pair.j].y - nodes[pair.i].y;
        const dz = nodes[pair.j].z - nodes[pair.i].z;
        const dist = Math.hypot(dx, dy, dz) || 0.001;
        const f = 0.14 * (dist - pair.target) / dist;
        fx[pair.i] += f * dx; fy[pair.i] += f * dy; fz[pair.i] += f * dz;
        fx[pair.j] -= f * dx; fy[pair.j] -= f * dy; fz[pair.j] -= f * dz;
      }

      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          if (compId[i] !== compId[j]) continue;
          const dx = nodes[j].x - nodes[i].x;
          const dy = nodes[j].y - nodes[i].y;
          const dz = nodes[j].z - nodes[i].z;
          const distSq = dx * dx + dy * dy + dz * dz;
          const minD = (nodes[i].symbol === 'H' || nodes[j].symbol === 'H') ? 1.80 : 2.35;
          if (distSq > 0.0001 && distSq < minD * minD) {
            const dist = Math.sqrt(distSq);
            const push = 0.08 * (minD - dist) / dist;
            fx[i] -= push * dx; fy[i] -= push * dy; fz[i] -= push * dz;
            fx[j] += push * dx; fy[j] += push * dy; fz[j] += push * dz;
          }
        }
      }

      for (let i = 0; i < n; i++) {
        const mag = Math.hypot(fx[i], fy[i], fz[i]);
        const scale = mag > 0.35 ? (0.35 / mag) : 1;
        nodes[i].x += fx[i] * scale;
        nodes[i].y += fy[i] * scale;
        nodes[i].z += fz[i] * scale;
      }
    }

    // Center at origin
    let cx = 0, cy = 0, cz = 0;
    nodes.forEach(nd => { cx += nd.x; cy += nd.y; cz += nd.z; });
    cx /= n; cy /= n; cz /= n;
    nodes.forEach(nd => { nd.x -= cx; nd.y -= cy; nd.z -= cz; });

    const pad3 = v => String(v).padStart(3, ' ');
    const fmtCoord = v => (Number.isFinite(v) ? v : 0).toFixed(4).padStart(10, ' ');
    const lines = [
      smiles.slice(0, 60) || 'Procedural3D',
      '  ElementalCore3D',
      '',
      `${pad3(n)}${pad3(edges.length)}  0  0  0  0  0  0  0  0999 V2000`
    ];

    const charged = [];
    nodes.forEach((nd, idx) => {
      const sym = String(nd.symbol || 'C').slice(0, 3).padEnd(3, ' ');
      lines.push(`${fmtCoord(nd.x)}${fmtCoord(nd.y)}${fmtCoord(nd.z)} ${sym} 0  0  0  0  0  0  0  0  0  0  0  0`);
      if (nd.charge) charged.push({ idx: idx + 1, charge: nd.charge });
    });

    edges.forEach(e => {
      const bType = e.order === 1.5 ? 4 : (e.order >= 3 ? 3 : (e.order >= 2 ? 2 : 1));
      lines.push(`${pad3(e.a + 1)}${pad3(e.b + 1)}${pad3(bType)}  0  0  0  0`);
    });

    for (let i = 0; i < charged.length; i += 8) {
      const chunk = charged.slice(i, i + 8);
      lines.push('M  CHG' + pad3(chunk.length) + chunk.map(c => ' ' + pad3(c.idx) + ' ' + pad3(c.charge)).join(''));
    }

    lines.push('M  END', '$$$$');
    return lines.join('\n');
  }

  /**
   * Resolves 3D geometry across 3 tiers:
   * - Tier 1: Built-in 22 curated 3D SDFs (BUILTIN_3D_SDFS) + memory cache
   * - Tier 2: Direct client CORS fetch (PubChem 3D / NCI CADD)
   * - Tier 3: Local procedural 3D V2000 coordinate generator (generateProcedural3DSDF)
   */
  async function resolve3DSDF(smiles) {
    const cleanSmiles = String(smiles || '').trim();
    if (!cleanSmiles) return null;

    // Tier 1: Built-in 22 curated 3D SDFs (BUILTIN_3D_SDFS) + memory cache
    if (sdfMemoryCache[cleanSmiles]) {
      return { success: true, sdf: sdfMemoryCache[cleanSmiles], source: I18n.t('lab.sourceCache') };
    }
    if (BUILTIN_3D_SDFS[cleanSmiles]) {
      const builtin = BUILTIN_3D_SDFS[cleanSmiles];
      sdfMemoryCache[cleanSmiles] = builtin;
      return { success: true, sdf: builtin, source: 'ElementalCore 3D Engine' };
    }

    // Tier 2: Direct client CORS fetch (PubChem 3D / NCI CADD)
    const pubchemUrl = 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/smiles/SDF?record_type=3d&smiles=' + encodeURIComponent(cleanSmiles);
    const pubSdf = await fetchTextWithTimeout(pubchemUrl, 5000);
    if (pubSdf && pubSdf.length > 80 && pubSdf.includes('M  END')) {
      sdfMemoryCache[cleanSmiles] = pubSdf;
      return { success: true, sdf: pubSdf, source: 'PubChem 3D' };
    }

    const nciUrl = 'https://cactus.nci.nih.gov/chemical/structure/' + encodeURIComponent(cleanSmiles) + '/sdf?get3d=true';
    const nciSdf = await fetchTextWithTimeout(nciUrl, 5000);
    if (nciSdf && nciSdf.length > 80 && nciSdf.includes('M  END')) {
      sdfMemoryCache[cleanSmiles] = nciSdf;
      return { success: true, sdf: nciSdf, source: 'NCI/CADD 3D' };
    }

    // Tier 3: Local procedural 3D V2000 coordinate generator (generateProcedural3DSDF)
    const procSdf = generateProcedural3DSDF(cleanSmiles);
    if (procSdf) {
      sdfMemoryCache[cleanSmiles] = procSdf;
      return { success: true, sdf: procSdf, source: I18n.t('lab.sourceLocalGen') };
    }

    return null;
  }

  async function render3DMolecule(smiles) {
    if (!viewer3D) await setup3DViewer();
    if (!viewer3D) {
      logMessage('error', I18n.t('lab.viewerUnavailable'));
      return;
    }

    const reqId = ++activeRenderRequestId;
    logMessage('info', I18n.t('lab.generating3D'));

    const result = await resolve3DSDF(smiles);
    if (reqId !== activeRenderRequestId) return;

    if (result && result.success && result.sdf) {
      lastMolBlock = result.sdf.split('$$$$')[0].trim();
      renderSDF(result.sdf, result.source);
    } else {
      logMessage('warning', I18n.t('lab.no3DConformation'));
    }
  }

  function renderSDF(sdfData, sourceLabel) {
    try {
      const container3D = document.getElementById('3dmol-container');
      const { w, h } = applyExplicitViewerDimensions(container3D);
      viewer3D.removeAllSurfaces();
      viewer3D.clear();
      viewer3D.addModel(sdfData, 'sdf');
      const styleVal = document.getElementById('mol-style')?.value || 'ball-stick';
      applyMoleculeStyle(styleVal);
      if (viewer3D.setWidth && w > 0) viewer3D.setWidth(w);
      if (viewer3D.setHeight && h > 0) viewer3D.setHeight(h);
      viewer3D.resize();
      viewer3D.zoomTo();
      if (isSpinning) viewer3D.spin(true);
      viewer3D.render();
      logMessage('success', I18n.t('lab.rendered3D', { source: sourceLabel || '3Dmol' }));
    } catch (e) {
      logMessage('error', I18n.t('lab.render3DError', { msg: e.message }));
    }
  }

  function applyMoleculeStyle(style) {
    if (!viewer3D) return;
    viewer3D.removeAllSurfaces();
    viewer3D.setStyle({}, {});

    switch (style) {
      case 'stick':
        viewer3D.setStyle({}, { stick: { radius: 0.16, colorscheme: 'Jmol' } });
        break;
      case 'sphere':
        viewer3D.setStyle({}, { sphere: { scale: 0.72, colorscheme: 'Jmol' } });
        break;
      case 'ball-stick':
        viewer3D.setStyle({}, { stick: { radius: 0.14, colorscheme: 'Jmol' }, sphere: { scale: 0.28, colorscheme: 'Jmol' } });
        break;
      case 'line':
        viewer3D.setStyle({}, { line: { linewidth: 2, colorscheme: 'Jmol' } });
        break;
      case 'surface':
        viewer3D.setStyle({}, { stick: { radius: 0.12, colorscheme: 'Jmol' } });
        viewer3D.addSurface($3Dmol.SurfaceType.VDW, { opacity: 0.72, color: '#38bdf8' });
        break;
      default:
        viewer3D.setStyle({}, { stick: { radius: 0.14, colorscheme: 'Jmol' }, sphere: { scale: 0.28, colorscheme: 'Jmol' } });
    }
    viewer3D.render();
  }

  function displayProperties(properties) {
    const mwEl = document.getElementById('prop-mw');
    const formEl = document.getElementById('prop-formula');
    const atomsEl = document.getElementById('prop-atoms');
    const compEl = document.getElementById('prop-composition');

    if (mwEl) mwEl.textContent = `${properties.molecularWeight.toFixed(3)} g/mol`;
    if (formEl) formEl.innerHTML = ChemUtils.formatFormula(properties.formula);
    if (atomsEl) atomsEl.textContent = I18n.t('lab.atomsAndRings', { atoms: properties.numAtoms, rings: properties.ringCount || 0 });
    if (compEl) compEl.innerHTML = calculateComposition(properties.formula, properties.molecularWeight);

    AppStore.setState({ labMolecule: properties });
  }

  function calculateComposition(formula, mw) {
    if (!formula || !mw) return '--';
    const counts = {};
    const regex = /([A-Z][a-z]?)(\d*)/g;
    let m;
    while ((m = regex.exec(formula)) !== null) {
      counts[m[1]] = (counts[m[1]] || 0) + (m[2] ? parseInt(m[2], 10) : 1);
    }
    let html = '<table class="composition-table">';
    for (const [sym, cnt] of Object.entries(counts)) {
      const mass = ChemicalValidator.getAtomicMass(sym);
      const pct = mw > 0 ? ((mass * cnt) / mw * 100).toFixed(2) : '0.00';
      html += `<tr><td>${sym}</td><td>${cnt}</td><td>${pct}%</td></tr>`;
    }
    return html + '</table>';
  }

  function logMessage(type, message) {
    const logContainer = document.getElementById('validation-log');
    if (!logContainer) return;

    const colors = { success: '#10b981', error: '#f43f5e', warning: '#f59e0b', info: '#38bdf8' };
    const icons = { success: '✓', error: '✗', warning: '⚠', info: 'ℹ' };
    const time = new Date().toLocaleTimeString();

    const entry = document.createElement('div');
    entry.style.cssText = `display:flex;gap:8px;padding:6px 10px;margin:4px 0;border-left:3px solid ${colors[type]};background:rgba(255,255,255,0.03);border-radius:4px;font-size:0.8rem;`;
    entry.innerHTML = `
      <span style="color:${colors[type]};font-weight:700;">${icons[type]}</span>
      <div style="flex:1;color:#e2e8f0;">${ToastUI.escapeHtml(message)}</div>
      <span style="color:#64748b;font-size:0.72rem;">${time}</span>
    `;
    logContainer.appendChild(entry);
    logContainer.scrollTop = logContainer.scrollHeight;
    while (logContainer.children.length > 50) logContainer.removeChild(logContainer.firstChild);
  }

  function clearEditor() {
    if (jsmeApplet) { try { jsmeApplet.clear(); } catch (e) {} }
    if (viewer3D) {
      viewer3D.removeAllSurfaces();
      viewer3D.clear();
      viewer3D.render();
    }
    ['prop-mw', 'prop-formula', 'prop-atoms', 'prop-composition'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = '--';
    });
    const inp = document.getElementById('lab-smiles-input');
    if (inp) inp.value = '';
    currentMolecule = null;
    lastMolBlock = null;
    AppStore.setState({ labMolecule: null });
    logMessage('info', I18n.t('lab.workspaceCleared'));
  }

  function loadMolecule(smiles, name) {
    if (!smiles) return;
    logMessage('info', I18n.t('lab.loadingMolecule', { name: name || smiles }));
    const inp = document.getElementById('lab-smiles-input');
    if (inp) inp.value = smiles;

    if (jsmeApplet) {
      try {
        lastProgrammaticSmiles = smiles.trim();
        jsmeApplet.readGenericMolecularInput(smiles);
      } catch (e) {}
    }
    return analyzeMolecule(smiles);
  }

  async function saveMolecule() {
    if (!currentMolecule) {
      ToastUI.show('warning', I18n.t('lab.noStructureTitle'), I18n.t('lab.noStructureMsg'));
      return;
    }

    document.getElementById('save-molecule-modal')?.remove();
    const props = AppStore.getState().labMolecule;
    const defaultName = props?.formula
      ? I18n.t('lab.defaultSaveNameFormula', { formula: props.formula })
      : I18n.t('lab.defaultSaveName');
    const saveDesc = I18n.t('lab.saveDescLocal');

    const modal = document.createElement('div');
    modal.id = 'save-molecule-modal';
    modal.className = 'lab-modal-backdrop';
    modal.innerHTML = `
      <div class="lab-modal-shell save-mol-shell">
        <div class="lab-modal-header">
          <div><h2>${ToastUI.escapeHtml(I18n.t('lab.saveModalTitle'))}</h2><p>${ToastUI.escapeHtml(saveDesc)}</p></div>
          <button id="save-mol-x" class="lab-modal-close" type="button">&times;</button>
        </div>
        <div style="padding:20px 24px;">
          <label style="display:block;font-size:0.84rem;color:var(--text-secondary);margin-bottom:6px;">${ToastUI.escapeHtml(I18n.t('lab.saveNameLabel'))}</label>
          <input type="text" id="save-mol-name-input" class="form-input" value="${ToastUI.escapeHtml(defaultName)}" autofocus>
        </div>
        <div class="lab-modal-footer" style="justify-content:flex-end;">
          <button id="save-mol-cancel" class="element-nav-btn" type="button">${ToastUI.escapeHtml(I18n.t('lab.cancel'))}</button>
          <button id="save-mol-confirm" class="element-nav-btn" style="background:var(--accent-green);color:#041711;border:none;font-weight:700;" type="button">${ToastUI.escapeHtml(I18n.t('lab.save'))}</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const input = document.getElementById('save-mol-name-input');
    input.focus();
    input.select();

    const closeSave = () => modal.remove();
    const doSave = async () => {
      const name = input.value.trim();
      if (!name) return;
      closeSave();
      try {
        await DataLayer.saveMolecule({
          name,
          smiles: currentMolecule,
          formula: props?.formula || '',
          molecular_weight: props?.molecularWeight || 0
        });
        logMessage('success', I18n.t('lab.savedLogLocal', { name }));
        ToastUI.show('success', I18n.t('lab.savedToastTitleLocal'), I18n.t('lab.savedToastMsg', { name }));
      } catch (err) {
        logMessage('error', I18n.t('lab.saveErrorLog', { msg: err.message }));
        ToastUI.show('error', I18n.t('lab.saveErrorTitle'), err.message);
      }
    };

    document.getElementById('save-mol-confirm').addEventListener('click', doSave);
    document.getElementById('save-mol-cancel').addEventListener('click', closeSave);
    document.getElementById('save-mol-x').addEventListener('click', closeSave);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') doSave();
      if (e.key === 'Escape') closeSave();
    });
  }

  function setupEventListeners() {
    if (listenersAttached) return;
    listenersAttached = true;
    document.getElementById('btn-analyze')?.addEventListener('click', () => analyzeMolecule());
    document.getElementById('btn-clear')?.addEventListener('click', clearEditor);
    document.getElementById('btn-save')?.addEventListener('click', saveMolecule);
    document.getElementById('btn-load')?.addEventListener('click', showMoleculeLibrary);
    document.getElementById('btn-add-molecule')?.addEventListener('click', showAddMoleculeModal);

    document.querySelectorAll('.lab-preset-btn').forEach(btn => {
      btn.addEventListener('click', () => loadMolecule(btn.dataset.smiles, btn.dataset.name));
    });

    const smilesInp = document.getElementById('lab-smiles-input');
    document.getElementById('btn-apply-smiles')?.addEventListener('click', () => {
      const s = smilesInp?.value?.trim();
      if (s) loadMolecule(s, I18n.t('lab.smilesStructureName'));
    });
    smilesInp?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const s = smilesInp.value.trim();
        if (s) loadMolecule(s, I18n.t('lab.smilesStructureName'));
      }
    });

    document.getElementById('mol-style')?.addEventListener('change', (e) => applyMoleculeStyle(e.target.value));

    document.getElementById('btn-toggle-spin')?.addEventListener('click', function() {
      isSpinning = !isSpinning;
      this.classList.toggle('active', isSpinning);
      if (viewer3D) viewer3D.spin(isSpinning);
    });

    document.getElementById('btn-reset-view')?.addEventListener('click', () => {
      if (viewer3D) { viewer3D.zoomTo(); viewer3D.render(); }
    });

    document.getElementById('btn-export-smiles')?.addEventListener('click', exportAsSMILES);
    document.getElementById('btn-export-mol')?.addEventListener('click', exportAsMOL);
    document.getElementById('btn-export-sdf')?.addEventListener('click', exportAsSDF);
    document.getElementById('btn-export-png')?.addEventListener('click', exportAsPNG);
  }

  function showMoleculeLibrary() {
    const rawLibrary = AppStore.getDatabase()?.biblioteca_molecular || [];
    const library = I18n.getLocalizedList('biblioteca_molecular', rawLibrary);
    if (library.length === 0) {
      ToastUI.show('warning', I18n.t('lab.libEmptyTitle'), I18n.t('lab.libEmptyMsg'));
      return;
    }

    document.querySelector('.molecule-library-modal')?.remove();
    const modal = document.createElement('div');
    modal.className = 'molecule-library-modal lab-modal-backdrop';

    const categories = [
      { id: 'all', label: I18n.t('lab.libCatAll') },
      { id: 'inorganic', label: I18n.t('lab.libCatInorganic'), filter: m => m.structure_type === 'inorganic' || ['oxide', 'hydride', 'peroxide', 'acid', 'salt', 'base', 'halide'].includes(m.compound_category) },
      { id: 'pharma', label: I18n.t('lab.libCatPharma'), filter: m => ['analgesic', 'bronchodilator', 'ester'].includes(m.compound_category) },
      { id: 'bio', label: I18n.t('lab.libCatBio'), filter: m => ['carbohydrate', 'amino acid', 'vitamin', 'amide', 'carboxylic acid'].includes(m.compound_category) },
      { id: 'neuro', label: I18n.t('lab.libCatNeuro'), filter: m => ['neurotransmitter', 'hormone'].includes(m.compound_category) },
      { id: 'nucleo', label: I18n.t('lab.libCatNucleo'), filter: m => m.compound_category === 'nucleobase' },
      { id: 'alkaloid', label: I18n.t('lab.libCatAlkaloid'), filter: m => ['alkaloid', 'flavor', 'terpenoid'].includes(m.compound_category) },
      { id: 'aromatic', label: I18n.t('lab.libCatAromatic'), filter: m => ChemUtils.parseBoolean(m.has_aromatic_ring) || ['aromatic', 'phenol', 'amine'].includes(m.compound_category) }
    ];

    const libSubtitle = I18n.t('lab.libSubtitleLocal', { count: library.length });

    modal.innerHTML = `
      <div class="lab-modal-shell">
        <div class="lab-modal-header">
          <div>
            <h2>${ToastUI.escapeHtml(I18n.t('lab.libTitle'))}</h2>
            <p>${ToastUI.escapeHtml(libSubtitle)}</p>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <button id="btn-open-add-from-lib" class="element-nav-btn" style="background:var(--accent-green);color:#041711;border:none;font-weight:700;" type="button">${ToastUI.escapeHtml(I18n.t('lab.libNewMoleculeBtn'))}</button>
            <button id="close-library" class="lab-modal-close" type="button">&times;</button>
          </div>
        </div>

        <div class="lib-toolbar">
          <div class="lib-source-tabs">
            <div class="lib-tab-group">
              <button type="button" class="lib-source-btn active" data-source="catalog">${ToastUI.escapeHtml(I18n.t('lab.libTabCatalog', { count: library.length }))}</button>
              <button type="button" class="lib-source-btn" data-source="user">${ToastUI.escapeHtml(I18n.t('lab.libTabUser'))}</button>
            </div>
          </div>
          <input type="text" id="lib-search-input" class="lib-search-input" placeholder="${ToastUI.escapeHtml(I18n.t('lab.libSearchPlaceholder'))}">
          <div id="lib-category-pills" class="lib-category-pills">
            ${categories.map((c, i) => `<button type="button" class="lib-cat-btn ${i === 0 ? 'active' : ''}" data-cat="${c.id}">${ToastUI.escapeHtml(c.label)}</button>`).join('')}
          </div>
        </div>

        <div class="lib-grid-body">
          <div id="lib-molecules-grid" class="lib-molecules-grid"></div>
        </div>

        <div class="lab-modal-footer">
          <span id="lib-count-label">${ToastUI.escapeHtml(I18n.t('lab.libCountCatalog', { filtered: library.length, total: library.length }))}</span>
          <span style="color:var(--accent-green);">${ToastUI.escapeHtml(I18n.t('lab.libFooterHint'))}</span>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    let activeSource = 'catalog';
    let activeCategory = 'all';
    let searchQuery = '';
    let userMoleculesList = null;

    function getDiffStyle(diff) {
      if (diff === 'advanced') return 'background:rgba(245,158,11,0.18);color:#fbbf24;';
      if (diff === 'intermediate') return 'background:rgba(56,189,248,0.18);color:#38bdf8;';
      return 'background:rgba(16,185,129,0.18);color:#34d399;';
    }

    function renderCards() {
      const grid = document.getElementById('lib-molecules-grid');
      if (!grid) return;

      if (activeSource === 'user') {
        const list = (userMoleculesList || []).filter(m => {
          if (!searchQuery) return true;
          const q = searchQuery.toLowerCase();
          return (m.name || '').toLowerCase().includes(q) || (m.formula || '').toLowerCase().includes(q);
        });
        document.getElementById('lib-count-label').textContent = I18n.t('lab.libCountSaved', { count: list.length });
        if (list.length === 0) {
          grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-secondary);">${ToastUI.escapeHtml(I18n.t('lab.libNoSaved'))}</div>`;
          return;
        }
        grid.innerHTML = list.map(m => `
          <div class="library-molecule-card" data-smiles="${ToastUI.escapeHtml(m.smiles || '')}" data-name="${ToastUI.escapeHtml(m.name || '')}">
            <div>
              <div class="lib-card-top"><h3>${ToastUI.escapeHtml(m.name || I18n.t('lab.libUnnamed'))}</h3><span class="lib-diff-badge" style="background:rgba(167,139,250,0.2);color:#a78bfa;">${ToastUI.escapeHtml(I18n.t('lab.libUserBadge'))}</span></div>
              <div class="lib-formula">${ChemUtils.formatFormula(m.formula)}</div>
              <div class="lib-mw">MW: ${parseFloat(m.molecular_weight || 0).toFixed(2)} g/mol</div>
            </div>
            <div class="lib-card-footer"><span class="mono" style="color:var(--text-muted);">${ToastUI.escapeHtml(m.smiles || '')}</span><span style="color:var(--accent-cyan);font-weight:700;">${ToastUI.escapeHtml(I18n.t('lab.libLoadAction'))}</span></div>
          </div>
        `).join('');
      } else {
        const filtered = library.filter(mol => {
          if (activeCategory !== 'all') {
            const cat = categories.find(c => c.id === activeCategory);
            if (cat && cat.filter && !cat.filter(mol)) return false;
          }
          if (searchQuery) {
            const q = searchQuery.toLowerCase();
            return (mol.compound_name || '').toLowerCase().includes(q) ||
                   (mol.formula || '').toLowerCase().includes(q) ||
                   (mol.iupac_name || '').toLowerCase().includes(q) ||
                   (mol.main_uses || '').toLowerCase().includes(q) ||
                   (mol.compound_category || '').toLowerCase().includes(q);
          }
          return true;
        });

        document.getElementById('lib-count-label').textContent = I18n.t('lab.libCountCatalog', { filtered: filtered.length, total: library.length });
        if (filtered.length === 0) {
          grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-secondary);">${ToastUI.escapeHtml(I18n.t('lab.libNoMatches', { query: searchQuery }))}</div>`;
          return;
        }

        grid.innerHTML = filtered.map(mol => `
          <div class="library-molecule-card" data-smiles="${ToastUI.escapeHtml(mol.smiles || '')}" data-name="${ToastUI.escapeHtml(mol.compound_name || '')}">
            <div>
              <div class="lib-card-top">
                <h3>${ToastUI.escapeHtml(mol.compound_name || I18n.t('lab.libFallbackCompound'))}</h3>
                <span class="lib-diff-badge" style="${getDiffStyle(mol.difficulty_level)}">${ToastUI.escapeHtml(ChemUtils.translateEnum(mol.difficulty_level))}</span>
              </div>
              <div class="lib-formula">${ChemUtils.formatFormula(mol.formula)}</div>
              <div class="lib-mw">MW: ${parseFloat(mol.molecular_weight || 0).toFixed(2)} g/mol</div>
              ${mol.iupac_name ? `<div class="lib-iupac" title="${ToastUI.escapeHtml(mol.iupac_name)}">${ToastUI.escapeHtml(mol.iupac_name)}</div>` : ''}
              ${mol.educational_notes ? `<div class="lib-notes">${ToastUI.escapeHtml(mol.educational_notes)}</div>` : ''}
            </div>
            <div class="lib-card-footer">
              <span style="color:var(--text-muted);text-transform:capitalize;">${ToastUI.escapeHtml(mol.compound_category || I18n.t('lab.libFallbackOrganic'))}</span>
              <span style="color:var(--accent-cyan);font-weight:700;">${ToastUI.escapeHtml(I18n.t('lab.libLoadAction'))}</span>
            </div>
          </div>
        `).join('');
      }

      grid.querySelectorAll('.library-molecule-card').forEach(card => {
        card.addEventListener('click', () => {
          loadMolecule(card.dataset.smiles, card.dataset.name);
          closeLib();
        });
      });
    }

    const onEsc = (e) => { if (e.key === 'Escape') closeLib(); };
    const closeLib = () => { document.removeEventListener('keydown', onEsc); modal.remove(); };
    document.addEventListener('keydown', onEsc);

    renderCards();

    modal.querySelectorAll('.lib-source-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        modal.querySelectorAll('.lib-source-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeSource = btn.dataset.source;
        document.getElementById('lib-category-pills').style.display = activeSource === 'user' ? 'none' : 'flex';
        if (activeSource === 'user' && userMoleculesList === null) {
          document.getElementById('lib-molecules-grid').innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-secondary);">${ToastUI.escapeHtml(I18n.t('lab.libLoadingSaved'))}</div>`;
          try { userMoleculesList = await DataLayer.getUserMolecules(true); } catch (e) { userMoleculesList = []; }
        }
        renderCards();
      });
    });

    document.getElementById('lib-search-input')?.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      renderCards();
    });

    modal.querySelectorAll('.lib-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        modal.querySelectorAll('.lib-cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.dataset.cat;
        renderCards();
      });
    });

    document.getElementById('close-library')?.addEventListener('click', closeLib);
    document.getElementById('btn-open-add-from-lib')?.addEventListener('click', () => { closeLib(); showAddMoleculeModal(); });
    modal.addEventListener('click', (e) => { if (e.target === modal) closeLib(); });
  }

  function showAddMoleculeModal() {
    document.getElementById('add-molecule-modal')?.remove();

    let initialSmiles = '';
    if (jsmeApplet) {
      try { const s = jsmeApplet.smiles(); if (s && s.trim()) initialSmiles = s.trim(); } catch (e) {}
    }

    const addSubtitle = I18n.t('lab.addSubtitleLocal');

    const modal = document.createElement('div');
    modal.id = 'add-molecule-modal';
    modal.className = 'lab-modal-backdrop';
    modal.innerHTML = `
      <div class="lab-modal-shell add-mol-shell">
        <div class="lab-modal-header">
          <div>
            <h2 style="color:var(--accent-green);">${ToastUI.escapeHtml(I18n.t('lab.addTitle'))}</h2>
            <p>${ToastUI.escapeHtml(addSubtitle)}</p>
          </div>
          <button id="close-add-mol" class="lab-modal-close" type="button">&times;</button>
        </div>

        <div class="add-mol-body">
          <div class="pubchem-box">
            <label style="color:var(--accent-cyan);font-weight:700;font-size:0.84rem;display:block;margin-bottom:8px;">${ToastUI.escapeHtml(I18n.t('lab.addPubchemLabel'))}</label>
            <div style="display:flex;gap:8px;">
              <input type="text" id="pubchem-search-name" class="form-input" placeholder="${ToastUI.escapeHtml(I18n.t('lab.addPubchemPlaceholder'))}">
              <button id="btn-pubchem-fetch" class="element-nav-btn" style="background:var(--accent-cyan);color:#060a14;border:none;font-weight:700;" type="button">${ToastUI.escapeHtml(I18n.t('lab.addSearchBtn'))}</button>
            </div>
            <div id="pubchem-status" style="margin-top:6px;font-size:0.8rem;color:var(--text-secondary);"></div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:rgba(255,255,255,0.03);border-radius:8px;border:1px solid var(--glass-border);">
            <span style="font-size:0.84rem;color:var(--text-secondary);">${ToastUI.escapeHtml(I18n.t('lab.addDrawnQuestion'))}</span>
            <button id="btn-import-from-editor" class="element-nav-btn" type="button">${ToastUI.escapeHtml(I18n.t('lab.addImportFromEditor'))}</button>
          </div>

          <div class="form-grid-2">
            <div class="form-field">
              <label for="add-mol-name">${ToastUI.escapeHtml(I18n.t('lab.addNameLabel'))}</label>
              <input type="text" id="add-mol-name" class="form-input" placeholder="${ToastUI.escapeHtml(I18n.t('lab.addNamePlaceholder'))}">
            </div>
            <div class="form-field">
              <label for="add-mol-category">${ToastUI.escapeHtml(I18n.t('lab.addCategoryLabel'))}</label>
              <select id="add-mol-category" class="form-input">
                <option value="analgesic">${ToastUI.escapeHtml(I18n.t('lab.addCatAnalgesic'))}</option>
                <option value="carbohydrate">${ToastUI.escapeHtml(I18n.t('lab.addCatCarbohydrate'))}</option>
                <option value="neurotransmitter">${ToastUI.escapeHtml(I18n.t('lab.addCatNeurotransmitter'))}</option>
                <option value="inorganic">${ToastUI.escapeHtml(I18n.t('lab.addCatInorganic'))}</option>
                <option value="aromatic">${ToastUI.escapeHtml(I18n.t('lab.addCatAromatic'))}</option>
                <option value="alkaloid">${ToastUI.escapeHtml(I18n.t('lab.addCatAlkaloid'))}</option>
                <option value="custom" selected>${ToastUI.escapeHtml(I18n.t('lab.addCatCustom'))}</option>
              </select>
            </div>
          </div>

          <div class="form-field">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
              <label for="add-mol-smiles" style="margin:0;">${ToastUI.escapeHtml(I18n.t('lab.addSmilesLabel'))}</label>
              <span id="add-mol-smiles-badge" style="font-size:0.74rem;padding:2px 8px;border-radius:99px;background:rgba(255,255,255,0.08);color:var(--text-secondary);">${ToastUI.escapeHtml(I18n.t('lab.addSmilesWaiting'))}</span>
            </div>
            <input type="text" id="add-mol-smiles" class="form-input mono" style="color:var(--accent-green);" value="${ToastUI.escapeHtml(initialSmiles)}" placeholder="e.g., CC(=O)Oc1ccccc1C(=O)O">
          </div>

          <div class="preview-calc-grid">
            <div><span style="color:var(--text-muted);display:block;">${ToastUI.escapeHtml(I18n.t('lab.addFormula'))}</span><strong id="preview-formula" class="mono" style="color:var(--accent-cyan);">--</strong></div>
            <div><span style="color:var(--text-muted);display:block;">${ToastUI.escapeHtml(I18n.t('lab.addMolarMass'))}</span><strong id="preview-mw" class="mono" style="color:var(--accent-green);">-- g/mol</strong></div>
            <div><span style="color:var(--text-muted);display:block;">${ToastUI.escapeHtml(I18n.t('lab.addHeavyAtoms'))}</span><strong id="preview-atoms">--</strong></div>
            <div><span style="color:var(--text-muted);display:block;">${ToastUI.escapeHtml(I18n.t('lab.addRings'))}</span><strong id="preview-rings">--</strong></div>
          </div>

          <div class="form-grid-2">
            <div class="form-field"><label for="add-mol-iupac">${ToastUI.escapeHtml(I18n.t('lab.addIupac'))}</label><input type="text" id="add-mol-iupac" class="form-input" placeholder="${ToastUI.escapeHtml(I18n.t('lab.addOptional'))}"></div>
            <div class="form-field">
              <label for="add-mol-difficulty">${ToastUI.escapeHtml(I18n.t('lab.addLevel'))}</label>
              <select id="add-mol-difficulty" class="form-input">
                <option value="beginner">${ToastUI.escapeHtml(I18n.t('lab.addDiffBeginner'))}</option>
                <option value="intermediate" selected>${ToastUI.escapeHtml(I18n.t('lab.addDiffIntermediate'))}</option>
                <option value="advanced">${ToastUI.escapeHtml(I18n.t('lab.addDiffAdvanced'))}</option>
              </select>
            </div>
          </div>

          <div class="form-field"><label for="add-mol-uses">${ToastUI.escapeHtml(I18n.t('lab.addUsesLabel'))}</label><input type="text" id="add-mol-uses" class="form-input" placeholder="${ToastUI.escapeHtml(I18n.t('lab.addUsesPlaceholder'))}"></div>
          <div class="form-field"><label for="add-mol-notes">${ToastUI.escapeHtml(I18n.t('lab.addNotesLabel'))}</label><textarea id="add-mol-notes" class="form-input" rows="2" placeholder="${ToastUI.escapeHtml(I18n.t('lab.addNotesPlaceholder'))}"></textarea></div>
          <div id="add-mol-error" style="color:var(--accent-red);font-size:0.84rem;display:none;"></div>
        </div>

        <div class="lab-modal-footer" style="justify-content:flex-end;">
          <button id="add-mol-cancel" class="element-nav-btn" type="button">${ToastUI.escapeHtml(I18n.t('lab.cancel'))}</button>
          <button id="add-mol-submit" class="element-nav-btn" style="background:var(--accent-green);color:#041711;border:none;font-weight:700;" type="button">${ToastUI.escapeHtml(I18n.t('lab.addSubmitBtn'))}</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const nameInput = document.getElementById('add-mol-name');
    const smilesInput = document.getElementById('add-mol-smiles');
    const badge = document.getElementById('add-mol-smiles-badge');
    const errorDiv = document.getElementById('add-mol-error');
    const submitBtn = document.getElementById('add-mol-submit');
    let calcProps = null;

    function updatePreview() {
      const s = smilesInput.value.trim();
      if (!s) {
        badge.textContent = I18n.t('lab.addSmilesWaiting');
        badge.style.color = 'var(--text-secondary)';
        calcProps = null;
        return;
      }
      const val = ChemicalValidator.validate(s);
      if (val.valid && val.properties) {
        calcProps = val.properties;
        badge.textContent = I18n.t('lab.addSmilesValid');
        badge.style.color = 'var(--accent-green)';
        errorDiv.style.display = 'none';
        document.getElementById('preview-formula').textContent = val.properties.formula;
        document.getElementById('preview-mw').textContent = val.properties.molecularWeight.toFixed(2) + ' g/mol';
        document.getElementById('preview-atoms').textContent = val.properties.numHeavyAtoms;
        document.getElementById('preview-rings').textContent = val.properties.ringCount;
      } else {
        calcProps = null;
        badge.textContent = I18n.t('lab.addSmilesInvalid');
        badge.style.color = 'var(--accent-red)';
        errorDiv.textContent = (val.errors || []).join('; ');
        errorDiv.style.display = 'block';
      }
    }

    smilesInput.addEventListener('input', updatePreview);
    if (initialSmiles) updatePreview();

    const pubchemBtn = document.getElementById('btn-pubchem-fetch');
    const pubchemInput = document.getElementById('pubchem-search-name');
    const pubchemStatus = document.getElementById('pubchem-status');

    async function fetchPubChem() {
      const q = pubchemInput.value.trim();
      if (!q) return;
      pubchemBtn.disabled = true;
      pubchemStatus.style.color = 'var(--accent-cyan)';
      pubchemStatus.textContent = I18n.t('lab.addPubchemQuerying', { query: q });
      try {
        const resp = await fetch(`https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${encodeURIComponent(q)}/property/Title,IUPACName,MolecularFormula,MolecularWeight,CanonicalSMILES/JSON`);
        if (!resp.ok) throw new Error(I18n.t('lab.addPubchemNotFoundErr'));
        const data = await resp.json();
        const props = data.PropertyTable?.Properties?.[0];
        if (!props) throw new Error(I18n.t('lab.addPubchemEmptyErr'));

        if (!nameInput.value.trim()) nameInput.value = props.Title || q;
        if (props.IUPACName) document.getElementById('add-mol-iupac').value = props.IUPACName;
        if (props.CanonicalSMILES) {
          smilesInput.value = props.CanonicalSMILES;
          updatePreview();
        }
        pubchemStatus.style.color = 'var(--accent-green)';
        pubchemStatus.textContent = I18n.t('lab.addPubchemImported', {
          title: props.Title || q,
          formula: props.MolecularFormula || ''
        });
      } catch (err) {
        pubchemStatus.style.color = 'var(--accent-red)';
        pubchemStatus.textContent = I18n.t('lab.addPubchemNotFoundStatus', { msg: err.message });
      } finally {
        pubchemBtn.disabled = false;
      }
    }

    pubchemBtn.addEventListener('click', fetchPubChem);
    pubchemInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') fetchPubChem(); });

    document.getElementById('btn-import-from-editor').addEventListener('click', () => {
      if (!jsmeApplet) return;
      try {
        const s = jsmeApplet.smiles();
        if (s && s.trim()) { smilesInput.value = s.trim(); updatePreview(); }
        else ToastUI.show('warning', I18n.t('lab.addEmptyEditorTitle'), I18n.t('lab.addEmptyEditorMsg'));
      } catch (e) {
        ToastUI.show('error', I18n.t('common.error'), e.message);
      }
    });

    const closeAdd = () => modal.remove();
    document.getElementById('close-add-mol').addEventListener('click', closeAdd);
    document.getElementById('add-mol-cancel').addEventListener('click', closeAdd);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeAdd(); });

    submitBtn.addEventListener('click', async () => {
      const name = nameInput.value.trim();
      const smiles = smilesInput.value.trim();
      if (!name || !smiles) {
        errorDiv.textContent = I18n.t('lab.addRequiredErr');
        errorDiv.style.display = 'block';
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = I18n.t('lab.addSavingBtn');

      const formula = calcProps?.formula || '';
      const mw = calcProps?.molecularWeight || 0;
      const category = document.getElementById('add-mol-category').value;

      // Automatically derive elements_composition from the formula
      const elementsList = AppStore.getDatabase()?.elementos || [];
      const syms = ChemUtils.parseFormulaElements(formula);
      const compIds = syms
        .map(sym => elementsList.find(e => e.symbol === sym)?.element_id)
        .filter(Boolean)
        .sort((a, b) => a - b)
        .join(',');
      const hasAromatic = /[cnops]/.test(smiles);

      const moleculeData = {
        compound_name: name,
        smiles,
        formula,
        molecular_weight: mw,
        exact_mass: mw,
        compound_category: category,
        difficulty_level: document.getElementById('add-mol-difficulty').value,
        iupac_name: document.getElementById('add-mol-iupac').value.trim(),
        main_uses: document.getElementById('add-mol-uses').value.trim(),
        educational_notes: document.getElementById('add-mol-notes').value.trim(),
        structure_type: category === 'inorganic' ? 'inorganic' : 'organic',
        elements_composition: compIds,
        has_aromatic_ring: hasAromatic
      };

      try {
        const result = await DataLayer.addMoleculeToLibrary(moleculeData);
        if (result && result.success) {
          const db = AppStore.getDatabase();
          if (db) {
            db.biblioteca_molecular = db.biblioteca_molecular || [];
            db.biblioteca_molecular.push(result.molecule || moleculeData);
          }
          ToastUI.show('success', I18n.t('lab.addRegisteredTitle'), I18n.t('lab.addRegisteredMsg', { name }));
          closeAdd();
          loadMolecule(smiles, name);
        } else {
          throw new Error(result?.error || I18n.t('lab.addSaveError'));
        }
      } catch (err) {
        errorDiv.textContent = err.message;
        errorDiv.style.display = 'block';
        submitBtn.disabled = false;
        submitBtn.textContent = I18n.t('lab.addSubmitBtn');
      }
    });
  }

  function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    logMessage('success', I18n.t('lab.exportDownloaded', { filename }));
  }

  function generateFilename(ext) {
    const name = AppStore.getState().labMolecule?.formula || 'molecule';
    return `${name}_${new Date().toISOString().slice(0, 10)}.${ext}`;
  }

  function exportAsSMILES() {
    if (!currentMolecule) { ToastUI.show('warning', I18n.t('lab.exportNoMolTitle'), I18n.t('lab.exportNoMolMsg')); return; }
    if (navigator.clipboard) {
      navigator.clipboard.writeText(currentMolecule).then(() => {
        ToastUI.show('success', I18n.t('lab.exportSmilesCopied'), currentMolecule);
      });
    } else {
      logMessage('info', 'SMILES: ' + currentMolecule);
    }
  }

  async function exportAsMOL() {
    if (!currentMolecule) { ToastUI.show('warning', I18n.t('lab.exportNoMolTitle'), I18n.t('lab.exportNoMolMsg')); return; }
    if (lastMolBlock && lastMolBlock.includes('M  END')) {
      downloadFile(lastMolBlock, generateFilename('mol'), 'chemical/x-mdl-molfile');
      return;
    }
    const res = await resolve3DSDF(currentMolecule);
    if (res?.success && res.sdf) {
      lastMolBlock = res.sdf.split('$$$$')[0].trim();
      downloadFile(lastMolBlock, generateFilename('mol'), 'chemical/x-mdl-molfile');
    } else {
      ToastUI.show('error', I18n.t('common.error'), I18n.t('lab.exportMolError'));
    }
  }

  async function exportAsSDF() {
    if (!currentMolecule) { ToastUI.show('warning', I18n.t('lab.exportNoMolTitle'), I18n.t('lab.exportNoMolMsg')); return; }
    const res = await resolve3DSDF(currentMolecule);
    if (res?.success && res.sdf) {
      let sdf = res.sdf;
      if (!sdf.includes('$$$$')) sdf += '\n$$$$\n';
      downloadFile(sdf, generateFilename('sdf'), 'chemical/x-mdl-sdfile');
    } else {
      ToastUI.show('error', I18n.t('common.error'), I18n.t('lab.exportSdfError'));
    }
  }

  function exportAsPNG() {
    if (!viewer3D) { ToastUI.show('warning', I18n.t('lab.exportViewerNotReady'), I18n.t('lab.exportLoadFirst')); return; }
    try {
      const pngURI = viewer3D.pngURI();
      const a = document.createElement('a');
      a.href = pngURI;
      a.download = generateFilename('png');
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      logMessage('success', I18n.t('lab.exportPngDone'));
    } catch (e) {
      ToastUI.show('error', I18n.t('lab.exportPngError'), e.message);
    }
  }

  function onLanguageChange() {
    if (editorStatusState === 'loading' || editorStatusState === 'offline') {
      renderEditorPlaceholder(editorStatusState);
    }
    const labMol = AppStore.getState().labMolecule;
    if (labMol) {
      const atomsEl = document.getElementById('prop-atoms');
      if (atomsEl) {
        atomsEl.textContent = I18n.t('lab.atomsAndRings', { atoms: labMol.numAtoms, rings: labMol.ringCount || 0 });
      }
    }
    if (document.querySelector('.molecule-library-modal')) {
      showMoleculeLibrary();
    }
    if (document.getElementById('save-molecule-modal')) {
      saveMolecule();
    }
    if (document.getElementById('add-molecule-modal')) {
      showAddMoleculeModal();
    }
  }

  return {
    init,
    get isInitialized() { return isInitialized; },
    set isInitialized(v) { isInitialized = v; },
    openMoleculeInLab,
    refreshViewer,
    analyzeMolecule,
    clearEditor,
    loadMolecule,
    saveMolecule,
    showMoleculeLibrary,
    showAddMoleculeModal,
    onJSMEChange,
    onLanguageChange
  };
})();

window.LaboratoryUI = LaboratoryUI;
window.jsme_onchange_proxy = function() {
  if (window.LaboratoryUI?.onJSMEChange) window.LaboratoryUI.onJSMEChange();
};
window.jsmeOnLoad = function() {};

/* === src/js/06_compare.js === */
/**
   * ==========================================================================
   * ELEMENTAL CORE v2.0 — Comparison Mode (VS Mode + Dual 3D Bohr Atoms)
   * ==========================================================================
   */
  if (typeof I18n !== 'undefined' && I18n.registerTranslations) {
    I18n.registerTranslations(
      {
        'compare.selectBTitle': 'Select Element B',
        'compare.selectBMsg': '{name} ({symbol}) ready in slot A.',
        'compare.na': 'N/A',
        'compare.antiquity': 'Antiquity',
        'compare.propertyCol': 'Property',
        'compare.propAtomicMass': 'Atomic Mass',
        'compare.propCategory': 'Category',
        'compare.propState25': 'State (25 °C)',
        'compare.propBlockGroupPeriod': 'Block / Group / Period',
        'compare.propElectroneg': 'Electronegativity',
        'compare.propFirstIonization': '1st Ionization Energy',
        'compare.propAtomicCovRadius': 'Atomic / Covalent Radius',
        'compare.propDensity': 'Density',
        'compare.propMeltingPoint': 'Melting Point',
        'compare.propBoilingPoint': 'Boiling Point',
        'compare.propCrystalStruct': 'Crystal Structure',
        'compare.propThermalCond': 'Thermal Conductivity',
        'compare.propOxidationStates': 'Oxidation States',
        'compare.propDiscoveryYear': 'Discovery Year',
        'compare.barAtomicMass': 'Atomic Mass',
        'compare.barMeltingPoint': 'Melting Point',
        'compare.barBoilingPoint': 'Boiling Point',
        'compare.barDensity': 'Density',
        'compare.barFirstIonization': '1st Ionization',
        'compare.radarElectroneg': 'Electroneg.',
        'compare.radarMass': 'Mass',
        'compare.radarRadius': 'Atomic Rad.',
        'compare.radarIonization': 'Ionization',
        'compare.radarPeriod': 'Period',
        'compare.radarGroup': 'Group',
        'compare.viewer3dUnavailable': '3D viewer unavailable',
        'compare.simSameFamily': 'Belong to the same chemical family ({cat})',
        'compare.diffFamily': 'Chemical family: {symA} is {catA} vs {symB} is {catB}',
        'compare.simSameBlock': 'Share the same orbital block ({block})',
        'compare.diffBlock': 'Orbital block: {blockA} vs {blockB}',
        'compare.simSameState': 'Same physical state at 25 °C ({state})',
        'compare.diffState': 'State at 25 °C: {stateA} vs {stateB}',
        'compare.simSameGroup': 'Located in the same group ({group}), exhibiting similar valence',
        'compare.diffGroup': 'Periodic group: {groupA} vs {groupB}',
        'compare.simSamePeriod': 'Share period {period} (equal number of electron shells)',
        'compare.diffPeriod': 'Period: {periodA} vs {periodB}',
        'compare.diffHeavier': '{name} is {diff} u ({ratio}×) heavier',
        'compare.simCloseEn': 'Very close electronegativity (Δ = {diff})',
        'compare.diffLargeEn': 'Large electronegativity difference (Δ = {diff}, potential ionic bond)',
        'compare.diffModEn': 'Moderate electronegativity difference (Δ = {diff})',
        'compare.noMajorSims': 'No major structural matches.',
        'compare.highlyEquivalent': 'Highly equivalent elements.',
        'compare.battleAtomicMass': 'Atomic Mass',
        'compare.battleElectroneg': 'Electronegativity',
        'compare.battleFirstIon': '1st Ionization Energy',
        'compare.battleMeltingPoint': 'Melting Point',
        'compare.battleDensity': 'Density',
        'compare.battleAtomicRadius': 'Atomic Radius',
        'compare.battleWinsPill': '🏆 Wins',
        'compare.battleWinnerSummary': '🏆 Quantitative Winner: {name} ({symbol}) — {wins} to {losses}',
        'compare.battleTieSummary': '🤝 Technical Tie ({winsA} – {winsB})'
      },
      {
        'compare.selectBTitle': 'Selecciona el Elemento B',
        'compare.selectBMsg': '{name} ({symbol}) listo en el espacio A.',
        'compare.na': 'N/D',
        'compare.antiquity': 'Antigüedad',
        'compare.propertyCol': 'Propiedad',
        'compare.propAtomicMass': 'Masa Atómica',
        'compare.propCategory': 'Categoría',
        'compare.propState25': 'Estado (25 °C)',
        'compare.propBlockGroupPeriod': 'Bloque / Grupo / Período',
        'compare.propElectroneg': 'Electronegatividad',
        'compare.propFirstIonization': '1ª Energía Ionización',
        'compare.propAtomicCovRadius': 'Radio Atómico / Covalente',
        'compare.propDensity': 'Densidad',
        'compare.propMeltingPoint': 'Punto de Fusión',
        'compare.propBoilingPoint': 'Punto de Ebullición',
        'compare.propCrystalStruct': 'Estructura Cristalina',
        'compare.propThermalCond': 'Conductividad Térmica',
        'compare.propOxidationStates': 'Estados de Oxidación',
        'compare.propDiscoveryYear': 'Año Descubrimiento',
        'compare.barAtomicMass': 'Masa Atómica',
        'compare.barMeltingPoint': 'Punto Fusión',
        'compare.barBoilingPoint': 'Punto Ebullición',
        'compare.barDensity': 'Densidad',
        'compare.barFirstIonization': '1ª Ionización',
        'compare.radarElectroneg': 'Electroneg.',
        'compare.radarMass': 'Masa',
        'compare.radarRadius': 'Radio Atóm.',
        'compare.radarIonization': 'Ionización',
        'compare.radarPeriod': 'Período',
        'compare.radarGroup': 'Grupo',
        'compare.viewer3dUnavailable': 'Visor 3D no disponible',
        'compare.simSameFamily': 'Pertenecen a la misma familia química ({cat})',
        'compare.diffFamily': 'Familia química: {symA} es {catA} vs {symB} es {catB}',
        'compare.simSameBlock': 'Comparten el mismo bloque orbital ({block})',
        'compare.diffBlock': 'Bloque orbital: {blockA} vs {blockB}',
        'compare.simSameState': 'Mismo estado físico a 25 °C ({state})',
        'compare.diffState': 'Estado a 25 °C: {stateA} vs {stateB}',
        'compare.simSameGroup': 'Ubicados en el mismo grupo ({group}), por lo que exhiben valencia similar',
        'compare.diffGroup': 'Grupo periódico: {groupA} vs {groupB}',
        'compare.simSamePeriod': 'Comparten el período {period} (igual número de capas electrónicas)',
        'compare.diffPeriod': 'Período: {periodA} vs {periodB}',
        'compare.diffHeavier': '{name} es {diff} u ({ratio}×) más pesado',
        'compare.simCloseEn': 'Electronegatividad muy próxima (Δ = {diff})',
        'compare.diffLargeEn': 'Gran diferencia de electronegatividad (Δ = {diff}, potencial enlace iónico)',
        'compare.diffModEn': 'Diferencia de electronegatividad moderada (Δ = {diff})',
        'compare.noMajorSims': 'Sin coincidencias estructurales mayores.',
        'compare.highlyEquivalent': 'Elementos altamente equivalentes.',
        'compare.battleAtomicMass': 'Masa Atómica',
        'compare.battleElectroneg': 'Electronegatividad',
        'compare.battleFirstIon': '1ª Energía Ionización',
        'compare.battleMeltingPoint': 'Punto de Fusión',
        'compare.battleDensity': 'Densidad',
        'compare.battleAtomicRadius': 'Radio Atómico',
        'compare.battleWinsPill': '🏆 Gana',
        'compare.battleWinnerSummary': '🏆 Ganador Cuantitativo: {name} ({symbol}) — {wins} a {losses}',
        'compare.battleTieSummary': '🤝 Empate Técnico ({winsA} – {winsB})'
      }
    );
  }

  const ComparisonModeUI = (function () {
    let elementA = null;
    let elementB = null;
    let chartsInstances = { bar: null, radar: null };
    let viewers3D = { a: null, b: null };
    let isInitialized = false;

    function init() {
      if (isInitialized) return;
      setupSearchInputs();
      setupButtons();
      setupPresetDuels();
      isInitialized = true;
    }

    function getLocalizedEl(el) {
      if (!el) return null;
      return I18n.getLocalizedRecord('elementos', AppStore.getElement(el.element_id) || el);
    }

    /**
     * Allows opening comparison mode with a preselected element from the modal
     */
    function openWith(elementId, elementIdB = null) {
      if (typeof switchView === 'function') switchView('comparison-view');
      if (!isInitialized) init();

      selectElement('a', elementId);
      if (elementIdB) {
        selectElement('b', elementIdB);
      } else if (elementB && Number(elementB.element_id) === Number(elementId)) {
        elementB = null;
        const badgeB = document.getElementById('vs-selected-b');
        if (badgeB) badgeB.innerHTML = '';
        updateCompareButton();
      }
      if (elementA && elementB) {
        renderComparison();
      } else if (elementA) {
        document.getElementById('vs-search-b')?.focus();
        ToastUI.show(
          'info',
          I18n.t('compare.selectBTitle'),
          I18n.t('compare.selectBMsg', { name: I18n.getElementName(elementA), symbol: elementA.symbol })
        );
      }
    }

    function setupPresetDuels() {
      document.querySelectorAll('.vs-preset-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          selectElement('a', parseInt(btn.dataset.a, 10));
          selectElement('b', parseInt(btn.dataset.b, 10));
          renderComparison();
        });
      });
    }

    function setupSearchInputs() {
      const searchA = document.getElementById('vs-search-a');
      const searchB = document.getElementById('vs-search-b');

      searchA?.addEventListener('input', (e) => handleSearch(e.target.value, 'a'));
      searchB?.addEventListener('input', (e) => handleSearch(e.target.value, 'b'));

      document.addEventListener('click', (e) => {
        if (!e.target.closest('.vs-search-container')) {
          document.querySelectorAll('.vs-suggestions').forEach(s => s.classList.add('hidden'));
        }
      });
    }

    function handleSearch(query, slot) {
      const box = document.getElementById(`vs-suggestions-${slot}`);
      if (!box) return;
      const q = String(query || '').trim().toLowerCase();
      if (!q) { box.classList.add('hidden'); return; }

      const elements = I18n.getLocalizedList('elementos', AppStore.getDatabase()?.elementos || []);
      const results = elements.filter(el =>
        el.symbol.toLowerCase().startsWith(q) ||
        (el.name_en || '').toLowerCase().includes(q) ||
        (el.name_es || '').toLowerCase().includes(q) ||
        String(el.element_id) === q
      ).slice(0, 8);

      if (results.length === 0) { box.classList.add('hidden'); return; }

      box.innerHTML = results.map(el => `
      <div class="vs-suggestion-item" data-id="${el.element_id}" data-slot="${slot}">
        <span class="symbol">${el.symbol}</span>
        <span>${ToastUI.escapeHtml(I18n.getElementName(el))}</span>
        <span class="mono" style="color:var(--text-muted);margin-left:auto;">Z=${el.element_id}</span>
      </div>
    `).join('');
      box.classList.remove('hidden');

      box.querySelectorAll('.vs-suggestion-item').forEach(item => {
        item.addEventListener('click', () => {
          selectElement(item.dataset.slot, parseInt(item.dataset.id, 10));
          box.classList.add('hidden');
        });
      });
    }

    function selectElement(slot, elementId) {
      const rawElement = AppStore.getElement(elementId);
      const element = I18n.getLocalizedRecord('elementos', rawElement);
      if (!element) return;

      if (slot === 'a') {
        elementA = element;
        const inp = document.getElementById('vs-search-a');
        if (inp) inp.value = '';
        renderSelectedBadge('a', element);
      } else {
        elementB = element;
        const inp = document.getElementById('vs-search-b');
        if (inp) inp.value = '';
        renderSelectedBadge('b', element);
      }
      updateCompareButton();
    }

    function renderSelectedBadge(slot, element) {
      const container = document.getElementById(`vs-selected-${slot}`);
      if (!container || !element) return;
      container.innerHTML = `
      <div class="badge element-${slot}">
        <strong>${element.symbol}</strong>
        <span>${ToastUI.escapeHtml(I18n.getElementName(element))}</span>
        <span class="mono" style="opacity:0.75;">Z=${element.element_id}</span>
      </div>
    `;
    }

    function updateCompareButton() {
      const btn = document.getElementById('vs-compare-btn');
      if (btn) {
        btn.disabled = !(elementA && elementB && Number(elementA.element_id) !== Number(elementB.element_id));
      }
    }

    function setupButtons() {
      document.getElementById('vs-compare-btn')?.addEventListener('click', () => renderComparison(true));
      document.getElementById('vs-swap-btn')?.addEventListener('click', swapElements);
      document.getElementById('vs-random-btn')?.addEventListener('click', randomComparison);
      document.getElementById('vs-sync-rotation')?.addEventListener('change', () => {
        if (viewers3D.a && viewers3D.b && document.getElementById('vs-sync-rotation').checked) {
          viewers3D.b.setAngle(viewers3D.a.getAngle());
        }
      });
    }

    function swapElements() {
      const tmp = elementA;
      elementA = elementB;
      elementB = tmp;
      if (elementA) renderSelectedBadge('a', elementA);
      else document.getElementById('vs-selected-a').innerHTML = '';
      if (elementB) renderSelectedBadge('b', elementB);
      else document.getElementById('vs-selected-b').innerHTML = '';
      updateCompareButton();
      if (!document.getElementById('vs-results')?.classList.contains('hidden') && elementA && elementB) {
        renderComparison();
      }
    }

    function randomComparison() {
      const elements = AppStore.getDatabase()?.elementos || [];
      if (elements.length < 2) return;
      const idxA = Math.floor(Math.random() * elements.length);
      let idxB = Math.floor(Math.random() * elements.length);
      while (idxB === idxA) idxB = Math.floor(Math.random() * elements.length);

      selectElement('a', elements[idxA].element_id);
      selectElement('b', elements[idxB].element_id);
      renderComparison();
    }

    function renderComparison(shouldScroll = true) {
      if (!elementA || !elementB) return;

      elementA = getLocalizedEl(elementA);
      elementB = getLocalizedEl(elementB);

      const results = document.getElementById('vs-results');
      results.classList.remove('hidden');

      renderElementCards();
      renderSimilarityScore();
      renderPropertiesTable();
      renderCharts();
      render3DModels();
      renderAnalysis();
      renderBattleMode();

      if (shouldScroll) {
        results.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    function rerenderIfOpen() {
      if (elementA) {
        elementA = getLocalizedEl(elementA);
        renderSelectedBadge('a', elementA);
      }
      if (elementB) {
        elementB = getLocalizedEl(elementB);
        renderSelectedBadge('b', elementB);
      }
      const results = document.getElementById('vs-results');
      if (results && !results.classList.contains('hidden') && elementA && elementB) {
        renderComparison(false);
      }
    }

    function renderElementCards() {
      const cardA = document.getElementById('vs-card-a');
      const cardB = document.getElementById('vs-card-b');

      const cardMarkup = (el) => {
        const c = ChemUtils.getCategoryColor(el.category);
        return `
        <div class="symbol">${el.symbol}</div>
        <div class="name">${ToastUI.escapeHtml(I18n.getElementName(el))}</div>
        <div class="number">Z = ${el.element_id} · ${parseFloat(el.atomic_mass).toFixed(3)} u</div>
        <div class="category-badge" style="background:${c}24;color:${c};border:1px solid ${c}66;">
          ${ToastUI.escapeHtml(ChemUtils.getCategoryName(el.category))}
        </div>
      `;
      };

      if (cardA) cardA.innerHTML = cardMarkup(elementA);
      if (cardB) cardB.innerHTML = cardMarkup(elementB);
    }

    function renderSimilarityScore() {
      const score = calculateSimilarity(elementA, elementB);
      const valEl = document.querySelector('#vs-similarity-score .score-value');
      const arcEl = document.getElementById('vs-score-arc');
      if (valEl) valEl.textContent = `${score}%`;
      if (arcEl) {
        const circumference = 2 * Math.PI * 52;
        arcEl.style.strokeDashoffset = circumference - (score / 100) * circumference;
      }
    }

    function calculateSimilarity(a, b) {
      let score = 0;
      if (ChemUtils.normalizeCategory(a.category) === ChemUtils.normalizeCategory(b.category)) score += 25;
      if (Number(a.group_number) === Number(b.group_number)) score += 12;
      if (Number(a.period_number) === Number(b.period_number)) score += 10;
      if (String(a.state_at_stp).toLowerCase() === String(b.state_at_stp).toLowerCase()) score += 10;
      if (String(a.block).toLowerCase() === String(b.block).toLowerCase()) score += 10;
      if (ChemUtils.isRadioactiveElement(a.element_id) === ChemUtils.isRadioactiveElement(b.element_id)) score += 5;

      const massA = parseFloat(a.atomic_mass) || 0, massB = parseFloat(b.atomic_mass) || 0;
      if (massA > 0 && massB > 0) score += Math.round((1 - Math.abs(massA - massB) / Math.max(massA, massB)) * 10);

      const enA = parseFloat(a.electronegativity) || 0, enB = parseFloat(b.electronegativity) || 0;
      if (enA > 0 && enB > 0) score += Math.round(Math.max(0, 1 - Math.abs(enA - enB) / 4) * 10);

      const isMetA = ChemUtils.normalizeCategory(a.category).includes('metal') && ChemUtils.normalizeCategory(a.category) !== 'non_metal';
      const isMetB = ChemUtils.normalizeCategory(b.category).includes('metal') && ChemUtils.normalizeCategory(b.category) !== 'non_metal';
      if (isMetA === isMetB) score += 8;

      return Math.min(100, Math.round(score));
    }

    function renderPropertiesTable() {
      const container = document.getElementById('vs-properties-table');
      if (!container) return;

      const chemA = I18n.getLocalizedRecord('quimica_avanzada', AppStore.getRelated('quimica_avanzada', elementA.element_id)) || {};
      const chemB = I18n.getLocalizedRecord('quimica_avanzada', AppStore.getRelated('quimica_avanzada', elementB.element_id)) || {};
      const histA = I18n.getLocalizedRecord('historia', AppStore.getRelated('historia', elementA.element_id)) || {};
      const histB = I18n.getLocalizedRecord('historia', AppStore.getRelated('historia', elementB.element_id)) || {};
      const na = I18n.t('compare.na');
      const ant = I18n.t('compare.antiquity');

      const rows = [
        { label: I18n.t('compare.propAtomicMass'), valA: `${parseFloat(elementA.atomic_mass).toFixed(4)} u`, valB: `${parseFloat(elementB.atomic_mass).toFixed(4)} u`, numA: parseFloat(elementA.atomic_mass), numB: parseFloat(elementB.atomic_mass) },
        { label: I18n.t('compare.propCategory'), valA: ChemUtils.getCategoryName(elementA.category), valB: ChemUtils.getCategoryName(elementB.category) },
        { label: I18n.t('compare.propState25'), valA: ChemUtils.translateState(elementA.state_at_stp), valB: ChemUtils.translateState(elementB.state_at_stp) },
        { label: I18n.t('compare.propBlockGroupPeriod'), valA: `${String(elementA.block).toUpperCase()} · G${elementA.group_number} · P${elementA.period_number}`, valB: `${String(elementB.block).toUpperCase()} · G${elementB.group_number} · P${elementB.period_number}` },
        { label: I18n.t('compare.propElectroneg'), valA: elementA.electronegativity || na, valB: elementB.electronegativity || na, numA: parseFloat(elementA.electronegativity), numB: parseFloat(elementB.electronegativity) },
        { label: I18n.t('compare.propFirstIonization'), valA: elementA.first_ionization ? `${elementA.first_ionization} kJ/mol` : na, valB: elementB.first_ionization ? `${elementB.first_ionization} kJ/mol` : na, numA: parseFloat(elementA.first_ionization), numB: parseFloat(elementB.first_ionization) },
        { label: I18n.t('compare.propAtomicCovRadius'), valA: `${elementA.atomic_radius || '--'} / ${elementA.covalent_radius || '--'} pm`, valB: `${elementB.atomic_radius || '--'} / ${elementB.covalent_radius || '--'} pm` },
        { label: I18n.t('compare.propDensity'), valA: elementA.density ? `${elementA.density} g/cm³` : na, valB: elementB.density ? `${elementB.density} g/cm³` : na, numA: parseFloat(elementA.density), numB: parseFloat(elementB.density) },
        { label: I18n.t('compare.propMeltingPoint'), valA: elementA.melting_point ? `${elementA.melting_point} K (${(elementA.melting_point - 273.15).toFixed(1)} °C)` : na, valB: elementB.melting_point ? `${elementB.melting_point} K (${(elementB.melting_point - 273.15).toFixed(1)} °C)` : na },
        { label: I18n.t('compare.propBoilingPoint'), valA: elementA.boiling_point ? `${elementA.boiling_point} K (${(elementA.boiling_point - 273.15).toFixed(1)} °C)` : na, valB: elementB.boiling_point ? `${elementB.boiling_point} K (${(elementB.boiling_point - 273.15).toFixed(1)} °C)` : na },
        { label: I18n.t('compare.propCrystalStruct'), valA: elementA.crystal_structure || na, valB: elementB.crystal_structure || na },
        { label: I18n.t('compare.propThermalCond'), valA: elementA.thermal_conductivity ? `${elementA.thermal_conductivity} W/m·K` : na, valB: elementB.thermal_conductivity ? `${elementB.thermal_conductivity} W/m·K` : na },
        { label: I18n.t('compare.propOxidationStates'), valA: chemA.oxidation_states || na, valB: chemB.oxidation_states || na },
        { label: I18n.t('compare.propDiscoveryYear'), valA: Number(histA.discovery_year) === 0 ? ant : (histA.discovery_year || na), valB: Number(histB.discovery_year) === 0 ? ant : (histB.discovery_year || na) }
      ];

      const header = `
      <div class="vs-property-header-row">
        <div style="text-align:right;color:#38bdf8;">${elementA.symbol} (${ToastUI.escapeHtml(I18n.getElementName(elementA))})</div>
        <div style="text-align:center;">${ToastUI.escapeHtml(I18n.t('compare.propertyCol'))}</div>
        <div style="text-align:left;color:#f59e0b;">${elementB.symbol} (${ToastUI.escapeHtml(I18n.getElementName(elementB))})</div>
      </div>
    `;

      container.innerHTML = header + rows.map(r => {
        const winA = r.numA && r.numB && r.numA > r.numB;
        const winB = r.numA && r.numB && r.numB > r.numA;
        return `
        <div class="vs-property-row">
          <div class="value-a ${winA ? 'vs-val-winner' : ''}">${ToastUI.escapeHtml(String(r.valA))}</div>
          <div class="label">${ToastUI.escapeHtml(r.label)}</div>
          <div class="value-b ${winB ? 'vs-val-winner' : ''}">${ToastUI.escapeHtml(String(r.valB))}</div>
        </div>
      `;
      }).join('');
    }

    function renderCharts() {
      if (typeof Chart === 'undefined') return;
      renderBarChart();
      renderRadarChart();
    }

    function renderBarChart() {
      const canvas = document.getElementById('vs-chart-bar');
      if (!canvas) return;
      if (chartsInstances.bar) chartsInstances.bar.destroy();

      const metrics = [
        { label: I18n.t('compare.barAtomicMass'), rawA: parseFloat(elementA.atomic_mass) || 0, rawB: parseFloat(elementB.atomic_mass) || 0, unit: 'u' },
        { label: I18n.t('compare.barMeltingPoint'), rawA: parseFloat(elementA.melting_point) || 0, rawB: parseFloat(elementB.melting_point) || 0, unit: 'K' },
        { label: I18n.t('compare.barBoilingPoint'), rawA: parseFloat(elementA.boiling_point) || 0, rawB: parseFloat(elementB.boiling_point) || 0, unit: 'K' },
        { label: I18n.t('compare.barDensity'), rawA: parseFloat(elementA.density) || 0, rawB: parseFloat(elementB.density) || 0, unit: 'g/cm³' },
        { label: I18n.t('compare.barFirstIonization'), rawA: parseFloat(elementA.first_ionization) || 0, rawB: parseFloat(elementB.first_ionization) || 0, unit: 'kJ/mol' }
      ];

      // Normalize each bar to 100% of max(A, B) so all scales remain legible
      const normA = metrics.map(m => {
        const mx = Math.max(m.rawA, m.rawB);
        return mx > 0 ? Number(((m.rawA / mx) * 100).toFixed(1)) : 0;
      });
      const normB = metrics.map(m => {
        const mx = Math.max(m.rawA, m.rawB);
        return mx > 0 ? Number(((m.rawB / mx) * 100).toFixed(1)) : 0;
      });

      const na = I18n.t('compare.na');
      chartsInstances.bar = new Chart(canvas, {
        type: 'bar',
        data: {
          labels: metrics.map(m => m.label),
          datasets: [
            { label: elementA.symbol, data: normA, backgroundColor: 'rgba(56, 189, 248, 0.72)', borderColor: '#38bdf8', borderWidth: 1.5, borderRadius: 4 },
            { label: elementB.symbol, data: normB, backgroundColor: 'rgba(245, 158, 11, 0.72)', borderColor: '#f59e0b', borderWidth: 1.5, borderRadius: 4 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          indexAxis: 'y',
          plugins: {
            legend: { labels: { color: '#cbd5e1', font: { family: 'Inter' } } },
            tooltip: {
              callbacks: {
                label: (ctx) => {
                  const m = metrics[ctx.dataIndex];
                  const realVal = ctx.datasetIndex === 0 ? m.rawA : m.rawB;
                  return `${ctx.dataset.label}: ${realVal ? realVal + ' ' + m.unit : na} (${ctx.parsed.x}%)`;
                }
              }
            }
          },
          scales: {
            x: { min: 0, max: 100, ticks: { color: '#94a3b8', callback: v => v + '%' }, grid: { color: 'rgba(148,163,184,0.1)' } },
            y: { ticks: { color: '#cbd5e1' }, grid: { display: false } }
          }
        }
      });
    }

    function renderRadarChart() {
      const canvas = document.getElementById('vs-chart-radar');
      if (!canvas) return;
      if (chartsInstances.radar) chartsInstances.radar.destroy();

      const axes = [
        { label: I18n.t('compare.radarElectroneg'), vA: parseFloat(elementA.electronegativity) || 0, vB: parseFloat(elementB.electronegativity) || 0, max: 4.0, unit: '' },
        { label: I18n.t('compare.radarMass'), vA: parseFloat(elementA.atomic_mass) || 0, vB: parseFloat(elementB.atomic_mass) || 0, max: 295, unit: 'u' },
        { label: I18n.t('compare.radarRadius'), vA: parseFloat(elementA.atomic_radius) || 0, vB: parseFloat(elementB.atomic_radius) || 0, max: 350, unit: 'pm' },
        { label: I18n.t('compare.radarIonization'), vA: parseFloat(elementA.first_ionization) || 0, vB: parseFloat(elementB.first_ionization) || 0, max: 2400, unit: 'kJ/mol' },
        { label: I18n.t('compare.radarPeriod'), vA: parseFloat(elementA.period_number) || 0, vB: parseFloat(elementB.period_number) || 0, max: 7, unit: '' },
        { label: I18n.t('compare.radarGroup'), vA: parseFloat(elementA.group_number) || 0, vB: parseFloat(elementB.group_number) || 0, max: 18, unit: '' }
      ];

      const na = I18n.t('compare.na');
      chartsInstances.radar = new Chart(canvas, {
        type: 'radar',
        data: {
          labels: axes.map(a => a.label),
          datasets: [
            {
              label: elementA.symbol,
              data: axes.map(a => Math.min(100, (a.vA / a.max) * 100)),
              backgroundColor: 'rgba(56, 189, 248, 0.25)',
              borderColor: '#38bdf8',
              borderWidth: 2,
              pointBackgroundColor: '#38bdf8'
            },
            {
              label: elementB.symbol,
              data: axes.map(a => Math.min(100, (a.vB / a.max) * 100)),
              backgroundColor: 'rgba(245, 158, 11, 0.25)',
              borderColor: '#f59e0b',
              borderWidth: 2,
              pointBackgroundColor: '#f59e0b'
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { labels: { color: '#cbd5e1' } },
            tooltip: {
              callbacks: {
                label: (ctx) => {
                  const a = axes[ctx.dataIndex];
                  const raw = ctx.datasetIndex === 0 ? a.vA : a.vB;
                  return `${ctx.dataset.label}: ${raw ? raw + (a.unit ? ' ' + a.unit : '') : na}`;
                }
              }
            }
          },
          scales: {
            r: {
              min: 0, max: 100,
              ticks: { display: false },
              grid: { color: 'rgba(148,163,184,0.14)' },
              angleLines: { color: 'rgba(148,163,184,0.14)' },
              pointLabels: { color: '#cbd5e1', font: { size: 11 } }
            }
          }
        }
      });
    }

    /**
     * Renders two real Three.js 3D Bohr atoms with optional synchronized rotation
     */
    async function render3DModels() {
      const titleA = document.getElementById('vs-3d-title-a');
      const titleB = document.getElementById('vs-3d-title-b');
      if (titleA) titleA.innerHTML = `<span style="color:#38bdf8;">${elementA.symbol}</span> · ${ToastUI.escapeHtml(I18n.getElementName(elementA))} (${ChemUtils.parseElectronShells(elementA).join(', ')})`;
      if (titleB) titleB.innerHTML = `<span style="color:#f59e0b;">${elementB.symbol}</span> · ${ToastUI.escapeHtml(I18n.getElementName(elementB))} (${ChemUtils.parseElectronShells(elementB).join(', ')})`;

      if (viewers3D.a) { viewers3D.a.cleanup(); viewers3D.a = null; }
      if (viewers3D.b) { viewers3D.b.cleanup(); viewers3D.b = null; }

      try {
        await LibraryLoader.loadThreeJS();
        requestAnimationFrame(() => {
          viewers3D.a = mountMiniAtom3D(document.getElementById('vs-atom-3d-a'), elementA, 0x38bdf8, 'a');
          viewers3D.b = mountMiniAtom3D(document.getElementById('vs-atom-3d-b'), elementB, 0xf59e0b, 'b');
        });
      } catch (e) {
        const boxA = document.getElementById('vs-atom-3d-a');
        if (boxA) boxA.innerHTML = `<div style="padding:40px;text-align:center;color:var(--text-secondary);">${ToastUI.escapeHtml(I18n.t('compare.viewer3dUnavailable'))}</div>`;
      }
    }

    function mountMiniAtom3D(container, element, accentHex, slot) {
      if (!container || typeof THREE === 'undefined') return null;
      container.innerHTML = '';

      const shells = ChemUtils.parseElectronShells(element);
      const width = container.clientWidth || 440;
      const height = container.clientHeight || 340;

      let scene = new THREE.Scene();
      scene.background = new THREE.Color(0x060a14);

      const maxR = 2.0 + shells.length * 1.45;
      const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 500);
      camera.position.set(0, maxR * 0.55, Math.max(11, maxR * 1.45));

      let renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      container.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xffffff, 0.75));
      const pl = new THREE.PointLight(accentHex, 1.3, 100);
      pl.position.set(10, 12, 10);
      scene.add(pl);

      const rootGroup = new THREE.Group();
      const nucleus = new THREE.Mesh(
        new THREE.SphereGeometry(0.65, 20, 20),
        new THREE.MeshPhongMaterial({ color: accentHex, emissive: accentHex, emissiveIntensity: 0.35 })
      );
      rootGroup.add(nucleus);

      const electronGroups = [];
      shells.forEach((count, sIdx) => {
        const r = 1.9 + sIdx * 1.45;
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(r, 0.028, 10, 80),
          new THREE.MeshBasicMaterial({ color: accentHex, transparent: true, opacity: 0.4 })
        );
        ring.rotation.x = Math.PI / 2 + ((sIdx % 3) - 1) * 0.22;
        ring.rotation.y = ((sIdx % 2) === 0 ? 1 : -1) * 0.2;
        rootGroup.add(ring);

        const eGrp = new THREE.Group();
        eGrp.rotation.x = ring.rotation.x - Math.PI / 2;
        eGrp.rotation.y = ring.rotation.y;
        const eGeo = new THREE.SphereGeometry(0.13, 12, 12);
        const eMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });

        for (let i = 0; i < count; i++) {
          const ang = (i / count) * Math.PI * 2;
          const m = new THREE.Mesh(eGeo, eMat);
          m.position.set(Math.cos(ang) * r, 0, Math.sin(ang) * r);
          m.userData = { angle: ang, radius: r, speed: 0.025 / (sIdx + 1) };
          eGrp.add(m);
        }
        electronGroups.push(eGrp);
        rootGroup.add(eGrp);
      });
      scene.add(rootGroup);

      let controls = null;
      if (typeof THREE.OrbitControls !== 'undefined') {
        controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.enableZoom = true;
      }

      let animId = null;
      let rotAngle = 0;
      function animate() {
        animId = requestAnimationFrame(animate);
        const sync = document.getElementById('vs-sync-rotation')?.checked;
        if (sync && slot === 'b' && viewers3D.a) {
          rotAngle = viewers3D.a.getAngle();
        } else {
          rotAngle += 0.006;
        }
        rootGroup.rotation.y = rotAngle;

        electronGroups.forEach(grp => {
          grp.children.forEach(ch => {
            ch.userData.angle += ch.userData.speed;
            ch.position.set(Math.cos(ch.userData.angle) * ch.userData.radius, 0, Math.sin(ch.userData.angle) * ch.userData.radius);
          });
        });

        if (controls) controls.update();
        renderer.render(scene, camera);
      }
      animate();

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth, h = container.clientHeight;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      };
      window.addEventListener('resize', onResize);

      return {
        getAngle: () => rotAngle,
        setAngle: (ang) => { rotAngle = ang; },
        cleanup: () => {
          window.removeEventListener('resize', onResize);
          if (animId) cancelAnimationFrame(animId);
          if (controls) controls.dispose();
          if (renderer) { renderer.dispose(); renderer = null; }
          if (scene) { scene.clear(); scene = null; }
        }
      };
    }

    function renderAnalysis() {
      const simBox = document.querySelector('#vs-similarities .vs-analysis-content');
      const diffBox = document.querySelector('#vs-differences .vs-analysis-content');
      if (!simBox || !diffBox) return;

      const sims = [], diffs = [];
      const catA = ChemUtils.getCategoryName(elementA.category);
      const catB = ChemUtils.getCategoryName(elementB.category);

      if (catA === catB) sims.push(I18n.t('compare.simSameFamily', { cat: catA }));
      else diffs.push(I18n.t('compare.diffFamily', { symA: elementA.symbol, catA, symB: elementB.symbol, catB }));

      const blockA = String(elementA.block).toUpperCase();
      const blockB = String(elementB.block).toUpperCase();
      if (blockA === blockB) {
        sims.push(I18n.t('compare.simSameBlock', { block: blockA }));
      } else {
        diffs.push(I18n.t('compare.diffBlock', { blockA, blockB }));
      }

      if (String(elementA.state_at_stp).toLowerCase() === String(elementB.state_at_stp).toLowerCase()) {
        sims.push(I18n.t('compare.simSameState', { state: ChemUtils.translateState(elementA.state_at_stp) }));
      } else {
        diffs.push(I18n.t('compare.diffState', {
          stateA: ChemUtils.translateState(elementA.state_at_stp),
          stateB: ChemUtils.translateState(elementB.state_at_stp)
        }));
      }

      if (Number(elementA.group_number) === Number(elementB.group_number)) {
        sims.push(I18n.t('compare.simSameGroup', { group: elementA.group_number }));
      } else {
        diffs.push(I18n.t('compare.diffGroup', { groupA: elementA.group_number, groupB: elementB.group_number }));
      }

      if (Number(elementA.period_number) === Number(elementB.period_number)) {
        sims.push(I18n.t('compare.simSamePeriod', { period: elementA.period_number }));
      } else {
        diffs.push(I18n.t('compare.diffPeriod', { periodA: elementA.period_number, periodB: elementB.period_number }));
      }

      const mA = parseFloat(elementA.atomic_mass) || 0, mB = parseFloat(elementB.atomic_mass) || 0;
      if (mA && mB) {
        const heavier = mA > mB ? elementA : elementB;
        const ratio = (Math.max(mA, mB) / Math.min(mA, mB)).toFixed(2);
        diffs.push(I18n.t('compare.diffHeavier', {
          name: I18n.getElementName(heavier),
          diff: Math.abs(mA - mB).toFixed(2),
          ratio
        }));
      }

      const enA = parseFloat(elementA.electronegativity), enB = parseFloat(elementB.electronegativity);
      if (enA && enB) {
        const diffEn = Math.abs(enA - enB).toFixed(2);
        if (diffEn < 0.3) sims.push(I18n.t('compare.simCloseEn', { diff: diffEn }));
        else if (diffEn >= 1.7) diffs.push(I18n.t('compare.diffLargeEn', { diff: diffEn }));
        else diffs.push(I18n.t('compare.diffModEn', { diff: diffEn }));
      }

      simBox.innerHTML = sims.length
        ? `<ul>${sims.map(s => `<li>${ToastUI.escapeHtml(s)}</li>`).join('')}</ul>`
        : `<p style="color:var(--text-muted);">${ToastUI.escapeHtml(I18n.t('compare.noMajorSims'))}</p>`;
      diffBox.innerHTML = diffs.length
        ? `<ul>${diffs.map(d => `<li>${ToastUI.escapeHtml(d)}</li>`).join('')}</ul>`
        : `<p style="color:var(--text-muted);">${ToastUI.escapeHtml(I18n.t('compare.highlyEquivalent'))}</p>`;
    }

    function renderBattleMode() {
      const container = document.getElementById('vs-battle-results');
      if (!container) return;

      const battles = [
        { criterion: I18n.t('compare.battleAtomicMass'), a: parseFloat(elementA.atomic_mass), b: parseFloat(elementB.atomic_mass), unit: 'u' },
        { criterion: I18n.t('compare.battleElectroneg'), a: parseFloat(elementA.electronegativity), b: parseFloat(elementB.electronegativity), unit: '' },
        { criterion: I18n.t('compare.battleFirstIon'), a: parseFloat(elementA.first_ionization), b: parseFloat(elementB.first_ionization), unit: 'kJ/mol' },
        { criterion: I18n.t('compare.battleMeltingPoint'), a: parseFloat(elementA.melting_point), b: parseFloat(elementB.melting_point), unit: 'K' },
        { criterion: I18n.t('compare.battleDensity'), a: parseFloat(elementA.density), b: parseFloat(elementB.density), unit: 'g/cm³' },
        { criterion: I18n.t('compare.battleAtomicRadius'), a: parseFloat(elementA.atomic_radius), b: parseFloat(elementB.atomic_radius), unit: 'pm' }
      ];

      let winsA = 0, winsB = 0;
      const na = I18n.t('compare.na');
      const winsPill = `<span class="battle-win-pill">${ToastUI.escapeHtml(I18n.t('compare.battleWinsPill'))}</span>`;

      const rowsHtml = battles.map(b => {
        const hasA = !Number.isNaN(b.a) && b.a > 0;
        const hasB = !Number.isNaN(b.b) && b.b > 0;
        let winner = 'na';

        if (hasA && hasB) {
          if (b.a > b.b) { winner = 'a'; winsA++; }
          else if (b.b > b.a) { winner = 'b'; winsB++; }
          else { winner = 'tie'; }
        }

        const txtA = hasA ? `${b.a} ${b.unit}`.trim() : na;
        const txtB = hasB ? `${b.b} ${b.unit}`.trim() : na;

        return `
        <div class="vs-battle-row">
          <div class="vs-battle-val left">
            ${winner === 'a' ? winsPill : ''}
            <span>${ToastUI.escapeHtml(txtA)}</span>
          </div>
          <div class="criterion">${ToastUI.escapeHtml(b.criterion)}</div>
          <div class="vs-battle-val right">
            <span>${ToastUI.escapeHtml(txtB)}</span>
            ${winner === 'b' ? winsPill : ''}
          </div>
        </div>
      `;
      }).join('');

      const summary = winsA > winsB
        ? I18n.t('compare.battleWinnerSummary', { name: I18n.getElementName(elementA), symbol: elementA.symbol, wins: winsA, losses: winsB })
        : winsB > winsA
          ? I18n.t('compare.battleWinnerSummary', { name: I18n.getElementName(elementB), symbol: elementB.symbol, wins: winsB, losses: winsA })
          : I18n.t('compare.battleTieSummary', { winsA, winsB });

      container.innerHTML = rowsHtml + `<div class="vs-battle-summary">${ToastUI.escapeHtml(summary)}</div>`;
    }

    return {
      init,
      openWith,
      selectElement,
      swapElements,
      randomComparison,
      renderComparison,
      rerenderIfOpen,
      get isInitialized() { return isInitialized; },
      set isInitialized(v) { isInitialized = v; }
    };
  })();

/* === src/js/02_main.js === */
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
