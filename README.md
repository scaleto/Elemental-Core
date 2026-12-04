# 🧪 Elemental Core

> **A Modern Interactive Periodic Table, 3D Molecular Laboratory & Chemical Computing Engine**  
> Built as a **100% local-first static web application** for **GitHub Pages**, local preview servers, and offline `docs/index.html` browsing — with **English (Primary) & Spanish (Secondary)** bilingual switching.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Open%20Web%20App-10B981?style=for-the-badge&logo=githubpages&logoColor=white)](https://scaleto.github.io/Elemental-Core/)
[![Local First](https://img.shields.io/badge/Local--First-Zero%20Backend-0EA5E9?style=for-the-badge)](./docs/index.html)
[![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

### 🚀 [Launch Elemental Core Live → https://scaleto.github.io/Elemental-Core/](https://scaleto.github.io/Elemental-Core/)

---

## 🌟 Overview

**Elemental Core** is a single-page chemistry web application designed for students, researchers, educators, and science enthusiasts. It delivers an interactive dark-mode periodic table, 3D atomic & molecular laboratory, and comparative analytics suite with **zero servers to maintain or configure**.

You can host it statically on **GitHub Pages** (`docs/`), preview it locally with `npm run preview`, or open `docs/index.html` directly offline in your browser (`file://`).

### ✨ Highlights (v2.0.0)
- **Bilingual EN (Primary) / ES (Secondary) Toggle**: Instant `EN | ES` header switcher (`localStorage`-persisted) translating the entire UI, periodic table, 9 element detail tabs, molecular library, comparator, and scientific datasets on the fly using `docs/data/i18n_es.json` (with `docs/data/i18n_es.js` fallback for offline `file://` usage).
- **118 Enriched Elements**: Over 200+ audited physical, atomic, covalent/Van der Waals radii, crystal structures, conductivities, geological, economic, and GHS/NFPA 704 safety metrics for every element.
- **0–6000 K Temperature Simulator & 6 Color Modes**: Visualize real-time phase transitions across Kelvin/Celsius scales alongside Category, Block, Standard State, Electronegativity, Atomic Radius, and Discovery Era palettes on the 18-column IUPAC table with central preview card.
- **Persistent Element Identity Header & 9 Deep Tabs**: Browse Overview, History, Applications (Chart.js), Future, Geography (interactive SVG World Map), Properties, 3D Model (Three.js Bohr atom), Compounds (direct launch to 3D Lab), and Safety, with fast `◀` / `▶` navigation and one-click VS comparison.
- **3D Molecular Laboratory**: Draw structures in 2D with JSME, enter SMILES directly or pick quick presets, validate chemical valences across all 118 elements, render WebGL styles & surfaces cleanly with 3Dmol.js, and resolve 3D structures via curated built-in SDFs, direct PubChem/NCI CADD REST requests, or procedural 3D V2000 coordinate generation.
- **Curated Library & Local Persistence**: 68+ pre-built compounds spanning pharmaceuticals, neurotransmitters, biomolecules, and inorganics, plus custom user-saved molecules and library additions persisted directly in browser `localStorage`.
- **Scientific VS Comparator**: Side-by-side 14-row comparison table, normalized Bar/Radar charts, dual synchronized Three.js 3D Bohr atoms, SVG similarity gauge, and a 6-criterion Battle Mode.

---

## 📁 Repository Structure

```
├── .github/
│   └── workflows/
│       └── deploy-pages.yml      # GitHub Actions CI/CD workflow to build & deploy docs/
├── src/                          # Modular frontend source files
│   ├── index.html                # Static HTML entry point
│   ├── css/
│   │   ├── 01_globals.css        # Design tokens, dark theme, language switcher & animations
│   │   ├── 02_table.css          # Periodic table layout & grid styling
│   │   ├── 03_lab.css            # Laboratory panel layout & 3D viewer styles
│   │   ├── 04_compare.css        # Element comparison view styles
│   │   └── 05_modals.css         # Modal overlays, persistent header & tab styles
│   └── js/
│       ├── 01_core.js            # AppStore, I18n engine, local DataLayer & ChemUtils
│       ├── 02_main.js            # Router, language binding, keyboard navigation & global search
│       ├── 03_table.js           # Periodic table interactive grid, thermal sim & filters
│       ├── 04_modals.js          # Element detail modal, 3D Bohr atom & ChemicalValidator
│       ├── 05_lab.js             # JSME 2D editor, 3Dmol viewer, PubChem importer & Library
│       └── 06_compare.js         # Multi-element property comparator & Battle Mode
├── data/                         # Canonical JSON, BOM-free CSV sources & Excel mirror
│   ├── database.json             # Compiled compact JSON dataset (all 10 core tables)
│   ├── Elemental_Core_Database.xlsx
│   ├── TAB_ELEMENTOS.csv
│   ├── TAB_QUIMICA_AVANZADA.csv
│   ├── TAB_VALENCIA_ENLACES.csv
│   ├── TAB_DETALLE_HISTORIA.csv
│   ├── TAB_ECONOMIA.csv
│   ├── TAB_GEOPOLITICA.csv
│   ├── TAB_FUTURO_PROYECCIONES.csv
│   ├── TAB_TOXICIDAD_SEGURIDAD.csv
│   ├── TAB_BIBLIOTECA_MOLECULAR.csv
│   ├── TAB_CONFIG.csv
│   └── discovery_years.csv
├── docs/                         # Self-contained static bundle for GitHub Pages & offline use
│   ├── .nojekyll                 # Disables Jekyll processing on GitHub Pages
│   ├── index.html                # Built static entry point
│   ├── assets/
│   │   ├── styles.css            # Concatenated CSS modules
│   │   └── app.js                # Concatenated JS modules in dependency order
│   └── data/
│       ├── database.json         # Full 118-element & 68+ molecule JSON dataset
│       ├── database.js           # Offline script bundle (window.ELEMENTAL_CORE_DB)
│       ├── i18n_es.json          # Spanish secondary-language dataset overlay
│       └── i18n_es.js            # Offline Spanish overlay bundle (window.ELEMENTAL_CORE_ES)
├── scripts/                      # Build & integrity verification utilities
│   ├── data_modules/             # Modular scientific datasets for all 118 elements
│   ├── i18n_es_snapshot.json     # Canonical Spanish dataset overlay source
│   ├── generate_dataset.js       # Builds BOM-free CSVs and data/database.json
│   ├── build_excel_database.js   # Builds @-text-protected 10-sheet Excel workbooks
│   ├── build_github_pages.js     # Compiles static docs/ bundle from src/ and data/
│   └── verify_all_elements.js    # Integrity & zero-legacy audit suite
├── Elemental_Core_Database.xlsx  # Ready-to-open Excel database with all 10 chemistry sheets
├── .gitignore                    # Git ignore rules
├── package.json                  # Node.js project manifest & build scripts
└── LICENSE                       # MIT Open Source License
```

---

## 💻 Local Preview & Offline Usage

You can build, preview, or open the static bundle directly on your machine:

```bash
# 1. Install dependencies
npm install

# 2. Rebuild datasets, Excel workbooks, docs/ bundle, and run full verification
npm run build

# 3. Preview the static bundle on a local HTTP server
npm run preview
```

For completely offline usage without running a server, open `docs/index.html` directly in your browser. `DataLayer` reads `docs/data/database.js` (`window.ELEMENTAL_CORE_DB`) and dynamically loads `docs/data/i18n_es.js` (`window.ELEMENTAL_CORE_ES`) when switching to Spanish.

### Available npm Scripts
- `npm run build:dataset` — Generates BOM-free CSVs in `data/` and `data/database.json`.
- `npm run build:excel` — Compiles `@`-protected 10-sheet `Elemental_Core_Database.xlsx` workbooks (`data/` and root).
- `npm run build:pages` — Generates the static `docs/` bundle (`index.html`, `assets/styles.css`, `assets/app.js`, `data/database.json`, `data/database.js`, `data/i18n_es.json`, `data/i18n_es.js`, `.nojekyll`).
- `npm run verify` — Audits all 10 tables, 118 elements, English crystallographic labels, CSV BOM absence, Excel workbooks, `docs/` output, and zero-legacy compliance.
- `npm run build` — Runs all 4 steps end-to-end (`build:dataset` ➔ `build:excel` ➔ `build:pages` ➔ `verify`).
- `npm run preview` — Serves `docs/` locally via `npx --yes serve docs`.

---

## 🌐 GitHub Pages Deployment

**Elemental Core** includes an automated GitHub Actions workflow (`.github/workflows/deploy-pages.yml`) and prebuilt static assets in `docs/`.

1. Push or fork this repository to GitHub (default branch `main`).
2. In your GitHub repository, open **Settings** ➔ **Pages**.
3. Under **Build and deployment** ➔ **Source**, select **GitHub Actions**.
4. Every push to `main` (or manual **Run workflow** dispatch) automatically runs `npm install` and `npm run build`, validates all 118 elements and `docs/` integrity, and deploys `docs/` to `https://scaleto.github.io/Elemental-Core/`.

---

## 📊 Database Architecture

The dataset spans 10 structured tables (compiled into `data/database.json`, `docs/data/database.json`, `docs/data/database.js`, CSVs, and Excel workbooks):

| Table Name | Description | Key Fields |
| :--- | :--- | :--- |
| `TAB_ELEMENTOS` | Core atomic, periodic & physical data for all 118 elements | Atomic number, symbol, names (EN/ES), mass, group, period, block, category, STP state, electronegativity, density, melting/boiling points, covalent & Van der Waals radii, crystal structure, conductivities, discovery year, `electron_shells`. |
| `TAB_QUIMICA_AVANZADA` | Quantum & nuclear chemistry (118 rows) | Electron configuration, oxidation states, ionization energies, valence electrons, electron affinity, isotopes & radioactive half-lives, NFPA special codes. |
| `TAB_VALENCIA_ENLACES` | Bonding & Lewis structure patterns (118 rows) | Max/typical bonds, lone pairs, molecular/coordination geometry, hybridization states, bond angles. |
| `TAB_DETALLE_HISTORIA` | Historical & etymological context (118 rows) | Discovery year, discoverers, location, method, narrative, etymology, interesting facts, cultural impact. |
| `TAB_ECONOMIA` | Global supply & industrial markets (118 rows) | Annual production, price per kg, main producers, critical uses, industrial applications, supply risk. |
| `TAB_GEOPOLITICA` | Mining reserves & coordinates (239 rows) | Producing countries, deposits, lat/lng coordinates for the SVG world map, mining methods & stability. |
| `TAB_FUTURO_PROYECCIONES` | Emerging technology outlook (118 rows) | Quantum computing, renewable energy, nanotechnology, space exploration, circular economy & R&D trends. |
| `TAB_TOXICIDAD_SEGURIDAD` | Health, hazards & SDS metrics (118 rows) | NFPA 704 ratings, GHS hazards, biological role, LD50/toxicity, PPE, first aid & storage precautions. |
| `TAB_BIBLIOTECA_MOLECULAR` | Curated 3D molecule library (68+ compounds) | Name, IUPAC name, SMILES, formula, category, difficulty, molecular weight, `elements_composition`, `has_aromatic_ring`. |
| `TAB_CONFIG` | Application metadata & settings (5+ entries) | `app_version` (`2.0.0`), welcome message, `max_molecule_atoms`, feature toggles. |

> Custom user-saved molecules and user-added library entries are persisted locally in browser `localStorage`.

---

## 🛠️ Troubleshooting

### Q: The 3D viewer displays "3D viewer unavailable"?
**A:** 3Dmol.js requires WebGL support. Ensure hardware acceleration / WebGL is enabled in your browser settings (`chrome://settings/system`).

### Q: Where are my custom saved molecules stored?
**A:** Saved molecules and custom library entries are stored locally in your browser's `localStorage` under the origin where you open the app (`localhost` or your GitHub Pages URL).

---

## 🤝 Contributing

Contributions are welcome! Feel free to fork the repository, run `npm run build` to verify all checks pass, and open a Pull Request.

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
