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
