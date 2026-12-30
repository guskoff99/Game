// Проверка карт и баланса: npx tsx scripts/sim.ts
// Бот проходит кампанию без лазера, тратя монеты на арсенал так же, как игрок.

import {
  FIELD_H,
  FIELD_W,
  LEVEL_COUNT,
  MAP_COUNT,
  MAX_WEAPON_LEVEL,
  WEAPONS,
  buildLevel,
  getLevel,
  getMap,
  killCoins,
  pointAt,
  starsFor,
  upgradeCost,
  winBonus,
  weaponStats,
  type WeaponId,
} from "../src/game/config";
import { Game } from "../src/game/engine";

let problems = 0;

for (let m = 0; m < MAP_COUNT; m++) {
  const map = getMap(m);
  const samples: { x: number; y: number }[] = [];
  for (let d = 0; d <= map.path.length; d += 2) samples.push(pointAt(map.path, d));
  map.pads.forEach((pad, i) => {
    let min = Infinity;
    for (const s of samples) min = Math.min(min, Math.hypot(s.x - pad.x, s.y - pad.y));
    const inside = pad.x >= 18 && pad.x <= FIELD_W - 18 && pad.y >= 18 && pad.y <= FIELD_H - 18;
    if (min < 34 || !inside) {
      problems++;
      console.log(`  ! map ${m} pad ${i} (${pad.x},${pad.y}) dist=${min.toFixed(0)} inside=${inside}`);
    }
    map.pads.forEach((other, j) => {
      if (j > i && Math.hypot(other.x - pad.x, other.y - pad.y) < 38) {
        problems++;
        console.log(`  ! map ${m} pads ${i}/${j} too close`);
      }
    });
  });
  console.log(`map ${m}: length=${map.path.length.toFixed(0)} pads=${map.pads.length}`);
}

type Arsenal = Record<WeaponId, number>;

function play(levelId: number, arsenal: Arsenal, hp?: number) {
  const game = new Game(hp === undefined ? levelId : buildLevel(levelId, hp), arsenal);
  const samples: { x: number; y: number }[] = [];
  for (let d = 0; d <= game.map.path.length; d += 6) samples.push(pointAt(game.map.path, d));
  const padRank = game.map.pads
    .map((pad, i) => ({ i, cover: samples.filter((s) => Math.hypot(s.x - pad.x, s.y - pad.y) < 95).length }))
    .sort((a, b) => b.cover - a.cover)
    .map((p) => p.i);

  const direct = (["arrow", "gun", "laser"] as WeaponId[]).filter((w) => arsenal[w] > 0);
  const value = (w: WeaponId) => weaponStats(w, arsenal[w]).dps / WEAPONS[w].buildCost;
  const power = (w: WeaponId) => weaponStats(w, arsenal[w]).dps;
  const cheap = direct.slice().sort((a, b) => value(b) - value(a))[0];
  const strong = direct.slice().sort((a, b) => power(b) - power(a))[0];
  const order: WeaponId[] = [];
  for (let k = 0; k < padRank.length; k++) {
    let want: WeaponId = k < 3 ? cheap : strong;
    if (k % 4 === 1 && arsenal.cannon > 0) want = "cannon";
    if (k === 2 && arsenal.blizzard > 0) want = "blizzard";
    order.push(want);
  }

  const act = () => {
    const built = game.towers.length;
    if (built < padRank.length) {
      const want = order[built];
      if (game.energy >= WEAPONS[want].buildCost) game.build(padRank[built], want);
      else if (built < 2 && game.energy >= WEAPONS.arrow.buildCost) game.build(padRank[built], "arrow");
      return;
    }
    const cand = game.towers.filter((t) => game.boostCost(t) !== null).sort((a, b) => a.tier - b.tier)[0];
    if (cand && game.energy >= (game.boostCost(cand) ?? Infinity)) game.boost(cand.id);
  };

  for (let i = 0; i < 4; i++) act();
  game.startNextWave();
  const dt = 1 / 30;
  let tick = 0;
  while (!game.over && game.time < 3600) {
    game.update(dt);
    if (++tick % 10 === 0) act();
  }
  const won = game.status === "won";
  const stars = won ? starsFor(game.lives, game.level.lives) : 0;
  const coins = killCoins(game.level, game.kills) + (won ? winBonus(levelId, stars) : 0);
  return { won, stars, coins, lives: game.lives, time: game.time, wave: game.waveIndex + 1 };
}

