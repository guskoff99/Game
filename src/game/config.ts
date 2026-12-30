// Общие правила игры. Этот файл используют и клиент (бой, интерфейс),
// и сервер (проверка результатов и начисление монет), поэтому здесь нет
// ничего, что зависит от браузера или базы данных.

export const FIELD_W = 360;
export const FIELD_H = 520;
export const CELL = 40;

export type WeaponId = "arrow" | "cannon" | "blizzard" | "gun" | "laser";
export type ZombieId = "walker" | "runner" | "imp" | "brute" | "armored" | "boss";

export const WEAPON_IDS: readonly WeaponId[] = ["arrow", "cannon", "blizzard", "gun", "laser"];
export const ZOMBIE_IDS: readonly ZombieId[] = ["walker", "runner", "imp", "brute", "armored", "boss"];

export const MAX_WEAPON_LEVEL = 10;
export const MAX_TIER = 3;
export const LEVEL_COUNT = 36;
export const LEVELS_PER_CHAPTER = 6;
export const START_LIVES = 10;
export const BETWEEN_WAVES = 12;

/** Товар во ВКонтакте: лазер продаётся только за голоса. */
export const LASER_ITEM_ID = "laser";
export const LASER_PRICE_VOTES = 20;

export function isWeaponId(value: unknown): value is WeaponId {
  return typeof value === "string" && (WEAPON_IDS as readonly string[]).includes(value);
}

// ---------------------------------------------------------------- оружие

export interface WeaponDef {
  id: WeaponId;
  name: string;
  short: string;
  tagline: string;
  /** Цена постройки в бою (энергия). */
  buildCost: number;
  /** Цена открытия в арсенале (монеты). null — только за голоса ВКонтакте. */
  unlockCoins: number | null;
  /** Цена первой прокачки (монеты), дальше растёт. */
  upgradeBase: number;
  /** Урон за выстрел; у лазера — урон в секунду. */
  damage: number;
  /** Пауза между выстрелами, сек. 0 — непрерывный луч. */
  interval: number;
  range: number;
  splash: number;
  slow: number;
  slowDur: number;
  /** Доля брони, которую игнорирует оружие (0..1). */
  pierce: number;
}

export const WEAPONS: Record<WeaponId, WeaponDef> = {
  arrow: {
    id: "arrow",
    name: "Башня со стрелами",
    short: "Стрелы",
    tagline: "Дешёвая и дальнобойная. Бьёт по одному зомби.",
    buildCost: 50,
    unlockCoins: 0,
    upgradeBase: 50,
    damage: 14,
    interval: 0.85,
    range: 108,
    splash: 0,
    slow: 0,
    slowDur: 0,
    pierce: 0,
  },
  cannon: {
    id: "cannon",
    name: "Пушка с ядрами",
    short: "Пушка",
    tagline: "Ядро взрывается и задевает всю толпу. Проламывает броню.",
    buildCost: 90,
    unlockCoins: 120,
    upgradeBase: 80,
    damage: 34,
    interval: 1.9,
    range: 96,
    splash: 36,
    slow: 0,
    slowDur: 0,
    pierce: 0.5,
  },
  blizzard: {
    id: "blizzard",
    name: "Метель",
    short: "Метель",
    tagline: "Морозит всех вокруг: зомби идут медленнее.",
    buildCost: 70,
    unlockCoins: 350,
    upgradeBase: 90,
    damage: 5,
    interval: 1.5,
    range: 74,
    splash: 0,
    slow: 0.35,
    slowDur: 2.2,
    pierce: 1,
  },
  gun: {
    id: "gun",
    name: "Пулемёт",
    short: "Пулемёт",
    tagline: "Шквал пуль. Лучший против быстрых и слабых.",
    buildCost: 120,
    unlockCoins: 800,
    upgradeBase: 140,
    damage: 7,
    interval: 0.15,
    range: 92,
    splash: 0,
    slow: 0,
    slowDur: 0,
    pierce: 0,
  },
  laser: {
    id: "laser",
    name: "Лазер",
    short: "Лазер",
    tagline: "Самое мощное оружие. Луч прожигает любую броню.",
    buildCost: 110,
    unlockCoins: null,
    upgradeBase: 160,
    damage: 130,
    interval: 0,
    range: 132,
    splash: 0,
    slow: 0,
    slowDur: 0,
    pierce: 1,
  },
};

