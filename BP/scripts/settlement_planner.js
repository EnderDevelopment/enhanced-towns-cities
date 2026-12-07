// Settlement planner: turns one region descriptor into a full block plan
// (streets, lots, landmark, walls, watchtowers, border post barriers).
import { WORLD } from "./world_data.js";
import { rand, pick, planBuilding, STYLES } from "./layout_helpers.js";

export function planSettlement(job, index) {
  const { cx, cz, region } = job;
  const steps = [];
  const baseX = cx * WORLD.regionGrid * 16;
  const baseZ = cz * WORLD.regionGrid * 16;
  const y0 = 70;
  const size = region.blocks;
  const isWar = index.warZoneAt(cx, cz) !== null;
  const style = STYLES[region.style] || STYLES.classic;
  const wallMat = isWar ? "minecraft:cracked_stone_bricks" : "minecraft:stone_bricks";

  // Street grid: roads every 6 blocks in both axes.
  for (let i = 0; i < size; i += 6) {
    for (let j = 0; j < size; j++) {
      steps.push([baseX + j, y0, baseZ + i, style.roads]);
      steps.push([baseX + i, y0, baseZ + j, style.roads]);
    }
  }
  // Sidewalk ring around the settlement.
  for (let i = 0; i <= size; i++) {
    steps.push([baseX + i, y0, baseZ - 1, "minecraft:smooth_stone_slab"]);
    steps.push([baseX + i, y0, baseZ + size, "minecraft:smooth_stone_slab"]);
    steps.push([baseX - 1, y0, baseZ + i, "minecraft:smooth_stone_slab"]);
    steps.push([baseX + size, y0, baseZ + i, "minecraft:smooth_stone_slab"]);
  }
  // Street lamps at intersections.
  for (let i = 0; i < size; i += 12) {
    for (let j = 0; j < size; j += 12) {
      steps.push([baseX + i + 1, y0 + 1, baseZ + j + 1, "minecraft:iron_block"]);
      steps.push([baseX + i + 1, y0 + 2, baseZ + j + 1, pick(style.accents, rand(i, j, 7))]);
    }
  }
  // Buildings on each lot between streets.
  for (let bx = 2; bx < size - 4; bx += 6) {
    for (let bz = 2; bz < size - 4; bz += 6) {
      const seed = rand(baseX + bx, baseZ + bz, 3);
      planBuilding(steps, baseX + bx, y0, baseZ + bz, 4, 4, style, isWar, seed);
    }
  }
  // Landmark / central plaza for capitals and cities.
  if (region.tier <= 1) {
    const mid = Math.floor(size / 2);
    for (let dx = -3; dx <= 3; dx++) {
      for (let dz = -3; dz <= 3; dz++) {
        steps.push([baseX + mid + dx, y0, baseZ + mid + dz, style.floors]);
      }
    }
    // Monument: pillar with glowing top.
    steps.push([baseX + mid, y0 + 1, baseZ + mid, style.landmark]);
    steps.push([baseX + mid, y0 + 2, baseZ + mid, style.landmark]);
    steps.push([baseX + mid, y0 + 3, baseZ + mid, style.landmark]);
    steps.push([baseX + mid, y0 + 4, baseZ + mid, pick(style.accents, rand(mid, mid, 9))]);
  }
  // Perimeter wall for capitals, military bases and border posts.
  if (region.tier === 0 || region.type === "base" || region.type === "post") {
    const wallH = region.type === "post" ? 3 : 5;
    for (let i = 0; i <= size; i++) {
      for (let h = 1; h <= wallH; h++) {
        steps.push([baseX + i, y0 + h, baseZ, wallMat]);
        steps.push([baseX + i, y0 + h, baseZ + size, wallMat]);
        steps.push([baseX, y0 + h, baseZ + i, wallMat]);
        steps.push([baseX + size, y0 + h, baseZ + i, wallMat]);
      }
      // Battlements every other block.
      if (i % 2 === 0) {
        steps.push([baseX + i, y0 + wallH + 1, baseZ, wallMat]);
        steps.push([baseX + i, y0 + wallH + 1, baseZ + size, wallMat]);
        steps.push([baseX, y0 + wallH + 1, baseZ + i, wallMat]);
        steps.push([baseX + size, y0 + wallH + 1, baseZ + i, wallMat]);
      }
    }
    // Watchtowers at the four corners.
    for (const [tx, tz] of [[0, 0], [size, 0], [0, size], [size, size]]) {
      for (let h = 1; h <= wallH + 3; h++) {
        steps.push([baseX + tx, y0 + h, baseZ + tz, wallMat]);
      }
      steps.push([baseX + tx, y0 + wallH + 4, baseZ + tz, pick(style.accents, rand(tx, tz, 11))]);
    }
    // Main gate on the south wall (leave an opening).
    const gate = Math.floor(size / 2);
    for (let h = 1; h <= wallH; h++) {
      steps.push([baseX + gate, y0 + h, baseZ + size, "minecraft:air"]);
      steps.push([baseX + gate + 1, y0 + h, baseZ + size, "minecraft:air"]);
    }
  }
  return steps;
}