function shop(arsenal: Arsenal, wallet: number): number {
  for (;;) {
    let bought = false;
    for (const id of ["cannon", "blizzard", "gun"] as WeaponId[]) {
      const price = WEAPONS[id].unlockCoins ?? Infinity;
      if (arsenal[id] === 0 && wallet >= price) {
        wallet -= price;
        arsenal[id] = 1;
        bought = true;
      }
    }
    const owned = (Object.keys(arsenal) as WeaponId[]).filter((w) => arsenal[w] > 0 && arsenal[w] < MAX_WEAPON_LEVEL);
    owned.sort((a, b) => upgradeCost(a, arsenal[a]) - upgradeCost(b, arsenal[b]));
    const nextUnlock = (["cannon", "blizzard", "gun"] as WeaponId[]).find((w) => arsenal[w] === 0);
    const cheap = owned[0];
    if (cheap) {
      const cost = upgradeCost(cheap, arsenal[cheap]);
      const saving = nextUnlock ? (WEAPONS[nextUnlock].unlockCoins ?? 0) * 0.5 : 0;
      if (wallet >= cost && (cost <= saving || !nextUnlock || wallet - cost >= 0) && wallet >= cost) {
        if (!nextUnlock || cost < (WEAPONS[nextUnlock].unlockCoins ?? 0) * 0.6) {
          wallet -= cost;
          arsenal[cheap] += 1;
          bought = true;
        }
      }
    }
    if (!bought) return wallet;
  }
}

function campaign(label: string, withLaser: boolean) {
  console.log(`\n=== ${label} ===`);
  const arsenal: Arsenal = { arrow: 1, cannon: 0, blizzard: 0, gun: 0, laser: withLaser ? 1 : 0 };
  let wallet = 0;
  let totalTries = 0;
  for (let id = 1; id <= LEVEL_COUNT; id++) {
    let tries = 0;
    let res = play(id, arsenal);
    tries++;
    wallet += res.coins;
    while (!res.won && tries < 12) {
      wallet = shop(arsenal, wallet);
      res = play(id, arsenal);
      tries++;
      wallet += res.coins;
    }
    totalTries += tries;
    const lv = getLevel(id);
    console.log(
      `L${String(id).padStart(2)} ${res.won ? "WIN " : "LOSE"} tries=${tries} lives=${String(res.lives).padStart(2)} ★${res.stars} t=${res.time.toFixed(0).padStart(3)}s zombies=${String(lv.total).padStart(3)} wave=${res.wave}/${lv.waves.length} max=${lv.maxCoins} wallet=${wallet} ars=${arsenal.arrow}/${arsenal.cannon}/${arsenal.blizzard}/${arsenal.gun}/${arsenal.laser}`,
    );
    wallet = shop(arsenal, wallet);
    if (!res.won) {
      console.log("  bot is stuck here");
      break;
    }
  }
  console.log(`total attempts: ${totalTries}`);
}

function calibrate() {
  const arsenal: Arsenal = { arrow: 1, cannon: 0, blizzard: 0, gun: 0, laser: 0 };
  let wallet = 0;
  const table: number[] = [];
  for (let id = 1; id <= LEVEL_COUNT; id++) {
    let lo = 0.2;
    let hi = 40;
    for (let i = 0; i < 11; i++) {
      const mid = (lo + hi) / 2;
      const r = play(id, arsenal, mid);
      if (r.won && r.lives >= 7) lo = mid;
      else hi = mid;
    }
    const factor = 0.6 + 0.22 * Math.min(1, (id - 1) / 8);
    const hp = Math.round(lo * factor * 100) / 100;
    table.push(hp);
    const res = play(id, arsenal, hp);
    wallet += res.coins;
    wallet = shop(arsenal, wallet);
  }
  console.log("TABLE=" + JSON.stringify(table));
}

if (process.argv.includes("calibrate")) {
  calibrate();
  process.exit(0);
}

campaign("без лазера", false);
campaign("с лазером", true);
console.log(problems === 0 ? "\nmaps OK" : `\nmap problems: ${problems}`);
