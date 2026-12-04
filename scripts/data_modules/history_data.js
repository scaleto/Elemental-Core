/**
 * @file scripts/data_modules/history_data.js
 * Individually verified historical, etymological, and cultural data for all 118 chemical elements.
 */

const HISTORY_RECORDS = {
  1: {
    year: 1766, discoverers: 'Henry Cavendish', location: 'London, United Kingdom',
    method: 'Reaction of strong acids on zinc and iron with collection of the evolved gas',
    narrative: 'Identified as a distinct gas by Henry Cavendish in 1766 under the name "inflammable air." In 1783, Antoine Lavoisier demonstrated that its combustion with oxygen formed pure water and named it hydrogen.',
    meaning: 'Water-former or water-generator', origin: 'From Greek "hydro" (water) and "genes" (creator/former)',
    uses: 'Early aerostatic balloons, oxyhydrogen blowpipe, early urban illumination',
    facts: ['Constitutes roughly 75% of the normal baryonic mass of the observable universe.', 'It is the only neutral atom with an exact analytical solution to the Schrödinger equation.', 'Powering stellar nuclear fusion, the Sun converts 600 million metric tons of hydrogen into helium every second.'],
    cultural: 'Primordial foundation of modern cosmology and emblem of clean fuel for the future.'
  },
  2: {
    year: 1868, discoverers: 'Pierre Janssen, Norman Lockyer', location: 'Guntur (India) / London (United Kingdom)',
    method: 'Solar optical spectroscopy observing the yellow D3 line (587.5 nm) during an eclipse',
    narrative: 'The first element discovered in outer space before being found on Earth. In 1868, Janssen and Lockyer independently detected an unprecedented yellow spectral line in the solar chromosphere; in 1895, William Ramsay isolated it on Earth from cleveite.',
    meaning: 'Belonging to the Sun', origin: 'From Greek "Helios" (god of the Sun)',
    uses: 'Non-flammable airships and zeppelins, cryogenic pressurization, deep-sea diving gas mixtures',
    facts: ['It is the only element that remains liquid even at absolute zero under atmospheric pressure.', 'Below 2.17 K it becomes a zero-viscosity superfluid capable of climbing container walls.', 'Increasing the speed of sound in the human vocal tract produces its well-known transient high-pitched voice distortion.'],
    cultural: 'Symbol of astrophysical exploration, superconducting cryogenics, and macroscopic quantum physics.'
  },
  3: {
    year: 1817, discoverers: 'Johan August Arfwedson', location: 'Stockholm, Sweden',
    method: 'Chemical analysis of petalite samples in the laboratory of Jöns Jacob Berzelius',
    narrative: 'In 1817, Arfwedson found a new alkaline substance in petalite ore from the island of Utö whose salts had a remarkably low equivalent weight. Humphry Davy and William Thomas Brande isolated the pure metal in 1821.',
    meaning: 'Stone or rocky mineral', origin: 'From Greek "lithos" (stone), as it was discovered in minerals rather than plant ashes like sodium and potassium',
    uses: 'Aviation lubricating greases, heat-resistant ceramic glass, psychiatric therapeutic salts',
    facts: ['It is the least dense solid metal in the universe (0.534 g/cm³); it floats on both water and oil.', 'It has the most negative standard reduction potential of all elements (-3.04 V).', 'Along with hydrogen and helium, it was synthesized during primordial Big Bang nucleosynthesis.'],
    cultural: 'Geopolitical and technological driver of electromobility and global renewable energy storage.'
  },
  4: {
    year: 1798, discoverers: 'Louis Nicolas Vauquelin', location: 'Paris, France',
    method: 'Chemical separation comparing the mineral composition of emerald and beryl',
    narrative: 'Vauquelin isolated beryllium oxide in 1798 after demonstrating that beryls and emeralds shared the same chemical base. Friedrich Wöhler and Antoine Bussy independently isolated the pure metal in 1828 by reducing its chloride with potassium.',
    meaning: 'Beryl gemstone / "Glucinium" (sweet)', origin: 'From Greek "beryllos" (beryl); originally called glucinium due to the sweet taste of its salts',
    uses: 'Non-sparking copper-beryllium alloys, X-ray-transparent windows, space telescope mirrors',
    facts: ['The 18 gold-coated hexagonal mirrors of the James Webb Space Telescope are fabricated from ultra-rigid beryllium.', 'Its low atomic mass makes it nearly completely transparent to X-rays.', 'Inhaling beryllium dust causes berylliosis, a severe chronic granulomatous lung disease.'],
    cultural: 'Linked since antiquity to royal emeralds and today to precision aerospace optics.'
  },
  5: {
    year: 1808, discoverers: 'Joseph Louis Gay-Lussac, Louis Jacques Thénard, Humphry Davy', location: 'Paris (France) / London (United Kingdom)',
    method: 'Thermal reduction of boric acid with metallic potassium and independent electrolysis',
    narrative: 'In June 1808, Gay-Lussac and Thénard obtained impure boron by heating boric acid with potassium in an iron tube; nine days later, Humphry Davy announced its independent isolation in London.',
    meaning: 'White borax salt', origin: 'From Arabic "buraq" and Persian "burah" (historical terms for the mineral borax)',
    uses: 'Borosilicate Pyrex glass, ceramic glazes, boric acid antiseptics, metallurgical flux',
    facts: ['The isotope boron-10 captures neutrons with exceptional efficiency and is used in nuclear reactor control.', 'Cubic boron nitride and boron carbide rival diamond in hardness.', 'It produces a characteristic bright emerald-green flame in flame tests.'],
    cultural: 'Essential material for thermal-shock-resistant laboratory glassware and modern armor.'
  },
  6: {
    year: 0, discoverers: 'Known since antiquity', location: 'Global (Egypt, Mesopotamia, China, the Americas)',
    method: 'Production of charcoal by pyrolysis and mining of native graphite and diamond',
    narrative: 'Used since the Paleolithic as charcoal and cave-art pigment. In 1772, Antoine Lavoisier demonstrated through controlled combustion with solar lenses that diamond and charcoal are pure forms of the same element.',
    meaning: 'Charcoal or ember', origin: 'From Latin "carbo" (charcoal)',
    uses: 'Millennia-old India ink, iron and steel metallurgy, black powder, diamond jewelry',
    facts: ['It forms more than 10 million described compounds thanks to its ability to build stable chains and rings.', 'It spans the hardest known natural solid (diamond) and one of the softest solid lubricants (graphite).', 'Carbon-14 enables radiocarbon dating of organic archaeological remains up to 55,000 years old.'],
    cultural: 'Molecular backbone of all known biology and foundation of the Industrial Revolution.'
  },
  7: {
    year: 1772, discoverers: 'Daniel Rutherford', location: 'Edinburgh, Scotland (United Kingdom)',
    method: 'Removal of oxygen and CO2 from confined air via combustion, respiration, and alkalis',
    narrative: 'In 1772, Daniel Rutherford isolated the residual gas in a sealed vessel after mice and candles consumed the oxygen and potash absorbed the CO2; he called it "noxious air," while Lavoisier named it "azote" (without life).',
    meaning: 'Saltpeter-former (nitrate-former)', origin: 'From Greek "nitron" (saltpeter) and "genes" (creator/former)',
    uses: 'Nitrate fertilizers, gunpowder, nitric acid, inert-atmosphere preservation',
    facts: ['It makes up 78.08% by volume of the Earth\'s atmosphere that we breathe.', 'The N≡N triple bond (945 kJ/mol) is one of the strongest covalent bonds in nature.', 'The Haber-Bosch nitrogen fixation process today sustains the food supply for nearly half of humanity.'],
    cultural: 'Chemical paradox between global agricultural sustenance and the destructive energy of explosives.'
  },
  8: {
    year: 1774, discoverers: 'Carl Wilhelm Scheele, Joseph Priestley', location: 'Uppsala (Sweden) / Wiltshire (United Kingdom)',
    method: 'Thermal decomposition of mercury(II) oxide by concentrating sunlight with a lens',
    narrative: 'Scheele obtained it around 1772 ("fire air"), but Priestley published first in 1774 after heating HgO with a large burning lens. Lavoisier explained its role in combustion and definitively refuted the phlogiston theory.',
    meaning: 'Acid-producer', origin: 'From Greek "oxys" (acid/sharp) and "genes" (former), coined by Lavoisier in 1777',
    uses: 'Medical respiratory support, steel smelting, oxy-fuel cutting torches',
    facts: ['It is the most abundant element in Earth\'s crust (~46%) and in the human body (~65%).', 'In the liquid state (O2), it exhibits a pale blue color and is strongly paramagnetic.', 'Its triatomic allotrope, ozone (O3), filters lethal ultraviolet radiation in the stratosphere.'],
    cultural: 'Universal symbol of the breath of life and historical catalyst of modern quantitative chemistry.'
  },
  9: {
    year: 1886, discoverers: 'Henri Moissan', location: 'Paris, France',
    method: 'Low-temperature electrolysis of KHF2 in anhydrous HF using platinum-iridium electrodes',
    narrative: 'After decades of failed attempts and severe poisonings among pioneering chemists, Henri Moissan succeeded in isolating fluorine gas in 1886 by cooling the electrolytic cell to -50 °C with fluorite stoppers, winning the 1906 Nobel Prize.',
    meaning: 'Flowing or fluxing', origin: 'From Latin "fluere" (to flow), after the mineral fluorite used as a metallurgical flux',
    uses: 'Glass etching with HF, uranium isotope separation (UF6), fluoropolymers such as Teflon',
    facts: ['It is the most electronegative element (3.98) and the most chemically reactive nonmetal.', 'It attacks water and glass and even forms stable compounds with xenon and krypton.', 'Carbon-fluorine (C–F) bonds give polytetrafluoroethylene (Teflon) its extreme chemical inertness and low friction.'],
    cultural: 'Historically notorious as the most aggressive and untamable elemental substance on the periodic table.'
  },
  10: {
    year: 1898, discoverers: 'William Ramsay, Morris Travers', location: 'London, United Kingdom',
    method: 'Fractional distillation of liquid air and spectroscopic analysis in a gas-discharge tube',
    narrative: 'In June 1898, Ramsay and Travers carefully evaporated liquid argon and applied high voltage to the most volatile fraction, witnessing a brilliant, entirely new crimson glow in the spectroscope.',
    meaning: 'New', origin: 'From Greek "neos" (new)',
    uses: 'Luminous gas-discharge signs, helium-neon lasers, precision cryogenics',
    facts: ['It is the fifth most abundant element in the universe, though it accounts for only 18 ppm of Earth\'s air.', 'It emits the most intense red-orange glow of all noble gases when ionized.', 'It forms no known stable neutral molecular compounds under normal conditions.'],
    cultural: 'Visual icon of the 20th-century nocturnal metropolis and contemporary luminous aesthetics.'
  },
  11: {
    year: 1807, discoverers: 'Humphry Davy', location: 'Royal Institution, London, United Kingdom',
    method: 'Electrolysis of molten sodium hydroxide (caustic soda) using a giant voltaic pile',
    narrative: 'Just days after isolating potassium in October 1807, Humphry Davy applied direct current from his huge 250-plate battery to slightly moistened caustic soda, observing silvery metallic globules.',
    meaning: 'Of soda / Natron', origin: 'From English "soda" and Arabic "suda"; symbol Na from Latin "natrium" (Egyptian natron salt)',
    uses: 'Sodium-vapor street lighting, soap and glass manufacturing, fast nuclear reactor coolant',
    facts: ['It is soft enough at room temperature to be cut easily with a butter knife.', 'It floats on water and reacts vigorously, releasing hydrogen with an intense golden-yellow flame.', 'Na+ ions regulate the electrical action potentials of all human neurons.'],
    cultural: 'Protagonist of early electrochemistry and an indispensable electrolyte of cellular physiology.'
  },
  12: {
    year: 1755, discoverers: 'Joseph Black (recognition, 1755); Humphry Davy (isolation, 1808)', location: 'Edinburgh / London, United Kingdom',
    method: 'Chemical differentiation of magnesia alba (Black) and electrolysis with a mercury cathode (Davy)',
    narrative: 'Joseph Black demonstrated in 1755 that magnesia contained a metal distinct from calcium; Humphry Davy isolated the metal in 1808 via mercury amalgamation and vacuum distillation.',
    meaning: 'From the Greek region of Magnesia', origin: 'From "Magnesia," a district in Thessaly, Greece, rich in talc and magnesite minerals',
    uses: 'Early photographic flash powder, white flares and pyrotechnics, lightweight aviation alloys',
    facts: ['It burns with a blinding white light even underwater or in a carbon dioxide atmosphere.', 'It serves as the indispensable central atom of the chlorophyll molecule in all green plants.', 'It is the eighth most abundant element in Earth\'s crust and third most abundant dissolved ion in seawater.'],
    cultural: 'Literally the atomic heart of photosynthesis capturing solar energy for Earth\'s biosphere.'
  },
  13: {
    year: 1825, discoverers: 'Hans Christian Ørsted, Friedrich Wöhler', location: 'Copenhagen (Denmark) / Berlin (Germany)',
    method: 'Reduction of anhydrous aluminum chloride with potassium amalgam and metallic potassium',
    narrative: 'Following attempts by Davy, Ørsted isolated impure aluminum in 1825 and Wöhler refined the method in 1827 to obtain pure metallic powder. The 1886 Hall-Héroult process made it industrially accessible.',
    meaning: 'From the mineral alum', origin: 'From Latin "alumen" (an astringent salt used in dyeing since antiquity)',
    uses: 'Napoleon III\'s imperial tableware (when costlier than gold), aircraft fuselages, electrical cables',
    facts: ['It is the most abundant metal in Earth\'s crust (~8.2% by mass).', 'Before 1886 it was worth more than silver; the cap at the apex of the Washington Monument is solid aluminum.', 'Recycling aluminum saves roughly 95% of the energy required to produce it from bauxite ore.'],
    cultural: 'Transformed within half a century from a precious metal of emperors into the backbone of aviation and packaging.'
  },
  14: {
    year: 1824, discoverers: 'Jöns Jacob Berzelius', location: 'Stockholm, Sweden',
    method: 'Reduction of silicon tetrafluoride with metallic potassium followed by purifying washes',
    narrative: 'Although Lavoisier suspected in 1787 that silica concealed an element and Gay-Lussac obtained impure amorphous silicon in 1811, Berzelius first isolated and characterized pure elemental silicon in 1824.',
    meaning: 'Flint or silica rock', origin: 'From Latin "silex / silicis" (hard flint stone)',
    uses: 'Glass and mortar manufacturing since antiquity, electrical steel, semiconductors since the 1950s',
    facts: ['Second most abundant element in Earth\'s crust (27.7%) after oxygen.', 'For microchips, it is refined to purities of 99.9999999% (nine nines).', 'It gave its name to Silicon Valley, the global epicenter of the computing revolution.'],
    cultural: 'Literal cornerstone of both planetary geology and modern digital civilization.'
  },
  15: {
    year: 1669, discoverers: 'Hennig Brandt', location: 'Hamburg, Germany',
    method: 'Pyrolytic distillation of thousands of liters of fermented urine while searching for the philosopher\'s stone',
    narrative: 'In 1669, the alchemist Hennig Brandt distilled solid urine residue at extreme heat in a retort until a waxy substance condensed underwater that glowed in the dark—the first element discovered by a known historical figure.',
    meaning: 'Light-bearer', origin: 'From Greek "phosphoros" (morning star: "phos" light + "phoros" bearer)',
    uses: 'Matches, luminescent munitions, phosphoric acid, phosphate fertilizers',
    facts: ['First chemical element in history whose discoverer and exact year of discovery were documented.', 'It exists in radically different allotropes: white (pyrophoric and lethal), red (stable), and black (semiconducting).', 'It forms the sugar-phosphate backbone of DNA and RNA and the high-energy bonds of ATP.'],
    cultural: 'Direct historical bridge between 17th-century mystical alchemy and modern experimental chemistry.'
  },
  16: {
    year: 0, discoverers: 'Known since antiquity', location: 'Sicily, Greece, China, volcanic regions',
    method: 'Direct collection in native form near volcanic fumaroles and evaporitic mines',
    narrative: 'Known since biblical times as "brimstone" (burning stone) and used by Greeks, Romans, and Chinese in medicine, fumigation, and black powder. Lavoisier proved it to be a simple chemical element in 1777.',
    meaning: 'Burning stone / Yellow-blue', origin: 'From Latin "sulphur" and Sanskrit "sulvere"',
    uses: 'Vineyard fumigation, black powder, rubber vulcanization (1839), sulfuric acid',
    facts: ['It possesses over 30 distinct solid allotropes, more than any other element except possibly carbon.', 'Its presence in the amino acid cysteine forms disulfide bridges that stabilize hair and proteins.', 'Volcanic moons such as Jupiter\'s Io owe their vivid yellow and orange hues to sulfur.'],
    cultural: 'Traditionally associated with subterranean fire and later turned into an industrial barometer via sulfuric acid.'
  },
  17: {
    year: 1774, discoverers: 'Carl Wilhelm Scheele', location: 'Uppsala, Sweden',
    method: 'Reaction of pyrolusite (manganese dioxide) with muriatic acid (hydrochloric acid)',
    narrative: 'Scheele isolated a suffocating greenish-yellow gas in 1774, mistaking it for an oxide of muriatic acid. In 1810, Humphry Davy proved it contained no oxygen and named it chlorine after its distinctive color.',
    meaning: 'Pale greenish-yellow', origin: 'From Greek "chloros" (pale green or greenish)',
    uses: 'Textile and paper bleaching, drinking-water chlorination, PVC, organic synthesis',
    facts: ['Water disinfection with chlorine ranks among the greatest public health interventions in human history.', 'It is 2.5 times denser than air and has a sharply pungent odor.', 'Combined with sodium, it forms sodium chloride (table salt), essential in human extracellular fluid.'],
    cultural: 'A dual element: lifesaver of millions through safe drinking water, yet infamously weaponized in World War I.'
  },
  18: {
    year: 1894, discoverers: 'Lord Rayleigh, William Ramsay', location: 'London, United Kingdom',
    method: 'Chemical removal of oxygen and nitrogen from air after detecting a density anomaly',
    narrative: 'Lord Rayleigh noticed that nitrogen extracted from air was 0.5% heavier than nitrogen derived from chemical compounds. Together with Ramsay, he removed O2 and N2 via electric sparks and hot magnesium, isolating the first noble gas in 1894.',
    meaning: 'Lazy or inactive', origin: 'From Greek "argos" (inactive, idle), reflecting its complete lack of chemical reactivity',
    uses: 'Filling incandescent light bulbs to prevent filament oxidation, TIG/MIG arc welding',
    facts: ['It is the third most abundant gas in Earth\'s atmosphere (0.934%), far more common than CO2.', 'Nearly all atmospheric argon on Earth is Ar-40 formed by radioactive decay of K-40 in rocks.', 'It inaugurated the entire Group 18 column at a time when Mendeleev had not yet predicted it.'],
    cultural: 'Demonstrated the power of precision decimal mass measurements to uncover new physics and chemistry.'
  },
  19: {
    year: 1807, discoverers: 'Humphry Davy', location: 'Royal Institution, London, United Kingdom',
    method: 'Electrolysis of molten potassium hydroxide (caustic potash)',
    narrative: 'In October 1807, Humphry Davy passed electric current from his powerful voltaic pile through molten potash, witnessing tiny metallic globules that burst into violet flame on contact with air—the first metal isolated by electrolysis.',
    meaning: 'Pot ash (potash)', origin: 'From English "pot ash" (plant ashes leached in a pot); symbol K from Latin "kalium" (alkali)',
    uses: 'Soft soap production, potash glass, potassium nitrate gunpowder (saltpeter), fertilizers',
    facts: ['It is the second least dense metal after lithium (0.89 g/cm³) and reacts instantaneously with water.', 'Naturally occurring radioactive K-40 makes bananas and the human body emit measurable beta radiation.', 'Na+/K+-ATPase pumps maintain cellular osmotic balance and nerve impulse transmission.'],
    cultural: 'Marked the birth of modern electrochemistry and the conquest of the alkali metals.'
  },
  20: {
    year: 1808, discoverers: 'Humphry Davy', location: 'Royal Institution, London, United Kingdom',
    method: 'Electrolysis of a paste of quicklime and mercuric oxide followed by distillation of the amalgam',
    narrative: 'Although lime (CaO) had been used in mortar since Roman antiquity, the metal remained unisolated until Davy, acting on a suggestion from Berzelius, electrolyzed lime with mercury and distilled off the mercury in 1808.',
    meaning: 'Lime / Limestone', origin: 'From Latin "calx, calcis" (limestone or quicklime)',
    uses: 'Construction mortar and Roman cement, metallurgical deoxidizer, bone nutrition',
    facts: ['Fifth most abundant element in Earth\'s crust (4.15%) and the most abundant metal in the human body.', 'It forms the hydroxyapatite of bones and teeth as well as calcium carbonate marine shells.', 'It acts as a universal intracellular messenger in muscle contraction and synaptic neurotransmitter release.'],
    cultural: 'Literally the structural matter of limestone cathedrals and of the vertebrate skeleton.'
  },
  21: {
    year: 1879, discoverers: 'Lars Fredrik Nilson', location: 'Uppsala, Sweden',
    method: 'Fractional isolation from the Scandinavian minerals euxenite and gadolinite',
    narrative: 'Nilson discovered this element in 1879, and Per Teodor Cleve immediately recognized that it matched with uncanny accuracy the "ekaboron" predicted by Dmitri Mendeleev ten years earlier.',
    meaning: 'Belonging to Scandinavia', origin: 'From Latin "Scandia" (Scandinavia)',
    uses: 'Lightweight aluminum-scandium alloys for racing bicycle frames and MiG fighter jets, stadium lighting',
    facts: ['It confirmed the predictive power of Mendeleev\'s Periodic Law as "ekaboron."', 'Despite being grouped with rare earths, its density (2.99 g/cm³) is close to that of aluminum.', 'Adding just 0.5% scandium to aluminum dramatically boosts weldable strength.'],
    cultural: 'Historic triumph of the theoretical predictive capability of the periodic table.'
  },
  22: {
    year: 1791, discoverers: 'William Gregor (1791), Martin Heinrich Klaproth (1795)', location: 'Cornwall (United Kingdom) / Berlin (Germany)',
    method: 'Magnetic separation of black ilmenite sands and acid analysis (Gregor)',
    narrative: 'Reverend and mineralogist William Gregor found an unknown oxide in Cornish sands in 1791; Klaproth rediscovered it in rutile in 1795 and named it after the Greek Titans. Matthew Hunter obtained the pure metal in 1910.',
    meaning: 'Son of the Earth / Titan', origin: 'From the "Titans" of Greek mythology, primordial offspring of Gaia',
    uses: 'Aerospace Ti-6Al-4V alloys, biocompatible medical implants, white TiO2 pigment',
    facts: ['It has the highest strength-to-weight ratio of any structural metal and is immune to seawater corrosion.', 'It is fully biocompatible because its passive oxide layer enables osseointegration with bone.', 'Over 90% of mined ore goes into producing titanium dioxide, the brightest white pigment known.'],
    cultural: 'Iconic metal of supersonic aerospace, indestructible watches, and reconstructive medicine.'
  },
  23: {
    year: 1801, discoverers: 'Andrés Manuel del Río (1801), Nils Gabriel Sefström (1830)', location: 'Mexico City (Mexico) / Falun (Sweden)',
    method: 'Chemical extraction from brown lead ore (vanadinite) from Zimapán, Hidalgo',
    narrative: 'Spanish-Mexican mineralogist Andrés Manuel del Río discovered the element ("erythronium") in 1801 in Mexico, but French chemists mistakenly doubted him, confusing it with chromium. Sefström rediscovered it in Sweden in 1830 and credited Del Río.',
    meaning: 'Dedicated to Vanadis (Freyja)', origin: 'From "Vanadis," a byname of the Norse goddess of beauty and fertility Freyja, after the vivid colors of its salts',
    uses: 'Vanadium steel for Ford Model T chassis (1908), high-toughness tools, H2SO4 catalyst',
    facts: ['Its aqueous solutions shift vividly between violet (+2), green (+3), blue (+4), and yellow (+5).', 'Henry Ford touted vanadium steel in 1908 as the secret behind the Model T\'s durability.', 'Certain marine sea squirts (tunicates) accumulate vanadium in blood cells called vanadocytes.'],
    cultural: 'Pride of Mexican and Ibero-American science and a catalyst of mass-produced automotive engineering.'
  },
  24: {
    year: 1797, discoverers: 'Louis Nicolas Vauquelin', location: 'Paris, France',
    method: 'Boiling crocoite ("Siberian red lead") with potassium carbonate followed by charcoal reduction',
    narrative: 'In 1797, Vauquelin investigated the vibrant red mineral crocoite from the Urals, precipitating previously unseen yellow, orange, and green salts before reducing the oxide to small metallic needles of chromium.',
    meaning: 'Color', origin: 'From Greek "chroma" (color), owing to the extraordinary chromatic variety of its compounds',
    uses: 'Chrome yellow and green pigments, leather tanning, anticorrosive chrome plating, stainless steel',
    facts: ['Trace chromium(III) ions give rubies their deep red hue and emeralds their rich green.', 'Adding at least 10.5% chromium to iron produces stainless steel via an invisible Cr2O3 passive film.', 'It is one of the hardest pure metals on the periodic table (8.5 on the Mohs scale).'],
    cultural: 'Visual emblem of 20th-century automotive chrome gleam and the color of precious gemstones.'
  },
  25: {
    year: 1774, discoverers: 'Johan Gottlieb Gahn (building on Scheele)', location: 'Falun / Uppsala, Sweden',
    method: 'Reduction of pyrolusite (MnO2) with charcoal powder in an oil-lined crucible at high temperature',
    narrative: 'Scheele determined in 1774 that pyrolusite contained an unknown metal, and later that year his colleague Johan Gottlieb Gahn isolated the pure metallic regulus by reducing the oxide with charcoal in a forge furnace.',
    meaning: 'From Magnesia / Black magnet', origin: 'From Medieval Latin "magnesia" (pyrolusite used in glassmaking to decolorize iron tints)',
    uses: 'Universal desulfurizer in steelmaking, MnO2 dry-cell and alkaline batteries, prehistoric cave pigments',
    facts: ['Irreplaceable in modern steelmaking: virtually all steel worldwide contains 0.5% to 1.5% manganese.', 'It exhibits seven oxidation states from 0 to +7 (deep purple permanganate).', 'It is the essential metallic cofactor in the oxygen-evolving complex of plant photosynthesis.'],
    cultural: 'Unsung hero of modern steelmaking and black pigment used since the Lascaux cave paintings.'
  },
  26: {
    year: 0, discoverers: 'Known since antiquity', location: 'Anatolia, Mesopotamia, Egypt, Africa, China',
    method: 'Early collection of meteoritic iron followed by smelting in bloomery reduction furnaces',
    narrative: 'Known since antiquity first in meteorites ("metal from heaven" in Egypt) and later smelted on a wide scale from ~1200 BCE, ushering in the Iron Age that reshaped agriculture, architecture, and warfare.',
    meaning: 'Sacred metal / Firm', origin: 'From Latin "ferrum" (possibly of Semitic or Etruscan root); Germanic root yielded "iron"',
    uses: 'Agricultural tools, forged weapons, railways, skyscrapers, modern structural steel',
    facts: ['It constitutes most of Earth\'s inner and outer core, generating our planetary magnetic shield.', 'It represents the peak of nuclear binding stability (around Fe-56 / Ni-62).', 'Four iron atoms in each hemoglobin molecule carry oxygen throughout the human bloodstream.'],
    cultural: 'Historical archetype of civilizational strength, human infrastructure, and lifeblood.'
  },
  27: {
    year: 1735, discoverers: 'Georg Brandt', location: 'Stockholm, Sweden',
    method: 'Smelting arsenical ores that colored glass blue, separating it from bismuth and iron',
    narrative: 'Saxon miners blamed goblins ("kobolds") when certain silver-like ores released toxic fumes and ruined smelting. Georg Brandt proved in 1735 that the blue glass coloration came from a previously unknown metal.',
    meaning: 'Mine goblin or spirit', origin: 'From German "Kobold" (mischievous subterranean goblin of medieval mining folklore)',
    uses: 'Cobalt blue pigment for Ming porcelain and Gothic stained glass, turbine superalloys',
    facts: ['It was the first metal discovered in modern history since antiquity not mentioned in classical texts.', 'The metallic center of Vitamin B12 (cobalamin) is a single cobalt atom.', 'Artificial Co-60 is a cornerstone isotope for cancer radiotherapy and medical sterilization.'],
    cultural: 'From medieval mining gnome lore to Vermeer\'s cobalt blue and modern electric-vehicle batteries.'
  },
  28: {
    year: 1751, discoverers: 'Axel Fredrik Cronstedt', location: 'Los / Stockholm, Sweden',
    method: 'Reduction of a green oxide extracted from niccolite ("Kupfernickel") cobalt-nickel ore',
    narrative: 'Miners called a reddish ore "Kupfernickel" (devil\'s copper) because they could extract no copper from it. Cronstedt investigated it in 1751 and isolated an entirely new magnetic white metal.',
    meaning: 'Devil\'s copper / Goblin Nickel', origin: 'From German "Kupfernickel" (Nick or Nickel: mischievous goblin deceiving miners)',
    uses: 'Coinage ("nickel"), nickel silver plating, austenitic stainless steels, rechargeable batteries',
    facts: ['Together with iron, it forms the natural alloy of Earth\'s inner core and many iron meteorites.', 'Nitinol (nickel-titanium) remembers its original shape after deformation when heated.', 'It is one of only three elements ferromagnetic at room temperature (Fe, Co, Ni).'],
    cultural: 'From a "bewitched" Saxon ore to a synonym for coinage and aerospace superalloys.'
  },
  29: {
    year: 0, discoverers: 'Known since antiquity', location: 'Anatolia, Cyprus, the Balkans, the Andes',
    method: 'Cold-hammering of native copper (9000 BCE) and smelting of malachite from ~5000 BCE',
    narrative: 'The first metal worked extensively by humans over ten thousand years ago, inaugurating the Chalcolithic period and, when alloyed with tin around 3300 BCE, the Bronze Age.',
    meaning: 'Metal of Cyprus', origin: 'From Latin "cuprum," shortened from "aes cyprium" (bronze from the island of Cyprus)',
    uses: 'Bronze weapons and statues, verdigris roofs, coinage, universal electrical wiring',
    facts: ['Its surface exhibits natural antimicrobial properties that destroy bacteria within hours.', 'It is one of only two pure metals with a non-silvery color (alongside gold).', 'The Statue of Liberty carries over 80 metric tons of copper in its green basic carbonate skin.'],
    cultural: 'Alchemical symbol of Venus/Aphrodite and the electrical artery of global infrastructure.'
  },
  30: {
    year: 0, discoverers: 'Known since antiquity (isolated by Marggraf in 1746)', location: 'India (Zawar) / China / Europe',
    method: 'Distillation of calamine with charcoal in closed clay retorts in ancient India',
    narrative: 'Although alloyed with copper to make brass since ~1400 BCE and distilled as metallic zinc in Rajasthan (India) by the 12th century, Andreas Sigismund Marggraf documented its systematic scientific isolation in Europe in 1746.',
    meaning: 'White tooth or prong (crystal habit)', origin: 'From German "Zink" / "Zinke" (jagged prong), possibly coined by Paracelsus',
    uses: 'Roman brass production, original voltaic piles (1800), galvanizing iron and steel',
    facts: ['Second most abundant trace metal in the human body after iron, present in over 300 enzymes.', 'Galvanization protects nearly half of all exposed steel against atmospheric corrosion.', 'When heated above 100 °C, it becomes malleable and can be easily rolled into sheets.'],
    cultural: 'Cornerstone of musical and architectural brass and anode of Alessandro Volta\'s first electric battery.'
  },
  31: {
    year: 1875, discoverers: 'Paul-Émile Lecoq de Boisbaudran', location: 'Paris, France',
    method: 'Emission spectroscopy of Pyrenean zinc blende followed by electrolysis in KOH',
    narrative: 'Lecoq de Boisbaudran discovered two unprecedented violet spectral lines in a sphalerite sample in 1875 and isolated one gram of metal. Mendeleev immediately recognized it as his predicted "eka-aluminum," even correcting its density.',
    meaning: 'Tribute to France (Gaul)', origin: 'From Latin "Gallia" (France), with a likely pun on "gallus" (rooster, "le coq" in French)',
    uses: 'High-temperature medical thermometers, astronomical mirrors, blue LEDs, RF microchips',
    facts: ['Solid at room temperature (25 °C), it literally melts in the palm of a hand (29.76 °C).', 'Gallium arsenide and gallium nitride enabled efficient blue LEDs and modern GaN fast chargers.', 'Unlike aluminum, it expands by 3.1% upon solidifying, much like water freezing into ice.'],
    cultural: 'Famous empirical confirmation of the periodic table when Mendeleev corrected Lecoq\'s measured density.'
  },
  32: {
    year: 1886, discoverers: 'Clemens Winkler', location: 'Freiberg, Saxony, Germany',
    method: 'Chemical dissolution and hydrogen reduction of argyrodite ore from the Himmelsfürst mine',
    narrative: 'In 1886, Clemens Winkler analyzed the mineral argyrodite and noticed a persistent 7% mass deficit, isolating the new metalloid that matched Mendeleev\'s predicted "eka-silicon" down to fine detail.',
    meaning: 'In honor of Germany (Germania)', origin: 'From Latin "Germania" (Germany)',
    uses: 'First solid-state transistors at Bell Labs (1947), night-vision infrared optics, fiber optics',
    facts: ['The first working transistor in history (Bardeen, Brattain, and Shockley, 1947) was built from germanium.', 'It is transparent to infrared radiation, making it ideal for thermal-imaging lenses and night-vision scopes.', 'It completed Mendeleev\'s famous predictive triad alongside gallium and scandium.'],
    cultural: 'Inaugural catalyst of the solid-state transistor era before being succeeded by silicon.'
  },
  33: {
    year: 0, discoverers: 'Known since antiquity (isolated by Albertus Magnus c. 1250)', location: 'Greece, Rome, China, Medieval Europe',
    method: 'Roasting realgar or orpiment with soap/charcoal to sublimate elemental arsenic',
    narrative: 'Sulfides such as orpiment served as golden pigments and classic poisons in antiquity. Around 1250, the Dominican scholar Albertus Magnus described heating orpiment with soap to liberate pure metallic arsenic.',
    meaning: 'Masculine or potent / Orpiment', origin: 'From Greek "arsenikon" and Persian "zarnikh" (gold-yellow pigment)',
    uses: 'Ancient mineral pigments, hardening lead shot, Salvarsan antimicrobial (1910)',
    facts: ['Its odorless white oxide earned notoriety during the Renaissance as "the king of poisons and the poison of kings."', 'The 1836 Marsh test birthed modern forensic toxicology by detecting trace arsenic.', 'Today it is essential in GaAs wafers for 5G smartphones, space solar cells, and lasers.'],
    cultural: 'From the quintessential dynastic poison of the Borgias to high-speed telecommunications semiconductors.'
  },
  34: {
    year: 1817, discoverers: 'Jöns Jacob Berzelius, Johan Gottlieb Gahn', location: 'Gripsholm / Stockholm, Sweden',
    method: 'Analysis of reddish sludges in lead chambers of a Swedish sulfuric acid plant',
    narrative: 'In 1817, Berzelius examined the foul-smelling residue fouling sulfuric acid production from Falun pyrites. Initially thinking it was tellurium, he found a sister element and named it after the Moon.',
    meaning: 'Belonging to the Moon', origin: 'From Greek "Selene" (goddess of the Moon), paired against tellurium ("Tellus," the Earth)',
    uses: 'Early xerographic photocopiers, early photoelectric cells, glass decolorization',
    facts: ['Its electrical conductivity increases up to a thousandfold under illumination, enabling the first solar cells (1883).', 'It is an essential human micronutrient (selenocysteine, the 21st proteinogenic amino acid).', 'Brazil nuts accumulate extraordinarily high concentrations of organic selenium.'],
    cultural: 'Enabled early mechanical television transmissions and photocopiers through its photoconductivity.'
  },
  35: {
    year: 1826, discoverers: 'Antoine Jérôme Balard (1826), Carl Löwig (1825)', location: 'Montpellier (France) / Heidelberg (Germany)',
    method: 'Passing chlorine gas through concentrated Mediterranean salt-marsh brines after salt crystallization',
    narrative: 'Student Carl Löwig isolated it in 1825 but delayed publishing his thesis; Antoine Balard obtained it in 1826 from salt-marsh bitterns in Montpellier and published first as "muride," soon renamed bromine.',
    meaning: 'Stench or foul odor', origin: 'From Greek "bromos" (foul stench), owing to its suffocating reddish-brown vapor',
    uses: 'Silver bromide photography, 19th-century medicinal sedatives, antiknock additives, flame retardants',
    facts: ['It is the only nonmetallic element that is liquid at standard room temperature and pressure (25 °C).', 'One milliliter of liquid bromine rapidly evaporates into a dense reddish-brown vapor heavier than air.', 'Tyrian purple, the imperial dye of Roman emperors, is a marine organobromine compound.'],
    cultural: 'Chemically responsible for both ancient imperial purple dye and classic silver-halide cinema film.'
  },
  36: {
    year: 1898, discoverers: 'William Ramsay, Morris Travers', location: 'London, United Kingdom',
    method: 'Fractional evaporation of liquid air and spectroscopic analysis of the least volatile residue',
    narrative: 'On May 30, 1898, Ramsay and Travers allowed nearly an entire liter of liquid air to evaporate and examined the remnant in a discharge tube, discovering bright green and yellow lines never before recorded.',
    meaning: 'Hidden or concealed', origin: 'From Greek "kryptos" (the hidden one), having remained concealed among atmospheric gases',
    uses: 'High-speed photographic flashes, halogen lamps, international definition of the meter (1960–1983)',
    facts: ['From 1960 to 1983, the standard meter was defined as 1,650,763.73 wavelengths of orange Kr-86 light.', 'Despite Superman\'s fictional homeworld "Krypton," it does not emit radioactive green light under normal conditions.', 'It can form the compound KrF2 at low temperatures under ultraviolet irradiation or electric discharge.'],
    cultural: 'Gave its famous name to Superman\'s home planet and served as a fundamental metrological length standard.'
  },
  37: {
    year: 1861, discoverers: 'Robert Bunsen, Gustav Kirchhoff', location: 'Heidelberg, Germany',
    method: 'Flame spectroscopy applied to lepidolite mineral extracts after removing other alkalis',
    narrative: 'In 1861, Bunsen and Kirchhoff observed two unprecedented ruby-red lines through their new spectroscope in concentrated extracts of mineral waters and Saxon lepidolite, heralding the era of spectral analysis.',
    meaning: 'Deep dark red (ruby)', origin: 'From Latin "rubidus" (deep red), referring to the color of its emission spectral lines',
    uses: 'Photoelectric cells, compact atomic clocks, vacuum-tube getters',
    facts: ['So reactive and low-melting (39.3 °C) that it can ignite spontaneously upon exposure to air.', 'It was the first atomic gas cooled to produce a Bose-Einstein condensate (Cornell and Wieman, 1995).', 'Rubidium atomic clocks synchronize GPS satellite constellations and telecommunications networks.'],
    cultural: 'Together with cesium, proved the revolutionary analytical power of Bunsen and Kirchhoff\'s spectroscope.'
  },
  38: {
    year: 1790, discoverers: 'Adair Crawford, William Cruickshank (1790); Humphry Davy (1808)', location: 'Strontian (Scotland) / London (United Kingdom)',
    method: 'Acid analysis of the mineral strontianite (1790) and electrolysis with mercury (Davy, 1808)',
    narrative: 'Crawford examined rocks from lead mines in the Scottish village of Strontian and noted properties distinct from barium. In 1808, Humphry Davy isolated the metal by electrolysis.',
    meaning: 'From the Scottish village of Strontian', origin: 'From Scottish Gaelic "Sròn an t-Sìthein" (point of the fairy hill), the village of Strontian',
    uses: 'Crimson flares and fireworks, ferrite magnets, CRT glass X-ray shielding',
    facts: ['It produces the intense brilliant red color characteristic of fireworks and distress flares.', 'Artificial Sr-90 chemically mimics calcium and accumulates in bone tissue following nuclear fallout.', 'The Sr-87/Sr-86 ratio in dental enamel enables researchers to trace prehistoric hominin migrations.'],
    cultural: 'The only element on the periodic table named directly after a small village in the Scottish Highlands.'
  },
  39: {
    year: 1794, discoverers: 'Johan Gadolin', location: 'Åbo (Turku), Finland (then Sweden)',
    method: 'Chemical isolation of the unknown earth "yttria" from a heavy black stone from Ytterby',
    narrative: 'In 1787, Carl Axel Arrhenius found a heavy black mineral in a quarry at Ytterby near Stockholm. In 1794, Johan Gadolin isolated a new oxide ("yttria") from it—the wellspring from which ten more elements would later emerge.',
    meaning: 'Belonging to Ytterby', origin: 'From "Ytterby" (outer village), a small Swedish town that named four elements (Y, Yb, Tb, Er)',
    uses: 'Red phosphors in CRT televisions, surgical and industrial Nd:YAG lasers, YBCO superconductors',
    facts: ['YBCO (YBa2Cu3O7) was the first superconductor to operate above the boiling point of liquid nitrogen (92 K).', 'Four elements (yttrium, ytterbium, terbium, erbium) share their origin in the same Swedish village of Ytterby.', 'Lunar samples returned by the Apollo program contained remarkably elevated concentrations of yttrium.'],
    cultural: 'Historical starting point of the Scandinavian saga of the rare-earth elements.'
  },
  40: {
    year: 1789, discoverers: 'Martin Heinrich Klaproth (1789); Berzelius (1824)', location: 'Berlin (Germany) / Stockholm (Sweden)',
    method: 'Alkaline fusion of zircon mineral to isolate zirconia; reduction with potassium (Berzelius)',
    narrative: 'Klaproth demonstrated in 1789 that the gemstone jargon or zircon from Ceylon hid an unprecedented oxide he named zirconia. Berzelius obtained impure metal in 1824, and Van Arkel produced pure zirconium in 1925.',
    meaning: 'Gold-colored', origin: 'From Persian "zargun" (gold-colored) via German "Zirkon"',
    uses: 'Zircaloy nuclear fuel cladding, diamond simulants (cubic zirconia), dental prosthetics',
    facts: ['Microscopic zircon crystals from Australia are 4.4 billion years old—the oldest known terrestrial minerals.', 'It is nearly transparent to thermal neutrons, making it indispensable for cladding uranium fuel rods in reactors.', 'Synthesized cubic zirconia possesses a refractive index nearly indistinguishable from natural diamond.'],
    cultural: 'Primordial geological witness to Earth\'s earliest crust and internal shield of nuclear reactors.'
  },
  41: {
    year: 1801, discoverers: 'Charles Hatchett', location: 'London, United Kingdom',
    method: 'Chemical analysis of a black mineral ("columbite") found in Connecticut in the British Museum collection',
    narrative: 'Hatchett discovered the element in 1801 and called it "columbium." For decades it was confused with tantalum until Heinrich Rose proved in 1844 that they were distinct and named it niobium after Niobe.',
    meaning: 'Daughter of Tantalus (Niobe)', origin: 'From "Niobe" in Greek mythology, daughter of King Tantalus (alluding to its close similarity to tantalum)',
    uses: 'Rocket turbine superalloys, microalloyed pipeline steels, NbTi/Nb3Sn superconducting magnets',
    facts: ['Roughly 85% of the world\'s minable niobium reserves are concentrated in Brazil (Araxá).', 'The magnets of CERN\'s Large Hadron Collider and medical MRI scanners rely on thousands of kilometers of NbTi wire.', 'Adding just 0.05% niobium to steel dramatically increases its structural strength.'],
    cultural: 'Unobtrusive metal without which superconducting MRI magnets and particle colliders could not exist.'
  },
  42: {
    year: 1781, discoverers: 'Carl Wilhelm Scheele (1778), Peter Jacob Hjelm (1781)', location: 'Uppsala / Stockholm, Sweden',
    method: 'Isolation of molybdic acid from molybdenite (Scheele) and reduction with charcoal in linseed oil (Hjelm)',
    narrative: 'For centuries, soft grayish molybdenite was confused with graphite or lead ("molybdos"). Scheele proved in 1778 that it was a distinct mineral, and Hjelm isolated the metal in 1781.',
    meaning: 'Lead-like', origin: 'From Greek "molybdos" (lead)',
    uses: 'Armored steels and cutting tools, solid MoS2 lubricants, medical Tc-99m isotope production',
    facts: ['In bacterial nitrogenase enzymes, it catalyzes the biological fixation of atmospheric nitrogen in soil.', 'Molybdenum steel ("chromoly") was pivotal in World War I artillery and aerospace frames.', 'Two-dimensional molybdenum disulfide (MoS2) rivals graphene as an ultrathin semiconductor.'],
    cultural: 'Bioinorganic bridge between natural soil fertility and high-temperature superalloys.'
  },
  43: {
    year: 1937, discoverers: 'Carlo Perrier, Emilio Segrè', location: 'Palermo, Italy',
    method: 'Radiochemical separation of a molybdenum foil bombarded with deuterons in the Berkeley cyclotron',
    narrative: 'After decades of false discovery claims ("masurium"), Segrè and Perrier identified the first artificial atoms in 1937 inside an irradiated molybdenum foil sent by Ernest Lawrence from California.',
    meaning: 'Artificial / Technically manufactured', origin: 'From Greek "technetos" (artificial), as the first element synthesized by humankind',
    uses: 'Diagnostic nuclear medicine (Tc-99m radiopharmaceutical in tens of millions of scans annually)',
    facts: ['It is the lightest element on the periodic table with no stable isotopes.', 'The metastable isomer Tc-99m accounts for over 80% of all nuclear medicine diagnostic scans worldwide.', 'Its spectral detection in red giant stars (Merrill, 1952) proved that stars synthesize heavy elements.'],
    cultural: 'First artificially created element and cornerstone of modern cardiac and oncological imaging.'
  },
  44: {
    year: 1844, discoverers: 'Karl Ernst Claus', location: 'Kazan, Russia',
    method: 'Chemical purification of insoluble residues from Ural Mountains platinum ores',
    narrative: 'Jędrzej Śniadecki and Gottfried Osann reported earlier hints, but in 1844 Karl Ernst Claus isolated six grams of pure ruthenium at Kazan University and honored his homeland with the Latin name for Russia.',
    meaning: 'In honor of Ruthenia (Russia)', origin: 'From Medieval Latin "Ruthenia" (classical designation for Russian lands)',
    uses: 'Olefin metathesis catalysts (2005 Nobel Prize), wear-resistant electrical contacts, dye-sensitized solar cells',
    facts: ['Ruthenium-based Grubbs catalysts revolutionized organic pharmaceutical synthesis.', 'Nanometer-thick ruthenium coatings enabled dramatic leaps in magnetic hard-drive areal density.', 'Adding 0.1% ruthenium to titanium increases its acid corrosion resistance a hundredfold.'],
    cultural: 'The only platinum-group member originally discovered within the Russian chemical tradition.'
  },
  45: {
    year: 1803, discoverers: 'William Hyde Wollaston', location: 'London, United Kingdom',
    method: 'Dissolution of crude South American platinum in aqua regia, palladium precipitation, and crystallization of a red salt',
    narrative: 'In 1803–1804, Wollaston dissolved crude Colombian platinum ore in aqua regia and, after isolating palladium, obtained a striking rose-red chloride salt from which he reduced a reflective white metal: rhodium.',
    meaning: 'Rose-colored', origin: 'From Greek "rhodon" (rose), owing to the vivid pink color of its aqueous salt solutions',
    uses: 'Three-way automotive catalytic converters, high-reflectance white electroplating in jewelry',
    facts: ['It is often the most expensive non-radioactive precious metal due to extreme scarcity and catalytic demand.', 'In bulk form it is virtually impervious even to boiling aqua regia.', 'It frequently plates white gold and silver jewelry to prevent tarnish and impart a mirror finish.'],
    cultural: 'Invisible guardian curbing toxic nitrogen oxide emissions across millions of vehicles.'
  },
  46: {
    year: 1803, discoverers: 'William Hyde Wollaston', location: 'London, United Kingdom',
    method: 'Selective precipitation with mercury cyanide after dissolving crude platinum in aqua regia',
    narrative: 'Wollaston isolated the new metal in 1803 and anonymously offered it for sale in a London shop, challenging chemists to prove it was not an alloy before revealing his discovery in 1805.',
    meaning: 'In honor of the asteroid Pallas', origin: 'Named after the asteroid "Pallas" (discovered in 1802) and the Greek goddess Pallas Athena',
    uses: 'Cross-coupling catalysts (2010 Nobel Prize), gasoline catalytic converters, dentistry, electronics',
    facts: ['It can absorb up to 900 times its own volume of hydrogen gas at room temperature like a metallic sponge.', 'Palladium-catalyzed Suzuki, Heck, and Negishi reactions underpin modern medicinal chemistry.', 'Traditional white gold is commonly an alloy of fine gold with palladium or nickel.'],
    cultural: 'Nobel-winning pillar of modern organic synthesis and key player in hydrogen gas purification.'
  },
  47: {
    year: 0, discoverers: 'Known since antiquity', location: 'Anatolia, Greece (Laurion), Peru, Mexico',
    method: 'Cupellation of argentiferous galena (lead-silver ore) since the 4th millennium BCE',
    narrative: 'Extracted and refined by cupellation for over 5,000 years, silver anchored monetary systems from the Athenian drachma to the Spanish colonial pieces of eight that circulated worldwide.',
    meaning: 'Shining white', origin: 'From Latin "argentum" and Sanskrit "argunas" (bright); English "silver" from Germanic roots',
    uses: 'Historical coinage, tableware, telescope mirrors, photographic halides, photovoltaic conductive paste',
    facts: ['It possesses the highest electrical and thermal conductivity of all known elements.', 'It reflects over 95% of visible light, accounting for its centuries-long use in precision mirrors.', 'Analog photographic film depended entirely on the photosensitivity of silver bromide crystals.'],
    cultural: 'Archetypal lunar metal that even lent its name to the Río de la Plata and the Argentine Republic.'
  },
  48: {
    year: 1817, discoverers: 'Friedrich Stromeyer, Karl Samuel Leberecht Hermann', location: 'Göttingen / Schönebeck, Germany',
    method: 'Separation of a persistent yellow impurity in pharmaceutical zinc carbonate',
    narrative: 'In 1817, Professor Stromeyer inspected pharmacies in Hanover and found zinc carbonate that turned yellow upon heating despite containing no iron; from it he isolated a bluish-gray metal he named cadmium.',
    meaning: 'From calamine (cadmia)', origin: 'From Latin "cadmia" (ancient name of calamine ore, associated with Cadmus of Thebes)',
    uses: 'Cadmium yellow and red pigments (Impressionism), Ni-Cd batteries, aerospace coatings, CdSe quantum dots',
    facts: ['Van Gogh and Monet made extensive use of vibrant cadmium yellow pigment for its lightfastness.', 'Its very high neutron-capture cross-section makes it useful in nuclear reactor control rods.', 'Cumulative renal toxicity (Itai-Itai disease) has driven strict replacement in electronics under RoHS.'],
    cultural: 'Renowned in art history for the luminous yellows of Impressionist sunflowers.'
  },
  49: {
    year: 1863, discoverers: 'Ferdinand Reich, Hieronymus Theodor Richter', location: 'Freiberg, Saxony, Germany',
    method: 'Emission spectroscopy of zinc blende ores while searching for thallium',
    narrative: 'While examining zinc ore with a spectroscope in 1863, Reich (who was color-blind) asked his assistant Richter to watch the flame; both were astonished by a brilliant, never-before-seen indigo-blue line.',
    meaning: 'Indigo-blue color', origin: 'From Latin "indicium" / "indicum" (indigo dye), after its bright spectral line',
    uses: 'Indium tin oxide (ITO) for touchscreens, cryogenic solders, low-friction bearings',
    facts: ['A pure bar of indium emits a characteristic crackling sound ("indium cry") when bent due to crystal twinning.', 'Nearly all smartphone touchscreens and LCD displays rely on a transparent coating of ITO.', 'It is soft enough to be scratched with a fingernail and leaves metallic streaks on paper or glass.'],
    cultural: 'Invisible element that literally enables touchscreens to sense the touch of a finger.'
  },
  50: {
    year: 0, discoverers: 'Known since antiquity', location: 'Cornwall, Iberian Peninsula, Southeast Asia',
    method: 'Charcoal reduction of cassiterite ore (SnO2) since ~3000 BCE',
    narrative: 'The quest for scarce cassiterite deposits stretching from Mesopotamia to the British Isles ("Cassiterides") drove humanity\'s earliest long-distance trade routes to smelt bronze.',
    meaning: 'White / Hard metal', origin: 'From Late Latin "stannum" (originally an alloy of silver and lead)',
    uses: 'Bronze alloy (Cu+Sn), tinplate for food cans, float-glass manufacturing, lead-free electronics solder',
    facts: ['Bending a bar of tin produces a characteristic crackling noise known as the "tin cry."', 'Below 13.2 °C it suffers "tin pest," slowly crumbling into a gray semiconducting powder (α-Sn).', 'Virtually all modern circuit boards are soldered with tin-silver-copper (SAC) alloys.'],
    cultural: 'Commercial engine of the Bronze Age and steadfast ally of the modern electronics industry.'
  },
  51: {
    year: 0, discoverers: 'Known since antiquity', location: 'Egypt, Mesopotamia, China, Hungary',
    method: 'Reduction of stibnite ore (Sb2S3), systematically described by Georgius Agricola',
    narrative: 'Ancient Egyptians ground black stibnite into "kohl" to line their eyes and shield them from solar glare. Medieval alchemists (such as Basil Valentine) extensively documented its metallic purification.',
    meaning: 'Eye cosmetic / Not alone', origin: 'From Greek "stimmi" (kohl) and Medieval Latin "antimonium"; symbol Sb from "stibium"',
    uses: 'Ancient kohl cosmetic, Gutenberg printing type (Pb-Sb-Sn), flame retardants',
    facts: ['A lead-antimony alloy allowed Johannes Gutenberg to cast crisp movable type because it expands upon solidifying.', 'It hardens the lead grids inside conventional automotive lead-acid batteries.', 'In the 17th century, antimony "everlasting pills" were swallowed and recovered after inducing emesis.'],
    cultural: 'Silent enabler of the Renaissance printing revolution by stabilizing cast metal type.'
  },
  52: {
    year: 1783, discoverers: 'Franz-Joseph Müller von Reichenstein (1783), Martin Klaproth (1798)', location: 'Sibiu (Transylvania) / Berlin (Germany)',
    method: 'Chemical extraction from Transylvanian gold ores known as "white gold"',
    narrative: 'In 1782–1783, Austrian mine inspector Müller von Reichenstein suspected a Transylvanian gold ore contained a new metal; Klaproth confirmed the finding in 1798 and named it after the Earth.',
    meaning: 'Belonging to the Earth', origin: 'From Latin "Tellus, Telluris" (the Roman goddess of the Earth)',
    uses: 'CdTe thin-film solar panels, rewritable optical discs (CD-RW/DVD-RW), thermoelectric cooling',
    facts: ['Ingesting even micrograms causes persistent garlic-like breath ("tellurium breath") for months.', 'Cadmium telluride (CdTe) photovoltaic cells rank among those with the lowest energy payback footprint.', 'It is exceedingly rare in Earth\'s crust despite being surprisingly abundant in the cosmos for its atomic number.'],
    cultural: 'Named our own planet on the periodic table and today harvests sunlight across desert solar farms.'
  },
  53: {
    year: 1811, discoverers: 'Bernard Courtois', location: 'Paris, France',
    method: 'Treatment of seaweed ash with concentrated sulfuric acid while manufacturing saltpeter',
    narrative: 'In 1811, Napoleonic gunpowder saltpeter maker Bernard Courtois added excess sulfuric acid while cleaning seaweed-ash vats and watched a brilliant violet vapor rise and condense into dark crystals.',
    meaning: 'Violet-colored', origin: 'From Greek "ioeides" (violet-like), assigned by Gay-Lussac in 1813',
    uses: 'Tincture of iodine antiseptic, goiter prevention via iodized salt, X-ray contrast media, daguerreotype photography',
    facts: ['The human body requires iodine exclusively to synthesize the thyroid hormones T3 and T4.', 'Despite being a lustrous black solid at room temperature, it sublimes readily into dense purple vapor.', 'Iodized table salt stands as one of the most successful preventive public health measures for childhood brain development.'],
    cultural: 'Serendipitous discovery born in the gunpowder industry that transformed antiseptic medicine and endocrinology.'
  },
  54: {
    year: 1898, discoverers: 'William Ramsay, Morris Travers', location: 'London, United Kingdom',
    method: 'Final fractional distillation of heavy liquid-air residues after isolating krypton',
    narrative: 'On July 12, 1898, just weeks after finding neon and krypton, Ramsay and Travers isolated an even heavier gas from the distillation tail that glowed lavender-blue under electrical discharge.',
    meaning: 'Stranger or foreign', origin: 'From Greek "xenos" (stranger, foreigner)',
    uses: 'Ion thrusters for satellites and probes (Dawn, Starlink), clinical general anesthesia, HID headlamps',
    facts: ['In 1962, Neil Bartlett prepared XePtF6, shattering the dogma that noble gases were completely inert.', 'Xenon ion engines propel satellites and interplanetary spacecraft with exceptional propellant efficiency.', 'It acts as a near-ideal general anesthetic without metabolism and with studied neuroprotective properties.'],
    cultural: 'The "stranger" gas that toppled the myth of absolute chemical inertness and now propels deep-space missions.'
  },
  55: {
    year: 1860, discoverers: 'Robert Bunsen, Gustav Kirchhoff', location: 'Heidelberg, Germany',
    method: 'Optical spectroscopy applied to 44 metric tons of evaporated Dürkheim mineral water',
    narrative: 'The first chemical element discovered via the spectroscope newly invented by Kirchhoff and Bunsen. In 1860, they detected two vivid sky-blue lines in the spectrum of mineral spring brines.',
    meaning: 'Sky blue', origin: 'From Latin "caesius" (sky-blue or bluish-gray)',
    uses: 'Official international definition of the atomic second (since 1967), photoelectric cells, drilling fluids',
    facts: ['Since 1967, the SI second has been defined by 9,192,631,770 oscillations of the Cs-133 atom.', 'It melts at just 28.5 °C (below human body temperature) with a pale golden sheen.', 'It is the most electropositive stable metal and reacts explosively even with ice at -116 °C.'],
    cultural: 'Humanity\'s official timekeeping standard synchronizing the internet, GPS, and global finance.'
  },
  56: {
    year: 1808, discoverers: 'Humphry Davy', location: 'Royal Institution, London, United Kingdom',
    method: 'Electrolysis of moistened baryta salts with mercury and distillation of the resulting amalgam',
    narrative: 'Scheele distinguished "heavy earth" (baryta) in 1774 while analyzing heavy spar (barite). In 1808, Humphry Davy isolated the pure alkaline-earth metal via electrolytic amalgamation.',
    meaning: 'Heavy', origin: 'From Greek "barys" (heavy), after the unusual density of the mineral barite',
    uses: 'Barium sulfate gastrointestinal X-ray contrast media, oil-drilling muds, green pyrotechnics',
    facts: ['Barium sulfate is completely insoluble, allowing patients to ingest it safely as an X-ray contrast agent.', 'Soluble barium salts produce a brilliant apple-green flame in fireworks.', 'Nuclear fission of uranium was discovered in 1938 when Hahn and Strassmann detected unexpected barium.'],
    cultural: 'Its unexpected appearance after uranium bombardment revealed nuclear fission to the world in 1938.'
  },
  57: {
    year: 1839, discoverers: 'Carl Gustaf Mosander', location: 'Stockholm, Sweden',
    method: 'Partial heating and dilute nitric acid leaching of impure cerium nitrate',
    narrative: 'In 1839, Mosander discovered that the "ceria" oxide found in 1803 concealed an entirely distinct oxide, which he named lanthana for having remained hidden for so many years.',
    meaning: 'To lie hidden', origin: 'From Greek "lanthanein" (to lie hidden or escape notice)',
    uses: 'High-refractive-index camera lenses, hybrid NiMH battery anodes, lighter flints',
    facts: ['Up to 25% of the mass of NiMH batteries in early Toyota Prius hybrids consists of lanthanum.', 'Lanthanum oxide dramatically raises refractive index while keeping dispersion low in professional camera optics.', 'It opens the lanthanide (rare-earth) series on the periodic table.'],
    cultural: 'Triggered the cascade of Scandinavian separations that progressively uncovered all the rare earths.'
  },
  58: {
    year: 1803, discoverers: 'Jöns Jacob Berzelius, Wilhelm Hisinger, Martin Klaproth', location: 'Bastnäs (Sweden) / Berlin (Germany)',
    method: 'Acid separation of a heavy reddish mineral found at the Bastnäs mine in Sweden (cerite)',
    narrative: 'Discovered independently in 1803 by Berzelius and Hisinger in Sweden and by Klaproth in Germany while analyzing Bastnäs ore, and named in honor of the dwarf planet Ceres discovered just two years earlier.',
    meaning: 'In honor of the dwarf planet Ceres', origin: 'Named after "Ceres" (Roman goddess of agriculture and first asteroid-belt body discovered, in 1801)',
    uses: 'Ferrocerium lighter flints, glass and silicon-wafer polishing, automotive catalytic converters',
    facts: ['It is the most abundant rare-earth element in Earth\'s crust, more common than copper or lead.', 'The bright sparks from virtually every pocket lighter come from pyrophoric ferrocerium.', 'Cerium(IV) oxide is the standard chemical-mechanical abrasive for polishing telescope mirrors and silicon wafers.'],
    cultural: 'Present in everyday life in every lighter spark and modern automotive catalytic converter.'
  },
  59: {
    year: 1885, discoverers: 'Carl Auer von Welsbach', location: 'Vienna, Austria',
    method: 'Hundreds of fractional crystallizations of ammonium double nitrate of "didymium"',
    narrative: 'In 1841, Mosander had isolated the supposed element "didymium." In 1885, young Viennese chemist Carl Auer von Welsbach succeeded in splitting it into two true elements: pink neodymium and green praseodymium.',
    meaning: 'Leek-green twin', origin: 'From Greek "prasios" (leek-green) and "didymos" (twin)',
    uses: 'Didymium protective goggles for glassblowers, yellow ceramic pigments, high-temperature magnets',
    facts: ['Its ions impart an unmistakable vibrant yellowish-green hue to salts and glasses.', 'Alloyed with magnesium, it forms high-strength structural metal for aircraft engines.', 'Pr-Nd-doped glass strongly absorbs yellow sodium glare, protecting glassblowers\' eyes.'],
    cultural: 'Celebrated alongside Welsbach, who also invented the incandescent gas mantle and ferrocerium flint.'
  },
  60: {
    year: 1885, discoverers: 'Carl Auer von Welsbach', location: 'Vienna, Austria',
    method: 'Laborious fractional crystallization of "didymium" oxide as double salts',
    narrative: 'Isolated alongside praseodymium by Carl Auer von Welsbach in 1885 by separating the rose-violet fractions of old didymium, receiving the name "new twin."',
    meaning: 'New twin', origin: 'From Greek "neos" (new) and "didymos" (twin)',
    uses: 'Nd2Fe14B supermagnets (headphones, hard drives, EV motors, wind turbines), Nd:YAG lasers',
    facts: ['Neodymium-iron-boron magnets invented in 1982 are the strongest permanent magnets known.', 'A single large offshore wind turbine can contain over a metric ton of neodymium.', 'Nd:YAG lasers emit an infrared beam used in applications from eye surgery to industrial steel cutting.'],
    cultural: 'Invisible magnetic heart of the wind-power revolution and modern electric vehicles.'
  },
  61: {
    year: 1945, discoverers: 'Jacob A. Marinsky, Lawrence E. Glendenin, Charles D. Coryell', location: 'Oak Ridge National Laboratory, Tennessee, USA',
    method: 'Ion-exchange chromatographic separation from uranium fission products in a nuclear reactor',
    narrative: 'Sought fruitlessly in minerals for decades to fill gap Z=61, it was finally isolated in 1945 at Oak Ridge from fissioned fuel residues of the X-10 graphite reactor.',
    meaning: 'In honor of the Titan Prometheus', origin: 'From "Prometheus" (who stole fire from the gods for humanity, symbolizing nuclear fire)',
    uses: 'Miniaturized betavoltaic nuclear batteries for early pacemakers and spacecraft, luminous paint',
    facts: ['Along with technetium, it is the only element below lead (Z=82) with no stable isotopes.', 'Across Earth\'s entire crust, only a few hundred grams exist naturally at any moment in transient equilibrium with uranium.', 'Coryell\'s wife suggested the name promethium, likening nuclear energy to stealing celestial fire.'],
    cultural: 'Symbolizes humanity\'s harnessing of "atomic fire" at the dawn of the nuclear age.'
  },
  62: {
    year: 1879, discoverers: 'Paul-Émile Lecoq de Boisbaudran', location: 'Paris, France',
    method: 'Spectroscopy and chemical fractionation of the mineral samarskite from the Ural Mountains',
    narrative: 'Lecoq de Boisbaudran identified new spectral lines in 1879 in a sample of samarskite (named after Russian engineer Vasili Samarsky), making it the first element named indirectly after a person.',
    meaning: 'From the mineral samarskite (Colonel Vasili Samarsky)', origin: 'From "samarskite," named in honor of Russian mining engineer Vasili Samarsky-Bykhovets',
    uses: 'Samarium-cobalt (SmCo5) magnets stable up to 300 °C, palliative bone-metastasis therapy (Sm-153)',
    facts: ['SmCo magnets retain their magnetism at temperatures where neodymium magnets demagnetize.', 'The isotope Sm-149 strongly absorbs neutrons and must be managed in nuclear reactor operation.', 'It was the first element in history named (via its ore) after a living human being.'],
    cultural: 'Foundation of high-temperature magnets used in missile actuators, satellites, and vintage guitar pickups.'
  },
  63: {
    year: 1901, discoverers: 'Eugène-Anatole Demarçay', location: 'Paris, France',
    method: 'Repeated fractional crystallizations of samarium magnesium nitrate',
    narrative: 'Demarçay suspected a spectral impurity in samarium and, after five years of patient double-nitrate crystallizations, finally isolated europium oxide in 1901.',
    meaning: 'In honor of the continent of Europe', origin: 'From "Europe"',
    uses: 'Red and blue phosphors in CRTs, LED displays, anti-counterfeiting fluorescence in euro banknotes',
    facts: ['The red and green UV fluorescence of euro banknotes comes from organic europium complexes.', 'It enabled bright red color in cathode-ray-tube color television starting in 1964.', 'It readily exhibits the divalent (+2) oxidation state in addition to the typical lanthanide (+3) state.'],
    cultural: 'Literally makes euro banknotes across the European Union glow under ultraviolet inspection light.'
  },
  64: {
    year: 1880, discoverers: 'Jean Charles Galissard de Marignac (1880), Lecoq de Boisbaudran (1886)', location: 'Geneva (Switzerland) / Paris (France)',
    method: 'Spectroscopic separation and chemical fractionation of samarskite and gadolinite',
    narrative: 'Marignac observed its spectral lines in 1880 and Lecoq de Boisbaudran isolated the oxide in 1886, both agreeing to name it after Finnish chemist Johan Gadolin.',
    meaning: 'In honor of Johan Gadolin', origin: 'From "gadolinite," named after pioneering Finnish chemist Johan Gadolin (1760–1852)',
    uses: 'Intravenous MRI contrast agents, magnetic refrigeration, nuclear control rods',
    facts: ['It has seven unpaired electrons in its 4f subshell, conferring exceptional paramagnetism.', 'Gd-157 has the largest thermal-neutron capture cross-section of any known stable isotope.', 'Its Curie temperature (20 °C) makes it ferromagnetic in winter and paramagnetic on warm days.'],
    cultural: 'Everyday workhorse of clinical magnetic resonance imaging (MRI) diagnostics worldwide.'
  },
  65: {
    year: 1843, discoverers: 'Carl Gustaf Mosander', location: 'Stockholm, Sweden',
    method: 'Fractional precipitation with ammonia and ammonium oxalate from Gadolin\'s original "yttria"',
    narrative: 'In 1843, Mosander split supposed pure "yttria" into three fractions: white yttria, rose terbia, and yellow erbia (whose names were later swapped through editorial mix-ups in publications).',
    meaning: 'From the village of Ytterby', origin: 'From "Ytterby," a Swedish village north of Stockholm',
    uses: 'Green phosphors for displays and tri-band lighting, Terfenol-D magnetostrictive alloys, fuel cells',
    facts: ['Terfenol-D (Tb-Dy-Fe) changes length dramatically in magnetic fields, powering surface-acoustic speakers.', 'It emits pure emerald-green fluorescence vital for high-efficiency fluorescent lamps.', 'Its name was historically transposed with erbium due to 19th-century editorial confusion.'],
    cultural: 'Second of the four elements named after the celebrated Swedish quarry at Ytterby.'
  },
  66: {
    year: 1886, discoverers: 'Paul-Émile Lecoq de Boisbaudran', location: 'Paris, France',
    method: 'More than thirty fractional precipitations with ammonium hydroxide and alcohol on holmia',
    narrative: 'After thirty grueling cycles of fractional precipitation, Lecoq de Boisbaudran separated the hidden oxide from holmium samples in 1886, naming it for how extraordinarily hard it had been to isolate.',
    meaning: 'Hard to get at / Difficult to reach', origin: 'From Greek "dysprositos" (hard to obtain or difficult to access)',
    uses: 'Crucial additive in NdFeB EV magnets (prevents thermal demagnetization), studio lighting',
    facts: ['Adding a few percent dysprosium allows electric-motor magnets to operate above 200 °C.', 'It exhibits one of the highest magnetic susceptibilities on the periodic table.', 'It ranks among the most strategically critical elements for the global clean-energy transition.'],
    cultural: 'True to its Greek name, it remains one of the hardest-to-replace metals in clean technology.'
  },
  67: {
    year: 1878, discoverers: 'Marc Delafontaine, Jacques-Louis Soret, Per Teodor Cleve', location: 'Geneva (Switzerland) / Uppsala (Sweden)',
    method: 'Absorption spectroscopy of novel bands in erbia (Soret/Delafontaine) and chemical separation (Cleve)',
    narrative: 'Soret and Delafontaine spectrally detected "Earth X" in 1878 in Switzerland; almost simultaneously, Per Teodor Cleve isolated it chemically in Sweden and named it after the Latin name of his native city, Stockholm.',
    meaning: 'In honor of Stockholm (Holmia)', origin: 'From Latin "Holmia" (Stockholm, Sweden)',
    uses: 'Magnetic flux concentrators in ultra-high-field superconducting magnets, urological Ho:YAG medical lasers',
    facts: ['It possesses the highest natural magnetic moment of any chemical element in the solid state.', 'Surgical holmium lasers (2100 nm) are strongly absorbed by water, pulverizing kidney stones with minimal thermal damage.', 'Single holmium atoms at IBM have been used to store one magnetic bit per atom.'],
    cultural: 'Atomic record-holder for magnetic moment and protagonist of modern urological laser surgery.'
  },
  68: {
    year: 1843, discoverers: 'Carl Gustaf Mosander', location: 'Stockholm, Sweden',
    method: 'Acid-base chemical fractionation of gadolinite from the Ytterby quarry',
    narrative: 'Isolated alongside terbium in 1843 by Mosander from yttria earth; after years of nomenclature confusion, Cleve and Delafontaine finally established the chemical identity of pink erbia oxide.',
    meaning: 'From the village of Ytterby', origin: 'From "Ytterby," a quarry in the Stockholm archipelago',
    uses: 'EDFA optical amplifiers in submarine internet cables, pink glass colorant, dermatological lasers',
    facts: ['Erbium-doped fiber amplifiers (EDFAs) directly boost optical internet signals beneath the oceans.', 'Its oxide (Er2O3) has a delicate pastel pink color used to tint sunglasses and porcelain.', 'Er:YAG lasers are selectively absorbed by water for dental and dermatological resurfacing.'],
    cultural: 'Invisible optical engine of the transoceanic fiber-optic cables sustaining the global internet.'
  },
  69: {
    year: 1879, discoverers: 'Per Teodor Cleve', location: 'Uppsala, Sweden',
    method: 'Multiple fractionations searching for hidden impurities within Mosander\'s erbia',
    narrative: 'While studying erbia in 1879, Per Teodor Cleve proved it contained two previously unknown substances: holmia and thulia, naming the latter after the mythical northern land of Thule.',
    meaning: 'From the mythical northern land of Thule', origin: 'From "Thule," the classical Greco-Roman name for Scandinavia or the far northern edge of the world',
    uses: 'Portable reactor-activated X-ray sources (Tm-170) for field radiography, fiber lasers',
    facts: ['It is the scarcest of all non-radioactive lanthanides in Earth\'s crust.', 'Reactor-irradiated Tm-170 pellets function as portable, electricity-free X-ray sources.', 'Thulium-doped fiber lasers are used in precision surgery and atmospheric remote sensing.'],
    cultural: 'Evokes classical geographic legends of the far north right in the heart of the periodic table.'
  },
  70: {
    year: 1878, discoverers: 'Jean Charles Galissard de Marignac', location: 'Geneva, Switzerland',
    method: 'Selective thermal decomposition of impure erbia nitrates followed by aqueous leaching',
    narrative: 'In 1878, Swiss chemist Marignac heated erbia nitrates to partial decomposition and isolated a pure white oxide of higher equivalent weight, making it the first element named directly after Ytterby.',
    meaning: 'From the village of Ytterby', origin: 'From "Ytterby," Sweden',
    uses: 'World\'s most accurate optical-lattice atomic clocks, high-power fiber lasers, seismic strain gauges',
    facts: ['Ytterbium optical-lattice atomic clocks at NIST will not lose a second over the entire age of the universe.', 'Ytterbium fiber lasers deliver tens of kilowatts for industrial steel cutting and defense systems.', 'Its electrical resistance shifts sharply under extreme pressure, making it useful in underground shockwave sensors.'],
    cultural: 'Completes the quartet of elements named after Ytterby and marks the frontier of quantum timekeeping.'
  },
  71: {
    year: 1907, discoverers: 'Georges Urbain, Carl Auer von Welsbach, Charles James', location: 'Paris (France) / Vienna (Austria) / New Hampshire (USA)',
    method: 'Thousands of repeated fractional crystallizations of old ytterbia oxide',
    narrative: 'Three chemists in France, Austria, and the United States nearly simultaneously split Marignac\'s "ytterbia" in 1907 into pure ytterbium and a new final lanthanide, which Urbain named lutetium.',
    meaning: 'In honor of Lutetia (Paris)', origin: 'From "Lutetia," the Gallo-Roman name of the city of Paris',
    uses: 'Medical PET scanners (LYSO lutetium scintillator crystals), Lu-Hf radiometric dating of meteorites, catalysis',
    facts: ['It is the densest (9.84 g/cm³), hardest, and highest-melting of all the lanthanide elements.', 'Lutetium oxyorthosilicate (LYSO) detectors enable tumor imaging in positron emission tomography.', 'It is extremely scarce and ranks among the most expensive lanthanides per gram.'],
    cultural: 'Final link in the century-and-a-half-long epic to unravel all of the rare-earth elements.'
  },
  72: {
    year: 1923, discoverers: 'Dirk Coster, George de Hevesy', location: 'Copenhagen, Denmark',
    method: 'X-ray spectroscopy of Norwegian zircon ores guided by Bohr\'s atomic theory',
    narrative: 'Before 1923, element 72 was sought among the rare earths. Niels Bohr predicted via quantum mechanics that it had to be tetravalent and resemble zirconium; Coster and Hevesy immediately found it in zircon minerals.',
    meaning: 'In honor of Copenhagen (Hafnia)', origin: 'From "Hafnia," the Latin name for the city of Copenhagen',
    uses: 'High-k gate dielectrics (HfO2) in modern microprocessors, control rods in nuclear submarines',
    facts: ['Intel\'s introduction of hafnium oxide in 2007 kept Moore\'s Law alive below the 45 nm node.', 'While zirconium transmits neutrons, hafnium avidly absorbs them, necessitating rigorous separation for nuclear fuel.', 'Hafnium-tantalum carbide has one of the highest known melting points (~4,000 °C).'],
    cultural: 'Direct triumph of Niels Bohr\'s quantum mechanics over classical chemistry, later rescuing the modern microchip.'
  },
  73: {
    year: 1802, discoverers: 'Anders Gustaf Ekeberg', location: 'Uppsala, Sweden',
    method: 'Acid and alkali analysis of tantalite minerals from Finland and Sweden',
    narrative: 'Ekeberg discovered a new oxide in 1802 so resistant to acid attack that it recalled the mythological torment of Tantalus standing in water unable to quench his thirst. Marignac definitively separated it from niobium in 1866.',
    meaning: 'Torment of the mythological King Tantalus', origin: 'From "Tantalus" of Greek mythology, alluding to its inability to "drink" (dissolve) in acids',
    uses: 'Miniature electrolytic capacitors for smartphones, inert surgical implants, reactor superalloys',
    facts: ['Nearly completely immune to bodily fluids and almost all acids except hydrofluoric acid.', 'Sintered tantalum capacitors pack maximum capacitance into millimeter-scale motherboard footprints.', 'Below 150 °C, it resists attack even by boiling aqua regia.'],
    cultural: 'Strategic mobile-electronics mineral subject to strict conflict-free supply-chain certification.'
  },
  74: {
    year: 1783, discoverers: 'Juan José Elhúyar, Fausto Elhúyar', location: 'Bergara, Basque Country, Spain',
    method: 'Charcoal reduction of tungstic acid extracted from wolframite at the Royal Seminary of Bergara',
    narrative: 'In 1781, Scheele obtained a white acid from scheelite, but in 1783 the Spanish brothers Juan José and Fausto Elhúyar isolated the pure metal for the first time from wolframite in the Basque Country.',
    meaning: 'Wolf foam (wolfram) / Heavy stone (tungsten)', origin: 'From German "Wolf Rahm" (wolf\'s foam) and Swedish "tung sten" (heavy stone)',
    uses: 'Edison/Coolidge incandescent filaments, tungsten carbide cutting tools, TIG electrodes, X-ray anodes',
    facts: ['It has the highest melting point of all pure metals (3,695 K / 3,422 °C).', 'Its density (19.25 g/cm³) is virtually identical to gold, leading to counterfeit gold-bar scams.', 'It is the only chemical element first isolated in Spain by Spanish scientists.'],
    cultural: 'Landmark of Hispanic science and the incandescent light that illuminated homes worldwide for a century.'
  },
  75: {
    year: 1925, discoverers: 'Walter Noddack, Ida Tacke, Otto Berg', location: 'Berlin, Germany',
    method: 'X-ray spectroscopy on platinum-ore and columbite concentrates',
    narrative: 'After processing 660 kg of molybdenite and platinum ores, Walter Noddack, Ida Tacke, and Otto Berg identified the last missing stable element on the periodic table in 1925.',
    meaning: 'In honor of the Rhine River (Rhenus)', origin: 'From Latin "Rhenus" (the Rhine River in Germany)',
    uses: 'Single-crystal superalloys for fighter and airliner turbine blades, petroleum-reforming catalysts',
    facts: ['It was the last stable naturally occurring element discovered in the history of chemistry (1925).', 'Ida Tacke (Noddack) also presciently proposed nuclear fission in 1934 before it gained acceptance.', 'It dramatically increases creep resistance in high-temperature jet-engine turbine blades.'],
    cultural: 'Completed the natural stable elements of the periodic table and serves as a thermal hero of modern aviation.'
  },
  76: {
    year: 1803, discoverers: 'Smithson Tennant', location: 'London, United Kingdom',
    method: 'Alkaline fusion of the insoluble black residue left after dissolving platinum in aqua regia',
    narrative: 'While Wollaston studied the soluble fraction of crude platinum, Smithson Tennant analyzed the seemingly useless residual black powder in 1803 and discovered two elements: iridium and osmium (distilled as a pungent volatile tetroxide).',
    meaning: 'Pungent odor', origin: 'From Greek "osme" (smell), after the sharp, irritating odor of its volatile tetroxide OsO4',
    uses: 'Luxury fountain-pen nib tips (Os-Ir alloys), phonograph needles, biological microscopy staining',
    facts: ['At 22.59 g/cm³, it is the densest known chemical element under standard conditions.', 'Osmium tetroxide (OsO4) stains biological membranes in electron microscopy, though its vapors damage the cornea.', 'Anomalous iridium and osmium enrichment in the K-Pg boundary marks the dinosaur-killing asteroid impact.'],
    cultural: 'Absolute terrestrial density record-holder and tip material of the finest fountain pens.'
  },
  77: {
    year: 1803, discoverers: 'Smithson Tennant', location: 'London, United Kingdom',
    method: 'Chemical separation of the insoluble black residue of crude platinum via alternating acid and alkali treatments',
    narrative: 'Discovered simultaneously with osmium by Tennant in 1803 in London and named for the vivid rainbow spectrum of colors displayed by its chloride salts in solution.',
    meaning: 'Rainbow (goddess Iris)', origin: 'From Latin/Greek "Iris" (goddess of the rainbow), owing to the multicolored variety of its salts',
    uses: 'High-performance aviation and automotive spark plugs, crucibles for sapphire single crystals, meter/kg standards',
    facts: ['It is the most corrosion-resistant metal on the periodic table, withstanding all acids and aqua regia.', 'The global iridium layer at the Cretaceous-Paleogene boundary proved the Chicxulub meteorite impact.', 'An alloy of 90% platinum and 10% iridium formed the official International Prototype of the Kilogram until 2019.'],
    cultural: 'Cosmic witness to the extinction of the dinosaurs and incorruptible metal of classical metrology.'
  },
  78: {
    year: 1735, discoverers: 'Antonio de Ulloa (1735), Charles Wood (1741)', location: 'Chocó, New Granada (Colombia)',
    method: 'Observation of refractory metallic grains in Río Pinto gold placers and European assays',
    narrative: 'Pre-Columbian Indigenous peoples of Esmeraldas forged platinum-gold alloys 2,000 years ago. Spanish naval officer Antonio de Ulloa described it scientifically in 1735–1748, calling it "platina" (little unmeltable silver).',
    meaning: 'Little silver (platina)', origin: 'From Spanish "platina" (disparaging diminutive of "plata," silver, as it would not melt in colonial furnaces)',
    uses: 'Catalytic converters, inert electrodes, cisplatin chemotherapy, fine jewelry, kilogram standard',
    facts: ['Platinum-based drugs (cisplatin, carboplatin) revolutionized the cure of testicular and ovarian cancers.', 'It catalyzes both the Ostwald nitric acid process and clean automotive exhaust oxidation.', 'It was long discarded as a nuisance byproduct in Chocó gold placers before its true value was recognized.'],
    cultural: 'Named with a Spanish word and supreme symbol of exclusivity in both fine jewelry and oncology.'
  },
  79: {
    year: 0, discoverers: 'Known since antiquity', location: 'Egypt, Mesopotamia, Lydia, the Andes',
    method: 'Panning alluvial nuggets from riverbeds and mercury amalgamation',
    narrative: 'Prized for over six millennia in prehistoric necropoleis such as Varna (Bulgaria), its solar incorruptibility inspired myths, coinage from Croesus in Lydia, the conquest of the Americas, and the modern gold standard.',
    meaning: 'Shining dawn / Golden', origin: 'From Latin "aurum" (shining dawn)',
    uses: 'Monetary reserves, jewelry, dentistry, microprocessor connectors, spacecraft sun visors',
    facts: ['A single ounce (31 g) of gold can be beaten into translucent gold leaf just 100 nanometers thick covering 28 m².', 'Its atypical yellow color arises from relativistic effects narrowing the gap between the 5d band and 6s orbital.', 'Nearly all gold in terrestrial mines was forged in violent neutron-star collisions (kilonovae).'],
    cultural: 'Universal archetype of incorruptible wealth, the divine Sun, and reliable microelectronic connectivity.'
  },
  80: {
    year: 0, discoverers: 'Known since antiquity', location: 'Almadén (Spain), Huancavelica (Peru), China',
    method: 'Roasting red cinnabar ore (HgS) and condensing the liquid metallic vapor',
    narrative: 'Known from Egyptian and Chinese tombs (such as Emperor Qin Shi Huang\'s fabled underground rivers), Spain\'s Almadén mines served as the world\'s foremost source for over two millennia.',
    meaning: 'Liquid silver / Planet Mercury', origin: 'From the planet "Mercury"; symbol Hg from Greek "hydrargyros" (water-silver / quicksilver)',
    uses: 'Colonial silver amalgamation ("patio process"), thermometers, Torricelli barometers, fluorescent lamps',
    facts: ['It is the only metallic element that is liquid under standard laboratory conditions (melting at -38.8 °C).', 'The Mad Hatter in "Alice\'s Adventures in Wonderland" alludes to neurological mercury poisoning among hatters using mercuric nitrate.', 'Liquid amalgam formation with gold and silver underpinned colonial mining for centuries.'],
    cultural: 'Liquid philosopher\'s stone of alchemy ("quicksilver"), now progressively phased out for environmental safety.'
  },
  81: {
    year: 1861, discoverers: 'William Crookes (1861), Claude-Auguste Lamy (1862)', location: 'London (United Kingdom) / Lille (France)',
    method: 'Spectroscopy of sulfuric acid sludges while searching for tellurium (Crookes) and metal isolation (Lamy)',
    narrative: 'In 1861, William Crookes examined selenium-chamber residues and observed an unprecedented bright green spectral line ("like a tender spring shoot"); a year later, Lamy isolated the metallic ingot.',
    meaning: 'Green twig or tender shoot', origin: 'From Greek "thallos" (green shoot), after its brilliant green spectral line',
    uses: 'Historical rodenticides (now banned), infrared crystals, NaI(Tl) scintillation detectors, ceramic superconductors',
    facts: ['Its colorless, tasteless salts mimic potassium in cells, making it historically notorious as a forensic poison.', 'Thallium-doped sodium iodide crystals detect gamma rays in particle physics and nuclear medicine.', 'The isotope Tl-201 is used in cardiac stress tests to visualize myocardial blood perfusion.'],
    cultural: 'Known as "the poisoner\'s poison" in Agatha Christie novels yet simultaneously an ally in nuclear cardiology.'
  },
  82: {
    year: 0, discoverers: 'Known since antiquity', location: 'Anatolia, Hispania (Cartagena/Río Tinto), Great Britain',
    method: 'Reductive smelting of galena (PbS) in open furnaces since the 7th millennium BCE',
    narrative: 'One of civilization\'s oldest metals; the Romans built aqueducts and pipes from lead ("plumbum," origin of "plumbing") and recovered it on a massive scale as a byproduct of silver cupellation.',
    meaning: 'Heavy metal / Lead', origin: 'From Latin "plumbum" (which yielded plumb line, plumber, and the chemical symbol Pb)',
    uses: 'Ancient plumbing and solder, printing type, automotive lead-acid batteries, radiation shielding',
    facts: ['Nearly all natural radioactive decay chains of uranium and thorium terminate in stable isotopes of lead.', 'Its use as a gasoline antiknock agent (tetraethyllead) sparked one of the 20th century\'s largest environmental health campaigns.', 'Roughly 85% of lead consumed worldwide today goes into highly recyclable rechargeable batteries.'],
    cultural: 'Classical Saturnine metal that carried Roman water and today shields against X-rays and gamma radiation.'
  },
  83: {
    year: 0, discoverers: 'Known since antiquity (distinguished by Claude François Geoffroy in 1753)', location: 'Saxony / Bohemia / Central Europe',
    method: 'Easy low-temperature liquation from native or sulfide ores',
    narrative: 'During the Middle Ages it was frequently confused with lead and tin ("white lead"). Georgius Agricola described it in 1530, and Claude Geoffroy the Younger proved in 1753 that it was an independent element.',
    meaning: 'White mass / Painted meadow', origin: 'From German "Wismut" (possibly "weisse Masse," white mass, or flower meadow for its iridescent sheen)',
    uses: 'Bismuth subsalicylate (Pepto-Bismol), nontoxic lead replacement in shot and solder, thermal fuses',
    facts: ['Despite being flanked by toxic and radioactive elements (Pb, Po), bismuth is remarkably benign and medicinal.', 'Its isotope Bi-209 is technically radioactive, though with a half-life a billion times longer than the age of the universe.', 'When crystallized in the lab, it forms spectacular stepped hopper crystals with rainbow iridescence.'],
    cultural: 'Favorite of mineral collectors for its hypnotic iridescent geometric crystals and digestive remedy use.'
  },
  84: {
    year: 1898, discoverers: 'Marie Skłodowska-Curie, Pierre Curie', location: 'Paris, France',
    method: 'Electrometer-guided radiochemical fractionation of tons of pitchblende ore residue',
    narrative: 'In July 1898, Marie and Pierre Curie announced the isolation alongside bismuth of a substance 400 times more radioactive than uranium, coining the term "radioactive" in that paper and honoring Poland.',
    meaning: 'In honor of Poland', origin: 'From Latin "Polonia," homeland of Marie Curie (then partitioned and absent from the political map)',
    uses: 'Radioisotope heat sources in early space probes, industrial antistatic brushes, nuclear weapon initiators',
    facts: ['A single gram of Po-210 generates roughly 140 watts of steady heat from intense alpha decay, glowing blue in air.', 'It was the first element discovered entirely through the new technique of radioactivity tracking.', 'It is among the most toxic materials by weight if ingested or inhaled due to localized alpha radiation damage.'],
    cultural: 'Scientific and patriotic monument by Marie Curie that inaugurated the physics of new radioactive elements.'
  },
  85: {
    year: 1940, discoverers: 'Dale R. Corson, Kenneth Ross MacKenzie, Emilio Segrè', location: 'University of California, Berkeley, USA',
    method: 'Bombardment of bismuth-209 targets with 32 MeV alpha particles in the 60-inch cyclotron',
    narrative: 'Unable to isolate it from natural minerals, Corson, MacKenzie, and Segrè artificially synthesized it in 1940 by bombarding bismuth with helium nuclei and measured its halogen chemical behavior.',
    meaning: 'Unstable', origin: 'From Greek "astatos" (unstable, changeable)',
    uses: 'Experimental targeted alpha therapy against cancer micrometastases (At-211)',
    facts: ['It is the rarest naturally occurring element on Earth: less than 1 gram is estimated to exist in the entire crust.', 'Its longest-lived isotope has a half-life of only 8.1 hours, precluding any visible macroscopic sample.', 'At-211 holds strong promise in nuclear medicine for destroying tumor cells while sparing healthy tissue.'],
    cultural: 'Phantom halogen so ephemeral that even a visible quantity would vaporize from its own nuclear decay heat.'
  },
  86: {
    year: 1900, discoverers: 'Friedrich Ernst Dorn (1900), William Ramsay and Robert Whytlaw-Gray (1908)', location: 'Halle (Germany) / London (United Kingdom)',
    method: 'Collection of radioactive gaseous "emanation" released from radium salts and measurement of its density',
    narrative: 'Friedrich Dorn detected in 1900 that radium emitted a radioactive gas ("radium emanation"). In 1908, Ramsay and Whytlaw-Gray isolated microscopic amounts, measured it as the densest known gas, and confirmed it was a noble gas.',
    meaning: 'Derived from Radium', origin: 'From "radium" (as it emanates directly from the alpha decay of radium)',
    uses: 'Seismic and hydrogeological monitoring; primary natural environmental radiation hazard in poorly ventilated basements',
    facts: ['It represents the largest source of natural radiation exposure for humans via residential inhalation.', 'It is the heaviest noble gas and one of the densest elemental gases at room temperature (9.73 g/L).', 'When cooled below -71 °C, it glows with a phosphorescent yellow-orange light that shifts toward red.'],
    cultural: 'A reminder that natural radioactivity is an intrinsic part of granitic soils beneath our homes.'
  },
  87: {
    year: 1939, discoverers: 'Marguerite Perey', location: 'Radium Institute, Paris, France',
    method: 'Meticulous purification of actinium-227 revealing a rare alpha-decay branch (1.38%)',
    narrative: 'In 1939, French chemist Marguerite Perey—former personal assistant to Marie Curie—discovered the last element originally found in nature prior to synthetic transuranics, naming it in honor of France.',
    meaning: 'In honor of France', origin: 'From "France"',
    uses: 'Laser spectroscopy experiments and atomic parity-violation physics at particle accelerators',
    facts: ['Last chemical element in history to be discovered first in nature rather than in a reactor or accelerator.', 'No more than 20 to 30 grams exist in Earth\'s entire crust at any instant (half-life 22 minutes).', 'Due to relativistic effects on its 7s electron, it is actually less electropositive than cesium.'],
    cultural: 'Crowned the storied tradition of the Paris Radium Institute with the name of France.'
  },
  88: {
    year: 1898, discoverers: 'Marie Skłodowska-Curie, Pierre Curie, Gustave Bémont', location: 'Paris, France',
    method: 'Grinding and repeated fractional crystallization of barium chloride from tons of pitchblende ore',
    narrative: 'In December 1898, the Curies found a second new element alongside barium a million times more active than uranium; after four grueling years processing tons of ore residue, Marie isolated one pure decigram in 1902.',
    meaning: 'Ray or radiation', origin: 'From Latin "radius" (ray of light)',
    uses: 'Early cancer brachytherapy, radioluminescent paint on military watch dials, Ra-223 radiopharmaceuticals',
    facts: ['It emits a steady faint blue glow by exciting surrounding atmospheric nitrogen with its radiation.', 'Its luminescence led to millions of glow-in-the-dark watches before its severe bone toxicity was recognized.', 'Its discovery proved elemental transmutation and earned Marie Curie her second Nobel Prize (1911).'],
    cultural: 'Heroic icon of the history of science and etymological root of the very concept of radioactivity.'
  },
  89: {
    year: 1899, discoverers: 'André-Louis Debierne (1899), Friedrich Oskar Giesel (1902)', location: 'Paris (France) / Braunschweig (Germany)',
    method: 'Chemical separation from pitchblende residues after extracting polonium and radium',
    narrative: 'In 1899, Debierne found a new active substance associated with rare earths in the Curies\' laboratory, independently confirmed and isolated by Giesel in 1902 as the parent of the entire actinide series.',
    meaning: 'Ray or beam', origin: 'From Greek "aktis, aktinos" (beam of light)',
    uses: 'Targeted alpha therapy (Ac-225) showing high clinical promise against resistant tumors, neutron sources',
    facts: ['It gives its name to the entire 15-element actinide row (89–103) on the periodic table.', 'Ac-225 acts as a "cellular atomic bomb" capable of selectively destroying prostate cancer metastases.', 'In complete darkness, actinium salts glow pale blue due to ionization of the surrounding air.'],
    cultural: 'Namesake of the lower nuclear series and rising star of precision alpha oncology.'
  },
  90: {
    year: 1829, discoverers: 'Jöns Jacob Berzelius', location: 'Stockholm, Sweden',
    method: 'Acid analysis and potassium reduction of a black Norwegian mineral found by Reverend Esmark',
    narrative: 'In 1828, pastor and mineralogist Morten Thrane Esmark sent a dark rock from Løvøya island to Berzelius, who isolated a new oxide in 1829 and dedicated it to the Norse thunder god. Gerhard Schmidt discovered its radioactivity in 1898.',
    meaning: 'Dedicated to the Norse god Thor', origin: 'From "Thor," Scandinavian god of thunder and storms',
    uses: 'Welsbach incandescent gas mantles, TIG welding electrodes, molten-salt nuclear fuel',
    facts: ['It is three to four times more abundant in Earth\'s crust than uranium, with a half-life of 14.05 billion years.', 'It can be bred in reactors into fissile uranium-233 while generating far fewer long-lived transuranic wastes.', 'Vintage camera lenses incorporated thorium oxide for its exceptionally high refractive index.'],
    cultural: 'Lit European streets before electricity in gas streetlamps and today promises cleaner nuclear reactors.'
  },
  91: {
    year: 1913, discoverers: 'Kasimir Fajans, Oswald Helmuth Göhring (1913); Lise Meitner and Otto Hahn (1918)', location: 'Karlsruhe / Berlin, Germany',
    method: 'Identification of the uranium beta-decay chain (1913) and isolation of long-lived Pa-231 (1918)',
    narrative: 'Fajans and Göhring discovered fleeting Pa-234m ("brevium") in 1913; in 1918, Lise Meitner and Otto Hahn (while he served at the front) isolated the parent isotope Pa-231 that decays into actinium.',
    meaning: 'Parent or precursor of actinium', origin: 'From Greek "protos" (first / before) + "actinium" (originally protoactinium)',
    uses: 'Pa-231/Th-230 ocean geochronology and dating of ancient sediments up to 175,000 years',
    facts: ['It occurs only at parts-per-trillion concentrations in natural uranium ores.', 'Combined with thorium-230 ratios, it enables reconstruction of deep ocean currents during past ice ages.', 'It has no commercial applications due to extreme scarcity, radioactivity, and chemical toxicity.'],
    cultural: 'Landmark discovery by Lise Meitner on the path that would culminate in nuclear fission.'
  },
  92: {
    year: 1789, discoverers: 'Martin Heinrich Klaproth (1789); Eugène-Melchior Péligot (1841)', location: 'Berlin (Germany) / Paris (France)',
    method: 'Acid dissolution of pitchblende (Klaproth) and thermal reduction of UCl4 with potassium (Péligot)',
    narrative: 'In 1789, Klaproth discovered a yellow oxide in pitchblende—believing he had isolated the metal—and named it after the planet Uranus (1781). Péligot proved in 1841 that it was an oxide and isolated pure uranium metal.',
    meaning: 'In honor of the planet Uranus', origin: 'From "Uranus," the planet discovered by William Herschel eight years earlier, in 1781',
    uses: 'Fluorescent yellow-green glass colorant ("vaseline glass"), power-reactor nuclear fuel, radiation shielding',
    facts: ['Henri Becquerel accidentally discovered radioactivity in 1896 when uranium salts fogged photographic plates.', 'Completely fissioning one kilogram of U-235 releases as much energy as burning 3,000 metric tons of coal.', 'U-238 has a half-life of 4.468 billion years, virtually matching the age of the Earth.'],
    cultural: 'Dual catalyst of the radioactivity revolution in physics and the atomic age since 1938.'
  },
  93: {
    year: 1940, discoverers: 'Edwin McMillan, Philip H. Abelson', location: 'Radiation Laboratory, UC Berkeley, USA',
    method: 'Bombardment of uranium foils with slow neutrons produced in the Berkeley cyclotron',
    narrative: 'In the spring of 1940, McMillan and Abelson detected a 2.3-day beta activity while irradiating uranium with neutrons, proving chemically that it was not a rare earth but the first transuranic element in history.',
    meaning: 'In honor of the planet Neptune', origin: 'From "Neptune," the next planet beyond Uranus in the Solar System',
    uses: 'Reactor irradiation target to manufacture plutonium-238 for deep-space probes',
    facts: ['First artificial transuranic element (Z > 92) discovered by humanity.', 'It serves to breed the Pu-238 powering the nuclear batteries of Voyager, Cassini, and Mars rovers.', 'It exhibits five stable oxidation states in solution (+3 to +7) in colors ranging from green and blue to pink.'],
    cultural: 'Opened the transuranic frontier of the periodic table, extending the astronomical naming sequence beyond uranium.'
  },
  94: {
    year: 1940, discoverers: 'Glenn T. Seaborg, Edwin McMillan, Joseph W. Kennedy, Arthur C. Wahl', location: 'University of California, Berkeley, USA',
    method: 'Bombardment of uranium-238 with deuterons in the 60-inch Berkeley cyclotron (December 1940)',
    narrative: 'Synthesized in late 1940 and chemically identified in February 1941 in Room 307 of Gilman Hall at Berkeley. The discovery was kept under strict military secrecy until after 1945.',
    meaning: 'In honor of the then-planet Pluto', origin: 'From "Pluto," following the astronomical sequence Uranus -> Neptune -> Pluto',
    uses: 'Radioisotope thermoelectric generators (Pu-238 on Voyager, New Horizons, Curiosity, Perseverance), nuclear energy',
    facts: ['It exhibits the most complex metallurgy on the periodic table, with six distinct solid crystal phases at ambient pressure.', 'Pu-238 keeps robotic spacecraft warm and powered far beyond the outer Solar System.', 'Primordial supernova Pu-244 has an 80.8-million-year half-life and is still detectable in trace ocean sediments.'],
    cultural: 'An element symbolizing both the Cold War and humanity\'s greatest robotic interplanetary exploration.'
  },
  95: {
    year: 1944, discoverers: 'Glenn T. Seaborg, Ralph A. James, Leon O. Morgan, Albert Ghiorso', location: 'Metallurgical Laboratory, University of Chicago, USA',
    method: 'Prolonged neutron irradiation of plutonium-239 in Manhattan Project reactors',
    narrative: 'Identified in late 1944 in Chicago after confirming its place in the new actinide series proposed by Seaborg (analogous to the lanthanides). Its public announcement came unexpectedly on a US children\'s radio quiz show in 1945.',
    meaning: 'In honor of the Americas', origin: 'From "America," in direct symmetry with europium positioned directly above it in the lanthanides',
    uses: 'Household ionization smoke detectors (Am-241), industrial thickness and density gauges',
    facts: ['Millions of homes worldwide contain a microgram of Am-241 safeguarding lives inside smoke detectors.', 'Am-241 decays with a 432-year half-life, emitting alpha particles ideal for ionizing air in sensor chambers.', 'The European Space Agency is studying it as a spacecraft power source due to greater availability than Pu-238.'],
    cultural: 'Likely the only synthetic transuranic element present inside millions of ordinary households.'
  },
  96: {
    year: 1944, discoverers: 'Glenn T. Seaborg, Ralph A. James, Albert Ghiorso', location: 'Berkeley / University of Chicago, USA',
    method: 'Bombardment of plutonium-239 with 32 MeV alpha ions in the Berkeley cyclotron',
    narrative: 'Created in the summer of 1944 at Berkeley and chemically separated in Chicago ahead of americium (despite having Z=96). It was named after Pierre and Marie Curie by analogy with gadolinium.',
    meaning: 'In honor of Marie and Pierre Curie', origin: 'From "Curie," mirroring gadolinium (its lanthanide homolog directly above, named after Johan Gadolin)',
    uses: 'Alpha Particle X-ray Spectrometers (APXS) aboard NASA\'s Mars rovers',
    facts: ['Curium-244 aboard the Curiosity and Perseverance rovers bombards Martian rocks to analyze their elemental composition.', 'It glows visibly with a reddish-violet light in both solution and solid salts due to intense radioactivity.', 'Only a few tens of grams are produced annually worldwide in specialized high-flux reactors.'],
    cultural: 'Carries the scientific legacy of Marie and Pierre Curie quite literally rolling across the surface of Mars.'
  },
  97: {
    year: 1949, discoverers: 'Stanley G. Thompson, Albert Ghiorso, Glenn T. Seaborg', location: 'University of California, Berkeley, USA',
    method: 'Bombardment of a few milligrams of americium-241 with alpha particles in the 60-inch cyclotron',
    narrative: 'After waiting years to accumulate enough americium and refining ultra-fast ion-exchange resins, the Berkeley team isolated element 97 in December 1949 with a half-life of only a few hours.',
    meaning: 'In honor of Berkeley, California', origin: 'From "Berkeley" (home city of the University of California), in parallel with terbium (Ytterby)',
    uses: 'Essential intermediate target in reactors and accelerators to synthesize heavier elements (Cf and Ts)',
    facts: ['A millimeter-scale Bk-249 target shipped from Oak Ridge to Dubna enabled the first synthesis of element 117 (tennessine).', 'It took nearly ten years to accumulate enough milligrams to observe pure berkelium metal in the laboratory.', 'Its clear +3 and +4 oxidation chemistry definitively confirmed Seaborg\'s actinide hypothesis.'],
    cultural: 'Direct tribute to the Berkeley campus, undisputed birthplace of roughly a dozen artificial elements.'
  },
  98: {
    year: 1950, discoverers: 'Stanley G. Thompson, Kenneth Street Jr., Albert Ghiorso, Glenn T. Seaborg', location: 'UC Berkeley, California, USA',
    method: 'Bombardment of a few micrograms of curium-242 with 35 MeV alpha particles in a cyclotron',
    narrative: 'Just two months after berkelium, in February 1950, the Berkeley team produced roughly 5,000 atoms of californium-245 via curium bombardment and resin-column separation.',
    meaning: 'In honor of California and UC Berkeley', origin: 'From "California" (also evoking the arduous path to California, echoing dysprosium)',
    uses: 'Compact intense neutron sources (Cf-252) for reactor startups, coal/cement scanning, and radiotherapy',
    facts: ['A single microgram of Cf-252 emits 170 million neutrons per minute via spontaneous fission.', 'It is used to detect oil seams, concealed explosives, and start up new commercial nuclear reactors.', 'It is one of the costliest commercially produced materials on Earth (tens of millions of dollars per gram).'],
    cultural: 'The most industrially useful heavy transuranic element outside basic research laboratories.'
  },
  99: {
    year: 1952, discoverers: 'Albert Ghiorso and team (Berkeley, Argonne, Los Alamos)', location: 'Enewetak Atoll (analysis at Berkeley/Argonne), USA',
    method: 'Isolation from filters collected after the first thermonuclear test "Ivy Mike" via rapid capture of 15 neutrons',
    narrative: 'Secretly discovered in December 1952 while analyzing coral and air debris sampled by aircraft after the first hydrogen bomb test in the Pacific; it remained classified until 1955 following Einstein\'s death.',
    meaning: 'In honor of Albert Einstein', origin: 'From "Albert Einstein" (1879–1955), father of relativity and the photoelectric effect',
    uses: 'Initial target for synthesizing mendelevium (101) and advanced studies of relativistic actinide chemistry',
    facts: ['It formed within microseconds by successive capture of 15 neutrons in uranium-238 during the thermonuclear blast.', 'In 2021, scientists finally measured its chemical bond length using fewer than 200 nanograms.', 'Its intense self-radiation heat rapidly destroys the crystal lattice of pure samples.'],
    cultural: 'Inaugurated the series of elements named directly in honor of towering modern physicists.'
  },
  100: {
    year: 1952, discoverers: 'Albert Ghiorso and team (Berkeley, Argonne, Los Alamos)', location: 'Berkeley / Argonne / Los Alamos, USA',
    method: 'Multiple capture of 17 neutrons in uranium-238 during the "Ivy Mike" thermonuclear test (1952)',
    narrative: 'Identified alongside einsteinium in radiochemical debris from "Ivy Mike" after isolating about 200 atoms of Fm-255; it was named after Enrico Fermi shortly after his death in 1954.',
    meaning: 'In honor of Enrico Fermi', origin: 'From "Enrico Fermi" (1901–1954), Nobel laureate and creator of the first nuclear reactor',
    uses: 'Pure nuclear physics research and probing spontaneous-fission limits in heavy nuclei',
    facts: ['It is the heaviest chemical element producible by neutron bombardment of lighter elements in a reactor.', 'It has never been gathered in weighable quantities or seen with the naked eye.', 'Its isotopes quickly cross nuclear stability limits, closing the era of reactor-based element synthesis.'],
    cultural: 'Enduring tribute to the architect of the controlled 1942 Chicago atomic pile.'
  },
  101: {
    year: 1955, discoverers: 'Albert Ghiorso, Bernard G. Harvey, Gregory R. Choppin, Stanley G. Thompson, Glenn T. Seaborg', location: 'Radiation Laboratory, UC Berkeley, USA',
    method: 'Bombardment of barely one billion atoms of Es-253 with alpha ions and atom-at-a-time analysis',
    narrative: 'In February 1955, the Berkeley team bombarded an invisible layer of einsteinium and detected exactly 17 individual atoms of the new element via chemical recoil decays, naming it after Mendeleev.',
    meaning: 'In honor of Dmitri Mendeleev', origin: 'From "Dmitri Mendeleev" (1834–1907), Russian creator of the Periodic Table of the Elements',
    uses: 'Fundamental investigation of +2 and +3 oxidation properties in aqueous solution',
    facts: ['First chemical element in history synthesized and confirmed literally atom by atom (initially 17 atoms).', 'Naming it after a Russian scientist at the height of the Cold War required special U.S. government approval.', 'Although it favors the +3 valence, its divalent +2 state is remarkably stable compared to earlier actinides.'],
    cultural: 'Emblem of scientific goodwill honoring the father of the periodic table at the height of the Cold War.'
  },
  102: {
    year: 1958, discoverers: 'Albert Ghiorso, Glenn T. Seaborg, Torbjørn Sikkeland, John R. Walton (confirmed at Dubna/Berkeley, 1966)', location: 'Berkeley (USA) / Dubna (USSR)',
    method: 'Fusion of curium-246 targets with heavy carbon-12 ions using the double-recoil technique',
    narrative: 'Following an erroneous initial claim in Stockholm in 1957, the Berkeley team in 1958 and the Dubna laboratory in the USSR in 1966 unambiguously identified element 102, retaining the name honoring Alfred Nobel.',
    meaning: 'In honor of Alfred Nobel', origin: 'From "Alfred Nobel" (1833–1896), Swedish inventor of dynamite and founder of the Nobel Prizes',
    uses: 'Experimental study of the actinide shift toward stable divalent states and precise ionization energy',
    facts: ['In aqueous solution it is more stable in the +2 state than +3, unlike almost all other actinides.', 'Its closed 5f14 shell accounts for its distinctive reduced-state chemistry.', 'In 2016, its first ionization energy was measured atom by atom via laser spectroscopy at GSI Darmstadt.'],
    cultural: 'Immortalizes the Swedish benefactor who endowed the foremost prizes in chemistry and physics.'
  },
  103: {
    year: 1961, discoverers: 'Albert Ghiorso, Torbjørn Sikkeland, Almon E. Larsh, Robert M. Latimer (and Dubna)', location: 'UC Berkeley, California, USA',
    method: 'Bombardment of microgram quantities of californium with boron-10 and boron-11 ions in the HILAC accelerator',
    narrative: 'In 1961, the Berkeley group announced the detection of 8-second alpha-decay tracks when bombarding californium with boron nuclei, finally completing the entire actinide row.',
    meaning: 'In honor of Ernest O. Lawrence', origin: 'From "Ernest Orlando Lawrence" (1901–1958), inventor of the cyclotron and Nobel laureate',
    uses: 'Relativistic chemical research into whether its outermost electron occupies a 7p rather than 6d orbital',
    facts: ['It closes the 15-element actinide series before returning to the d-block with rutherfordium.', 'Measurements in 2015 revealed a surprisingly low ionization potential due to its weakly bound 7p1 electron.', 'It honors the creator of the instrument—the cyclotron—that enabled synthesis of nearly all transuranic elements.'],
    cultural: 'Direct tribute to the inventor of the circular particle accelerator that opened high-energy physics.'
  },
  104: {
    year: 1969, discoverers: 'Georgy Flerov (Dubna, 1964) / Albert Ghiorso (Berkeley, 1969)', location: 'Dubna (Russia) / Berkeley (USA)',
    method: 'Fusion of plutonium with neon-22 (Dubna) and californium-249 with carbon-12 (Berkeley)',
    narrative: 'Centerpiece of the "Transfermium Wars" between Soviet ("kurchatovium") and American ("rutherfordium") teams. In 1997, IUPAC resolved the dispute by permanently naming it after Ernest Rutherford.',
    meaning: 'In honor of Ernest Rutherford', origin: 'From "Ernest Rutherford" (1871–1937), father of nuclear physics and discoverer of the atomic nucleus',
    uses: 'Experimental study of Group 4 metal chemistry under strong relativistic electronic effects',
    facts: ['First transactinide element (period 7 d-block), inaugurating the superheavy element series.', 'Its gas-phase compounds behave similarly to hafnium and zirconium, though with subtle relativistic deviations.', 'The 1997 resolution of its name sealed the landmark nomenclature agreement between Dubna and Berkeley.'],
    cultural: 'Emblem of international scientific reconciliation honoring the discoverer of the atomic nucleus.'
  },
  105: {
    year: 1970, discoverers: 'Georgy Flerov (Dubna) and Albert Ghiorso (Berkeley)', location: 'Dubna (Russia) / Berkeley (USA)',
    method: 'Bombardment of americium-243 with neon-22 (Dubna) and californium-249 with nitrogen-15 (Berkeley)',
    narrative: 'Synthesized nearly in parallel between 1968 and 1970 at the Joint Institute in Dubna and the Berkeley Laboratory; in 1997, IUPAC agreed to name it officially after the Russian science city of Dubna.',
    meaning: 'In honor of the city of Dubna', origin: 'From "Dubna," a town north of Moscow home to the Joint Institute for Nuclear Research (JINR)',
    uses: 'Rapid volatile-halide chromatography studies verifying Group 5 chemical homology',
    facts: ['One of its isotopes (Db-268) has a half-life near 28 hours—remarkably long for a superheavy nucleus.', 'Its chemical experiments have been carried out with only a few atoms per week.', 'It honors the Russian research city that served as both rival and collaborator to Berkeley and Darmstadt.'],
    cultural: 'Permanent recognition of the Dubna nuclear research center on the periodic table.'
  },
  106: {
    year: 1974, discoverers: 'Albert Ghiorso (Berkeley) and Yuri Oganessian (Dubna)', location: 'Berkeley (USA) / Dubna (Russia)',
    method: 'Bombardment of californium-249 with oxygen-18 (Berkeley) and lead with chromium-54 (Dubna)',
    narrative: 'Produced in 1974 nearly simultaneously via hot fusion in California and cold fusion in Dubna. In 1994, its discoverers proposed naming it seaborgium while Glenn Seaborg was still alive, sparking a historic IUPAC debate.',
    meaning: 'In honor of Glenn T. Seaborg', origin: 'From "Glenn Theodore Seaborg" (1912–1999), co-discoverer of ten transuranic elements and Nobel laureate',
    uses: 'Chemistry of volatile compounds (such as hexacarbonyl Sg(CO)6) probing Group 6 bonding',
    facts: ['It was the first element in history named after a person still living at the time of official approval (1997).', 'In 2014, chemists synthesized the organometallic complex Sg(CO)6 and proved it behaves like tungsten.', 'Seaborg joked that having an element named after him was an even more enduring honor than the Nobel Prize.'],
    cultural: 'Unprecedented lifetime tribute to the modern architect of the actinide periodic table.'
  },
  107: {
    year: 1981, discoverers: 'Peter Armbruster, Gottfried Münzenberg, and GSI team', location: 'GSI Helmholtz, Darmstadt, Germany',
    method: 'Cold fusion bombarding bismuth-209 with accelerated chromium-54 beams',
    narrative: 'In 1981, the German team at GSI Darmstadt led by Armbruster and Münzenberg detected six unambiguous atoms of bohrium after refining the cold-fusion technique pioneered at Dubna by Oganessian.',
    meaning: 'In honor of Niels Bohr', origin: 'From "Niels Bohr" (1885–1962), Danish pioneer of the quantized atomic model and quantum mechanics',
    uses: 'Experimental study of volatile oxychlorides (BhO3Cl) demonstrating chemical homology with rhenium and technetium',
    facts: ['Isolated with just six initial atoms during its 1981 discovery.', 'Experiments at the Paul Scherrer Institute demonstrated that it forms oxychlorides just like rhenium above it.', 'It finally honored the physicist whose orbital model provided the theoretical structure of the entire periodic table.'],
    cultural: 'Immortalizes in period 7 the creator of the quantum model of the atom and the Copenhagen school.'
  },
  108: {
    year: 1984, discoverers: 'Peter Armbruster, Gottfried Münzenberg, and GSI team', location: 'GSI Helmholtz, Darmstadt, Germany',
    method: 'Bombardment of lead-208 with intense iron-58 beams in the SHIP velocity filter',
    narrative: 'Synthesized in 1984 at Darmstadt after detecting three individual atoms of Hs-265 produced by fusing lead and iron nuclei; named after the Latin name of the German federal state of Hesse.',
    meaning: 'In honor of the German state of Hesse (Hassia)', origin: 'From "Hassia," the Latin name for Hesse (the German region where Darmstadt is located)',
    uses: 'Synthesis and chemical identification of hassium tetroxide (HsO4) via gas thermochromatography',
    facts: ['Despite a half-life measured in seconds, gaseous HsO4 was synthesized in 2001, confirming its place below osmium.', 'It exhibited surprising relative nuclear stability owing to deformed nuclear shell effects.', 'It bears the name of the German state that backed Europe\'s flagship superheavy-element program.'],
    cultural: 'Proved that even an element with a lifetime of seconds can undergo real laboratory chemistry.'
  },
  109: {
    year: 1982, discoverers: 'Peter Armbruster, Gottfried Münzenberg, and GSI team', location: 'GSI Helmholtz, Darmstadt, Germany',
    method: 'Cold fusion of bismuth-209 targets bombarded with iron-58 ions',
    narrative: 'On August 29, 1982, GSI physicists observed the decay chain of a single atom of meitnerium-266 after more than a week of continuous bombardment, choosing to honor the unjustly overlooked Lise Meitner.',
    meaning: 'In honor of Lise Meitner', origin: 'From "Lise Meitner" (1878–1968), Austrian-Swedish physicist and theoretical co-discoverer of nuclear fission',
    uses: 'Exclusively theoretical and nuclear-physics research on superheavy nuclear structure',
    facts: ['Historically redressed Lise Meitner\'s omission from the 1944 Nobel Prize awarded solely to Otto Hahn.', 'It is the only element named exclusively after a non-mythological woman scientist (alongside curium, shared).', 'Its initial 1982 discovery rested on the clean decay signature of a single atom produced over ten days.'],
    cultural: 'Universal historical justice for Lise Meitner, an indisputable pioneer of 20th-century nuclear physics.'
  },
  110: {
    year: 1994, discoverers: 'Sigurd Hofmann and GSI team', location: 'GSI Helmholtz, Darmstadt, Germany',
    method: 'Bombardment of lead-208 with accelerated nickel-62 beams over several weeks',
    narrative: 'In November 1994, Sigurd Hofmann\'s team at GSI produced four atoms of element 110; in 2003, IUPAC approved the name proposed by the German scientists honoring their host city.',
    meaning: 'In honor of Darmstadt, Germany', origin: 'From "Darmstadt," the German city hosting GSI where elements 107 through 112 were discovered',
    uses: 'Fundamental nuclear-physics research and ab initio relativistic-chemistry calculations in Group 10',
    facts: ['Alongside Ytterby and Berkeley, Darmstadt became one of the few cities worldwide with an element of its own.', 'Its inner electrons reach relativistic speeds approaching the speed of light, contracting its s orbitals.', 'It has several known isotopes with half-lives ranging from milliseconds up to ~12 seconds.'],
    cultural: 'Celebration of the German scientific hub of Darmstadt, birthplace of six consecutive elements (107–112).'
  },
  111: {
    year: 1994, discoverers: 'Sigurd Hofmann and GSI team', location: 'GSI Helmholtz, Darmstadt, Germany',
    method: 'Cold fusion of bismuth-209 targets with nickel-64 ions at the UNILAC accelerator',
    narrative: 'In December 1994, barely a month after darmstadtium, the GSI team detected three atoms of element 111 and chose to honor the discoverer of X-rays ahead of the centenary of his discovery (1895).',
    meaning: 'In honor of Wilhelm Conrad Röntgen', origin: 'From "Wilhelm Conrad Röntgen" (1845–1923), discoverer of X-rays and first Nobel laureate in Physics',
    uses: 'Pure nuclear physics studies and quantum simulations of its relativistic resemblance to gold',
    facts: ['Theoretical calculations suggest that in bulk it would appear silvery rather than golden yellow.', 'Its discovery occurred on the eve of the exact centenary of Röntgen\'s 1895 discovery of X-rays.', 'It does not yet have known isotopes long-lived enough for conventional chemical experiments.'],
    cultural: 'Bridges the dawn of modern radiation physics (1895) with the farthest frontiers of the periodic table.'
  },
  112: {
    year: 1996, discoverers: 'Sigurd Hofmann and GSI team', location: 'GSI Helmholtz, Darmstadt, Germany',
    method: 'Bombardment of lead-208 targets with heavy zinc-70 ions',
    narrative: 'On February 9, 1996, GSI observed the first two atoms of element 112. Officially approved in February 2010, it was named after Nicolaus Copernicus on the 537th anniversary of his birth.',
    meaning: 'In honor of Nicolaus Copernicus', origin: 'From "Nicolaus Copernicus" (1473–1543), Polish astronomer who formulated the heliocentric model',
    uses: 'Gas-chromatography studies of its high volatility and relativistic quasi-noble-gas character',
    facts: ['Experiments at Dubna and PSI indicated that Cn behaves remarkably volatile, almost like a liquid noble gas.', 'Its 7s2 shell electrons are so relativistically stabilized that it is very reluctant to give up electrons.', 'Its calculated boiling point (~357 K) likely makes it a very dense volatile liquid near room temperature.'],
    cultural: 'Closes the series of German GSI discoveries with a tribute to the revolutionary of modern astronomy.'
  },
  113: {
    year: 2004, discoverers: 'Kosuke Morita and RIKEN team', location: 'RIKEN Nishina Center, Wako (Saitama), Japan',
    method: 'Cold fusion bombarding bismuth-209 targets with continuous zinc-70 beams over nine years',
    narrative: 'After producing just three unambiguous events between 2004 and 2012 across thousands of beam hours, the Japanese team led by Kosuke Morita at RIKEN earned historic recognition for the first element discovered in Asia.',
    meaning: 'In honor of Japan (Nihon)', origin: 'From "Nihon" (Land of the Rising Sun, the Japanese name for Japan)',
    uses: 'Nuclear-physics research and adsorption chromatography to probe its relativistic +1 valence',
    facts: ['It is the first chemical element in history discovered and named by an Asian country.', 'Japanese physicists needed nearly a decade of bombardment to accumulate three irrefutable atoms (2004, 2005, 2012).', 'Stabilization of the 7s2 orbital causes its predicted chemistry to favor a +1 valence like silver rather than +3 like indium.'],
    cultural: 'Historic milestone for Japanese and Asian science, inscribing "Nihon" permanently onto the periodic table.'
  },
  114: {
    year: 1998, discoverers: 'Yuri Oganessian and JINR / LLNL team', location: 'Dubna (Russia) / Livermore (USA)',
    method: 'Hot fusion of radioactive plutonium-244 targets with neutron-rich calcium-48 beams',
    narrative: 'By shifting from cold fusion to doubly magic calcium-48 beams on heavy actinides, the Russian-American Dubna-Livermore collaboration unlocked the path in 1998 to all elements from 114 through 118.',
    meaning: 'In honor of the Flerov Laboratory and Georgy Flerov', origin: 'From "Georgy Nikolayevich Flerov" (1913–1990), founder of the Dubna nuclear lab and discoverer of spontaneous fission',
    uses: 'Surface adsorption studies on gold to test whether it displays near-inert or weakly metallic behavior',
    facts: ['Predicted as a key node of enhanced relative nuclear stability near the Z=114 shell closure.', 'Its atoms exhibit surprisingly weak adsorption on gold surfaces, reflecting strong relativistic effects.', 'Its discovery validated the Ca-48 beam strategy that revolutionized superheavy-element synthesis.'],
    cultural: 'Honors Georgy Flerov, the physicist who in 1942 alerted Stalin to Western publication silence on uranium fission.'
  },
  115: {
    year: 2003, discoverers: 'Yuri Oganessian and JINR / LLNL / ORNL team', location: 'Dubna (Russia) / Livermore and Oak Ridge (USA)',
    method: 'Bombardment of americium-243 targets with intense calcium-48 beams at the U-400 cyclotron',
    narrative: 'Synthesized in 2003 at Dubna using americium targets produced at Oak Ridge and confirmed in 2013 at GSI via characteristic X-ray spectrometry; IUPAC approved the name moscovium in 2016.',
    meaning: 'In honor of the Moscow region', origin: 'From "Moscovia / Moscow Oblast," the historic region housing the Dubna research center',
    uses: 'Fundamental research on alpha decay toward nihonium and high-energy nuclear physics',
    facts: ['It decays via rapid alpha emission directly into nihonium-286 isotopes.', 'Despite UFO-conspiracy sci-fi myths predating its synthesis, it possesses no antigravity properties.', 'Official confirmation required detecting characteristic X-ray photons emitted by its daughter nuclei.'],
    cultural: 'Territorial tribute to the historic Moscow region for hosting six decades of nuclear synthesis at Dubna.'
  },
  116: {
    year: 2000, discoverers: 'Yuri Oganessian and JINR / LLNL team', location: 'Dubna (Russia) / Livermore (California, USA)',
    method: 'Hot fusion of curium-248 targets with accelerated calcium-48 beams',
    narrative: 'In July 2000, physicists from Dubna and Lawrence Livermore National Laboratory identified the first decay chain of element 116, choosing to name it after the California institute that supplied the targets.',
    meaning: 'In honor of Lawrence Livermore Laboratory', origin: 'From "Livermore" (California city home to LLNL, key partner in synthesizing elements 114 through 118)',
    uses: 'Fundamental nuclear-physics studies on the pathway toward discovering element 118',
    facts: ['Its known isotopes decay within tens of milliseconds into flerovium.', 'Chemically it belongs to the oxygen-polonium family, though relativistic effects should make it more metallic.', 'It cemented the productive scientific partnership between Russia\'s JINR and the US LLNL.'],
    cultural: 'Official recognition of California\'s Lawrence Livermore National Laboratory at the closing row of the table.'
  },
  117: {
    year: 2010, discoverers: 'Yuri Oganessian, JINR, ORNL, Vanderbilt, LLNL', location: 'Dubna (Russia) / Tennessee and California (USA)',
    method: 'Bombardment of a rare berkelium-249 target (from Oak Ridge) with calcium-48 beams for 150 days',
    narrative: 'It was the final element on the table to be synthesized in 2010 following heroic international logistics: Oak Ridge produced 22 mg of short-lived radioactive berkelium and rushed it to Dubna for bombardment.',
    meaning: 'In honor of the state of Tennessee', origin: 'From "Tennessee" (USA), recognizing Oak Ridge National Laboratory, Vanderbilt University, and the University of Tennessee',
    uses: 'Nuclear-physics research and theoretical calculation of relativistically metallized halogen properties',
    facts: ['Chronologically, it was the very last box filled in row 7 of the periodic table (2010).', 'Because of huge spin-orbit splitting, it is predicted to be a solid metalloid rather than a volatile halogen.', 'Producing the berkelium target required 250 days of reactor irradiation and precision air transport.'],
    cultural: 'Culmination of an epic Tennessee-Dubna collaboration that finally completed all 118 known elements.'
  },
  118: {
    year: 2002, discoverers: 'Yuri Oganessian and JINR / LLNL team', location: 'Dubna (Russia) / Livermore (USA)',
    method: 'Bombardment of californium-249 targets with more than 4×10¹⁹ calcium-48 ions',
    narrative: 'Following a false claim at Berkeley in 1999 (retracted in 2001), the team led by Yuri Oganessian at Dubna and Livermore synthesized the first three real atoms between 2002 and 2005, with the name approved in his honor in 2016.',
    meaning: 'In honor of Yuri Oganessian', origin: 'From "Yuri Tsolakovich Oganessian" (b. 1933), pioneering nuclear physicist in superheavy-ion beams at Dubna',
    uses: 'Extreme frontier of nuclear quantum mechanics and benchmark for relativistic chemistry',
    facts: ['Second element in history named after a living person at the time of approval (alongside seaborgium).', 'Unlike all lighter noble gases, calculations predict it would be a semiconducting solid at room temperature.', 'It currently closes the completed seventh period of the 118-element Periodic Table.'],
    cultural: 'Current human pinnacle of synthesized baryonic matter, honoring living pioneer Yuri Oganessian.'
  }
};

