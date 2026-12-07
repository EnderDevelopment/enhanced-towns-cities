// Streaming structure builder: splits any build plan into small slices per tick
// so a PS4 never stalls. Only regions near an active player get built.
const BUILD_BUDGET_PER_TICK = 10;

export class StreamingBuilder {
  constructor(dimension) {
    this.dimension = dimension;
    this.queue = [];      // pending build jobs {key, origin, plan}
    this.plan = [];       // current plan being drained
    this.built = new Set();
  }

  enqueue(key, origin, plan) {
    if (this.built.has(key)) return;
    this.queue.push({ key, origin, plan });
  }

  near(ax, az, radiusChunks) {
    return (x, z) => Math.max(Math.abs(x - ax), Math.abs(z - az)) <= radiusChunks;
  }

  forgetFar(ax, az, keepRadiusChunks) {
    for (const key of this.built) {
      const [kx, kz] = key.split(",").map(Number);
      if (Math.max(Math.abs(kx - ax), Math.abs(kz - az)) > keepRadiusChunks * 3) {
        this.built.delete(key);
      }
    }
  }

  tick() {
    // Drain the current plan first.
    let budget = BUILD_BUDGET_PER_TICK;
    while (budget > 0 && this.plan.length > 0) {
      const step = this.plan.shift();
      try {
        this.dimension.getBlock({ x: step[0], y: step[1], z: step[2] })?.setType(step[3]);
      } catch { /* unloaded chunk: skip, region rebuilds later */ }
      budget--;
    }
    if (budget > 0 && this.plan.length === 0 && this.queue.length > 0) {
      const job = this.queue.shift();
      this.built.add(job.key);
      this.plan = job.plan;
    }
  }
}
