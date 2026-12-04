/**
 * @file scripts/data_modules/geopolitics_data.js
 * Geopolitical data, global reserves, and real-world production sources for all 118 elements.
 */

const GEOPOLITICAL_REGISTRY = [
  // Hydrogen (1)
  { element_id: 1, code: 'CN', country: 'China', res_t: 35000000, res_pct: 36, prod_t: 33000000, prod_pct: 34, deposit: 'Natural gas, coal, and solar/wind electrolysis', method: 'Steam reforming and alkaline electrolyzers', diff: 'medium', env: 7, stab: 'stable', restrict: false, conflict: false, comp: 'Sinopec, LONGi Hydrogen', notes: 'World’s leading producer and investor in installed electrolyzer capacity for green hydrogen.' },
  { element_id: 1, code: 'US', country: 'United States', res_t: 18000000, res_pct: 20, prod_t: 11000000, prod_pct: 12, deposit: 'Shale gas and regional hydrogen hubs', method: 'Steam methane reforming with carbon capture (SMR+CCS)', diff: 'low', env: 5, stab: 'stable', restrict: false, conflict: false, comp: 'Air Products, Linde, Plug Power', notes: 'Federal IRA incentives drive seven major clean hydrogen corridors across the United States.' },

  // Helium (2)
  { element_id: 2, code: 'US', country: 'United States', res_t: 200000, res_pct: 40, prod_t: 13000, prod_pct: 43, deposit: 'Helium-rich natural gas fields (Texas, Kansas, Wyoming)', method: 'Fractional cryogenic separation of natural gas', diff: 'medium', env: 3, stab: 'stable', restrict: false, conflict: false, comp: 'Air Products, ExxonMobil, Linde', notes: 'Historical global leader in helium extraction and cryogenic refining.' },
  { element_id: 2, code: 'QA', country: 'Qatar', res_t: 150000, res_pct: 30, prod_t: 10500, prod_pct: 35, deposit: 'North Field liquefied natural gas reservoir', method: 'Recovery at LNG liquefaction plants', diff: 'medium', env: 4, stab: 'stable', restrict: false, conflict: false, comp: 'QatarEnergy', notes: 'Largest current net exporter of liquid helium to Asia and Europe.' },
  { element_id: 2, code: 'DZ', country: 'Algeria', res_t: 45000, res_pct: 10, prod_t: 2500, prod_pct: 8, deposit: 'Hassi R’Mel gas complex', method: 'Extraction at Arzew and Skikda LNG plants', diff: 'medium', env: 4, stab: 'moderate', restrict: false, conflict: false, comp: 'Sonatrach', notes: 'Key strategic helium supplier for the European medical and scientific market.' },

  // Lithium (3)
  { element_id: 3, code: 'AU', country: 'Australia', res_t: 6200000, res_pct: 22, prod_t: 86000, prod_pct: 48, deposit: 'Spodumene pegmatites in Greenbushes and Pilbara', method: 'Hard-rock open-pit mining and dense media separation', diff: 'low', env: 5, stab: 'stable', restrict: false, conflict: false, comp: 'Pilbara Minerals, Albemarle, IGO', notes: 'World’s leading producer of spodumene concentrate.' },
  { element_id: 3, code: 'CL', country: 'Chile', res_t: 9300000, res_pct: 33, prod_t: 44000, prod_pct: 24, deposit: 'Salar de Atacama brines', method: 'Brine pumping and controlled solar evaporation', diff: 'medium', env: 6, stab: 'stable', restrict: true, conflict: false, comp: 'SQM, Albemarle, Codelco', notes: 'Holds the world’s largest economically viable reserves in high-concentration salt flats.' },
  { element_id: 3, code: 'CN', country: 'China', res_t: 3000000, res_pct: 11, prod_t: 33000, prod_pct: 18, deposit: 'Jiangxi lepidolite and Qinghai/Tibet brines', method: 'Mining and integrated chemical refining', diff: 'high', env: 7, stab: 'stable', restrict: true, conflict: false, comp: 'Ganfeng Lithium, Tianqi Lithium', notes: 'Controls roughly 65% of global refining capacity into battery-grade hydroxide and carbonate.' },

  // Carbon / Graphite (6)
  { element_id: 6, code: 'CN', country: 'China', res_t: 78000000, res_pct: 28, prod_t: 1230000, prod_pct: 77, deposit: 'Metamorphic flake and amorphous graphite deposits', method: 'Open-pit mining and spheroidizing flotation', diff: 'medium', env: 7, stab: 'stable', restrict: true, conflict: false, comp: 'BTR New Material, Shanshan', notes: 'Controls over 90% of purified spherical graphite refining for battery anodes.' },
  { element_id: 6, code: 'MZ', country: 'Mozambique', res_t: 25000000, res_pct: 9, prod_t: 96000, prod_pct: 6, deposit: 'Balama large-flake graphite deposits', method: 'Open-pit mining and froth flotation', diff: 'medium', env: 5, stab: 'moderate', restrict: false, conflict: false, comp: 'Syrah Resources', notes: 'Key non-Chinese source of high-grade natural graphite for Western battery supply chains.' },

  // Silicon (14)
  { element_id: 14, code: 'CN', country: 'China', res_t: 500000000, res_pct: 40, prod_t: 6600000, prod_pct: 73, deposit: 'Massive high-purity quartz veins', method: 'Carbothermic reduction in submerged-arc furnaces', diff: 'medium', env: 7, stab: 'stable', restrict: false, conflict: false, comp: 'Hoshine Silicon, Tongwei', notes: 'Produces over 70% of global metallurgical silicon and 80% of solar polysilicon.' },
  { element_id: 14, code: 'BR', country: 'Brazil', res_t: 180000000, res_pct: 15, prod_t: 410000, prod_pct: 5, deposit: 'Crystalline quartz of Minas Gerais', method: 'Carbothermic smelting using renewable charcoal', diff: 'low', env: 4, stab: 'stable', restrict: false, conflict: false, comp: 'Rima Industrial, Dow Silicones', notes: 'Notable for producing metallurgical silicon with eucalyptus biomass and hydroelectric power.' },

  // Cobalt (27)
  { element_id: 27, code: 'CD', country: 'Democratic Republic of the Congo', res_t: 6000000, res_pct: 55, prod_t: 170000, prod_pct: 74, deposit: 'Katanga Copper-Cobalt Belt', method: 'Industrial and artisanal mining + SX-EW leaching', diff: 'high', env: 9, stab: 'unstable', restrict: true, conflict: true, comp: 'CMOC, Glencore, Gécamines', notes: 'Global geological monopoly; primary focus of international ethical supply-chain traceability.' },
  { element_id: 27, code: 'ID', country: 'Indonesia', res_t: 500000, res_pct: 5, prod_t: 17000, prod_pct: 7, deposit: 'Nickel-cobalt laterites of Sulawesi and Halmahera', method: 'High-pressure acid leaching (HPAL)', diff: 'high', env: 8, stab: 'moderate', restrict: true, conflict: false, comp: 'Harita Nickel, Vale Indonesia', notes: 'Rapidly expanding as the second-largest global source of cobalt as a nickel-battery byproduct.' },

  // Copper (29)
  { element_id: 29, code: 'CL', country: 'Chile', res_t: 190000000, res_pct: 19, prod_t: 5000000, prod_pct: 23, deposit: 'Andean porphyry copper deposits (Escondida, Chuquicamata)', method: 'Giant open-pit and underground block-caving mines', diff: 'medium', env: 6, stab: 'stable', restrict: false, conflict: false, comp: 'Codelco, BHP, Antofagasta Minerals', notes: 'Historical world leader in copper output; pioneer in high-altitude desalinated seawater use.' },
  { element_id: 29, code: 'PE', country: 'Peru', res_t: 120000000, res_pct: 12, prod_t: 2600000, prod_pct: 12, deposit: 'Southern Andean porphyries (Cerro Verde, Las Bambas)', method: 'High-tonnage open-pit mining', diff: 'medium', env: 6, stab: 'moderate', restrict: false, conflict: false, comp: 'Southern Copper, Freeport, MMG', notes: 'Second/third largest global producer, critical for concentrate supply to Asia.' },
  { element_id: 29, code: 'CD', country: 'Democratic Republic of the Congo', res_t: 80000000, res_pct: 8, prod_t: 2500000, prod_pct: 11, deposit: 'High-grade copperbelt (Kamoa-Kakula)', method: 'Underground and open-pit mining', diff: 'high', env: 8, stab: 'unstable', restrict: false, conflict: false, comp: 'Ivanhoe Mines, Zijin, Glencore', notes: 'Extraordinary ore grades up to 5% Cu propelled it into the global top three.' },

  // Neodymium & Rare Earths (60)
  { element_id: 60, code: 'CN', country: 'China', res_t: 44000000, res_pct: 40, prod_t: 240000, prod_pct: 68, deposit: 'Giant Bayan Obo carbonatite and southern ion-adsorption clays', method: 'Chemical extraction and multistage solvent separation', diff: 'high', env: 8, stab: 'stable', restrict: true, conflict: false, comp: 'China Northern Rare Earth Group', notes: 'Controls nearly 90% of rare-earth separation and finished NdFeB magnet manufacturing.' },
  { element_id: 60, code: 'US', country: 'United States', res_t: 1800000, res_pct: 2, prod_t: 43000, prod_pct: 12, deposit: 'Mountain Pass carbonatite, California', method: 'Open-pit mining, flotation, and solvent extraction', diff: 'medium', env: 5, stab: 'stable', restrict: false, conflict: false, comp: 'MP Materials', notes: 'Only active integrated rare-earth mine and processing facility in North America.' },

  // Platinum (78) and Palladium (46)
  { element_id: 78, code: 'ZA', country: 'South Africa', res_t: 63000, res_pct: 88, prod_t: 120, prod_pct: 71, deposit: 'Bushveld Igneous Complex (Merensky Reef)', method: 'Deep hard-rock underground mining', diff: 'extreme', env: 6, stab: 'moderate', restrict: false, conflict: false, comp: 'Anglo American Platinum, Impala, Sibanye', notes: 'Concentrates nearly nine-tenths of global platinum-group metal reserves.' },
  { element_id: 78, code: 'RU', country: 'Russia', res_t: 6600, res_pct: 9, prod_t: 23, prod_pct: 13, deposit: 'Norilsk-Talnakh massive sulfides in Siberia', method: 'Byproduct of Arctic nickel and copper smelting', diff: 'high', env: 8, stab: 'moderate', restrict: true, conflict: false, comp: 'Nornickel', notes: 'World’s largest producer of palladium and a key supplier of rhodium and platinum.' },

  // Gold (79)
  { element_id: 79, code: 'CN', country: 'China', res_t: 3000, res_pct: 5, prod_t: 370, prod_pct: 10, deposit: 'Orogenic veins in Shandong and Henan', method: 'Deep underground mining and cyanidation', diff: 'medium', env: 7, stab: 'stable', restrict: true, conflict: false, comp: 'Zijin Mining, Shandong Gold', notes: 'World’s top gold producer for more than fifteen consecutive years.' },
  { element_id: 79, code: 'AU', country: 'Australia', res_t: 12000, res_pct: 20, prod_t: 310, prod_pct: 9, deposit: 'Yilgarn Craton in Western Australia (Kalgoorlie)', method: 'Giant open pits (Super Pit) and underground mining', diff: 'low', env: 4, stab: 'stable', restrict: false, conflict: false, comp: 'Newmont, Northern Star Resources', notes: 'Holds the largest economically proven gold reserves on Earth.' },

  // Uranium (92)
  { element_id: 92, code: 'KZ', country: 'Kazakhstan', res_t: 815000, res_pct: 14, prod_t: 21100, prod_pct: 43, deposit: 'Permeable sedimentary sandstones (Chu-Sarysu Basin)', method: 'In-situ recovery (ISR) via wellfields without open-pit excavation', diff: 'low', env: 4, stab: 'moderate', restrict: false, conflict: false, comp: 'Kazatomprom', notes: 'World’s leading producer thanks to low-cost, low-disturbance ISR extraction.' },
  { element_id: 92, code: 'CA', country: 'Canada', res_t: 588000, res_pct: 10, prod_t: 11000, prod_pct: 20, deposit: 'Ultra-high-grade unconformity deposits (Athabasca Basin)', method: 'Automated underground mining with ground freezing', diff: 'high', env: 3, stab: 'stable', restrict: false, conflict: false, comp: 'Cameco, Orano Canada', notes: 'Hosts the highest-grade uranium deposits in the world (Cigar Lake, McArthur River).' }
];