export interface WeaponStats {
  damage: number;
  interval: number;
  range: number;
  splash: number;
  slow: number;
  slowDur: number;
  pierce: number;
  dps: number;
}

const TIER_DAMAGE = [1, 1.8, 3];
const TIER_RANGE = [1, 1.08, 1.16];

/** Характеристики оружия с учётом прокачки в арсенале (level) и усиления в бою (tier). */
export function weaponStats(id: WeaponId, level: number, tier = 1): WeaponStats {
  const d = WEAPONS[id];
  const lv = Math.max(1, Math.min(MAX_WEAPON_LEVEL, Math.floor(level)));
  const ti = Math.max(1, Math.min(MAX_TIER, Math.floor(tier))) - 1;
  const damage = d.damage * Math.pow(1.2, lv - 1) * TIER_DAMAGE[ti];
  const range = d.range * (1 + 0.015 * (lv - 1)) * TIER_RANGE[ti];
  const splash = d.splash * (1 + 0.02 * (lv - 1)) * (1 + 0.1 * ti);
  const slow = d.slow > 0 ? Math.min(0.75, d.slow + 0.03 * (lv - 1) + 0.06 * ti) : 0;
  return {
    damage,
    interval: d.interval,
    range,
    splash,
    slow,
    slowDur: d.slowDur,
    pierce: d.pierce,
    dps: d.interval > 0 ? damage / d.interval : damage,
  };
}

/** Монеты за прокачку с уровня level на level + 1. */
export function upgradeCost(id: WeaponId, level: number): number {
  return Math.round((WEAPONS[id].upgradeBase * Math.pow(1.7, level - 1)) / 5) * 5;
}

/** Энергия за усиление башни в бою с tier на tier + 1. */
export function tierCost(id: WeaponId, tier: number): number {
  const k = tier === 1 ? 0.8 : 1.4;
  return Math.round((WEAPONS[id].buildCost * k) / 5) * 5;
}

export function sellValue(spent: number): number {
  return Math.floor(spent * 0.6);
}

// ---------------------------------------------------------------- зомби

export interface ZombieDef {
  id: ZombieId;
  name: string;
  trait: string;
  hp: number;
  /** Скорость, пикселей поля в секунду. */
  speed: number;
  armor: number;
  /** Монеты за убийство. */
  bounty: number;
  /** Энергия за убийство (тратится в бою на башни). */
  energy: number;
  radius: number;
  /** Сколько жизней отнимает, если дошёл до заставы. */
  leak: number;
  threat: number;
  gap: number;
  minLevel: number;
}

export const ZOMBIES: Record<ZombieId, ZombieDef> = {
  walker: {
    id: "walker",
    name: "Ходок",
    trait: "Обычный зомби, идёт не спеша",
    hp: 38,
    speed: 30,
    armor: 0,
    bounty: 2,
    energy: 5,
    radius: 10.5,
    leak: 1,
    threat: 1,
    gap: 1.15,
    minLevel: 1,
  },
  runner: {
    id: "runner",
    name: "Бегун",
    trait: "Вдвое быстрее ходока, но хлипкий",
    hp: 26,
    speed: 58,
    armor: 0,
    bounty: 3,
    energy: 5,
    radius: 9.5,
    leak: 1,
    threat: 1.3,
    gap: 0.75,
    minLevel: 2,
  },
  imp: {
    id: "imp",
    name: "Малявка",
    trait: "Мелкий и юркий, лезет толпой",
    hp: 13,
    speed: 45,
    armor: 0,
    bounty: 1,
    energy: 2,
    radius: 7.5,
    leak: 1,
    threat: 0.5,
    gap: 0.42,
    minLevel: 4,
  },
  brute: {
    id: "brute",
    name: "Толстяк",
    trait: "Медленный и очень живучий",
    hp: 190,
    speed: 19,
    armor: 0,
    bounty: 8,
    energy: 22,
    radius: 14.5,
    leak: 2,
    threat: 4,
    gap: 2.4,
    minLevel: 6,
  },
  armored: {
    id: "armored",
    name: "Бронник",
    trait: "В броне: слабые пули отскакивают",
    hp: 120,
    speed: 25,
    armor: 5,
    bounty: 9,
    energy: 20,
    radius: 11.5,
    leak: 2,
    threat: 4.5,
    gap: 2,
    minLevel: 9,
  },
  boss: {
    id: "boss",
    name: "Гигант",
    trait: "Босс: ползёт медленно, отнимает 5 жизней",
    hp: 1500,
    speed: 13,
    armor: 3,
    bounty: 60,
    energy: 80,
    radius: 21,
    leak: 5,
    threat: 30,
    gap: 6,
    minLevel: 3,
  },
};

