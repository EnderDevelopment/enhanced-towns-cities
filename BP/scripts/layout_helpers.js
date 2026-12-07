// Deterministic layout helpers for settlements: streets, lots, walls, towers.
import { WORLD } from "./world_data.js";

function hash(x, z) {
  let h = 2166136261;
  const s = `${x},${z},${WORLD.seedKey}`;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0);
}

export function rand(x, z, n) {
  return hash(x * 31 + n, z * 17 + n) / 4294967295;
}

// Architectural palettes per nation style. Kept as plain block ids.
export const STYLES = {
  modern: {
    walls: ["minecraft:quartz_block", "minecraft:smooth_stone", "minecraft:white_concrete", "minecraft:light_gray_concrete"],
    accents: ["minecraft:blue_stained_glass", "minecraft:light_blue_stained_glass", "minecraft:sea_lantern"],
    roofs: ["minecraft:smooth_stone_slab", "minecraft:gray_concrete"],
    roads: "minecraft:gray_concrete",
    floors: "minecraft:polished_andesite",
    landmark: "minecraft:iron_block"
  },
  classic: {
    walls: ["minecraft:bricks", "minecraft:stone_bricks", "minecraft:sandstone", "minecraft:polished_diorite"],
    accents: ["minecraft:orange_stained_glass", "minecraft:yellow_stained_glass", "minecraft:lantern"],
    roofs: ["minecraft:bricks_stairs", "minecraft:oak_planks"],
    roads: "minecraft:andesite",
    floors: "minecraft:polished_granite",
    landmark: "minecraft:chiseled_stone_bricks"
  },
  military: {
    walls: ["minecraft:polished_blackstone_bricks", "minecraft:gray_concrete", "minecraft:iron_block", "minecraft:cracked_polished_blackstone_bricks"],
    accents: ["minecraft:redstone_lamp", "minecraft:black_stained_glass", "minecraft:red_stained_glass"],
    roofs: ["minecraft:polished_blackstone_slab", "minecraft:iron_block"],
    roads: "minecraft:gray_concrete_powder",
    floors: "minecraft:smooth_stone",
    landmark: "minecraft:netherite_block"
  },
  ruined: {
    walls: ["minecraft:cobblestone", "minecraft:cracked_stone_bricks", "minecraft:mossy_cobblestone", "minecraft:gravel"],
    accents: ["minecraft:cobweb", "minecraft:brown_stained_glass", "minecraft:soul_lantern"],
    roofs: ["minecraft:cobblestone_slab", "minecraft:cobblestone"],
    roads: "minecraft:coarse_dirt",
    floors: "minecraft:cobblestone",
    landmark: "minecraft:obsidian"
  }
};

export function pick(list, seed) {
  return list[Math.floor(seed * list.length) % list.length];
}

// Pick one lot building: walls + roof + windows + interior light.
// Appends block steps [x, y, z, blockId] into out.
export function planBuilding(out, x0, y0, z0, w, d, style, isWar, seed) {
  const wall = isWar ? pick(STYLES.ruined.walls, seed) : pick(style.walls, seed);
  const accent = pick(style.accents, seed * 3.1);
  const roof = pick(style.roofs, seed * 5.7);
  const floors = isWar ? STYLES.ruined.floors : style.floors;

  // Floor
  for (let x = 0; x < w; x++) {
    for (let z = 0; z < d; z++) {
      out.push([x0 + x, y0, z0 + z, floors]);
    }
  }
  // Walls with windows every other level
  const height = 3 + Math.floor(seed * (isWar ? 3 : 7));
  for (let h = 1; h <= height; h++) {
    const isWindowRow = h % 2 === 0 && h < height;
    for (let x = 0; x < w; x++) {
      out.push([x0 + x, y0 + h, z0, isWindowRow && x % 2 === 1 ? accent : wall]);
      out.push([x0 + x, y0 + h, z0 + d - 1, isWindowRow && x % 2 === 1 ? accent : wall]);
    }
    for (let z = 1; z < d - 1; z++) {
      out.push([x0, y0 + h, z0 + z, isWindowRow && z % 2 === 1 ? accent : wall]);
      out.push([x0 + w - 1, y0 + h, z0 + z, isWindowRow && z % 2 === 1 ? accent : wall]);
    }
  }
  // Roof slab + rooftop light
  for (let x = 0; x < w; x++) {
    for (let z = 0; z < d; z++) {
      out.push([x0 + x, y0 + height + 1, z0 + z, roof]);
    }
  }
  out.push([x0 + Math.floor(w / 2), y0 + height + 2, z0 + Math.floor(d / 2), pick(style.accents, seed * 9.3)]);
  // Door gap (front, south face)
  out.push([x0 + Math.floor(w / 2), y0 + 1, z0, "minecraft:air"]);
  out.push([x0 + Math.floor(w / 2), y0 + 2, z0, "minecraft:air"]);
  // Ruined look: knock a few blocks out
  if (isWar) {
    for (let i = 0; i < 4; i++) {
      const rx = x0 + Math.floor(rand(x0, z0, i + 40) * w);
      const rz = z0 + Math.floor(rand(x0, z0, i + 50) * d);
      const ry = y0 + 1 + Math.floor(rand(x0, z0, i + 60) * height);
      out.push([rx, ry, rz, "minecraft:air"]);
    }
  }
}
