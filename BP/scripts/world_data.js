// Valonia world geography: coordinates are chunk-region keys (x, z) snapped to a
// 16-chunk grid. The map is data only; the generator does the heavy lifting.
// Regions are kept sparse and spread out so a PS4 never loads many at once.

export const WORLD = {
  seedKey: "VALONIA_EMARGV",
  regionGrid: 16, // chunk groups per geopolitical cell
  borderWallThickness: 3,
  roadSpacingChunks: 4,
  nations: [
    {
      id: "valonia",
      name: "Valonia",
      regime: "parliamentary_federal",
      color: "#3fa9f5",
      population: 60000000,
      states: 10,
      capital: "FalcoNova City",
      // FalcoNova City sits at the centre of its region (chunk 0,0 area)
      capitalRegion: [0, 0],
      cityCount: 12,
      townCount: 24,
      militaryBases: 4,
      borderPosts: 8
    },
    {
      id: "irisia_north",
      name: "Irisia del Norte",
      regime: "democracy",
      color: "#57c96b",
      population: 18000000,
      states: 4,
      capital: "Nordis",
      capitalRegion: [-40, -20],
      cityCount: 5,
      townCount: 10,
      militaryBases: 2,
      borderPosts: 4
    },
    {
      id: "irisia_central",
      name: "Irisia Central",
      regime: "military_dictatorship",
      color: "#d64b4b",
      population: 21000000,
      states: 4,
      capital: "Centralex",
      capitalRegion: [-30, 10],
      cityCount: 5,
      townCount: 9,
      militaryBases: 3,
      borderPosts: 5
    },
    {
      id: "affd",
      name: "Federación AFFD",
      regime: "federation",
      color: "#c8a24a",
      population: 32000000,
      states: 6,
      capital: "Affd Prime",
      capitalRegion: [35, -35],
      cityCount: 7,
      townCount: 14,
      militaryBases: 3,
      borderPosts: 5
    },
    {
      id: "zapinasem",
      name: "Zapinasem",
      regime: "sovereign_state",
      color: "#8f6bd1",
      population: 12000000,
      states: 3,
      capital: "Zapinar",
      capitalRegion: [40, 25],
      cityCount: 4,
      townCount: 9,
      militaryBases: 2,
      borderPosts: 4
    },
    {
      id: "afgesastan",
      name: "Afgesastan",
      regime: "factional_territory",
      color: "#b0763d",
      population: 9000000,
      states: 3,
      capital: "Afges",
      capitalRegion: [-50, 35],
      cityCount: 3,
      townCount: 8,
      militaryBases: 2,
      borderPosts: 3
    },
    {
      id: "imperium_astrata",
      name: "Imperium ASTRATA",
      regime: "empire",
      color: "#d8b13f",
      population: 48000000,
      states: 8,
      capital: "Astrata Magna",
      capitalRegion: [55, 5],
      cityCount: 9,
      townCount: 16,
      militaryBases: 6,
      borderPosts: 7
    }
  ]
};

// Deterministic naming: every generated settlement gets a readable name.
export const CITY_NAMES = [
  "FalcoNova City", "Vandrel", "Novaterra", "Castelmar", "Rionegro", "Altavista",
  "Puerto Cedro", "Montebruma", "Valderas", "Solhem", "Corvella", "Terranuba"
];

export const TOWN_NAMES = [
  "Villanueva", "Puebla Seca", "Rocabruna", "Fuentevieja", "Sotillo", "Almedina",
  "Casillas", "El Portazgo", "Miraval", "Loma Alta", "Valdecruz", "Riolindo",
  "Pradera Norte", "Hoyo Manzano", "Torreblanca", "Saelices", "Navalonguilla",
  "Quintanar", "Bodegas Reales", "Camporredondo", "Vadillo", "Peñahorcada",
  "Oteruelo", "Zarzalejo", "Berrocal", "Fuentefría", "Los Arribes", "Torrejón"
];

export const STATE_NAMES = [
  "Alvarada", "Brumencia", "Corvaria", "Dentoria", "Eslavonia Alta",
  "Fargania", "Griselia", "Hondavia", "Illescas", "Jorquera"
];

export const WAR_ZONES = [
  { nationA: "irisia_north", nationB: "irisia_central", center: [-35, -5], radius: 14 },
  { nationA: "afgesastan", nationB: "imperium_astrata", center: [-52, 20], radius: 10 }
];