// ---------------------------------------------------------------- главы

export type DecorKind =
  | "tomb"
  | "cross"
  | "bush"
  | "puddle"
  | "reed"
  | "stump"
  | "tree"
  | "crate"
  | "fence"
  | "rock"
  | "bones"
  | "pool";

export interface Chapter {
  name: string;
  groundA: string;
  groundB: string;
  speck: string;
  path: string;
  pathEdge: string;
  accent: string;
  decor: DecorKind[];
}

export const CHAPTERS: Chapter[] = [
  {
    name: "Старое кладбище",
    groundA: "#46654f",
    groundB: "#324d41",
    speck: "#5a7d62",
    path: "#c2a273",
    pathEdge: "#6b5335",
    accent: "#a8dcb0",
    decor: ["tomb", "cross", "bush"],
  },
  {
    name: "Гнилое болото",
    groundA: "#3f655f",
    groundB: "#284a4d",
    speck: "#4f7a70",
    path: "#b39d6e",
    pathEdge: "#584a31",
    accent: "#84dcc8",
    decor: ["puddle", "reed", "stump"],
  },
  {
    name: "Мёртвый лес",
    groundA: "#3a5f3e",
    groundB: "#274832",
    speck: "#4b7845",
    path: "#b89563",
    pathEdge: "#5f472b",
    accent: "#b2e072",
    decor: ["tree", "stump", "bush"],
  },
  {
    name: "Брошенная деревня",
    groundA: "#636843",
    groundB: "#494f34",
    speck: "#787e51",
    path: "#cbab78",
    pathEdge: "#705736",
    accent: "#ecd680",
    decor: ["crate", "fence", "bush"],
  },
  {
    name: "Выжженная пустошь",
    groundA: "#805f40",
    groundB: "#5e4431",
    speck: "#96724c",
    path: "#d8b98b",
    pathEdge: "#7b5b3a",
    accent: "#f5ad62",
    decor: ["rock", "bones", "stump"],
  },
  {
    name: "Логово",
    groundA: "#4f4364",
    groundB: "#382f4b",
    speck: "#63557b",
    path: "#bfb1a2",
    pathEdge: "#55464e",
    accent: "#cba4ff",
    decor: ["rock", "bones", "pool"],
  },
];

export function chapterOf(levelId: number): number {
  return Math.min(CHAPTERS.length - 1, Math.floor((levelId - 1) / LEVELS_PER_CHAPTER));
}

// ---------------------------------------------------------------- карты

export interface Pt {
  x: number;
  y: number;
}

interface MapDef {
  /** Точки тропы в клетках (колонка, ряд). Первая — за краем поля, последняя — застава. */
  path: [number, number][];
  /** Площадки под башни, в клетках. */
  pads: [number, number][];
}

