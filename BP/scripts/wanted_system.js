// Wanted (GTA stars) system. Cooldown-based, spawn dispatch by proximity only.
import { WANTED_LEVELS } from "./nations_roles.js";

const COOLDOWN_TICKS = 20 * 20; // stars drop one level every 20s without sightings

export class WantedSystem {
  constructor() {
    this.players = new Map(); // playerId -> { stars, lastSeen, offence }
    this.spawnBudget = 0;
  }

  addStars(player, amount, offence) {
    const rec = this.players.get(player.id) || { stars: 0, lastSeen: 0, offence: "none" };
    rec.stars = Math.min(6, rec.stars + amount);
    rec.offence = offence;
    rec.lastSeen = Date.now();
    this.players.set(player.id, rec);
    return rec.stars;
  }

  cooldown(player) {
    const rec = this.players.get(player.id);
    if (!rec) return 0;
    if (Date.now() - rec.lastSeen > COOLDOWN_TICKS * 50) {
      rec.stars = Math.max(0, rec.stars - 1);
      rec.lastSeen = Date.now();
    }
    return rec.stars;
  }

  clear(player) {
    this.players.delete(player.id);
  }

  levelInfo(stars) {
    return WANTED_LEVELS.find(w => w.stars === stars) || null;
  }

  // Dispatch rules: what force types respond, given stars.
  responders(stars) {
    if (stars <= 0) return [];
    const table = [
      ["police_local"],
      ["police_local", "police_national"],
      ["police_national", "guard_civil", "police_federal"],
      ["guard_assault", "police_federal"],
      ["guard_national", "army", "armored"],
      ["army", "armored", "air_support"]
    ];
    return table[Math.min(stars, 6) - 1];
  }

  // Entity budget: max concurrent pursuit entities around one player.
  maxEntities(stars) {
    return Math.min(4 + stars * 2, 14);
  }
}
