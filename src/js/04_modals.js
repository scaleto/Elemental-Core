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
