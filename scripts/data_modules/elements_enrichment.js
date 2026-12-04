/**
 * @file scripts/data_modules/elements_enrichment.js
 * Verified physical and structural data (IUPAC / CRC Handbook / Alvarez / Cordero)
 * to complete and refine the 118 elements of TAB_ELEMENTOS.csv.
 */

// Covalent radius (pm) Z=1..118 (Cordero et al. / Pyykkö)
const COVALENT_RADII = [
  null,
  31, 28, 128, 96, 84, 76, 71, 66, 57, 58,
  166, 141, 121, 111, 107, 105, 102, 106, 203, 176,
  170, 160, 153, 139, 139, 132, 126, 124, 132, 122,
  122, 120, 119, 120, 120, 116, 220, 195, 190, 175,
  164, 154, 147, 146, 142, 139, 145, 144, 142, 139,
  139, 138, 139, 140, 244, 215, 207, 204, 203, 201,
  199, 198, 198, 196, 194, 192, 192, 189, 190, 187,
  187, 175, 170, 162, 151, 144, 141, 136, 136, 132,
  145, 146, 148, 140, 150, 150, 260, 221, 215, 206,
  200, 196, 190, 187, 180, 169, 168, 168, 165, 167,
  173, 176, 161, 157, 149, 143, 141, 134, 129, 128,
  121, 122, 136, 143, 162, 175, 165, 157
];

// Van der Waals radius (pm) Z=1..98 (Bondi / Alvarez)
const VDW_RADII = [
  null,
  120, 140, 182, 153, 192, 170, 155, 152, 147, 154,
  227, 173, 184, 210, 180, 180, 175, 188, 275, 231,
  211, 211, 207, 206, 205, 204, 200, 197, 196, 201,
  187, 211, 185, 190, 185, 202, 303, 249, 232, 223,
  218, 217, 216, 213, 210, 210, 211, 218, 193, 217,
  206, 206, 198, 216, 343, 268, 243, 242, 240, 239,
  238, 236, 235, 234, 233, 231, 230, 229, 227, 226,
  224, 223, 222, 218, 216, 216, 213, 213, 214, 223,
  196, 202, 207, 197, 202, 220, 348, 283, 247, 245,
  243, 241, 239, 243, 244, 245, 244, 245
];

// Complementary empirical/calculated atomic radius for Z=87..118 (pm)
const EXTRA_ATOMIC_RADII = {
  87: 348, 88: 283, 89: 195, 90: 180, 91: 180, 92: 175, 93: 175, 94: 175,
  95: 175, 96: 176, 97: 176, 98: 176, 99: 176, 100: 176, 101: 176, 102: 176,
  103: 176, 104: 157, 105: 149, 106: 143, 107: 141, 108: 134, 109: 129, 110: 128,
  111: 121, 112: 122, 113: 136, 114: 143, 115: 162, 116: 175, 117: 165, 118: 157
};

