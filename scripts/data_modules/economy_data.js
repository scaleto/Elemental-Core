/**
 * @file scripts/data_modules/economy_data.js
 * Economic data, market prices, global production, and real-world applications for all 118 elements.
 */

// Individual and chemical-family reference profiles (prices in USD/kg, production in tonnes/year)
const SPECIFIC_ECONOMY = {
  1: { price: 1.8, vol: 'high', prod: 95000000, trend: 'growing', imp: 10, recyc: 3, rrate: 5, sub: 'medium', risk: 'low',
    producers: ['China', 'United States', 'India', 'Russia', 'Japan'],
    crit: 'Ammonia synthesis for fertilizers (Haber-Bosch), petroleum refining, and green hydrogen',
    cons: 'Fuel cell electric vehicles, hydrogenated fats, industrial cooling',
    emrg: 'Green steel decarbonization, sustainable aviation fuel, and seasonal energy storage',
    apps: [{ industry: 'Petrochemical Refining', percentage: 45, use_description: 'Hydrocracking and desulfurization' }, { industry: 'Fertilizers (Ammonia)', percentage: 43, use_description: 'Haber-Bosch synthesis' }, { industry: 'Clean Energy & Metallurgy', percentage: 12, use_description: 'PEM fuel cells and direct reduction' }] },
  2: { price: 38, vol: 'high', prod: 30000, trend: 'growing', imp: 9, recyc: 4, rrate: 15, sub: 'low', risk: 'high',
    producers: ['United States', 'Qatar', 'Algeria', 'Russia'],
    crit: 'Cryogenic cooling for superconducting MRI magnets and particle accelerators',
    cons: 'Microelectronics leak detection, arc welding, commercial diving, and balloons',
    emrg: 'Millikelvin cryogenic quantum computing and experimental nuclear fusion reactors',
    apps: [{ industry: 'Medical Cryogenics (MRI)', percentage: 32, use_description: 'Cooling to 4.2 K' }, { industry: 'Aerospace & Defense', percentage: 22, use_description: 'Rocket propellant tank pressurization' }, { industry: 'Semiconductors & Fiber Optics', percentage: 24, use_description: 'Ultra-high-purity inert atmosphere' }, { industry: 'Welding & Other', percentage: 22, use_description: 'Arc shielding and leak detection' }] },
  3: { price: 16, vol: 'high', prod: 180000, trend: 'growing', imp: 10, recyc: 7, rrate: 8, sub: 'low', risk: 'high',
    producers: ['Australia', 'Chile', 'China', 'Argentina'],
    crit: 'Lithium-ion batteries for electric mobility and renewable grid storage',
    cons: 'Smartphones, laptops, cordless power tools, pharmaceutical mood stabilizers',
    emrg: 'Solid-state lithium-metal anode batteries and direct lithium extraction (DLE) from brines',
    apps: [{ industry: 'Rechargeable Batteries (EV/ESS)', percentage: 82, use_description: 'LFP/NMC cathodes and electrolytes' }, { industry: 'Ceramics & Glass', percentage: 9, use_description: 'Low-thermal-expansion glass-ceramics' }, { industry: 'Lubricating Greases', percentage: 5, use_description: 'Lithium stearate thickener' }, { industry: 'Pharmaceuticals & Polymers', percentage: 4, use_description: 'Clinical carbonate and catalysts' }] },
  4: { price: 850, vol: 'medium', prod: 300, trend: 'stable', imp: 8, recyc: 6, rrate: 25, sub: 'low', risk: 'high',
    producers: ['United States', 'China', 'Kazakhstan'],
    crit: 'Cu-Be alloys for aerospace contacts, X-ray windows, and space telescope mirrors',
    cons: 'Telecommunications connectors, non-sparking tools on oil platforms',
    emrg: 'Neutron reflector components in modular reactors and ITER fusion',
    apps: [{ industry: 'Electronics & Connectors', percentage: 45, use_description: 'Cu-Be springs and contacts' }, { industry: 'Aerospace & Defense', percentage: 30, use_description: 'Ultralight rigid structures' }, { industry: 'Medical/Nuclear Instrumentation', percentage: 25, use_description: 'X-ray transparent windows' }] },
  5: { price: 4.5, vol: 'low', prod: 4200000, trend: 'growing', imp: 8, recyc: 4, rrate: 10, sub: 'medium', risk: 'medium',
    producers: ['Turkey', 'United States', 'Chile', 'Peru'],
    crit: 'Insulating fiberglass, laboratory borosilicate glass, NdFeB magnets, and nuclear shielding (B-10)',
    cons: 'Detergents (perborates), ceramic glazes, smartphone screens (Gorilla Glass), fertilizers',
    emrg: 'Aneutronic proton-boron fusion and boron nitride nanotubes for thermal dissipation',
    apps: [{ industry: 'Glass & Insulating Fiber', percentage: 55, use_description: 'Reinforcement fiber and borosilicates' }, { industry: 'Ceramics & Glazes', percentage: 20, use_description: 'Vitreous frits' }, { industry: 'Agriculture & Detergents', percentage: 15, use_description: 'Essential micronutrient' }, { industry: 'Magnets & Nuclear', percentage: 10, use_description: 'Nd2Fe14B and neutron absorbers' }] },
  6: { price: 1.1, vol: 'low', prod: 150000000, trend: 'stable', imp: 10, recyc: 6, rrate: 30, sub: 'low', risk: 'low',
    producers: ['China', 'India', 'Brazil', 'Madagascar'],
    crit: 'Graphite anodes for EV batteries, electric-arc steelmaking electrodes, and carbon fiber',
    cons: 'Pencils, tires (carbon black), activated carbon filters, racquets, and bicycles',
    emrg: 'Conductive graphene, carbon nanotubes, and recyclable aerospace composite materials',
    apps: [{ industry: 'Metallurgy & Electrodes', percentage: 48, use_description: 'Coke, refractories, and electrodes' }, { industry: 'Lithium-Ion Batteries', percentage: 24, use_description: 'Spherical graphite anodes' }, { industry: 'Carbon Fibers & Rubber', percentage: 18, use_description: 'Automotive and aerospace reinforcement' }, { industry: 'Filtration & Diamonds', percentage: 10, use_description: 'Activated carbon and abrasives' }] },
  7: { price: 0.35, vol: 'low', prod: 185000000, trend: 'stable', imp: 10, recyc: 3, rrate: 5, sub: 'none', risk: 'low',
    producers: ['China', 'India', 'United States', 'Russia'],
    crit: 'Nitrogen fertilizers sustaining global agriculture and industrial inert atmospheres',
    cons: 'Food packaging, rapid cryogenic freezing, N2-inflated tires',
    emrg: 'Green ammonia synthesized with renewable energy as a zero-carbon maritime fuel',
    apps: [{ industry: 'Fertilizers (Ammonia/Urea)', percentage: 75, use_description: 'Global crop nutrition' }, { industry: 'Inert Atmospheres & Cryogenics', percentage: 15, use_description: 'Preservation and fine chemistry' }, { industry: 'Mining Explosives & Polymers', percentage: 10, use_description: 'Nitric acid and nylon' }] },
  8: { price: 0.25, vol: 'low', prod: 240000000, trend: 'stable', imp: 10, recyc: 2, rrate: 0, sub: 'none', risk: 'low',
    producers: ['China', 'United States', 'Germany', 'Japan'],
    crit: 'BOF steelmaking converters, hospital medical oxygen, and LOX space propulsion',
    cons: 'Home oxygen therapy, welding torches, aerobic wastewater treatment',
    emrg: 'Oxy-fuel combustion with direct CO2 capture and reusable methane/LOX rocket propellants',
    apps: [{ industry: 'Iron & Steelmaking', percentage: 55, use_description: 'Blast furnace steel refining' }, { industry: 'Chemicals & Petrochemicals', percentage: 25, use_description: 'Controlled oxidation (ethylene oxide)' }, { industry: 'Medicine & Aerospace', percentage: 20, use_description: 'Clinical oxygen and cryogenic oxidizer' }] },
  10: { price: 110, vol: 'extreme', prod: 450, trend: 'growing', imp: 9, recyc: 4, rrate: 10, sub: 'medium', risk: 'high',
    producers: ['China', 'United States', 'Germany', 'Ukraine'],
    crit: 'Deep ultraviolet (DUV) excimer lasers for microprocessor lithography',
    cons: 'Neon discharge signs, cryogenic particle detectors, He-Ne lasers',
    emrg: 'Closed-loop neon gas recycling systems in advanced semiconductor fabs',
    apps: [{ industry: 'Semiconductor Lithography', percentage: 70, use_description: 'Buffer gas in KrF/ArF lasers' }, { industry: 'Lighting & Lasers', percentage: 20, use_description: 'Discharge tubes and metrology' }, { industry: 'Scientific Cryogenics', percentage: 10, use_description: 'Refrigerant between 25 and 40 K' }] },
  14: { price: 2.8, vol: 'medium', prod: 9000000, trend: 'growing', imp: 10, recyc: 5, rrate: 12, sub: 'low', risk: 'medium',
    producers: ['China', 'Brazil', 'Norway', 'Russia', 'United States'],
    crit: 'Ultra-high-purity semiconductor microchip wafers and photovoltaic solar cells',
    cons: 'Processors, solar panels, silicone sealants, windshields, and automotive alloys',
    emrg: 'Porous silicon anodes for high-density batteries and on-chip integrated photonics',
    apps: [{ industry: 'Solar Photovoltaics', percentage: 46, use_description: 'Polysilicon for solar cells' }, { industry: 'Al-Si Alloys & Steel', percentage: 30, use_description: 'Automotive casting and ferrosilicon' }, { industry: 'Silicones & Chemicals', percentage: 16, use_description: 'Sealants and polymers' }, { industry: 'Microelectronics', percentage: 8, use_description: '9N monocrystalline wafers' }] },
  22: { price: 14, vol: 'medium', prod: 320000, trend: 'growing', imp: 9, recyc: 7, rrate: 30, sub: 'low', risk: 'medium',
    producers: ['China', 'Japan', 'Russia', 'Kazakhstan', 'Australia'],
    crit: 'Aerospace superalloys, biocompatible orthopedic implants, and TiO2 pigment',
    cons: 'White paints, mineral sunscreen, eyeglass frames, watches, and commercial aircraft',
    emrg: 'Additive manufacturing (3D printing) of aerospace parts using Ti-6Al-4V powder',
    apps: [{ industry: 'White Pigment (TiO2)', percentage: 88, use_description: 'Paints, plastics, and paper' }, { industry: 'Aerospace & Defense', percentage: 7, use_description: 'Jet engines and airframes' }, { industry: 'Medical Implants & Chemicals', percentage: 5, use_description: 'Prosthetics and heat exchangers' }] },
  26: { price: 0.14, vol: 'medium', prod: 1900000000, trend: 'stable', imp: 10, recyc: 10, rrate: 85, sub: 'low', risk: 'low',
    producers: ['Australia', 'Brazil', 'China', 'India'],
    crit: 'Backbone of global steel for civil infrastructure, bridges, railways, and ships',
    cons: 'Automobiles, buildings, appliances, tools, and recyclable cans',
    emrg: 'Green steel via renewable hydrogen direct reduction (DRI) to eliminate steelmaking emissions',
    apps: [{ industry: 'Construction & Infrastructure', percentage: 52, use_description: 'Structural steel' }, { industry: 'Industrial Machinery', percentage: 26, use_description: 'Heavy equipment and energy' }, { industry: 'Automotive & Transport', percentage: 16, use_description: 'Vehicle bodies and rail' }, { industry: 'Packaging & Consumer Goods', percentage: 6, use_description: 'Appliances and cookware' }] },
  29: { price: 9.4, vol: 'medium', prod: 22400000, trend: 'growing', imp: 10, recyc: 9, rrate: 45, sub: 'low', risk: 'medium',
    producers: ['Chile', 'Peru', 'Democratic Republic of the Congo', 'China'],
    crit: 'High-voltage power grid cabling, transformers, motor windings, and data centers',
    cons: 'Plumbing pipes, household wiring, printed circuit boards, automotive electronics',
    emrg: 'Mass electrification (an EV and a wind farm require 4x more copper per MW)',
    apps: [{ industry: 'Electrical Infrastructure & Electronics', percentage: 44, use_description: 'Power grids and transformers' }, { industry: 'Construction & Plumbing', percentage: 28, use_description: 'Wiring and piping' }, { industry: 'Electric Vehicles & Transport', percentage: 16, use_description: 'Traction motors' }, { industry: 'Industrial Machinery', percentage: 12, use_description: 'Thermal heat exchangers' }] },
  79: { price: 78000, vol: 'medium', prod: 3600, trend: 'stable', imp: 8, recyc: 10, rrate: 95, sub: 'none', risk: 'low',
    producers: ['China', 'Australia', 'Russia', 'Canada', 'United States'],
    crit: 'Central bank monetary reserves and corrosion-free microelectronic contacts',
    cons: 'Fine jewelry, smartphones, watchmaking, dentistry, and satellite thermal coating',
    emrg: 'Functionalized gold nanoparticles for photothermal cancer therapy and biosensors',
    apps: [{ industry: 'Jewelry & Goldsmithing', percentage: 46, use_description: 'Fine jewelry and luxury items' }, { industry: 'Investment & Reserves', percentage: 43, use_description: 'Bullion bars and coins' }, { industry: 'Microelectronics & Aerospace', percentage: 8, use_description: 'Bonding wires and connectors' }, { industry: 'Dentistry & Medicine', percentage: 3, use_description: 'Prosthetics and immunodiagnostics' }] },
  80: { price: 32, vol: 'medium', prod: 2200, trend: 'declining', imp: 4, recyc: 8, rrate: 40, sub: 'high', risk: 'low',
    producers: ['China', 'Tajikistan', 'Mexico', 'Peru'],
    crit: 'Fluorescent discharge lamps and specific scientific instrumentation under the Minamata Convention',
    cons: 'Phase-out in thermometers and dental amalgams in favor of mercury-free alternatives',
    emrg: 'Capture and permanent stabilization technologies in insoluble mercury sulfide',
    apps: [{ industry: 'Artisanal Mining (Restricted)', percentage: 40, use_description: 'Regulated amalgamation' }, { industry: 'Chlor-Alkali & Catalysis', percentage: 35, use_description: 'VCM production in transition' }, { industry: 'Lighting & Equipment', percentage: 25, use_description: 'Specialty lamps and amalgams' }] },
  82: { price: 2.15, vol: 'low', prod: 4500000, trend: 'stable', imp: 7, recyc: 10, rrate: 88, sub: 'medium', risk: 'low',
    producers: ['China', 'Australia', 'United States', 'Peru', 'Mexico'],
    crit: 'Highly recyclable lead-acid starter batteries and medical X-ray radiation shielding',
    cons: '12V automotive batteries, UPS backup systems, ballasts, and radiological aprons',
    emrg: 'Advanced lead-carbon batteries for cost-effective stationary grid storage',
    apps: [{ industry: 'Lead-Acid Batteries', percentage: 85, use_description: 'Automotive and backup power' }, { industry: 'Radiation Shielding & Sheet', percentage: 8, use_description: 'X-ray rooms and nuclear medicine' }, { industry: 'Alloys & Compounds', percentage: 7, use_description: 'Industrial solders and weights' }] },
  92: { price: 185, vol: 'high', prod: 54000, trend: 'growing', imp: 10, recyc: 8, rrate: 25, sub: 'low', risk: 'high',
    producers: ['Kazakhstan', 'Canada', 'Namibia', 'Australia'],
    crit: 'Fissile fuel for nuclear reactors generating ~10% of global CO2-free electricity',
    cons: 'None for retail sale (controlled under IAEA international treaties)',
    emrg: 'Small Modular Reactors (SMRs) for data centers, nuclear hydrogen, and space propulsion',
    apps: [{ industry: 'Nuclear Power Generation', percentage: 95, use_description: 'Enriched UO2 fuel pellets' }, { industry: 'Medical Radioisotopes', percentage: 3, use_description: 'Mo-99/Tc-99m production' }, { industry: 'High-Density Shielding', percentage: 2, use_description: 'Depleted uranium' }] }
};