const MAPS: MapDef[] = [
  {
    path: [[1, -1], [1, 2], [7, 2], [7, 5], [1, 5], [1, 8], [7, 8], [7, 11], [4, 11], [4, 12.1]],
    pads: [[3.5, 0.5], [2.5, 3.5], [5, 3.5], [3, 6.5], [5.5, 6.5], [2.5, 9.5], [5, 9.5], [8, 6.5], [2.2, 11.4]],
  },
  {
    path: [[-1, 1], [6, 1], [6, 4], [2, 4], [2, 7], [7, 7], [7, 10], [3, 10], [3, 12.1]],
    pads: [[2, 2.5], [4, 2.5], [7.7, 2.5], [4, 5.5], [6, 5.5], [0.5, 5.5], [3, 8.5], [5, 8.5], [5, 11.6], [1.3, 11.5]],
  },
  {
    path: [[-1, 1], [7, 1], [7, 11], [1, 11], [1, 4], [4.5, 4], [4.5, 8]],
    pads: [[1.2, 2.6], [3, 2.5], [5.5, 2.5], [5.8, 5.5], [3, 6], [2.8, 9.4], [5.8, 9]],
  },
  {
    path: [[-1, 11], [1.5, 11], [1.5, 1.5], [4.5, 1.5], [4.5, 9], [7.5, 9], [7.5, 1.4]],
    pads: [[3, 3.5], [3, 6], [3, 8.5], [6, 3], [6, 5.2], [6, 7.4], [3.2, 10.7], [6, 10.6]],
  },
  {
    path: [[7, -1], [7, 2], [2, 2], [2, 4.5], [5.5, 4.5], [5.5, 7], [1, 7], [1, 10], [7, 10], [7, 12.1]],
    pads: [[4.5, 0.5], [0.4, 3.2], [4, 3.25], [7.2, 4.5], [3.5, 5.75], [7.3, 7.6], [3, 8.5], [5.5, 8.5], [4.5, 11.5]],
  },
  {
    path: [[-1, 0.8], [3, 0.8], [3, 3.3], [0.8, 3.3], [0.8, 6], [4.5, 6], [4.5, 2], [7.7, 2], [7.7, 8.5], [2, 8.5], [2, 11], [6, 11], [6, 12.2]],
    pads: [[1.6, 2.05], [2.6, 4.65], [6.1, 3.8], [6.1, 6.3], [5.8, 0.4], [3.2, 7.25], [0.4, 8.3], [4, 9.75], [7.6, 10.6]],
  },
];

export const MAP_COUNT = MAPS.length;

export interface PathGeom {
  pts: Pt[];
  cum: number[];
  length: number;
}

const cell = (v: number) => (v + 0.5) * CELL;

/** Превращает ломаную в плавную извилистую тропу со скруглёнными поворотами. */
export function buildPath(way: Pt[], radius = 22): PathGeom {
  const pts: Pt[] = [way[0]];
  for (let i = 1; i < way.length - 1; i++) {
    const p0 = way[i - 1];
    const p1 = way[i];
    const p2 = way[i + 1];
    const d1 = Math.hypot(p1.x - p0.x, p1.y - p0.y);
    const d2 = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    const r = Math.min(radius, d1 / 2, d2 / 2);
    const a = { x: p1.x + ((p0.x - p1.x) / d1) * r, y: p1.y + ((p0.y - p1.y) / d1) * r };
    const b = { x: p1.x + ((p2.x - p1.x) / d2) * r, y: p1.y + ((p2.y - p1.y) / d2) * r };
    for (let s = 0; s <= 8; s++) {
      const t = s / 8;
      const u = 1 - t;
      pts.push({
        x: u * u * a.x + 2 * u * t * p1.x + t * t * b.x,
        y: u * u * a.y + 2 * u * t * p1.y + t * t * b.y,
      });
    }
  }
  pts.push(way[way.length - 1]);
  const cum = [0];
  for (let i = 1; i < pts.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  }
  return { pts, cum, length: cum[cum.length - 1] };
}

export function pointAt(g: PathGeom, d: number): { x: number; y: number; angle: number } {
  const dist = Math.max(0, Math.min(g.length, d));
  let lo = 0;
  let hi = g.cum.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (g.cum[mid] <= dist) lo = mid;
    else hi = mid;
  }
  const a = g.pts[lo];
  const b = g.pts[hi];
  const seg = g.cum[hi] - g.cum[lo] || 1;
  const t = (dist - g.cum[lo]) / seg;
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, angle: Math.atan2(b.y - a.y, b.x - a.x) };
}

