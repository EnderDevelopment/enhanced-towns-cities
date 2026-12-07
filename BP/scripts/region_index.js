// Region index: maps chunk cells to settlements (capitals, cities, towns,
// hamlets, military bases, border posts, war zones). All deterministic.
import { WORLD, CITY_NAMES, TOWN_NAMES, WAR_ZONES } from "./world_data.js";

function hash(x, z) {
  let h = 2166136261;
  const s = `${x},${z},${WORLD.seedKey}`;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0);
}

function rand(x, z, n) {
  return hash(x * 31 + n, z * 17 + n) / 4294967295;
}

export class RegionIndex {
  constructor() {
    this.regions = new Map();
    this._buildIndex();
  }

  _buildIndex() {
    for (const nation of WORLD.nations) {
      const [cx, cz] = nation.capitalRegion;
      this.regions.set(`${cx},${cz}`, {
        type: "capital", nation: nation.id, name: nation.capital, tier: 0,
        blocks: 34, style: nation.style
      });
      // Cities in the 7x7 ring around the capital.
      let ci = 0;
      for (let dx = -3; dx <= 3 && ci < nation.cityCount; dx++) {
        for (let dz = -3; dz <= 3 && ci < nation.cityCount; dz++) {
          if (dx === 0 && dz === 0) continue;
          if (rand(cx + dx, cz + dz, 1) > 0.45) {
            const base = CITY_NAMES[ci % CITY_NAMES.length];
            const suffix = ci >= CITY_NAMES.length ? ` (${nation.short})` : "";
            ci++;
            this.regions.set(`${cx + dx},${cz + dz}`, {
              type: "city", nation: nation.id, name: base + suffix, tier: 1,
              blocks: 24, style: nation.style
            });
          }
        }
      }
      // Towns in the 9x9 ring, filling every free cell that rolls in.
      let ti = 0;
      for (let dx = -4; dx <= 4; dx++) {
        for (let dz = -4; dz <= 4; dz++) {
          const key = `${cx + dx},${cz + dz}`;
          if (this.regions.has(key)) continue;
          if (ti >= nation.townCount) break;
          if (rand(cx + dx, cz + dz, 2) > 0.6) {
            const base = TOWN_NAMES[ti % TOWN_NAMES.length];
            const suffix = ti >= TOWN_NAMES.length ? ` II` : "";
            ti++;
            this.regions.set(key, {
              type: "town", nation: nation.id, name: base + suffix, tier: 2,
              blocks: 14, style: nation.style
            });
          }
        }
      }
      // Military bases, spread wider.
      for (let b = 0; b < nation.militaryBases; b++) {
        const bx = cx + Math.floor(rand(cx, cz, 10 + b) * 12) - 6;
        const bz = cz + Math.floor(rand(cx, cz, 20 + b) * 12) - 6;
        const key = `${bx},${bz}`;
        if (!this.regions.has(key)) {
          this.regions.set(key, {
            type: "base", nation: nation.id, name: `Base ${nation.name}-${b + 1}`,
            tier: 1, blocks: 16, style: "military"
          });
        }
      }
      // Border posts on the outer edge of the territory.
      for (let p = 0; p < nation.borderPosts; p++) {
        const px = cx + 7 + p;
        const pz = cz + Math.floor(rand(cx, cz, 30 + p) * 14) - 7;
        const key = `${px},${pz}`;
        if (!this.regions.has(key)) {
          this.regions.set(key, {
            type: "post", nation: nation.id, name: `Puesto ${nation.short}-${p + 1}`,
            tier: 1, blocks: 8, style: "military"
          });
        }
      }
    }
  }

  get(chunkX, chunkZ) {
    const gx = Math.floor(chunkX / WORLD.regionGrid);
    const gz = Math.floor(chunkZ / WORLD.regionGrid);
    return this.regions.get(`${gx},${gz}`) || null;
  }

  warZoneAt(chunkX, chunkZ) {
    const gx = Math.floor(chunkX / WORLD.regionGrid);
    const gz = Math.floor(chunkZ / WORLD.regionGrid);
    for (const wz of WAR_ZONES) {
      const dx = gx - wz.center[0], dz = gz - wz.center[1];
      if (dx * dx + dz * dz <= wz.radius * wz.radius) return wz;
    }
    return null;
  }

  allRegions() {
    return this.regions;
  }
}