// Standard crystal structure in English (Z=1..103)
const CRYSTAL_STRUCTURES = {
  1: 'Hexagonal close-packed (HCP)', 2: 'Hexagonal close-packed (HCP)', 3: 'Body-centered cubic (BCC)',
  4: 'Hexagonal close-packed (HCP)', 5: 'Rhombohedral', 6: 'Hexagonal (Graphite) / Cubic (Diamond)',
  7: 'Hexagonal close-packed (HCP)', 8: 'Cubic (α-monoclinic phase)', 9: 'Cubic / Monoclinic',
  10: 'Face-centered cubic (FCC)', 11: 'Body-centered cubic (BCC)', 12: 'Hexagonal close-packed (HCP)',
  13: 'Face-centered cubic (FCC)', 14: 'Diamond cubic', 15: 'Black phosphorus orthorhombic / Cubic',
  16: 'Orthorhombic', 17: 'Orthorhombic', 18: 'Face-centered cubic (FCC)',
  19: 'Body-centered cubic (BCC)', 20: 'Face-centered cubic (FCC)', 21: 'Hexagonal close-packed (HCP)',
  22: 'Hexagonal close-packed (HCP)', 23: 'Body-centered cubic (BCC)', 24: 'Body-centered cubic (BCC)',
  25: 'Body-centered cubic (BCC)', 26: 'Body-centered cubic (BCC)', 27: 'Hexagonal close-packed (HCP)',
  28: 'Face-centered cubic (FCC)', 29: 'Face-centered cubic (FCC)', 30: 'Hexagonal close-packed (HCP)',
  31: 'Orthorhombic', 32: 'Diamond cubic', 33: 'Rhombohedral', 34: 'Hexagonal',
  35: 'Orthorhombic', 36: 'Face-centered cubic (FCC)', 37: 'Body-centered cubic (BCC)',
  38: 'Face-centered cubic (FCC)', 39: 'Hexagonal close-packed (HCP)', 40: 'Hexagonal close-packed (HCP)',
  41: 'Body-centered cubic (BCC)', 42: 'Body-centered cubic (BCC)', 43: 'Hexagonal close-packed (HCP)',
  44: 'Hexagonal close-packed (HCP)', 45: 'Face-centered cubic (FCC)', 46: 'Face-centered cubic (FCC)',
  47: 'Face-centered cubic (FCC)', 48: 'Hexagonal close-packed (HCP)', 49: 'Tetragonal',
  50: 'Tetragonal (white tin)', 51: 'Rhombohedral', 52: 'Hexagonal', 53: 'Orthorhombic',
  54: 'Face-centered cubic (FCC)', 55: 'Body-centered cubic (BCC)', 56: 'Body-centered cubic (BCC)',
  57: 'Double hexagonal close-packed (DHCP)', 58: 'Face-centered cubic (FCC)', 59: 'Double hexagonal close-packed (DHCP)',
  60: 'Double hexagonal close-packed (DHCP)', 61: 'Double hexagonal close-packed (DHCP)', 62: 'Rhombohedral',
  63: 'Body-centered cubic (BCC)', 64: 'Hexagonal close-packed (HCP)', 65: 'Hexagonal close-packed (HCP)',
  66: 'Hexagonal close-packed (HCP)', 67: 'Hexagonal close-packed (HCP)', 68: 'Hexagonal close-packed (HCP)',
  69: 'Hexagonal close-packed (HCP)', 70: 'Face-centered cubic (FCC)', 71: 'Hexagonal close-packed (HCP)',
  72: 'Hexagonal close-packed (HCP)', 73: 'Body-centered cubic (BCC)', 74: 'Body-centered cubic (BCC)',
  75: 'Hexagonal close-packed (HCP)', 76: 'Hexagonal close-packed (HCP)', 77: 'Face-centered cubic (FCC)',
  78: 'Face-centered cubic (FCC)', 79: 'Face-centered cubic (FCC)', 80: 'Rhombohedral',
  81: 'Hexagonal close-packed (HCP)', 82: 'Face-centered cubic (FCC)', 83: 'Rhombohedral',
  84: 'Simple cubic', 85: 'Face-centered cubic (predicted)', 86: 'Face-centered cubic (FCC)',
  87: 'Body-centered cubic (BCC)', 88: 'Body-centered cubic (BCC)', 89: 'Face-centered cubic (FCC)',
  90: 'Face-centered cubic (FCC)', 91: 'Body-centered tetragonal', 92: 'Orthorhombic',
  93: 'Orthorhombic', 94: 'Monoclinic', 95: 'Double hexagonal close-packed (DHCP)',
  96: 'Double hexagonal close-packed (DHCP)', 97: 'Double hexagonal close-packed (DHCP)', 98: 'Double hexagonal close-packed (DHCP)',
  99: 'Face-centered cubic (FCC)', 100: 'Face-centered cubic (FCC, predicted)',
  101: 'Face-centered cubic (FCC, predicted)', 102: 'Face-centered cubic (FCC, predicted)',
  103: 'Hexagonal close-packed (HCP, predicted)'
};

// Thermal conductivity (W/m·K at ~300 K)
const THERMAL_CONDUCTIVITY = {
  1: 0.1805, 2: 0.1513, 3: 84.8, 4: 200, 5: 27.4, 6: 140, 7: 0.0258, 8: 0.0266, 9: 0.0277, 10: 0.0491,
  11: 142, 12: 156, 13: 237, 14: 149, 15: 0.236, 16: 0.205, 17: 0.0089, 18: 0.0177, 19: 102.5, 20: 201,
  21: 15.8, 22: 21.9, 23: 30.7, 24: 93.9, 25: 7.81, 26: 80.4, 27: 100, 28: 90.9, 29: 401, 30: 116,
  31: 40.6, 32: 60.2, 33: 50.2, 34: 0.519, 35: 0.122, 36: 0.0094, 37: 58.2, 38: 35.4, 39: 17.2, 40: 22.6,
  41: 53.7, 42: 138, 43: 50.6, 44: 117, 45: 150, 46: 71.8, 47: 429, 48: 96.6, 49: 81.8, 50: 66.8,
  51: 24.4, 52: 3.0, 53: 0.449, 54: 0.0057, 55: 35.9, 56: 18.4, 57: 13.4, 58: 11.3, 59: 12.5, 60: 16.5,
  61: 17.9, 62: 13.3, 63: 13.9, 64: 10.6, 65: 11.1, 66: 10.7, 67: 16.2, 68: 14.5, 69: 16.9, 70: 34.2,
  71: 16.4, 72: 23.0, 73: 57.5, 74: 173, 75: 47.9, 76: 87.6, 77: 147, 78: 71.6, 79: 318, 80: 8.3,
  81: 46.1, 82: 35.3, 83: 7.97, 84: 20, 85: 1.7, 86: 0.0036, 88: 18.6, 89: 12, 90: 54,
  91: 47, 92: 27.5, 93: 6.3, 94: 6.74, 95: 10
};

