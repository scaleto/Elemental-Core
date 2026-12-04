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