export interface MapGeom {
  path: PathGeom;
  pads: Pt[];
}

const mapCache = new Map<number, MapGeom>();

export function getMap(index: number): MapGeom {
  const key = ((index % MAPS.length) + MAPS.length) % MAPS.length;
  let geom = mapCache.get(key);
  if (!geom) {
    const def = MAPS[key];
    geom = {
      path: buildPath(def.path.map(([c, r]) => ({ x: cell(c), y: cell(r) }))),
      pads: def.pads.map(([c, r]) => ({ x: cell(c), y: cell(r) })),
    };
    mapCache.set(key, geom);
  }
  return geom;
}

// ---------------------------------------------------------------- уровни

/** Детерминированный генератор: один и тот же уровень одинаков у клиента и сервера. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface Spawn {
  at: number;
  type: ZombieId;
  hp: number;
  armor: number;
}

export interface WaveDef {
  spawns: Spawn[];
  duration: number;
}

export interface LevelDef {
  id: number;
  chapter: number;
  mapIndex: number;
  waves: WaveDef[];
  startEnergy: number;
  lives: number;
  counts: Record<ZombieId, number>;
  total: number;
  /** Суммарное время выхода всех зомби, сек (без пауз между волнами). */
  spawnTime: number;
  types: ZombieId[];
  maxCoins: number;
}

const BASIC: ZombieId[] = ["walker", "runner", "imp", "brute", "armored"];

/**
 * Множитель живучести зомби по уровням. Таблица получена калибровкой
 * (scripts/sim.ts calibrate): бот с честно заработанным арсеналом без лазера
 * удерживает оборону, а у живого игрока остаётся запас.
 */
const HP_CURVE: number[] = [
  1.25, 1.55, 0.83, 2.4, 2.24, 1.7, 2.16, 3.52, 2.63, 3.4, 4.91, 3.67,
  4.82, 3.69, 4.23, 5.28, 5.65, 3.56, 5.36, 4.99, 6.38, 5.65, 7.43, 5.15,
  6.95, 6.55, 9.63, 7.86, 9.57, 7.21, 7.78, 9.53, 11.99, 13.77, 10.06, 8.96,
];