function getHistoryData(element, discoveryYear) {
  const id = Number(element.element_id);
  const rec = HISTORY_RECORDS[id];
  if (rec) {
    const year = discoveryYear !== undefined ? Number(discoveryYear) : rec.year;
    return {
      element_id: id,
      discovery_year: year,
      discoverers: rec.discoverers || (year === 0 ? 'Known since antiquity' : 'Scientific community'),
      discovery_location: rec.location,
      discovery_method: rec.method,
      discovery_narrative: rec.narrative,
      name_meaning: rec.meaning,
      name_origin: rec.origin,
      historical_uses: rec.uses,
      interesting_facts: JSON.stringify(rec.facts),
      cultural_significance: rec.cultural
    };
  }
  const year = discoveryYear || 0;
  const elementName = element.name_en || element.name_es;
  return {
    element_id: id,
    discovery_year: year,
    discoverers: year === 0 ? 'Known since antiquity' : 'Scientific community',
    discovery_location: 'Europe',
    discovery_method: 'Chemical isolation',
    discovery_narrative: `Element ${elementName} (${element.symbol}) characterized in the periodic table.`,
    name_meaning: elementName,
    name_origin: elementName,
    historical_uses: 'Scientific applications',
    interesting_facts: JSON.stringify([`Atomic number Z=${id}.`]),
    cultural_significance: 'Essential part of the periodic system.'
  };
}

module.exports = { getHistoryData, HISTORY_RECORDS };
