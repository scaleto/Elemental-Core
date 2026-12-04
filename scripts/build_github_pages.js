/**
 * @file scripts/build_github_pages.js
 * Builds a self-contained static bundle in docs/ from src/ and data/ for GitHub Pages and local preview.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const rootDir = path.join(__dirname, '..');
const srcDir = path.join(rootDir, 'src');
const dataDir = path.join(rootDir, 'data');
const docsDir = path.join(rootDir, 'docs');
const assetsDir = path.join(docsDir, 'assets');
const docsDataDir = path.join(docsDir, 'data');

const CSS_MODULES = [
  'css/01_globals.css',
  'css/02_table.css',
  'css/03_lab.css',
  'css/04_compare.css',
  'css/05_modals.css'
];

const JS_MODULES = [
  'js/01_core.js',
  'js/03_table.js',
  'js/04_modals.js',
  'js/05_lab.js',
  'js/06_compare.js',
  'js/02_main.js'
];

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function build() {
  ensureDir(docsDir);
  ensureDir(assetsDir);
  ensureDir(docsDataDir);

  // 1. Create empty .nojekyll so GitHub Pages serves all assets directly
  fs.writeFileSync(path.join(docsDir, '.nojekyll'), '', 'utf-8');

  // 2. Concatenate CSS modules into docs/assets/styles.css
  const cssParts = CSS_MODULES.map(relPath => {
    const raw = fs.readFileSync(path.join(srcDir, relPath), 'utf-8').trim();
    return `/* === src/${relPath} === */\n${raw}`;
  });
  const stylesOut = cssParts.join('\n\n') + '\n';
  fs.writeFileSync(path.join(assetsDir, 'styles.css'), stylesOut, 'utf-8');
  console.log(`✓ Built docs/assets/styles.css (${(Buffer.byteLength(stylesOut, 'utf8') / 1024).toFixed(1)} KB)`);

  // 3. Concatenate JS modules in exact dependency order into docs/assets/app.js
  const jsParts = JS_MODULES.map(relPath => {
    const raw = fs.readFileSync(path.join(srcDir, relPath), 'utf-8').trim();
    return `/* === src/${relPath} === */\n${raw}`;
  });
  const appJsOut = jsParts.join('\n\n') + '\n';
  new vm.Script(appJsOut, { filename: 'docs/assets/app.js' });
  fs.writeFileSync(path.join(assetsDir, 'app.js'), appJsOut, 'utf-8');
  console.log(`✓ Built docs/assets/app.js (${(Buffer.byteLength(appJsOut, 'utf8') / 1024).toFixed(1)} KB)`);

  // 4. Copy static entry point from src/index.html -> docs/index.html
  const staticIndex = fs.readFileSync(path.join(srcDir, 'index.html'), 'utf-8');
  if (staticIndex.includes('<?')) {
    throw new Error('Unexpected template marker found in src/index.html');
  }
  fs.writeFileSync(path.join(docsDir, 'index.html'), staticIndex, 'utf-8');
  console.log('✓ Built docs/index.html');

  // 5. Copy & package data/database.json -> docs/data/database.json + docs/data/database.js
  const dbSourcePath = path.join(dataDir, 'database.json');
  if (!fs.existsSync(dbSourcePath)) {
    throw new Error('Missing data/database.json; run npm run build:dataset first');
  }
  const dbObj = JSON.parse(fs.readFileSync(dbSourcePath, 'utf-8'));
  if (!dbObj || typeof dbObj !== 'object' || !Array.isArray(dbObj.elementos)) {
    throw new Error('Invalid dataset structure in data/database.json');
  }
  const dbJsonStr = JSON.stringify(dbObj);
  fs.writeFileSync(path.join(docsDataDir, 'database.json'), dbJsonStr, 'utf-8');
  console.log(`✓ Built docs/data/database.json (${(Buffer.byteLength(dbJsonStr, 'utf8') / 1024).toFixed(1)} KB)`);

  const dbJsStr = `window.ELEMENTAL_CORE_DB = ${dbJsonStr};\n`;
  fs.writeFileSync(path.join(docsDataDir, 'database.js'), dbJsStr, 'utf-8');
  console.log(`✓ Built docs/data/database.js (${(Buffer.byteLength(dbJsStr, 'utf8') / 1024).toFixed(1)} KB)`);

  // 6. Export scripts/i18n_es_snapshot.json -> docs/data/i18n_es.json + docs/data/i18n_es.js
  const esSnapshotPath = path.join(__dirname, 'i18n_es_snapshot.json');
  if (!fs.existsSync(esSnapshotPath)) {
    throw new Error('Missing scripts/i18n_es_snapshot.json required for docs/data/i18n_es.json');
  }
  const esOverlay = JSON.parse(fs.readFileSync(esSnapshotPath, 'utf-8'));
  const esJsonStr = JSON.stringify(esOverlay);
  fs.writeFileSync(path.join(docsDataDir, 'i18n_es.json'), esJsonStr, 'utf-8');
  console.log(`✓ Built docs/data/i18n_es.json (${(Buffer.byteLength(esJsonStr, 'utf8') / 1024).toFixed(1)} KB)`);

  const esJsStr = `window.ELEMENTAL_CORE_ES = ${esJsonStr};\n`;
  fs.writeFileSync(path.join(docsDataDir, 'i18n_es.js'), esJsStr, 'utf-8');
  console.log(`✓ Built docs/data/i18n_es.js (${(Buffer.byteLength(esJsStr, 'utf8') / 1024).toFixed(1)} KB)`);

  console.log('🎉 Static web bundle ready in docs/');
}

build();
