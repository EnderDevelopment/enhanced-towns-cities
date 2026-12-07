// Nation and role catalogue with strict quotas per country.
// Roles follow the spec section 2.3 (A-D).

export const NATION_SYSTEMS = {
  parliamentary_federal: { leader: "Presidente", second: "Primer Ministro", ministerSlots: 5 },
  democracy: { leader: "Presidente", second: "Primer Ministro", ministerSlots: 5 },
  military_dictatorship: { leader: "Líder Supremo", second: null, ministerSlots: 3 },
  federation: { leader: "Presidente Federal", second: "Canciller", ministerSlots: 5 },
  sovereign_state: { leader: "Jefe de Estado", second: null, ministerSlots: 4 },
  factional_territory: { leader: "Señor de Facción", second: null, ministerSlots: 2 },
  empire: { leader: "Emperador", second: "Cónsul Imperial", ministerSlots: 5 }
};

// [roleId, display name, quota per nation, authorityLevel]
// authorityLevel 3 = high command (gets command tools), 2 = officer, 1 = operative, 0 = civilian
export const ROLES = [
  ["leader", "Jefe de Estado / Líder Supremo", 1, 3],
  ["prime_minister", "Primer Ministro / Canciller", 1, 3],
  ["minister_defense", "Ministro de Defensa", 1, 3],
  ["minister_interior", "Ministro de Interior", 1, 3],
  ["minister_economy", "Ministro de Economía", 1, 3],
  ["minister_foreign", "Ministro de Exteriores", 1, 3],
  ["minister_justice", "Ministro de Justicia", 1, 3],
  ["governor", "Gobernador Estatal", 1, 2],
  ["mayor", "Alcalde", 1, 2],
  ["judge", "Juez / Fiscal", 3, 2],
  ["police_local", "Policía Local", 12, 1],
  ["police_national", "Policía Nacional", 10, 1],
  ["police_federal", "Policía Federal", 6, 1],
  ["guard_civil", "Guardia Civil", 8, 1],
  ["guard_assault", "Guardia de Asalto", 6, 1],
  ["general", "General del Ejército", 2, 3],
  ["guard_national_cmd", "Comandante de Guardia Nacional", 2, 3],
  ["officer", "Oficial", 8, 2],
  ["soldier", "Soldado", 20, 1],
  ["border_guard", "Guardia Fronterizo", 8, 1],
  ["intelligence", "Agente de Inteligencia", 4, 2],
  ["medic", "Médico / Paramédico", 8, 1],
  ["engineer", "Ingeniero de Infraestructuras", 6, 1],
  ["logistics", "Transportista / Logística", 8, 1],
  ["journalist", "Periodista / Corresponsal", 4, 0],
  ["civilian", "Ciudadano Civil", 0, 0], // quota 0 = unlimited
  ["merchant", "Comerciante / Empresario", 0, 0],
  ["criminal", "Contrabandista / Insurgente", 0, 0]
];

export const QUOTA_GRACE_TICKS = 20 * 60 * 5; // 5 minutes before NPC reclaims the post

export function roleName(id) {
  const r = ROLES.find(r => r[0] === id);
  return r ? r[1] : id;
}

export function authorityLevel(id) {
  const r = ROLES.find(r => r[0] === id);
  return r ? r[3] : 0;
}

export function hasQuota(id) {
  const r = ROLES.find(r => r[0] === id);
  return r && r[2] > 0;
}

export function quotaOf(id) {
  const r = ROLES.find(r => r[0] === id);
  return r ? r[2] : 0;
}

// Star thresholds per offence (GTA-style pursuit, spec 4.1)
export const WANTED_LEVELS = [
  { stars: 1, offence: "minor_traffic", label: "Advertencia y patrullas locales" },
  { stars: 2, offence: "reckless_driving", label: "Persecución Local + Nacional" },
  { stars: 3, offence: "assault", label: "Bloqueos, Guardia Civil y Federal" },
  { stars: 4, offence: "border_crossing", label: "Guardia de Asalto y cierre fronterizo" },
  { stars: 5, offence: "terrorism", label: "Guardia Nacional y Ejército con blindados" },
  { stars: 6, offence: "national_threat", label: "Alerta nacional total" }
];