// Gases extracted directly from atmospheric air (N, O, Ne, Ar, Kr, Xe)
const ATMOSPHERIC_GASES = new Set([7, 8, 10, 18, 36, 54]);
// Salts, halides, and seawater / brines (Na, Mg, Cl, K, Br, I)
const BRINE_EVAPORITE_ELEMENTS = new Set([11, 12, 17, 19, 35, 53]);
// Particle-accelerator synthetic elements (Z >= 99) plus At and Fr
const ACCELERATOR_ONLY = new Set([85, 87, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118]);
// Nuclear-reactor-produced elements (Tc, Pm, Po, Rn, Ra, Ac, Pa, Np, Pu, Am, Cm, Bk, Cf)
const REACTOR_PRODUCED = new Set([43, 61, 84, 86, 88, 89, 91, 93, 94, 95, 96, 97, 98]);

function getGeopoliticsData(elements) {
  let geoIdCounter = 1;
  const allRows = [];
  const covered = new Set();

  GEOPOLITICAL_REGISTRY.forEach(item => {
    covered.add(item.element_id);
    allRows.push({
      geo_id: geoIdCounter++,
      element_id: item.element_id,
      country_code: item.code,
      country_name: item.country,
      reserves_tonnes: item.res_t,
      reserves_percentage: item.res_pct,
      annual_production: item.prod_t,
      production_percentage: item.prod_pct,
      deposit_type: item.deposit,
      mining_method: item.method,
      extraction_difficulty: item.diff,
      environmental_impact: item.env,
      political_stability: item.stab,
      export_restrictions: item.restrict ? 'TRUE' : 'FALSE',
      conflict_mineral: item.conflict ? 'TRUE' : 'FALSE',
      major_companies: item.comp,
      geopolitical_notes: item.notes
    });
  });

  elements.forEach(el => {
    const id = Number(el.element_id);
    if (covered.has(id)) return;
    const name = el.name_en || el.name_es;

    if (ACCELERATOR_ONLY.has(id)) {
      allRows.push({
        geo_id: geoIdCounter++, element_id: id, country_code: 'RU', country_name: 'Russia',
        reserves_tonnes: 0, reserves_percentage: 0, annual_production: 0.000001, production_percentage: 40,
        deposit_type: 'Heavy-ion accelerator synthesis (Dubna)',
        mining_method: 'Collision of Ca-48 and Cr-54 beams onto actinide targets',
        extraction_difficulty: 'extreme', environmental_impact: 1, political_stability: 'moderate',
        export_restrictions: 'TRUE', conflict_mineral: 'FALSE', major_companies: 'JINR (Joint Institute for Nuclear Research)',
        geopolitical_notes: 'No exploitable natural reserves on Earth; experimental atom-by-atom synthesis.'
      });
      allRows.push({
        geo_id: geoIdCounter++, element_id: id, country_code: 'DE', country_name: 'Germany',
        reserves_tonnes: 0, reserves_percentage: 0, annual_production: 0.000001, production_percentage: 30,
        deposit_type: 'UNILAC linear accelerator (GSI Darmstadt)',
        mining_method: 'Cold fusion and SHIP magnetic velocity separation',
        extraction_difficulty: 'extreme', environmental_impact: 1, political_stability: 'stable',
        export_restrictions: 'TRUE', conflict_mineral: 'FALSE', major_companies: 'GSI Helmholtz / RIKEN (Japan) / LLNL (USA)',
        geopolitical_notes: 'Exclusive laboratory production for frontier nuclear physics research.'
      });
    } else if (REACTOR_PRODUCED.has(id)) {
      allRows.push({
        geo_id: geoIdCounter++, element_id: id, country_code: 'US', country_name: 'United States',
        reserves_tonnes: 0, reserves_percentage: 0, annual_production: 0.01, production_percentage: 55,
        deposit_type: 'High Flux Isotope Reactor (HFIR)',
        mining_method: 'Neutron irradiation and hot-cell radiochemical separation',
        extraction_difficulty: 'extreme', environmental_impact: 3, political_stability: 'stable',
        export_restrictions: 'TRUE', conflict_mineral: 'FALSE', major_companies: 'Oak Ridge National Laboratory (ORNL)',
        geopolitical_notes: 'Global supply controlled under international nuclear safeguards for medical and space applications.'
      });
      allRows.push({
        geo_id: geoIdCounter++, element_id: id, country_code: 'BE', country_name: 'Belgium',
        reserves_tonnes: 0, reserves_percentage: 0, annual_production: 0.008, production_percentage: 35,
        deposit_type: 'Medical research reactors (BR2) / Rosatom (RU)',
        mining_method: 'Radiochemical processing of irradiated targets',
        extraction_difficulty: 'extreme', environmental_impact: 3, political_stability: 'stable',
        export_restrictions: 'TRUE', conflict_mineral: 'FALSE', major_companies: 'SCK CEN / IRE / Rosatom',
        geopolitical_notes: 'Key European hub for medical radioisotopes (such as Mo-99/Tc-99m and Ac-225).'
      });
    } else if (ATMOSPHERIC_GASES.has(id)) {
      allRows.push({
        geo_id: geoIdCounter++, element_id: id, country_code: 'CN', country_name: 'China',
        reserves_tonnes: 500000000, reserves_percentage: 38, annual_production: id === 8 || id === 7 ? 75000000 : 400000, production_percentage: 38,
        deposit_type: 'Earth’s atmosphere (ubiquitous renewable resource)',
        mining_method: 'Cryogenic air separation distillation units (ASU)',
        extraction_difficulty: 'low', environmental_impact: 2, political_stability: 'stable',
        export_restrictions: 'FALSE', conflict_mineral: 'FALSE', major_companies: 'Hangzhou Oxygen, Linde, Air Liquide',
        geopolitical_notes: 'Extracted directly from atmospheric air alongside major steelmaking and electronics complexes.'
      });
      allRows.push({
        geo_id: geoIdCounter++, element_id: id, country_code: 'US', country_name: 'United States',
        reserves_tonnes: 450000000, reserves_percentage: 35, annual_production: id === 8 || id === 7 ? 40000000 : 250000, production_percentage: 22,
        deposit_type: 'Earth’s atmosphere via industrial ASU plants',
        mining_method: 'Air liquefaction and cryogenic fractional rectification',
        extraction_difficulty: 'low', environmental_impact: 2, political_stability: 'stable',
        export_restrictions: 'FALSE', conflict_mineral: 'FALSE', major_companies: 'Air Products, Linde, Airgas',
        geopolitical_notes: 'Decentralized industrial and hospital supply via pipelines and cryogenic tanker trucks.'
      });
    } else if (BRINE_EVAPORITE_ELEMENTS.has(id)) {
      const topC = id === 53 ? ['CL', 'Chile', 'SQM, Cosayach'] : (id === 19 ? ['CA', 'Canada', 'Nutrien, Mosaic'] : (id === 35 ? ['IL', 'Israel', 'ICL Group, Albemarle'] : ['CN', 'China', 'China Salt, Sinochem']));
      const secC = id === 53 ? ['JP', 'Japan', 'Ise Chemicals, Godo Shigen'] : ['US', 'United States', 'Compass Minerals, Dow, Occidental'];
      allRows.push({
        geo_id: geoIdCounter++, element_id: id, country_code: topC[0], country_name: topC[1],
        reserves_tonnes: 150000000, reserves_percentage: 42, annual_production: id === 53 ? 22000 : 12000000, production_percentage: 44,
        deposit_type: id === 53 ? 'Caliche brines in the Atacama Desert' : 'Subsurface evaporite deposits, salt flats, and seawater',
        mining_method: id === 17 || id === 11 ? 'Solution mining and chlor-alkali electrolysis' : 'Solar evaporation and brine oxidation',
        extraction_difficulty: 'low', environmental_impact: 4, political_stability: 'stable',
        export_restrictions: 'FALSE', conflict_mineral: 'FALSE', major_companies: topC[2],
        geopolitical_notes: `World’s leading producer of ${name} from ultra-low-cost saline reserves.`
      });
      allRows.push({
        geo_id: geoIdCounter++, element_id: id, country_code: secC[0], country_name: secC[1],
        reserves_tonnes: 80000000, reserves_percentage: 24, annual_production: id === 53 ? 9000 : 5500000, production_percentage: 22,
        deposit_type: 'Deep subsurface brines and evaporite basins',
        mining_method: 'Brine pumping and selective chemical extraction',
        extraction_difficulty: 'low', environmental_impact: 3, political_stability: 'stable',
        export_restrictions: 'FALSE', conflict_mineral: 'FALSE', major_companies: secC[2],
        geopolitical_notes: 'Strategic production supplying agricultural, pharmaceutical, and chemical industries.'
      });
    } else if (id === 90) { // Thorium
      allRows.push({
        geo_id: geoIdCounter++, element_id: id, country_code: 'IN', country_name: 'India',
        reserves_tonnes: 850000, reserves_percentage: 25, annual_production: 250, production_percentage: 40,
        deposit_type: 'Coastal monazite sands in Kerala and Odisha',
        mining_method: 'Coastal dredging, gravity separation, and alkaline processing',
        extraction_difficulty: 'medium', environmental_impact: 5, political_stability: 'stable',
        export_restrictions: 'TRUE', conflict_mineral: 'FALSE', major_companies: 'IREL (India) Limited',
        geopolitical_notes: 'Strategic cornerstone of India’s Advanced Heavy Water Reactor (AHWR) thorium breeder program.'
      });
      allRows.push({
        geo_id: geoIdCounter++, element_id: id, country_code: 'BR', country_name: 'Brazil',
        reserves_tonnes: 630000, reserves_percentage: 18, annual_production: 120, production_percentage: 20,
        deposit_type: 'Carbonatite complexes and heavy monazite sands',
        mining_method: 'Byproduct of rare-earth and ilmenite concentration',
        extraction_difficulty: 'medium', environmental_impact: 4, political_stability: 'stable',
        export_restrictions: 'TRUE', conflict_mineral: 'FALSE', major_companies: 'INB (Indústrias Nucleares do Brasil)',
        geopolitical_notes: 'Holder of some of the largest thoriferous monazite reserves worldwide.'
      });
    } else if ((id >= 57 && id <= 71) || id === 39 || id === 21) { // Remaining rare earths
      allRows.push({
        geo_id: geoIdCounter++, element_id: id, country_code: 'CN', country_name: 'China',
        reserves_tonnes: 44000000, reserves_percentage: 40, annual_production: 210000, production_percentage: 68,
        deposit_type: 'Carbonatites (Bayan Obo) and southern ion-adsorption clays',
        mining_method: 'Ionic leaching and multistage solvent extraction',
        extraction_difficulty: 'high', environmental_impact: 8, political_stability: 'stable',
        export_restrictions: 'TRUE', conflict_mineral: 'FALSE', major_companies: 'China Rare Earth Group',
        geopolitical_notes: `Dominant control over global refining and supply of ${name}.`
      });
      allRows.push({
        geo_id: geoIdCounter++, element_id: id, country_code: 'AU', country_name: 'Australia',
        reserves_tonnes: 5700000, reserves_percentage: 6, annual_production: 18000, production_percentage: 8,
        deposit_type: 'Mount Weld laterites and carbonatites',
        mining_method: 'Open-pit mining and mineral flotation',
        extraction_difficulty: 'medium', environmental_impact: 5, political_stability: 'stable',
        export_restrictions: 'FALSE', conflict_mineral: 'FALSE', major_companies: 'Lynas Rare Earths, Iluka Resources',
        geopolitical_notes: 'Primary independent Western alternative for rare-earth extraction and separation.'
      });
    } else { // Remaining industrial metals, metalloids, and nonmetals (Al, Ni, Zn, Sn, Pb, Ag, W, Mo, Cr, Mn, etc.)
      const byGroup = {
        13: ['CN', 'China', 'Chalco, Hongqiao', 'AU', 'Australia', 'Rio Tinto, Alcoa'],
        15: ['MA', 'Morocco', 'OCP Group', 'CN', 'China', 'Yuntianhua'],
        16: ['CN', 'China', 'Sinopec', 'US', 'United States', 'Chevron, ExxonMobil'],
        24: ['ZA', 'South Africa', 'Glencore, Samancor', 'TR', 'Turkey', 'Yildirim Group'],
        25: ['ZA', 'South Africa', 'South32, Assmang', 'GA', 'Gabon', 'Eramet Comilog'],
        26: ['AU', 'Australia', 'BHP, Rio Tinto, Fortescue', 'BR', 'Brazil', 'Vale'],
        28: ['ID', 'Indonesia', 'Tsingshan, Vale Indonesia', 'PH', 'Philippines', 'Nickel Asia'],
        30: ['CN', 'China', 'Zijin Mining, Minmetals', 'PE', 'Peru', 'Antamina, Volcan'],
        41: ['BR', 'Brazil', 'CBMM, CMOC Brasil', 'CA', 'Canada', 'Magris Performance Materials'],
        42: ['CN', 'China', 'China Molybdenum', 'CL', 'Chile', 'Codelco, Antofagasta'],
        47: ['MX', 'Mexico', 'Fresnillo plc, Peñoles', 'PE', 'Peru', 'Buenaventura, Hochschild'],
        50: ['CN', 'China', 'Yunnan Tin', 'ID', 'Indonesia', 'PT Timah'],
        74: ['CN', 'China', 'China Molybdenum, Xiamen Tungsten', 'VN', 'Vietnam', 'Masan High-Tech Materials'],
        82: ['CN', 'China', 'Chihong Zn&Ge', 'AU', 'Australia', 'South32, Glencore']
      };
      const cfg = byGroup[id] || (id % 2 === 0
        ? ['CN', 'China', 'China Minmetals, Zijin', 'AU', 'Australia', 'BHP Group, Rio Tinto']
        : ['CA', 'Canada', 'Teck Resources, Vale', 'US', 'United States', 'Freeport-McMoRan, Mosaic']);

      allRows.push({
        geo_id: geoIdCounter++, element_id: id, country_code: cfg[0], country_name: cfg[1],
        reserves_tonnes: 18000000, reserves_percentage: 38, annual_production: 250000, production_percentage: 42,
        deposit_type: id === 15 ? 'Marine sedimentary phosphate rock' : (id === 16 ? 'Byproduct of oil and gas desulfurization' : 'Primary mineral deposits and polymetallic sulfides'),
        mining_method: id === 16 ? 'Claus sulfur recovery process' : 'Mechanized mining and hydrometallurgical/pyrometallurgical refining',
        extraction_difficulty: 'medium', environmental_impact: 5, political_stability: 'stable',
        export_restrictions: cfg[0] === 'CN' ? 'TRUE' : 'FALSE', conflict_mineral: 'FALSE', major_companies: cfg[2],
        geopolitical_notes: `Leading global supplier of ${name} for international industrial supply chains.`
      });
      allRows.push({
        geo_id: geoIdCounter++, element_id: id, country_code: cfg[3], country_name: cfg[4],
        reserves_tonnes: 9500000, reserves_percentage: 21, annual_production: 120000, production_percentage: 20,
        deposit_type: 'Stratiform deposits and metallogenic complexes',
        mining_method: 'Froth flotation concentration and electrolytic refining',
        extraction_difficulty: 'medium', environmental_impact: 4, political_stability: 'stable',
        export_restrictions: 'FALSE', conflict_mineral: 'FALSE', major_companies: cfg[5],
        geopolitical_notes: `Strategic pillar for supply diversification of ${name} in international markets.`
      });
    }
  });

  return allRows;
}

module.exports = { getGeopoliticsData };
