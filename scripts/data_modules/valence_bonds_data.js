/**
 * @file scripts/data_modules/valence_bonds_data.js
 * Scientifically accurate valence, bonding, hybridization, and molecular geometry data for all 118 elements.
 */

function getValenceBondsData(element) {
  const id = Number(element.element_id);
  const group = parseInt(element.group_number || element.group, 10) || 1;
  const cat = (element.category || '').toLowerCase();

  let maxBonds = 4;
  let typicalBonds = 2;
  let doubleBond = false;
  let tripleBond = false;
  let aromatic = false;
  let lonePairs = 0;
  let hybridization = 'sp3';
  let bondAngles = '109.5';
  let geometry = 'Tetrahedral';
  let enCategory = 'medium';
  let metalChar = 0.5;
  let gainElectrons = false;
  let loseElectrons = true;
  let coordGeom = 'Octahedral';

  if (id === 1) { // Hydrogen
    maxBonds = 1; typicalBonds = 1; doubleBond = false; tripleBond = false; aromatic = false;
    lonePairs = 0; hybridization = '1s'; bondAngles = '180'; geometry = 'Linear (terminal)';
    enCategory = 'medium'; metalChar = 0.1; gainElectrons = true; loseElectrons = true; coordGeom = 'Terminal / Bridging (2)';
  } else if (id === 2) { // Helium (1s2 -> 1 lone pair)
    maxBonds = 0; typicalBonds = 0; doubleBond = false; tripleBond = false; aromatic = false;
    lonePairs = 1; hybridization = '1s² (full shell)'; bondAngles = 'N/A'; geometry = 'Inert monatomic';
    enCategory = 'none'; metalChar = 0; gainElectrons = false; loseElectrons = false; coordGeom = 'None';
  } else if (group === 18) { // Ne, Ar, Kr, Xe, Rn, Og
    const heavyNoble = [36, 54, 86].includes(id);
    maxBonds = id === 54 ? 8 : (id === 36 || id === 86 ? 4 : 0);
    typicalBonds = 0;
    doubleBond = id === 54;
    tripleBond = false;
    aromatic = false;
    lonePairs = 4;
    hybridization = id === 54 ? 'sp3d / sp3d2 (in fluorides)' : 's²p⁶ (full octet)';
    bondAngles = id === 54 ? '90, 180' : 'N/A';
    geometry = heavyNoble ? 'Monatomic / Square planar (XeF4)' : 'Inert monatomic';
    enCategory = id === 54 ? 'medium' : 'none';
    metalChar = id === 118 ? 0.35 : 0;
    gainElectrons = false;
    loseElectrons = id >= 54;
    coordGeom = id === 54 ? 'Octahedral / Square planar' : 'None';
  } else if (group === 1) { // Alkali metals
    maxBonds = 1; typicalBonds = 1; doubleBond = false; tripleBond = false; aromatic = false;
    lonePairs = 0; hybridization = 'ns¹ (ionic character)'; bondAngles = '90, 180 (crystal lattice)'; geometry = 'Cubic ionic lattice';
    enCategory = 'very_low'; metalChar = 1.0; gainElectrons = false; loseElectrons = true; coordGeom = 'Octahedral / Cubic (6–8)';
  } else if (group === 2) { // Alkaline earth metals
    maxBonds = id === 4 ? 4 : 2; typicalBonds = 2; doubleBond = false; tripleBond = false; aromatic = false;
    lonePairs = 0; hybridization = id === 4 ? 'sp, sp3' : 'ns² (ionic)'; bondAngles = id === 4 ? '180, 109.5' : '90, 180';
    geometry = id === 4 ? 'Linear / Tetrahedral' : 'Ionic lattice / Linear';
    enCategory = 'low'; metalChar = 0.92; gainElectrons = false; loseElectrons = true; coordGeom = id === 4 ? 'Tetrahedral (4)' : 'Octahedral (6–8)';
  } else if (id === 5) { // Boron
    maxBonds = 4; typicalBonds = 3; doubleBond = false; tripleBond = false; aromatic = true;
    lonePairs = 0; hybridization = 'sp2, sp3'; bondAngles = '120, 109.5'; geometry = 'Trigonal planar / Tetrahedral';
    enCategory = 'medium'; metalChar = 0.3; gainElectrons = false; loseElectrons = false; coordGeom = 'Trigonal planar / Icosahedral';
  } else if (id === 6) { // Carbon
    maxBonds = 4; typicalBonds = 4; doubleBond = true; tripleBond = true; aromatic = true;
    lonePairs = 0; hybridization = 'sp, sp2, sp3'; bondAngles = '109.5, 120, 180'; geometry = 'Tetrahedral, Trigonal planar, Linear';
    enCategory = 'medium'; metalChar = 0.0; gainElectrons = true; loseElectrons = true; coordGeom = 'Tetrahedral (4)';
  } else if (id === 14) { // Silicon
    maxBonds = 6; typicalBonds = 4; doubleBond = false; tripleBond = false; aromatic = false;
    lonePairs = 0; hybridization = 'sp3, sp3d2'; bondAngles = '109.5'; geometry = 'Tetrahedral';
    enCategory = 'medium'; metalChar = 0.35; gainElectrons = false; loseElectrons = true; coordGeom = 'Tetrahedral / Octahedral';
  } else if (id === 7) { // Nitrogen
    maxBonds = 4; typicalBonds = 3; doubleBond = true; tripleBond = true; aromatic = true;
    lonePairs = 1; hybridization = 'sp, sp2, sp3'; bondAngles = '107, 120, 180'; geometry = 'Trigonal pyramidal / Trigonal planar';
    enCategory = 'high'; metalChar = 0.0; gainElectrons = true; loseElectrons = false; coordGeom = 'Pyramidal / Tetrahedral (NH4+)';
  } else if (id === 15) { // Phosphorus
    maxBonds = 5; typicalBonds = 3; doubleBond = true; tripleBond = false; aromatic = true;
    lonePairs = 1; hybridization = 'sp3, sp3d'; bondAngles = '93.5, 109.5, 120'; geometry = 'Trigonal pyramidal / Trigonal bipyramidal';
    enCategory = 'medium'; metalChar = 0.05; gainElectrons = true; loseElectrons = false; coordGeom = 'Tetrahedral / Trigonal bipyramidal';
  } else if (id === 8) { // Oxygen
    maxBonds = 3; typicalBonds = 2; doubleBond = true; tripleBond = false; aromatic = true;
    lonePairs = 2; hybridization = 'sp2, sp3'; bondAngles = '104.5, 120'; geometry = 'Bent';
    enCategory = 'very_high'; metalChar = 0.0; gainElectrons = true; loseElectrons = false; coordGeom = 'Bent / μ2-bridging';
  } else if (id === 16 || id === 34) { // Sulfur, Selenium
    maxBonds = 6; typicalBonds = 2; doubleBond = true; tripleBond = false; aromatic = id === 16;
    lonePairs = 2; hybridization = 'sp3, sp3d, sp3d2'; bondAngles = '92, 109.5, 90'; geometry = 'Bent / Tetrahedral / Octahedral';
    enCategory = 'high'; metalChar = id === 34 ? 0.15 : 0.0; gainElectrons = true; loseElectrons = false; coordGeom = 'Octahedral (SF6) / Tetrahedral';
  } else if (id === 9) { // Fluorine
    maxBonds = 1; typicalBonds = 1; doubleBond = false; tripleBond = false; aromatic = false;
    lonePairs = 3; hybridization = 'sp3'; bondAngles = 'N/A (monovalent)'; geometry = 'Linear terminal';
    enCategory = 'very_high'; metalChar = 0.0; gainElectrons = true; loseElectrons = false; coordGeom = 'Terminal (1)';
  } else if (group === 17) { // Cl, Br, I, At, Ts
    maxBonds = id <= 53 ? 7 : 5; typicalBonds = 1; doubleBond = id <= 53; tripleBond = false; aromatic = false;
    lonePairs = 3; hybridization = 'sp3, sp3d, sp3d2'; bondAngles = '90, 109.5, 180'; geometry = 'Terminal / T-shaped / Square pyramidal';
    enCategory = 'high'; metalChar = id >= 85 ? 0.45 : 0.0; gainElectrons = true; loseElectrons = false; coordGeom = 'Octahedral / Linear in interhalogens';
  } else if (cat === 'lanthanide' || cat === 'actinide') { // f-block
    maxBonds = 9; typicalBonds = 3; doubleBond = id === 92; tripleBond = false; aromatic = false;
    lonePairs = 0; hybridization = 'f-d-s coordinate'; bondAngles = '70–135 (high coordination)'; geometry = 'Square antiprismatic / Tricapped trigonal prismatic';
    enCategory = 'low'; metalChar = 0.9; gainElectrons = false; loseElectrons = true; coordGeom = 'Coordination 8–9';
  } else if (group >= 3 && group <= 12) { // Transition metals
    maxBonds = (group >= 6 && group <= 8) ? 8 : 6;
    typicalBonds = (group === 11 || group === 12) ? 2 : 4;
    doubleBond = group >= 5 && group <= 8; tripleBond = group === 6 || group === 7; aromatic = false;
    lonePairs = 0; hybridization = 'd2sp3, sp3d2, dsp2'; bondAngles = '90, 109.5, 180';
    geometry = (group === 10 || group === 11) ? 'Square planar / Linear / Tetrahedral' : 'Octahedral / Tetrahedral';
    enCategory = 'low'; metalChar = 0.88; gainElectrons = false; loseElectrons = true;
    coordGeom = (group === 10 || group === 11) ? 'Square planar (4) / Octahedral (6)' : 'Octahedral (6)';
  } else if (group === 13) { // Al, Ga, In, Tl, Nh
    maxBonds = 6; typicalBonds = 3; doubleBond = false; tripleBond = false; aromatic = false;
    lonePairs = id >= 81 ? 1 : 0; hybridization = 'sp2, sp3'; bondAngles = '120, 109.5'; geometry = 'Trigonal planar / Tetrahedral';
    enCategory = 'low'; metalChar = 0.82; gainElectrons = false; loseElectrons = true; coordGeom = 'Octahedral / Tetrahedral';
  } else { // Ge, Sn, Pb, As, Sb, Bi, Te, Po, Fl, Mc, Lv
    maxBonds = 6; typicalBonds = group === 14 ? 4 : 3; doubleBond = false; tripleBond = false; aromatic = false;
    lonePairs = group === 15 ? 1 : (group === 16 ? 2 : 0);
    hybridization = 'sp3, sp3d2'; bondAngles = '90–109.5'; geometry = 'Pyramidal / Octahedral';
    enCategory = 'medium'; metalChar = cat === 'metalloid' ? 0.5 : 0.78; gainElectrons = false; loseElectrons = true; coordGeom = 'Octahedral / Tetrahedral';
  }

  return {
    element_id: id,
    max_bonds: maxBonds,
    typical_bonds: typicalBonds,
    can_form_double_bond: doubleBond ? 'TRUE' : 'FALSE',
    can_form_triple_bond: tripleBond ? 'TRUE' : 'FALSE',
    can_be_aromatic: aromatic ? 'TRUE' : 'FALSE',
    lone_pairs: lonePairs,
    hybridization_states: hybridization,
    bond_angles: bondAngles,
    molecular_geometry: geometry,
    electronegativity_category: enCategory,
    metal_character: metalChar,
    tends_to_gain_electrons: gainElectrons ? 'TRUE' : 'FALSE',
    tends_to_lose_electrons: loseElectrons ? 'TRUE' : 'FALSE',
    common_coordination_geometry: coordGeom
  };
}

module.exports = { getValenceBondsData };
