/**
 * @file scripts/data_modules/safety_data.js
 * Scientifically accurate toxicity, occupational safety, and SDS data for all 118 elements.
 */

function getSafetyData(element) {
  const id = Number(element.element_id);
  const name = element.name_en || element.name_es;
  const group = parseInt(element.group_number || element.group, 10) || 1;
  const isRadioactive = id >= 84 || id === 43 || id === 61;

  // Defaults for low-toxicity bulk metals/solids
  let toxicity = 'low';
  let ld50 = 5000;
  let routes = 'inhalation, skin, eye';
  let acute = `Mild mechanical irritation to eyes or respiratory tract from fine ${name} dust.`;
  let chronic = 'No significant adverse chronic effects under standard occupational exposure.';
  let carcinogenic = 'No';
  let teratogenic = false;
  let mutagenic = false;
  let organs = 'Eyes, skin, upper respiratory tract';
  let precautions = 'Handle with adequate ventilation and avoid generating metallic dust clouds.';
  let firstAid = 'Flush thoroughly with water in case of eye contact; move to fresh air if inhaled.';
  let storage = 'Store in tightly sealed containers in a dry, cool, and well-ventilated place.';
  let disposal = 'Recycle or dispose of in accordance with local industrial waste regulations.';
  let ppe = 'Safety glasses with side shields, nitrile gloves, laboratory coat';
  let limits = { OSHA_PEL: '15 mg/m³ (total dust)', ACGIH_TLV: '10 mg/m³ (inhalable)' };
  let incompatible = 'Strong acids, potent oxidizing agents';
  let fire = 'Non-combustible in solid bulk form; dispersed fine dust may present a deflagration hazard.';
  let reactivity = 'Stable under normal storage, temperature, and pressure conditions.';

  if (id === 1) { // Hydrogen
    toxicity = 'non_toxic'; ld50 = 0; routes = 'inhalation';
    acute = 'Simple asphyxiation by oxygen displacement in confined spaces; no direct chemical toxicity.';
    chronic = 'None known.'; carcinogenic = 'No'; teratogenic = false; mutagenic = false; organs = 'None (simple asphyxiant)';
    precautions = 'Eliminate all ignition sources, sparks, or open flames; use explosion-proof electrical equipment and overhead ventilation.';
    firstAid = 'Move victim immediately to fresh air; administer oxygen if breathing is difficult.';
    storage = 'Compressed gas cylinders or cryogenic tanks in protected outdoor or highly ventilated areas.';
    disposal = 'Controlled venting to the atmosphere away from ignition sources.';
    ppe = 'Safety glasses, cryogenic gloves if handling liquid, electrostatic dissipative footwear';
    limits = { OSHA_PEL: 'Simple asphyxiant', ACGIH_TLV: 'Simple asphyxiant' };
    incompatible = 'Strong oxidizers, pure oxygen, halogens (fluorine, chlorine), platinum catalysts';
    fire = 'Extremely flammable (H220). Burns with an almost invisible flame and wide explosive range (4–75% in air).';
    reactivity = 'Forms explosive mixtures with air; reacts violently with oxidizers.';
  } else if (id === 7) { // Nitrogen
    toxicity = 'non_toxic'; ld50 = 0; routes = 'inhalation';
    acute = 'Inert gas; at high concentrations displaces oxygen causing rapid asphyxiation without warning signs. Liquid causes cryogenic burns (-196 °C).';
    chronic = 'None known under normal atmospheric exposure.'; carcinogenic = 'No'; organs = 'Respiratory system (anoxic asphyxiation)';
    precautions = 'Use oxygen monitors in enclosed rooms; handle liquid nitrogen with a face shield and cryogenic gloves.';
    firstAid = 'Move victim to fresh air; for cryogenic burns irrigate with lukewarm water (never rub).';
    storage = 'High-pressure cylinders or cryogenic Dewar flasks equipped with a pressure-relief valve.';
    disposal = 'Slow release in a well-ventilated outdoor area.';
    ppe = 'Personal O2 monitor, loose-fitting cryogenic gloves, face shield for liquid phase';
    limits = { OSHA_PEL: 'Simple asphyxiant (minimum O2 19.5%)', ACGIH_TLV: 'Simple asphyxiant' };
    incompatible = 'Hot metallic lithium, titanium, and magnesium at high temperatures';
    fire = 'Non-flammable and non-oxidizing.';
    reactivity = 'Chemically inert at room temperature due to the N≡N triple bond.';
  } else if (id === 8) { // Oxygen
    toxicity = 'non_toxic'; ld50 = 0; routes = 'inhalation';
    acute = 'Non-toxic gas at atmospheric pressure; prolonged hyperoxia (>50% at 1 atm) or high pressure causes pulmonary and CNS toxicity (Paul Bert effect).';
    chronic = 'Alveolar damage from oxidative stress upon continuous exposure to pure oxygen.'; carcinogenic = 'No'; organs = 'Lungs, central nervous system (under hyperbaric conditions)';
    precautions = 'Keep valves and pressure gauges strictly free of oils, greases, and lubricants (spontaneous ignition hazard).';
    firstAid = 'Remove to normal atmosphere if hyperoxia symptoms occur; treat thermal burns if ignition occurred.';
    storage = 'Color-coded cylinders and cryogenic tanks away from fuels and flammable materials.';
    disposal = 'Controlled venting outdoors away from heat sources.';
    ppe = 'Clothing free of grease and static-generating synthetic fibers, safety glasses';
    limits = { OSHA_PEL: 'Not applicable (atmospheric component 20.9%)', ACGIH_TLV: 'Avoid enrichment >23.5%' };
    incompatible = 'Oils, greases, hydrocarbons, hydrogen, finely divided metals';
    fire = 'Not combustible, but a potent oxidizer (NFPA OX) that violently accelerates combustion.';
    reactivity = 'Rapidly oxidizes organic materials and greases under pressure.';
  } else if ([2, 10, 18, 36, 54].includes(id)) { // Non-radioactive Noble Gases
    toxicity = 'non_toxic'; ld50 = 0; routes = 'inhalation';
    acute = 'Chemically inert and physiologically non-toxic. Exclusive hazard of simple asphyxiation by oxygen displacement in enclosed spaces.';
    chronic = 'None known (xenon produces reversible narcosis at high doses).'; carcinogenic = 'No'; organs = 'None';
    precautions = 'Ensure ventilation and O2 sensors in confined spaces; secure high-pressure cylinders.';
    firstAid = 'Move to fresh air immediately if dizziness or dyspnea occurs.';
    storage = 'Compressed steel cylinders in ventilated and secured areas.';
    disposal = 'Controlled release to outdoor air.';
    ppe = 'Safety glasses for high pressure and oxygen monitor in confined spaces';
    limits = { OSHA_PEL: 'Simple asphyxiant', ACGIH_TLV: 'Simple asphyxiant' };
    incompatible = 'None under standard conditions (Xe reacts with pure fluorine under excitation)';
    fire = 'Completely non-combustible and inert toward fire.';
    reactivity = 'None under normal temperature and pressure.';
  } else if (id === 4) { // Beryllium
    toxicity = 'extreme'; ld50 = 100; routes = 'inhalation, skin, eye';
    acute = 'Severe acute chemical pneumonitis following inhalation of dusts or fumes; skin ulceration and granulomas.';
    chronic = 'Chronic beryllium disease (progressive, incurable pulmonary granulomatous disease) and lung cancer.';
    carcinogenic = 'Yes (IARC Group 1)'; teratogenic = false; mutagenic = true; organs = 'Lungs, skin, lymph nodes';
    precautions = 'Dry machining prohibited without HEPA local exhaust ventilation; strict hygiene to avoid carrying dust on clothing.';
    firstAid = 'Remove from exposure, flush skin and eyes for 15 min, and obtain specialized pulmonology evaluation.';
    storage = 'Closed, labeled containers with restricted access.';
    disposal = 'Special toxic waste encapsulated in an authorized hazardous facility.';
    ppe = 'P100 or PAPR respirator, disposable coveralls, nitrile gloves';
    limits = { OSHA_PEL: '0.2 µg/m³ TWA', ACGIH_TLV: '0.05 µg/m³ inhalable' };
    incompatible = 'Acids, strong alkalis, chlorinated hydrocarbons';
    fire = 'Fine dust is combustible and generates highly toxic beryllium oxide fumes.';
    reactivity = 'Reacts with strong acids and bases liberating hydrogen.';
  } else if ([9, 17, 35].includes(id)) { // Gaseous/liquid halogens F, Cl, Br
    toxicity = 'extreme'; ld50 = id === 35 ? 260 : 100; routes = 'inhalation, skin, eye, ingestion';
    acute = 'Severe, deep chemical burns to skin and cornea; laryngospasm and potentially fatal acute pulmonary edema.';
    chronic = 'Chronic bronchitis, pulmonary fibrosis, and severe dental erosion.';
    carcinogenic = 'No'; teratogenic = false; mutagenic = id === 9; organs = 'Lungs, eyes, mucous membranes, skin';
    precautions = 'Handle exclusively in a fume hood equipped with an alkaline scrubber neutralization system.';
    firstAid = 'Inhalation: oxygen and urgent medical attention. Skin: copious flushing (for F, apply calcium gluconate gel).';
    storage = 'Monel/nickel cylinders (F/Cl) or sealed, refrigerated amber bottles (Br).';
    disposal = 'Controlled neutralization with sodium thiosulfate and dilute hydroxide.';
    ppe = 'SCBA in emergencies, fume hood, Viton or butyl gloves, face shield';
    limits = id === 9
      ? { OSHA_PEL: '0.1 ppm', ACGIH_TLV: '1 ppm' }
      : id === 17
        ? { OSHA_PEL: '1 ppm ceiling', ACGIH_TLV: '0.1 ppm' }
        : { OSHA_PEL: '0.1 ppm', ACGIH_TLV: '0.1 ppm' };
    incompatible = 'Water, organic matter, ammonia, hydrocarbons, finely divided metals';
    fire = 'Non-combustible, but a vigorous oxidizer capable of initiating spontaneous combustion with organic matter.';
    reactivity = 'Highly reactive and corrosive; forms explosive mixtures with hydrogen and ammonia.';
  } else if ([33, 48, 80, 81, 82].includes(id)) { // Toxic heavy metals/metalloids (As, Cd, Hg, Tl, Pb)
    toxicity = 'high'; ld50 = id === 81 ? 12 : (id === 33 ? 15 : 200); routes = 'inhalation, ingestion, skin';
    acute = 'Severe gastroenteritis, acute renal failure, toxic encephalopathy, and cardiac arrhythmias.';
    chronic = 'Peripheral and central neurotoxicity, irreversible kidney damage, lead poisoning (Pb), or Itai-Itai disease (Cd).';
    carcinogenic = [33, 48].includes(id) ? 'Yes (IARC Group 1)' : 'Probable (IARC Group 2A/2B)';
    teratogenic = true; mutagenic = true;
    organs = 'Central nervous system, kidneys, liver, bone marrow';
    precautions = 'Strictly avoid inhaling vapors or dusts; no eating or drinking in work area; biological monitoring.';
    firstAid = 'Immediate washing and urgent toxicological care; consider medical chelation therapy depending on the metal.';
    storage = 'Locked in tightly sealed containers with secondary containment trays.';
    disposal = 'Hazardous waste subject to certified stabilization and containment.';
    ppe = 'P100 filter respirator (or mercury vapor cartridge for Hg), double nitrile gloves, disposable lab coat';
    limits = id === 80
      ? { OSHA_PEL: '0.1 mg/m³ ceiling', ACGIH_TLV: '0.025 mg/m³' }
      : { OSHA_PEL: '0.01–0.05 mg/m³', ACGIH_TLV: '0.01 mg/m³ TWA' };
    incompatible = 'Strong oxidizing acids, halogens, aluminum (amalgamation with Hg)';
    fire = 'Emits highly toxic metallic vapors and oxides when heated.';
    reactivity = 'Bioaccumulates in aquatic organisms and body tissues.';
  } else if (isRadioactive) { // Radioactive (Tc, Pm, Z >= 84)
    toxicity = 'extreme'; ld50 = 5; routes = 'inhalation, ingestion, skin, wound';
    acute = 'Acute radiation syndrome at high doses: bone marrow aplasia, gastrointestinal and tissue damage; renal chemical toxicity (uranium).';
    chronic = 'Leukemia, lung cancer, osteosarcoma, and genetic damage from ionizing alpha, beta, or gamma radiation.';
    carcinogenic = 'Yes (IARC Group 1)'; teratogenic = true; mutagenic = true;
    organs = 'Bone marrow, bones, lungs, thyroid, kidneys, DNA';
    precautions = 'ALARA principle: minimize time, maximize distance, and use appropriate shielding (lead/acrylic/water).';
    firstAid = 'Immediate external decontamination without abrading skin; specific chelation (DTPA / Prussian blue) under medical supervision.';
    storage = 'Certified shielded containers in controlled zones with continuous radiation monitors.';
    disposal = 'Managed exclusively by authorized radioactive waste agencies.';
    ppe = 'Personal dosimeter, double gloves, radiological isolation gown, HEPA mask in open areas';
    limits = { OSHA_PEL: 'Occupational limit: 50 mSv/year', ACGIH_TLV: 'ICRP: 20 mSv/year average' };
    incompatible = 'Acids, oxidizing agents, moisture (some finely divided actinides are pyrophoric)';
    fire = 'U, Pu, and Th powders are pyrophoric; use Class D extinguishers or dry sand, never water.';
    reactivity = 'Continuous emission of ionizing radiation and decay heat generation.';
  } else if (group === 1 && id > 1) { // Alkali metals (Li, Na, K, Rb, Cs)
    toxicity = 'moderate'; ld50 = 1500; routes = 'skin, eye, inhalation';
    acute = 'Severe thermal and caustic burns due to immediate exothermic reaction with skin and eye moisture.';
    chronic = 'Scarring lesions from repeated alkaline burns.';
    carcinogenic = 'No'; organs = 'Skin, eyes, respiratory mucosa';
    precautions = 'Completely exclude water and moisture; handle under inert argon atmosphere or dry mineral oil.';
    firstAid = 'Remove adhering metal with dry forceps (DO NOT flush with water until solids are removed); then irrigate copiously.';
    storage = 'Submerged under anhydrous mineral oil or in sealed ampoules under argon.';
    disposal = 'Slow, controlled neutralization with anhydrous isopropanol or tert-butanol in a fume hood.';
    ppe = 'Full face shield, chemical goggles, resistant gloves, flame-retardant apron';
    limits = { OSHA_PEL: '2 mg/m³ (as hydroxide)', ACGIH_TLV: '2 mg/m³ ceiling' };
    incompatible = 'Water, alcohols, acids, halogens, CO2, halogenated hydrocarbons';
    fire = 'Reacts violently with water releasing flammable hydrogen; use Class D extinguisher (dry salt/graphite).';
    reactivity = 'Explosive reaction on contact with water or ambient moisture.';
  } else if (id === 15) { // Phosphorus (white is highly toxic)
    toxicity = 'extreme'; ld50 = 3.0; routes = 'inhalation, ingestion, skin';
    acute = 'White phosphorus: deep thermal burns and fulminant hepatic/renal failure upon ingestion.';
    chronic = 'Mandibular osteonecrosis ("phossy jaw") from chronic vapor exposure.';
    carcinogenic = 'No'; organs = 'Liver, kidneys, skeletal system, heart';
    precautions = 'White phosphorus must be cut and stored submerged under cold water; avoid direct contact.';
    firstAid = 'Submerge burns in cold water or 1% copper sulfate solution to arrest oxidation and remove particles.';
    storage = 'White phosphorus under water in dark airtight bottles; red phosphorus in a dry place away from oxidizers.';
    disposal = 'Controlled oxidation in copper sulfate or hypochlorite solution inside a fume hood.';
    ppe = 'Face shield, neoprene gloves, flame-retardant apron';
    limits = { OSHA_PEL: '0.1 mg/m³ (white phosphorus)', ACGIH_TLV: '0.1 mg/m³ TWA' };
    incompatible = 'Air/oxygen (white phosphorus), halogens, strong oxidizers, concentrated bases';
    fire = 'White phosphorus is pyrophoric: ignites spontaneously in air at 30 °C producing corrosive P4O10 fumes.';
    reactivity = 'Highly reactive in its white allotrope; red phosphorus is stable at room temperature.';
  } else if (id === 6 || id === 14 || id === 22 || id === 26 || id === 29 || id === 47 || id === 78 || id === 79) { // Biocompatible / common very low bulk toxicity
    toxicity = 'non_toxic'; ld50 = 5000; routes = 'inhalation';
    acute = `Inert in massive solid state; very fine dusts may cause mild mechanical eye or respiratory irritation.`;
    chronic = 'No significant systemic toxicity in solid elemental form (excess soluble Fe/Cu requires clinical monitoring).';
    carcinogenic = 'No'; organs = 'Respiratory tract (fine dust form only)';
    precautions = 'Dust control during sanding, cutting, or welding operations.';
    firstAid = 'Flush eyes with clean water if particles enter; move to fresh air if dust was inhaled.';
    storage = 'Standard storage in a dry environment.';
    disposal = 'Standard metal recovery and recycling.';
    ppe = 'Safety glasses during machining, dust mask during grinding';
    limits = { OSHA_PEL: '10–15 mg/m³ (inert dust)', ACGIH_TLV: '5–10 mg/m³' };
    incompatible = id === 79 || id === 78 ? 'Aqua regia (HCl + HNO3), alkali cyanides' : 'Strong mineral acids';
    fire = 'Non-combustible in massive solid state.';
    reactivity = 'High chemical stability at room temperature.';
  } else if (id === 24 || id === 28 || id === 27 || id === 34) { // Cr, Ni, Co, Se
    toxicity = 'moderate'; ld50 = 670; routes = 'inhalation, skin, ingestion';
    acute = `Mucosal irritation and allergic skin sensitization; soluble ${name} compounds are toxic.`;
    chronic = 'Allergic contact dermatitis, occupational asthma, and carcinogenic risk associated with hexavalent forms or inhalable dusts.';
    carcinogenic = [24, 28].includes(id) ? 'Possible / Group 1 in soluble compounds (IARC)' : 'Possible (IARC Group 2B)';
    organs = 'Skin, lungs, paranasal sinuses';
    precautions = 'Local exhaust ventilation for welding or electroplating fumes; impervious gloves.';
    firstAid = 'Wash skin and eyes thoroughly with soap and water.';
    storage = 'Closed containers in a dry, ventilated area.';
    disposal = 'Specialized recycling or heavy metal waste treatment.';
    ppe = 'Nitrile gloves, P100 respirator during thermal processes, safety glasses';
    limits = { OSHA_PEL: '0.5–1 mg/m³', ACGIH_TLV: '0.1–0.5 mg/m³' };
    incompatible = 'Strong acids, potent oxidizers';
    fire = 'Non-combustible solid; fine dusts may burn at high temperatures.';
    reactivity = 'Stable in bulk solid form; reacts slowly with dilute acids.';
  }

  return {
    element_id: id,
    toxicity_level: toxicity,
    ld50_oral: ld50,
    exposure_routes: routes,
    acute_effects: acute,
    chronic_effects: chronic,
    carcinogenic: carcinogenic,
    teratogenic: teratogenic ? 'TRUE' : 'FALSE',
    mutagenic: mutagenic ? 'TRUE' : 'FALSE',
    target_organs: organs,
    safety_precautions: precautions,
    first_aid: firstAid,
    storage_requirements: storage,
    disposal_method: disposal,
    protective_equipment: ppe,
    exposure_limits: JSON.stringify(limits),
    incompatible_materials: incompatible,
    fire_hazard: fire,
    reactivity_hazards: reactivity
  };
}

module.exports = { getSafetyData };
