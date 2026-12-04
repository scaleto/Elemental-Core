/**
 * @file scripts/build_excel_database.js
 * Compiles all 10 CSV tables into Elemental_Core_Database.xlsx (root and data/)
 * while explicitly enforcing plain-text (@) formatting on columns prone to Excel auto-conversion.
 */

const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

const rootDir = path.join(__dirname, '..');
const dataDir = path.join(rootDir, 'data');
const outputPaths = [
  path.join(dataDir, 'Elemental_Core_Database.xlsx'),
  path.join(rootDir, 'Elemental_Core_Database.xlsx')
];

const tabs = [
  { name: 'TAB_ELEMENTOS', file: 'TAB_ELEMENTOS.csv' },
  { name: 'TAB_QUIMICA_AVANZADA', file: 'TAB_QUIMICA_AVANZADA.csv' },
  { name: 'TAB_VALENCIA_ENLACES', file: 'TAB_VALENCIA_ENLACES.csv' },
  { name: 'TAB_DETALLE_HISTORIA', file: 'TAB_DETALLE_HISTORIA.csv' },
  { name: 'TAB_ECONOMIA', file: 'TAB_ECONOMIA.csv' },
  { name: 'TAB_GEOPOLITICA', file: 'TAB_GEOPOLITICA.csv' },
  { name: 'TAB_FUTURO_PROYECCIONES', file: 'TAB_FUTURO_PROYECCIONES.csv' },
  { name: 'TAB_TOXICIDAD_SEGURIDAD', file: 'TAB_TOXICIDAD_SEGURIDAD.csv' },
  { name: 'TAB_BIBLIOTECA_MOLECULAR', file: 'TAB_BIBLIOTECA_MOLECULAR.csv' },
  { name: 'TAB_CONFIG', file: 'TAB_CONFIG.csv' }
];

// Columns that must strictly stay plain text (@) to avoid date/number conversion in Excel
const FORCE_TEXT_COLUMNS = new Set([
  'electron_shells',
  'electron_config',
  'oxidation_states',
  'common_valences',
  'most_stable_oxidation',
  'bond_angles',
  'coordination_numbers',
  'elements_composition',
  'formula',
  'smiles',
  'ionization_energies',
  'isotopes_data',
  'atomic_spectrum',
  'interesting_facts',
  'main_producers',
  'main_applications',
  'active_research_areas',
  'recent_discoveries',
  'exposure_limits',
  'config_value',
  'last_updated'
]);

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
        row.push(cur);
        cur = '';
      } else {
        cur += c;
      }
    }
    row.push(cur);
    rows.push(row);
  }
  return rows;
}

const workbook = XLSX.utils.book_new();

tabs.forEach(tab => {
  const filePath = path.join(dataDir, tab.file);
  if (!fs.existsSync(filePath)) {
    console.warn(`[WARN] File not found: ${tab.file}`);
    return;
  }

  const csvContent = fs.readFileSync(filePath, 'utf-8');
  const rawRows = parseCSV(csvContent);
  if (rawRows.length === 0) return;

  const headers = rawRows[0].map(h => h.replace(/^\uFEFF/, '').trim());
  const typedRows = [headers];

  for (let r = 1; r < rawRows.length; r++) {
    const row = rawRows[r];
    const processed = headers.map((h, cIdx) => {
      const rawVal = row[cIdx] !== undefined ? row[cIdx] : '';
      if (FORCE_TEXT_COLUMNS.has(h)) {
        return String(rawVal);
      }
      if (rawVal === '') return '';
      if (/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(rawVal)) {
        return Number(rawVal);
      }
      return rawVal;
    });
    typedRows.push(processed);
  }

  const worksheet = XLSX.utils.aoa_to_sheet(typedRows);

  // Force explicit text cells on protected columns
  headers.forEach((h, cIdx) => {
    if (!FORCE_TEXT_COLUMNS.has(h)) return;
    for (let r = 1; r < typedRows.length; r++) {
      const cellAddr = XLSX.utils.encode_cell({ r, c: cIdx });
      const cell = worksheet[cellAddr];
      if (cell) {
        cell.t = 's';
        cell.v = String(typedRows[r][cIdx]);
        cell.z = '@';
      }
    }
  });

  // Set approximate column widths for clean readability in Excel
  worksheet['!cols'] = headers.map((h, cIdx) => {
    let maxLen = h.length;
    for (let r = 1; r < Math.min(typedRows.length, 25); r++) {
      const v = String(typedRows[r][cIdx] ?? '');
      maxLen = Math.max(maxLen, Math.min(v.length, 42));
    }
    return { wch: Math.max(12, maxLen + 2) };
  });

  XLSX.utils.book_append_sheet(workbook, worksheet, tab.name);
  console.log(`[OK] Added sheet: ${tab.name} (${typedRows.length - 1} rows, ${headers.length} cols)`);
});

outputPaths.forEach(outPath => {
  XLSX.writeFile(workbook, outPath);
  console.log(`✓ Excel workbook compiled at: ${outPath}`);
});
