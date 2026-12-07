// City generator entry: watches player movement and streams settlement builds.
import { RegionIndex } from "./region_index.js";
import { StreamingBuilder } from "./streaming_builder.js";
import { planSettlement } from "./settlement_planner.js";

const ACTIVE_RADIUS = 6; // chunk radius considered live around each player

export class CityGenerator {
  constructor(dimension) {
    this.dimension = dimension;
    this.index = new RegionIndex();
    this.builder = new StreamingBuilder(dimension);
    this.lastChunk = new Map(); // playerId -> "cx,cz"
  }

  // Called on every player move event.
  onPlayerMove(player) {
    const cx = Math.floor(player.location.x / 16);
    const cz = Math.floor(player.location.z / 16);
    const key = `${cx},${cz}`;
    if (this.lastChunk.get(player.id) === key) return;
    this.lastChunk.set(player.id, key);

    for (let dx = -ACTIVE_RADIUS; dx <= ACTIVE_RADIUS; dx++) {
      for (let dz = -ACTIVE_RADIUS; dz <= ACTIVE_RADIUS; dz++) {
        const ax = cx + dx, az = cz + dz;
        const bkey = `${ax},${az}`;
        const region = this.index.get(ax, az);
        if (region && !this.builder.built.has(bkey)) {
          const job = { cx: ax, cz: az, region };
          this.builder.enqueue(bkey, null, planSettlement(job, this.index));
        }
      }
    }
    this.builder.forgetFar(cx, cz, ACTIVE_RADIUS);
  }

  // One slice of work per tick.
  tick() {
    this.builder.tick();
  }
}