function getEconomyData(element) {
  const id = Number(element.element_id);
  const name = element.name_en || element.name_es;

  if (SPECIFIC_ECONOMY[id]) {
    const d = SPECIFIC_ECONOMY[id];
    return {
      element_id: id, price_per_kg: d.price, price_volatility: d.vol, global_production: d.prod,
      main_producers: JSON.stringify(d.producers), market_trend: d.trend, strategic_importance: d.imp,
      recyclability_score: d.recyc, recycling_rate: d.rrate, substitutability: d.sub,
      main_applications: JSON.stringify(d.apps), critical_uses: d.crit, consumer_products: d.cons,
      emerging_markets: d.emrg, supply_risk: d.risk
    };
  }

  let price = 45, vol = 'medium', prod = 12000, trend = 'stable', imp = 6, recyc = 6, rrate = 25, sub = 'medium', risk = 'medium';
  let producers = ['China', 'Australia', 'United States'];
  let crit = `Specialty alloys, catalysis, and technical compounds based on ${name}`;
  let cons = 'Industrial components, coatings, and consumer electronics';
  let emrg = 'Novel functional materials for clean energy and advanced manufacturing';
  let apps = [
    { industry: 'Metallurgy & Alloys', percentage: 48, use_description: 'Mechanical and thermal properties' },
    { industry: 'Industrial Chemistry & Catalysis', percentage: 32, use_description: 'Precursors and intermediates' },
    { industry: 'Electronics & Materials', percentage: 20, use_description: 'Specialized components' }
  ];

  // Precious metals / Platinum group (Ru, Rh, Pd, Ag, Os, Ir, Pt)
  if ([44, 45, 46, 47, 76, 77, 78].includes(id)) {
    const prices = { 44: 15000, 45: 145000, 46: 34000, 47: 950, 76: 13000, 77: 155000, 78: 31000 };
    const prods = { 44: 35, 45: 30, 46: 210, 47: 26000, 76: 1, 77: 8, 78: 185 };
    price = prices[id]; prod = prods[id]; vol = 'high'; trend = 'growing'; imp = 9; recyc = 9; rrate = 62; sub = 'low'; risk = 'critical';
    producers = id === 47 ? ['Mexico', 'China', 'Peru', 'Chile'] : ['South Africa', 'Russia', 'Zimbabwe', 'Canada'];
    crit = `Catalytic converters, green hydrogen PEM electrolyzers, chemotherapy, and electrical contacts using ${name}`;
    cons = 'Fine jewelry, photovoltaic screens (Ag), high-performance spark plugs (Ir/Pt), electronics';
    emrg = 'Heavy-duty transport fuel cells and circular-economy catalysis';
    apps = [
      { industry: 'Catalysis & Emission Control', percentage: 58, use_description: 'Automotive exhaust and fine chemistry' },
      { industry: 'Electronics & Photovoltaics', percentage: 22, use_description: 'Contacts and conductive pastes' },
      { industry: 'Jewelry & Investment', percentage: 20, use_description: 'Goldsmithing and bullion' }
    ];
  }
  // Rare earths / Lanthanides (57..71) plus Yttrium and Scandium (21, 39)
  else if ((id >= 57 && id <= 71 && id !== 61) || id === 21 || id === 39) {
    const rarePrices = { 21: 3500, 39: 35, 57: 8, 58: 7, 59: 65, 60: 78, 62: 18, 63: 45, 64: 55, 65: 850, 66: 310, 67: 95, 68: 55, 69: 1900, 70: 25, 71: 1200 };
    price = rarePrices[id] || 65; vol = 'high'; prod = id === 58 || id === 57 ? 95000 : (id === 60 ? 55000 : 2500);
    trend = 'growing'; imp = 10; recyc = 5; rrate = 3; sub = 'low'; risk = 'critical';
    producers = ['China', 'United States', 'Myanmar', 'Australia'];
    crit = `NdFeB permanent magnets for EVs and wind turbines, medical lasers, and optical phosphors containing ${name}`;
    cons = 'Speakers, hard-drive motors, camera lenses, MRI contrast/sensors, and optical fiber';
    emrg = 'Direct-drive offshore wind turbines, electric robotics, and optical quantum computing';
    apps = [
      { industry: 'High-Power Magnets', percentage: 44, use_description: 'EV motors and wind turbines' },
      { industry: 'Catalysis & Optical Polishing', percentage: 24, use_description: 'FCC refining and precision glass' },
      { industry: 'Phosphors, Lasers & Metallurgy', percentage: 32, use_description: 'Displays, medicine, and alloys' }
    ];
  }
  // Major structural and industrial metals
  else if ([12, 13, 23, 24, 25, 27, 28, 30, 40, 41, 42, 50, 73, 74, 75].includes(id)) {
    const prices = { 12: 3.1, 13: 2.5, 23: 32, 24: 10, 25: 2.2, 27: 28, 28: 17, 30: 2.7, 40: 42, 41: 48, 42: 46, 50: 30, 73: 240, 74: 44, 75: 1350 };
    const prods = { 12: 1000000, 13: 70000000, 23: 105000, 24: 41000000, 25: 20000000, 27: 230000, 28: 3600000, 30: 12800000, 40: 1400000, 41: 83000, 42: 260000, 50: 300000, 73: 2400, 74: 78000, 75: 60 };
    price = prices[id]; prod = prods[id]; trend = 'growing'; imp = 9; recyc = 8; rrate = 48;
    risk = [27, 41, 73, 74, 75].includes(id) ? 'high' : 'medium';
    producers = id === 41 ? ['Brazil', 'Canada'] : (id === 27 ? ['Democratic Republic of the Congo', 'Indonesia', 'Russia'] : ['China', 'Australia', 'Brazil', 'Indonesia']);
    crit = `Aerospace superalloys, specialty steels, anti-corrosion coatings, and advanced batteries using ${name}`;
    cons = 'Cans and packaging, automotive chassis, electronic capacitors (Ta), cutting tools (W/Co)';
    emrg = 'Hypersonic turbines, hydrogen infrastructure, and high-energy-density battery cathodes';
    apps = [
      { industry: 'Alloys & Steelmaking', percentage: 56, use_description: 'Mechanical and thermal strength' },
      { industry: 'Batteries, Electronics & Energy', percentage: 22, use_description: 'Electrodes and capacitors' },
      { industry: 'Coatings & Chemicals', percentage: 22, use_description: 'Galvanizing and catalysts' }
    ];
  }
  // Critical semiconductors, metalloids, and post-transition metals (Ga, Ge, As, Se, Cd, In, Sb, Te, Tl, Bi, Hf)
  else if ([31, 32, 33, 34, 48, 49, 51, 52, 72, 81, 83].includes(id)) {
    const prices = { 31: 420, 32: 1400, 33: 3.5, 34: 26, 48: 4.2, 49: 310, 51: 18, 52: 85, 72: 1600, 81: 4200, 83: 15 };
    const prods = { 31: 720, 32: 140, 33: 60000, 34: 3500, 48: 24000, 49: 950, 51: 83000, 52: 640, 72: 75, 81: 9, 83: 20000 };
    price = prices[id]; prod = prods[id]; vol = 'high'; trend = 'growing'; imp = 9; recyc = 6; rrate = 18; sub = 'low'; risk = 'critical';
    producers = ['China', 'Japan', 'South Korea', 'Germany', 'Canada'];
    crit = `High-k (Hf) and wide-bandgap (GaN/GaAs) microchips, ITO touchscreens (In), fiber optics (Ge), and CdTe solar`;
    cons = 'Smartphones, optical fiber, night-vision infrared lenses, gastrointestinal medications (Bi), solder';
    emrg = 'Millimeter-wave 6G networks, LiDAR radars for autonomous driving, and integrated photonics';
    apps = [
      { industry: 'Semiconductors & Optoelectronics', percentage: 58, use_description: 'LEDs, 5G chips, displays, and fiber' },
      { industry: 'Solar & Thermoelectric Energy', percentage: 20, use_description: 'Thin-film CdTe/CIGS cells' },
      { industry: 'Alloys, Flame Retardants & Medicine', percentage: 22, use_description: 'Lead-free solders and pharmaceuticals' }
    ];
  }
  // Common nonmetals and halogens (F, P, S, Cl, Br, I)
  else if ([9, 15, 16, 17, 35, 53].includes(id)) {
    const prices = { 9: 8, 15: 3.6, 16: 0.16, 17: 0.4, 35: 4.2, 53: 65 };
    const prods = { 9: 2800000, 15: 55000000, 16: 82000000, 17: 85000000, 35: 800000, 53: 36000 };
    price = prices[id]; prod = prods[id]; vol = 'low'; trend = 'stable'; imp = 9; recyc = 4; rrate = 12; sub = 'low'; risk = id === 15 || id === 53 ? 'medium' : 'low';
    producers = id === 53 ? ['Chile', 'Japan', 'United States'] : ['China', 'United States', 'Morocco', 'Israel'];
    crit = `Phosphate fertilizers (P), sulfuric acid (S), drinking water disinfection (Cl), medical contrast agents (I), and fluoropolymers`;
    cons = 'Iodized table salt, disinfectants, toothpaste, PVC plastics, vulcanized tires, and flame retardants';
    emrg = 'LiPF6 electrolytes for solid-state batteries and circular phosphorus recovery from wastewater';
    apps = [
      { industry: 'Agriculture & Nutrition', percentage: 55, use_description: 'Fertilizers and mineral salts' },
      { industry: 'Basic Chemicals & Polymers', percentage: 30, use_description: 'Mineral acids, PVC, and PTFE' },
      { industry: 'Healthcare & Water Treatment', percentage: 15, use_description: 'Water purification and pharmaceuticals' }
    ];
  }
  // Noble gases (Ar, Kr, Xe)
  else if ([18, 36, 54].includes(id)) {
    price = id === 18 ? 1.8 : (id === 36 ? 420 : 2800); prod = id === 18 ? 1100000 : (id === 36 ? 60 : 12);
    vol = id === 18 ? 'low' : 'high'; trend = 'growing'; imp = 8; recyc = 5; rrate = 15; sub = 'medium'; risk = id === 18 ? 'low' : 'high';
    producers = ['China', 'United States', 'Germany', 'Russia'];
    crit = `Shielding gas in welding and steelmaking (Ar), insulating windows (Kr/Ar), and satellite ion thrusters (Xe/Kr)`;
    cons: 'Halogen and xenon lamps, high-efficiency double glazing, camera flashes, and anesthetic medicine';
    emrg: 'Low-Earth-orbit satellite megaconstellations and advanced ultraviolet lithography';
    apps = [
      { industry: 'Metallurgy & Inert Atmosphere', percentage: 48, use_description: 'Welding protection and silicon growth' },
      { industry: 'Space Propulsion & Lasers', percentage: 27, use_description: 'Hall-effect satellite thrusters and UV lasers' },
      { industry: 'Insulation & Lighting', percentage: 25, use_description: 'Thermal windows and specialty lamps' }
    ];
  }
  // Alkali and alkaline earth metals (Na, K, Ca, Rb, Sr, Cs, Ba)
  else if ([11, 19, 20, 37, 38, 55, 56].includes(id)) {
    const prices = { 11: 3.2, 19: 1.9, 20: 5.5, 37: 15000, 38: 95, 55: 42000, 56: 3.8 };
    const prods = { 11: 120000000, 19: 42000000, 20: 140000000, 37: 3, 38: 140000, 55: 25, 56: 7500000 };
    price = prices[id]; prod = prods[id]; vol = 'low'; trend = id === 11 ? 'growing' : 'stable'; imp = 8; recyc = 4; rrate = 10; sub = 'medium';
    risk = [37, 55].includes(id) ? 'high' : 'low';
    producers = id === 55 ? ['Canada', 'Zimbabwe', 'Namibia'] : ['China', 'Canada', 'Russia', 'United States'];
    crit = `Chlor-alkali chemistry (Na), potash fertilizers (K), structural cement (Ca), atomic clocks (Cs/Rb), and oilfield drilling fluids (Ba/Cs)`;
    cons: 'Table salt, soaps, glass, Portland cement, agricultural fertilizers, barium medical X-ray contrasts';
    emrg = 'Lithium-free stationary sodium-ion batteries for renewable energy grids';
    apps = [
      { industry: 'Basic Chemicals & Construction', percentage: 52, use_description: 'Caustic soda, lime, and cement' },
      { industry: 'Agriculture & Drilling', percentage: 33, use_description: 'Agricultural potash and dense drilling muds' },
      { industry: 'Metallurgy & High Technology', percentage: 15, use_description: 'Sodium batteries and atomic clocks' }
    ];
  }
  // Rare natural and reactor-produced radioactive elements (Tc=43, Pm=61, Po=84, At=85, Rn=86, Fr=87, Ra=88, Ac=89, Th=90, Pa=91, Np=93..Cf=98)
  else if ((id >= 84 && id <= 98) || id === 43 || id === 61) {
    price = id === 90 ? 120 : (id === 94 ? 4500000 : (id === 43 || id === 88 ? 6000000 : 10000000));
    prod = id === 90 ? 500 : (id === 94 ? 0.05 : 0.001);
    vol = 'extreme'; trend = id === 90 || id === 89 ? 'growing' : 'stable'; imp = 7; recyc = 2; rrate = 5; sub = 'none'; risk = 'critical';
    producers = id === 90 ? ['India', 'Brazil', 'Australia', 'United States'] : ['United States (Oak Ridge)', 'Russia (Rosatom)', 'Belgium / Europe'];
    crit = id === 43 || id === 89 || id === 88
      ? `Diagnostic radiopharmaceuticals and targeted alpha therapy against cancer using ${name}`
      : (id === 90 ? 'Alternative nuclear fuel in thorium reactors and TIG welding electrodes' : `Space RTG heat sources, smoke detectors (Am-241), and industrial neutron sources (${name})`);
    cons = id === 95 ? 'Household smoke detectors (micrograms of Am-241)' : 'Exclusive medical, aerospace, or regulated research use';
    emrg = 'Targeted alpha therapy against metastases and thorium molten-salt nuclear reactors';
    apps = [
      { industry: 'Nuclear Medicine & Radiopharmaceuticals', percentage: [43, 88, 89].includes(id) ? 85 : 20, use_description: 'PET/SPECT diagnostics and alpha therapy' },
      { industry: 'Space, Energy & Sensors', percentage: [43, 88, 89].includes(id) ? 15 : 55, use_description: 'RTG generators, reactors, and detectors' },
      { industry: 'Advanced Nuclear Research', percentage: [43, 88, 89].includes(id) ? 0 : 25, use_description: 'Synthesis of new isotopes' }
    ].filter(a => a.percentage > 0);
  }
  // Particle-accelerator synthetic superheavy elements (99..118)
  else {
    price = 0; prod = 0; vol = 'extreme'; trend = 'stable'; imp = 4; recyc = 0; rrate = 0; sub = 'none'; risk = 'critical';
    producers = ['Russia (JINR Dubna)', 'United States (LLNL / ORNL)', 'Germany (GSI)', 'Japan (RIKEN)'];
    crit = `Pure nuclear physics research on the stability of superheavy nuclei using ${name}`;
    cons = 'None (no commercial existence; produced in single-atom quantities)';
    emrg = 'Exploration of the nuclear Island of Stability (Z=114–120, N=184) and atom-at-a-time relativistic chemistry';
    apps = [
      { industry: 'Accelerator Nuclear Physics', percentage: 75, use_description: 'Heavy-ion fusion synthesis' },
      { industry: 'Relativistic Quantum Chemistry', percentage: 25, use_description: 'Modeling and ultrafast gas chromatography' }
    ];
  }

  return {
    element_id: id, price_per_kg: price, price_volatility: vol, global_production: prod,
    main_producers: JSON.stringify(producers), market_trend: trend, strategic_importance: imp,
    recyclability_score: recyc, recycling_rate: rrate, substitutability: sub,
    main_applications: JSON.stringify(apps), critical_uses: crit, consumer_products: cons,
    emerging_markets: emrg, supply_risk: risk
  };
}

module.exports = { getEconomyData };
