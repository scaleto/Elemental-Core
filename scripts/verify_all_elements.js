/**
 * @file scripts/verify_all_elements.js
 * Comprehensive integrity, coverage, regression, bundle, and zero-legacy audit verifier
 * for data/database.json, all 10 CSV files, both Elemental_Core_Database.xlsx workbooks,
 * and all docs/ static build artifacts.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const XLSX = require('xlsx');

const rootDir = path.join(__dirname, '..');
const dataDir = path.join(rootDir, 'data');
const docsDir = path.join(rootDir, 'docs');

const dbJsonPath = path.join(dataDir, 'database.json');
if (!fs.existsSync(dbJsonPath)) {
  console.error('❌ Missing data/database.json.');
  process.exit(1);
}

const DATABASE = JSON.parse(fs.readFileSync(dbJsonPath, 'utf-8'));
if (!DATABASE || typeof DATABASE !== 'object') {
  console.error('❌ data/database.json failed to load.');
  process.exit(1);
}

console.log('=== ELEMENTAL CORE v2.0 INTEGRITY VERIFICATION ===');

let errors = 0;
function assert(condition, msg) {
  if (!condition) {
    console.error('❌ FAIL:', msg);
    errors++;
  }
}

// 1. Verify coverage of all 10 tables in data/database.json
const expectedTables = [
  { key: 'config', min: 5 },
  { key: 'elementos', exact: 118 },
  { key: 'historia', exact: 118 },
  { key: 'economia', exact: 118 },
  { key: 'futuro', exact: 118 },
  { key: 'geopolitica', min: 200 },
  { key: 'quimica_avanzada', exact: 118 },
  { key: 'valencia_enlaces', exact: 118 },
  { key: 'toxicidad', exact: 118 },
  { key: 'biblioteca_molecular', min: 65 }
];

function verifyDatasetTables(dbObj, label) {
  expectedTables.forEach(t => {
    const arr = dbObj[t.key];
    assert(Array.isArray(arr), `${label}: table '${t.key}' does not exist or is not an array`);
    if (!arr) return;
    if (t.exact) assert(arr.length === t.exact, `${label}: table '${t.key}' has ${arr.length} rows (expected ${t.exact})`);
    if (t.min) assert(arr.length >= t.min, `${label}: table '${t.key}' has ${arr.length} rows (expected >= ${t.min})`);
  });
}

verifyDatasetTables(DATABASE, 'data/database.json');
expectedTables.forEach(t => {
  const arr = DATABASE[t.key] || [];
  console.log(`✓ database.json.${t.key}: ${arr.length} records`);
});

// 2. Verify integrity of all 118 elements
const spanishCrystalPattern = /\b(Cúbica|Romboédrica|Hexagonal compacta|Ortorrómbica|Monoclínica|Doble hexagonal|predicha|centrada en|fósforo negro|estaño blanco|fase α monoclínica)\b/i;
const elementos = DATABASE.elementos || [];
for (let z = 1; z <= 118; z++) {
  const el = elementos.find(e => Number(e.element_id) === z);
  assert(!!el, `Missing element Z=${z}`);
  if (!el) continue;

  const shells = String(el.electron_shells || '').split(',').map(x => parseInt(x.trim(), 10));
  const shellSum = shells.reduce((a, b) => a + (Number.isNaN(b) ? 0 : b), 0);
  assert(shellSum === z, `Invalid electron_shells for Z=${z} (${el.symbol}): "${el.electron_shells}" sums to ${shellSum}`);
  assert(el.covalent_radius > 0, `Missing covalent_radius for Z=${z}`);
  assert(el.atomic_radius > 0, `Missing atomic_radius for Z=${z}`);
  assert(el.discovery_year !== '' && el.discovery_year !== undefined, `Missing discovery_year for Z=${z}`);
  if (z <= 103) {
    assert(Boolean(el.crystal_structure), `Missing crystal_structure for Z=${z}`);
  }
  if (el.crystal_structure) {
    assert(!spanishCrystalPattern.test(String(el.crystal_structure)), `Spanish crystal_structure detected for Z=${z} (${el.symbol}): "${el.crystal_structure}"`);
  }
}

// 3. Specific scientific regression checks
const lu = elementos.find(e => e.element_id === 71);
const lr = elementos.find(e => e.element_id === 103);
const at = elementos.find(e => e.element_id === 85);
const cn = elementos.find(e => e.element_id === 112);
const og = elementos.find(e => e.element_id === 118);
assert(lu?.category === 'lanthanide', `Lu must be lanthanide, found: ${lu?.category}`);
assert(lr?.category === 'actinide', `Lr must be actinide, found: ${lr?.category}`);
assert(at?.category === 'halogen', `At must be halogen, found: ${at?.category}`);
assert(cn?.state_at_stp === 'liquid', `Cn must be liquid at 298 K, found: ${cn?.state_at_stp}`);
assert(og?.state_at_stp === 'solid', `Og must be solid at 298 K, found: ${og?.state_at_stp}`);

const heChem = DATABASE.quimica_avanzada.find(q => q.element_id === 2);
const heVal = DATABASE.valencia_enlaces.find(v => v.element_id === 2);
assert(heChem?.valence_electrons === 2, `Helium valence_electrons must be 2, found: ${heChem?.valence_electrons}`);
assert(heVal?.lone_pairs === 1, `Helium lone_pairs must be 1, found: ${heVal?.lone_pairs}`);

const oEcon = DATABASE.economia.find(e => e.element_id === 8);
const beEcon = DATABASE.economia.find(e => e.element_id === 4);
assert(oEcon && oEcon.price_per_kg < 50, `Oxygen price out of range: ${oEcon?.price_per_kg}`);
assert(beEcon && beEcon.price_per_kg < 5000, `Beryllium price out of range: ${beEcon?.price_per_kg}`);

// Radioactive elements must include RAD in NFPA special field
[43, 61, 84, 85, 86, 87, 88, 92, 118].forEach(z => {
  const c = DATABASE.quimica_avanzada.find(q => q.element_id === z);
  assert(String(c?.nfpa_special || '').includes('RAD'), `Z=${z} must have RAD in nfpa_special`);
});

// Theobromine regression check and molecular library completeness
const theobromine = DATABASE.biblioteca_molecular.find(m => Number(m.compound_id) === 37);
assert(theobromine?.formula === 'C7H8N4O2', `Theobromine formula must be C7H8N4O2, found: ${theobromine?.formula}`);
assert(Math.abs(Number(theobromine?.molecular_weight) - 180.167) < 0.05, `Theobromine MW must be ~180.167, found: ${theobromine?.molecular_weight}`);

DATABASE.biblioteca_molecular.forEach(m => {
  assert(Boolean(m.elements_composition), `Molecule #${m.compound_id} (${m.compound_name}) missing elements_composition`);
  assert(Number(m.molecular_weight) > 0, `Molecule #${m.compound_id} (${m.compound_name}) missing valid molecular_weight`);
});

// 4. Verify CSV files contain no UTF-8 BOM
const csvFiles = fs.readdirSync(dataDir).filter(f => f.endsWith('.csv'));
csvFiles.forEach(file => {
  const raw = fs.readFileSync(path.join(dataDir, file), 'utf-8');
  assert(raw.charCodeAt(0) !== 0xFEFF, `CSV file contains unwanted BOM: ${file}`);
});
console.log(`✓ Verified ${csvFiles.length} BOM-free CSV files`);

// 5. Verify both .xlsx workbooks
['Elemental_Core_Database.xlsx', 'data/Elemental_Core_Database.xlsx'].forEach(relPath => {
  const fullPath = path.join(rootDir, relPath);
  assert(fs.existsSync(fullPath), `Missing Excel file: ${relPath}`);
  if (!fs.existsSync(fullPath)) return;
  const wb = XLSX.readFile(fullPath);
  assert(wb.SheetNames.length === 10, `${relPath} must have 10 sheets, found ${wb.SheetNames.length}`);
  const elems = XLSX.utils.sheet_to_json(wb.Sheets['TAB_ELEMENTOS']);
  assert(elems.length === 118, `${relPath} TAB_ELEMENTOS must have 118 rows`);
  const si = elems.find(e => Number(e.element_id) === 14);
  const li = elems.find(e => Number(e.element_id) === 3);
  assert(typeof si?.electron_shells === 'string' && si.electron_shells === '2,8,4', `${relPath} Si electron_shells corrupted: ${typeof si?.electron_shells} ${si?.electron_shells}`);
  assert(typeof li?.electron_shells === 'string' && li.electron_shells === '2,1', `${relPath} Li electron_shells corrupted: ${typeof li?.electron_shells} ${li?.electron_shells}`);
  const mols = XLSX.utils.sheet_to_json(wb.Sheets['TAB_BIBLIOTECA_MOLECULAR']);
  assert(mols.length >= 68, `${relPath} TAB_BIBLIOTECA_MOLECULAR must have >= 68 rows, found ${mols.length}`);
  console.log(`✓ Validated ${relPath} (10 sheets, no date corruption in electron_shells)`);
});

// 6. Verify static bundle in docs/
const requiredDocsFiles = [
  'docs/.nojekyll',
  'docs/index.html',
  'docs/assets/styles.css',
  'docs/assets/app.js',
  'docs/data/database.json',
  'docs/data/database.js',
  'docs/data/i18n_es.json',
  'docs/data/i18n_es.js'
];
requiredDocsFiles.forEach(relPath => {
  const fullPath = path.join(rootDir, relPath);
  assert(fs.existsSync(fullPath), `Missing static build file: ${relPath}`);
});

const docsIndexPath = path.join(docsDir, 'index.html');
if (fs.existsSync(docsIndexPath)) {
  const docsIndexHtml = fs.readFileSync(docsIndexPath, 'utf-8');
  assert(!docsIndexHtml.includes('<?'), 'docs/index.html contains unexpected template marker');
  assert(docsIndexHtml.includes('./assets/styles.css'), 'docs/index.html must reference ./assets/styles.css');
  assert(docsIndexHtml.includes('./data/database.js'), 'docs/index.html must reference ./data/database.js');
  assert(docsIndexHtml.includes('./assets/app.js'), 'docs/index.html must reference ./assets/app.js');
}

const docsStylesPath = path.join(docsDir, 'assets/styles.css');
if (fs.existsSync(docsStylesPath)) {
  const cssContent = fs.readFileSync(docsStylesPath, 'utf-8');
  assert(cssContent.trim().length > 0, 'docs/assets/styles.css must not be empty');
}

const docsAppJsPath = path.join(docsDir, 'assets/app.js');
if (fs.existsSync(docsAppJsPath)) {
  const appJsContent = fs.readFileSync(docsAppJsPath, 'utf-8');
  assert(appJsContent.trim().length > 0, 'docs/assets/app.js must not be empty');
  try {
    new vm.Script(appJsContent, { filename: 'docs/assets/app.js' });
  } catch (err) {
    assert(false, `docs/assets/app.js syntax error: ${err.message}`);
  }
}

const docsDbJsonPath = path.join(docsDir, 'data/database.json');
if (fs.existsSync(docsDbJsonPath)) {
  const dbJson = JSON.parse(fs.readFileSync(docsDbJsonPath, 'utf-8'));
  verifyDatasetTables(dbJson, 'docs/data/database.json');
}

const docsDbJsPath = path.join(docsDir, 'data/database.js');
if (fs.existsSync(docsDbJsPath)) {
  const dbJsCode = fs.readFileSync(docsDbJsPath, 'utf-8');
  const dbSandbox = { window: {} };
  vm.runInNewContext(dbJsCode, dbSandbox, { filename: 'docs/data/database.js' });
  assert(
    dbSandbox.window.ELEMENTAL_CORE_DB && typeof dbSandbox.window.ELEMENTAL_CORE_DB === 'object',
    'docs/data/database.js must define window.ELEMENTAL_CORE_DB'
  );
  if (dbSandbox.window.ELEMENTAL_CORE_DB) {
    verifyDatasetTables(dbSandbox.window.ELEMENTAL_CORE_DB, 'docs/data/database.js');
  }
}

const docsEsJsonPath = path.join(docsDir, 'data/i18n_es.json');
if (fs.existsSync(docsEsJsonPath)) {
  const esJson = JSON.parse(fs.readFileSync(docsEsJsonPath, 'utf-8'));
  assert(esJson && typeof esJson === 'object' && esJson.elementos, 'docs/data/i18n_es.json must contain elementos overlay');
}

const docsEsJsPath = path.join(docsDir, 'data/i18n_es.js');
if (fs.existsSync(docsEsJsPath)) {
  const esJsCode = fs.readFileSync(docsEsJsPath, 'utf-8');
  const esSandbox = { window: {} };
  vm.runInNewContext(esJsCode, esSandbox, { filename: 'docs/data/i18n_es.js' });
  assert(
    esSandbox.window.ELEMENTAL_CORE_ES &&
      typeof esSandbox.window.ELEMENTAL_CORE_ES === 'object' &&
      esSandbox.window.ELEMENTAL_CORE_ES.elementos,
    'docs/data/i18n_es.js must define window.ELEMENTAL_CORE_ES with elementos overlay'
  );
}
console.log('✓ Validated docs/ static web bundle (HTML, CSS, JS, JSON & offline JS bundles)');

// 7. Zero Legacy Platform Audit across all workspace files
// Build patterns dynamically so this file itself remains clean of legacy tokens.
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const legacyChecks = [
  { label: 'legacy-cli', re: new RegExp(escapeRegex(['cl', 'asp'].join('')), 'i') },
  { label: 'legacy-rpc', re: new RegExp(escapeRegex(['google', 'script'].join('.')), 'i') },
  { label: 'legacy-manifest', re: new RegExp(escapeRegex(['apps', 'script'].join('')), 'i') },
  { label: 'legacy-manifest-dash', re: new RegExp(escapeRegex(['apps', 'script'].join('-')), 'i') },
  { label: 'legacy-platform-name', re: new RegExp(escapeRegex(['google', 'apps', 'script'].join(' ')), 'i') },
  { label: 'legacy-spreadsheet-name', re: new RegExp(escapeRegex(['google', 'sheets'].join(' ')), 'i') },
  { label: 'legacy-seed-file', re: new RegExp(escapeRegex(['Seed', 'Data'].join('')), 'i') },
  { label: 'legacy-es-file', re: new RegExp(escapeRegex(['Spanish', 'Data'].join('')), 'i') },
  { label: 'legacy-entry-file', re: new RegExp(escapeRegex(['Code', 'js'].join('.')), 'i') },
  { label: 'legacy-template-tag', re: new RegExp(escapeRegex(['<', '?', '!', '='].join(''))) },
  { label: 'legacy-user-tab', re: new RegExp(escapeRegex(['TAB', 'USER', 'MOLECULES'].join('_')), 'i') },
  { label: 'legacy-seed-fn', re: new RegExp(escapeRegex(['seed', 'Database'].join('')), 'i') },
  { label: 'legacy-dump-fn', re: new RegExp(escapeRegex(['get', 'Database', 'Dump'].join('')), 'i') },
  { label: 'legacy-clear-fn', re: new RegExp(escapeRegex(['clear', 'Database', 'Cache'].join('')), 'i') },
  { label: 'legacy-sync-btn', re: new RegExp(escapeRegex(['btn', 'sync', 'db'].join('-')), 'i') },
  { label: 'legacy-static-flag', re: new RegExp(escapeRegex(['is', 'Static', 'Mode'].join('')), 'i') },
  { label: 'legacy-sdf-rpc', re: new RegExp(escapeRegex(['fetch', 'SDF', 'Via', 'Backend'].join('')), 'i') },
  { label: 'legacy-sdf-fn', re: new RegExp(escapeRegex(['get', 'SDF', '3D'].join('')), 'i') },
  { label: 'legacy-api-1', re: new RegExp(escapeRegex(['Spreadsheet', 'App'].join('')), 'i') },
  { label: 'legacy-api-2', re: new RegExp(escapeRegex(['Html', 'Service'].join('')), 'i') },
  { label: 'legacy-api-3', re: new RegExp(escapeRegex(['Url', 'Fetch', 'App'].join('')), 'i') },
  { label: 'legacy-api-4', re: new RegExp(escapeRegex(['Cache', 'Service'].join('')), 'i') },
  { label: 'legacy-api-5', re: new RegExp(escapeRegex(['Drive', 'App'].join('')), 'i') },
  { label: 'legacy-api-6', re: new RegExp(escapeRegex(['Properties', 'Service'].join('')), 'i') },
  { label: 'legacy-api-7', re: new RegExp(escapeRegex(['Script', 'App'].join('')), 'i') },
  // Uppercase acronym only — preserve lowercase 'gas' and titlecase 'Gas' for chemistry
  { label: 'legacy-acronym', re: new RegExp('\\b' + ['G', 'A', 'S'].join('') + '\\b') }
];

const EXCLUDED_DIRS = new Set(['.git', 'node_modules']);
const EXCLUDED_FILES = new Set(['package-lock.json']);

function walkFiles(dirPath, out = []) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (!EXCLUDED_DIRS.has(entry.name)) {
        walkFiles(path.join(dirPath, entry.name), out);
      }
    } else if (entry.isFile()) {
      if (EXCLUDED_FILES.has(entry.name) || entry.name.toLowerCase().endsWith('.xlsx')) {
        continue;
      }
      out.push(path.join(dirPath, entry.name));
    }
  }
  return out;
}

const auditedFiles = walkFiles(rootDir);
let legacyMatches = 0;
for (const filePath of auditedFiles) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const relPath = path.relative(rootDir, filePath).replace(/\\/g, '/');
  for (const check of legacyChecks) {
    const match = content.match(check.re);
    if (match) {
      legacyMatches++;
      assert(false, `Zero Legacy Platform Audit failed in ${relPath} (${check.label}): matched "${match[0]}"`);
    }
  }
}
console.log(`✓ Zero Legacy Platform Audit scanned ${auditedFiles.length} files (${legacyMatches} violations)`);

if (errors > 0) {
  console.error(`\n⚠️ Verification failed with ${errors} error(s).`);
  process.exit(1);
}

console.log('\n🎉 ALL VERIFICATION CHECKS PASSED 100%!');
