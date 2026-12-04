/**
 * @file scripts/generate_dataset.js
 * Master dataset generator for all 118 elements and all 10 Elemental Core tables.
 */

const fs = require('fs');
const path = require('path');

const { enrichElement } = require('./data_modules/elements_enrichment');
const { getHistoryData } = require('./data_modules/history_data');
const { getEconomyData } = require('./data_modules/economy_data');
const { getFutureData } = require('./data_modules/future_data');
const { getGeopoliticsData } = require('./data_modules/geopolitics_data');
const { getAdvancedChemData } = require('./data_modules/advanced_chem_data');
const { getValenceBondsData } = require('./data_modules/valence_bonds_data');
const { getSafetyData } = require('./data_modules/safety_data');

function parseCSV(text) {
  const clean = text.replace(/^\uFEFF/, '');
  const lines = clean.trim().split(/\r?\n/);
  const rows = [];
  for (const l of lines) {
    if (!l.trim()) continue;
    const row = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < l.length; i++) {
      const c = l[i];
      if (c === '"') {
        if (inQuotes && l[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (c === ',' && !inQuotes) {
        row.push(cur.trim());
        cur = '';
      } else {
        cur += c;
      }
    }
    row.push(cur.trim());
    rows.push(row);
  }
  return rows;
}

function csvToObjects(csvPath, numericKeys = []) {
  const text = fs.readFileSync(csvPath, 'utf-8');
  const rows = parseCSV(text);
  if (rows.length < 2) return [];
  const headers = rows[0].map(h => h.replace(/^\uFEFF/, '').toLowerCase().trim().replace(/\s+/g, '_'));
  const result = [];
  for (let i = 1; i < rows.length; i++) {
    const obj = {};
    headers.forEach((h, idx) => {
      let val = rows[i][idx] !== undefined ? rows[i][idx] : '';
      if (numericKeys.includes(h) && val !== '' && !Number.isNaN(Number(val))) {
        val = Number(val);
      }
      obj[h] = val;
    });
    result.push(obj);
  }
  return result;
}

function toCSV(rows) {
  if (!rows || rows.length === 0) return '';
  const headers = Object.keys(rows[0]);
  const headerLine = headers.join(',');
  const lines = rows.map(r => {
    return headers.map(h => {
      let val = r[h];
      if (val === undefined || val === null) val = '';
      val = String(val);
      if (val.includes(',') || val.includes('"') || val.includes('\n') || val.includes('\r')) {
        return `"${val.replace(/"/g, '""')}"`;
      }
      return val;
    }).join(',');
  });
  return [headerLine, ...lines].join('\r\n') + '\r\n';
}

const dataDir = path.join(__dirname, '../data');

// 1. Load discovery years
const discRows = parseCSV(fs.readFileSync(path.join(dataDir, 'discovery_years.csv'), 'utf-8'));
const discoveryMap = {};
for (let i = 1; i < discRows.length; i++) {
  discoveryMap[parseInt(discRows[i][0], 10)] = parseInt(discRows[i][2], 10);
}

// 2. Load and enrich TAB_ELEMENTOS.csv
const rawElements = csvToObjects(path.join(dataDir, 'TAB_ELEMENTOS.csv'), [
  'element_id', 'atomic_mass', 'group_number', 'period_number',
  'density', 'melting_point', 'boiling_point', 'electronegativity',
  'first_ionization', 'atomic_radius', 'covalent_radius', 'van_der_waals_radius',
  'thermal_conductivity', 'electrical_conductivity', 'discovery_year'
]);

const elements = rawElements.map(el => enrichElement(el, discoveryMap[Number(el.element_id)]));

// Validate exact sum of electron_shells === element_id
elements.forEach(el => {
  const sum = String(el.electron_shells || '')
    .split(',')
    .map(n => parseInt(n.trim(), 10) || 0)
    .reduce((a, b) => a + b, 0);
  if (sum !== Number(el.element_id)) {
    throw new Error(`Invalid electron_shells sum for Z=${el.element_id} (${el.symbol}): ${el.electron_shells} (sum=${sum})`);
  }
});

// Order clean columns in TAB_ELEMENTOS.csv (preserving normalized discovery_year and atomic_mass)
const orderedElements = elements.map(el => ({
  element_id: el.element_id,
  symbol: el.symbol,
  name_es: el.name_es,
  name_en: el.name_en,
  atomic_mass: el.atomic_mass,
  electron_config: el.electron_config,
  electron_shells: el.electron_shells,
  group_number: el.group_number,
  period_number: el.period_number,
  block: el.block,
  category: el.category,
  state_at_stp: el.state_at_stp,
  color_hex: el.color_hex,
  density: el.density,
  melting_point: el.melting_point,
  boiling_point: el.boiling_point,
  electronegativity: el.electronegativity,
  first_ionization: el.first_ionization,
  atomic_radius: el.atomic_radius,
  covalent_radius: el.covalent_radius,
  van_der_waals_radius: el.van_der_waals_radius !== undefined ? el.van_der_waals_radius : '',
  crystal_structure: el.crystal_structure || '',
  thermal_conductivity: el.thermal_conductivity !== undefined ? el.thermal_conductivity : '',
  electrical_conductivity: el.electrical_conductivity !== undefined ? el.electrical_conductivity : '',
  discovery_year: el.discovery_year !== undefined ? el.discovery_year : 0,
  json_extended_props: el.json_extended_props || '{}',
  image_url: el.image_url || '',
  last_updated: '2026-11-20T00:00:00Z'
}));

console.log(`[Generator] Processing ${orderedElements.length} elements...`);

// 3. Generate secondary datasets
const historiaRows = orderedElements.map(el => getHistoryData(el, discoveryMap[el.element_id]));
const economiaRows = orderedElements.map(el => getEconomyData(el));
const futuroRows = orderedElements.map(el => getFutureData(el));
const geopoliticaRows = getGeopoliticsData(orderedElements);
const quimicaRows = orderedElements.map(el => getAdvancedChemData(el));
const valenciaRows = orderedElements.map(el => getValenceBondsData(el));
const toxicidadRows = orderedElements.map(el => getSafetyData(el));

// 4. Load Molecular Library and Config from CSV
const bibliotecaRows = csvToObjects(path.join(dataDir, 'TAB_BIBLIOTECA_MOLECULAR.csv'), [
  'compound_id', 'molecular_weight', 'exact_mass'
]);
const configRows = csvToObjects(path.join(dataDir, 'TAB_CONFIG.csv'), []);

console.log(`✓ Elements: ${orderedElements.length} records`);
console.log(`✓ History: ${historiaRows.length} records`);
console.log(`✓ Economy: ${economiaRows.length} records`);
console.log(`✓ Future: ${futuroRows.length} records`);
console.log(`✓ Geopolitics: ${geopoliticaRows.length} records`);
console.log(`✓ Advanced Chemistry: ${quimicaRows.length} records`);
console.log(`✓ Valence & Bonds: ${valenciaRows.length} records`);
console.log(`✓ Toxicity & Safety: ${toxicidadRows.length} records`);
console.log(`✓ Molecular Library: ${bibliotecaRows.length} records`);
console.log(`✓ Config: ${configRows.length} records`);

// 5. Write BOM-free CSVs in data/ for universal compatibility
fs.writeFileSync(path.join(dataDir, 'TAB_ELEMENTOS.csv'), toCSV(orderedElements), 'utf-8');
fs.writeFileSync(path.join(dataDir, 'TAB_DETALLE_HISTORIA.csv'), toCSV(historiaRows), 'utf-8');
fs.writeFileSync(path.join(dataDir, 'TAB_ECONOMIA.csv'), toCSV(economiaRows), 'utf-8');
fs.writeFileSync(path.join(dataDir, 'TAB_FUTURO_PROYECCIONES.csv'), toCSV(futuroRows), 'utf-8');
fs.writeFileSync(path.join(dataDir, 'TAB_GEOPOLITICA.csv'), toCSV(geopoliticaRows), 'utf-8');
fs.writeFileSync(path.join(dataDir, 'TAB_QUIMICA_AVANZADA.csv'), toCSV(quimicaRows), 'utf-8');
fs.writeFileSync(path.join(dataDir, 'TAB_VALENCIA_ENLACES.csv'), toCSV(valenciaRows), 'utf-8');
fs.writeFileSync(path.join(dataDir, 'TAB_TOXICIDAD_SEGURIDAD.csv'), toCSV(toxicidadRows), 'utf-8');

console.log(`✓ Updated 8 BOM-free CSV files in ${dataDir}`);

// 6. Generate data/database.json with compact JSON across all 10 tables
const databasePayload = {
  config: configRows,
  elementos: orderedElements,
  historia: historiaRows,
  economia: economiaRows,
  futuro: futuroRows,
  geopolitica: geopoliticaRows,
  quimica_avanzada: quimicaRows,
  valencia_enlaces: valenciaRows,
  toxicidad: toxicidadRows,
  biblioteca_molecular: bibliotecaRows
};

const databaseJsonPath = path.join(dataDir, 'database.json');
const databaseJsonStr = JSON.stringify(databasePayload);
fs.writeFileSync(databaseJsonPath, databaseJsonStr, 'utf-8');
console.log(`✓ data/database.json generated successfully (${(Buffer.byteLength(databaseJsonStr, 'utf8') / 1024).toFixed(1)} KB)`);