export function buildLevel(id: number, hpOverride?: number): LevelDef {
  const rand = rng(id * 7919 + 13);
  const d = id - 1;
  const hpMul = hpOverride ?? HP_CURVE[d] ?? 1;
  const waveBase = 5 + 0.8 * Math.min(id, 20) + 0.35 * Math.max(0, id - 20);
  const armorMul = 1 + 0.25 * (hpMul - 1);
  const waveCount = Math.min(4 + Math.floor(d / 4), 10);
  const avail = BASIC.filter((t) => ZOMBIES[t].minLevel <= id);
  const heavy = avail.filter((t) => ZOMBIES[t].threat >= 4);
  const light = avail.filter((t) => ZOMBIES[t].threat < 4);
  const squeeze = Math.max(0.62, 1 - id * 0.011);
  const counts: Record<ZombieId, number> = { walker: 0, runner: 0, imp: 0, brute: 0, armored: 0, boss: 0 };
  const waves: WaveDef[] = [];
  let spawnTime = 0;

  for (let w = 0; w < waveCount; w++) {
    // Внутри уровня волны нарастают круто: первая — разминка, последняя — в разы тяжелее.
    const budget = waveBase * (0.55 + w * 0.45);
    const pool = avail.slice();
    let picks: ZombieId[] = [];
    const want = w === 0 ? 1 : 1 + Math.floor(rand() * 3);
    while (picks.length < want && pool.length > 0) {
      picks.push(pool.splice(Math.floor(rand() * pool.length), 1)[0]);
    }
    // Первая волна всегда лёгкая, а тяжёлые зомби не идут без «обычных»:
    // иначе уровень начинается со скачка сложности и в бою не хватает энергии.
    if (w === 0) picks = [id <= 3 ? "walker" : light[Math.floor(rand() * light.length)]];
    else if (picks.every((t) => ZOMBIES[t].threat >= 4)) picks.push(light[Math.floor(rand() * light.length)]);

    const hpWave = hpMul * (1 + 0.04 * w);
    const spawns: Spawn[] = [];
    let cursor = 0;
    let leftover = 0;
    const addGroup = (type: ZombieId, count: number) => {
      const z = ZOMBIES[type];
      const gap = z.gap * squeeze * (0.9 + rand() * 0.25);
      for (let i = 0; i < count; i++) {
        spawns.push({ at: cursor + i * gap, type, hp: Math.round(z.hp * hpWave), armor: z.armor * armorMul });
      }
      cursor += count * gap * 0.7 + 1;
    };

    const share = budget / picks.length;
    for (const type of picks) {
      const raw = Math.max(1, Math.round(share / ZOMBIES[type].threat));
      const count = Math.min(raw, 30);
      leftover += (raw - count) * ZOMBIES[type].threat;
      addGroup(type, count);
    }
    if (leftover >= 4) {
      if (heavy.length > 0) {
        addGroup(heavy[Math.floor(rand() * heavy.length)], Math.min(18, Math.floor(leftover / 4)));
      } else {
        addGroup("walker", Math.min(20, Math.floor(leftover)));
      }
    }
    if (id % 3 === 0 && w === waveCount - 1) {
      const bosses = 1 + Math.floor(id / 18);
      for (let b = 0; b < bosses; b++) {
        spawns.push({
          at: 3 + b * 8,
          type: "boss",
          hp: Math.round(ZOMBIES.boss.hp * hpWave),
          armor: ZOMBIES.boss.armor * armorMul,
        });
      }
    }

    spawns.sort((p, q) => p.at - q.at);
    for (const s of spawns) counts[s.type] += 1;
    const duration = spawns.length > 0 ? spawns[spawns.length - 1].at : 0;
    spawnTime += duration;
    waves.push({ spawns, duration });
  }

  let total = 0;
  let bounty = 0;
  for (const t of ZOMBIE_IDS) {
    total += counts[t];
    bounty += counts[t] * ZOMBIES[t].bounty;
  }

  return {
    id,
    chapter: chapterOf(id),
    mapIndex: d % MAPS.length,
    waves,
    startEnergy: 110 + 5 * id,
    lives: START_LIVES,
    counts,
    total,
    spawnTime,
    types: ZOMBIE_IDS.filter((t) => counts[t] > 0),
    maxCoins: bounty + winBonus(id, 3),
  };
}

const levelCache = new Map<number, LevelDef>();

export function getLevel(id: number): LevelDef {
  const key = Math.max(1, Math.min(LEVEL_COUNT, Math.floor(id)));
  let level = levelCache.get(key);
  if (!level) {
    level = buildLevel(key);
    levelCache.set(key, level);
  }
  return level;
}

// ---------------------------------------------------------------- награды

export function starsFor(livesLeft: number, lives: number): number {
  if (livesLeft >= lives - 1) return 3;
  if (livesLeft >= lives / 2) return 2;
  return 1;
}

export function winBonus(levelId: number, stars: number): number {
  return (10 + 4 * levelId) * stars;
}

export type Kills = Record<ZombieId, number>;

export function emptyKills(): Kills {
  return { walker: 0, runner: 0, imp: 0, brute: 0, armored: 0, boss: 0 };
}

/** Монеты за убитых зомби. Количество каждого вида ограничено составом уровня. */
export function killCoins(level: LevelDef, kills: Partial<Record<ZombieId, number>>): number {
  let coins = 0;
  for (const t of ZOMBIE_IDS) {
    const k = Math.max(0, Math.min(level.counts[t], Math.floor(Number(kills[t]) || 0)));
    coins += k * ZOMBIES[t].bounty;
  }
  return coins;
}

/** Быстрее этого времени уровень честно пройти нельзя (даже на скорости ×2). */
export function minRunSeconds(level: LevelDef): number {
  return Math.max(8, level.spawnTime * 0.45);
}