// Electrical conductivity (MS/m at ~293 K)
const ELECTRICAL_CONDUCTIVITY = {
  3: 10.8, 4: 25.0, 6: 0.1, 11: 21.0, 12: 23.0, 13: 37.7, 14: 0.001, 19: 14.3, 20: 29.8,
  21: 1.8, 22: 2.38, 23: 5.0, 24: 7.9, 25: 0.69, 26: 10.0, 27: 17.2, 28: 14.3, 29: 59.6, 30: 16.9,
  31: 7.1, 32: 0.002, 33: 3.3, 37: 8.0, 38: 7.6, 39: 1.7, 40: 2.4, 41: 6.7, 42: 18.7, 43: 5.0,
  44: 14.0, 45: 21.1, 46: 9.5, 47: 63.0, 48: 13.8, 49: 11.6, 50: 8.7, 51: 2.5, 52: 0.01,
  55: 4.9, 56: 3.0, 57: 1.6, 58: 1.4, 59: 1.4, 60: 1.6, 61: 1.3, 62: 1.1, 63: 1.1, 64: 0.76,
  65: 0.87, 66: 1.1, 67: 1.2, 68: 1.2, 69: 1.5, 70: 3.5, 71: 1.7, 72: 3.3, 73: 7.6, 74: 18.9,
  75: 5.6, 76: 12.0, 77: 21.0, 78: 9.4, 79: 45.2, 80: 1.04, 81: 6.7, 82: 4.8, 83: 0.77, 84: 2.3,
  88: 1.0, 90: 6.7, 91: 5.6, 92: 3.6, 93: 0.83, 94: 0.69, 95: 1.4
};

// Scientific IUPAC and physical classification overrides
const CATEGORY_OVERRIDES = {
  71: 'lanthanide', // Lutetium (Group 3 / Row 9, end of lanthanide series)
  85: 'halogen',    // Astatine (Group 17, Ts homolog)
  103: 'actinide'   // Lawrencium (Group 3 / Row 10, end of actinide series)
};

const STATE_OVERRIDES = {
  112: 'liquid', // Copernicium (predicted BP ~357 K > 298 K; MP ~283 K < 298 K)
  118: 'solid'   // Oganesson (predicted MP ~325 K > 298 K)
};

function enrichElement(el, discoveryYear) {
  const id = Number(el.element_id);
  const enriched = { ...el };

  enriched.element_id = id;
  if (discoveryYear !== undefined && discoveryYear !== null && !Number.isNaN(Number(discoveryYear))) {
    enriched.discovery_year = Number(discoveryYear);
  }

  if (CATEGORY_OVERRIDES[id]) {
    enriched.category = CATEGORY_OVERRIDES[id];
  }
  if (STATE_OVERRIDES[id]) {
    enriched.state_at_stp = STATE_OVERRIDES[id];
  }

  if (!enriched.atomic_radius && EXTRA_ATOMIC_RADII[id]) {
    enriched.atomic_radius = EXTRA_ATOMIC_RADII[id];
  }
  if (COVALENT_RADII[id] !== undefined && COVALENT_RADII[id] !== null) {
    enriched.covalent_radius = COVALENT_RADII[id];
  }
  if (VDW_RADII[id] !== undefined && VDW_RADII[id] !== null) {
    enriched.van_der_waals_radius = VDW_RADII[id];
  }
  if (CRYSTAL_STRUCTURES[id]) {
    enriched.crystal_structure = CRYSTAL_STRUCTURES[id];
  }
  if (THERMAL_CONDUCTIVITY[id] !== undefined) {
    enriched.thermal_conductivity = THERMAL_CONDUCTIVITY[id];
  }
  if (ELECTRICAL_CONDUCTIVITY[id] !== undefined) {
    enriched.electrical_conductivity = ELECTRICAL_CONDUCTIVITY[id];
  }

  return enriched;
}

module.exports = {
  enrichElement,
  COVALENT_RADII,
  VDW_RADII,
  CRYSTAL_STRUCTURES,
  THERMAL_CONDUCTIVITY,
  ELECTRICAL_CONDUCTIVITY
};
