// Симуляция боя. Не зависит от браузера: её же гоняет скрипт проверки баланса.

import {
  BETWEEN_WAVES,
  MAX_TIER,
  WEAPONS,
  ZOMBIES,
  emptyKills,
  getLevel,
  getMap,
  pointAt,
  rng,
  sellValue,
  tierCost,
  weaponStats,
  type Kills,
  type LevelDef,
  type MapGeom,
  type Spawn,
  type WeaponId,
  type WeaponStats,
  type ZombieId,
} from "./config";

export interface Zombie {
  id: number;
  type: ZombieId;
  hp: number;
  maxHp: number;
  armor: number;
  speed: number;
  radius: number;
  dist: number;
  x: number;
  y: number;
  angle: number;
  offset: number;
  phase: number;
  slowUntil: number;
  slowPct: number;
  flash: number;
  dead: boolean;
}

export interface Tower {
  id: number;
  pad: number;
  weapon: WeaponId;
  tier: number;
  x: number;
  y: number;
  angle: number;
  cooldown: number;
  recoil: number;
  spent: number;
  stats: WeaponStats;
  beam: { x: number; y: number } | null;
  spin: number;
}

export interface Projectile {
  kind: "arrow" | "ball";
  x: number;
  y: number;
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  target: Zombie | null;
  damage: number;
  splash: number;
  pierce: number;
  p: number;
  flight: number;
  angle: number;
  dead: boolean;
}

export type EffectKind = "boom" | "snow" | "spark" | "puff" | "coin" | "tracer" | "leak";

export interface Effect {
  kind: EffectKind;
  x: number;
  y: number;
  x2: number;
  y2: number;
  t: number;
  dur: number;
  r: number;
  value: number;
  color: string;
}

export type GameStatus = "ready" | "playing" | "won" | "lost";

function turnToward(from: number, to: number, max: number): number {
  const full = Math.PI * 2;
  const diff = ((((to - from + Math.PI) % full) + full) % full) - Math.PI;
  if (Math.abs(diff) <= max) return to;
  return from + Math.sign(diff) * max;
}

export class Game {
  readonly level: LevelDef;
  readonly map: MapGeom;
  readonly arsenal: Record<WeaponId, number>;

  time = 0;
  lives: number;
  energy: number;
  coins = 0;
  kills: Kills = emptyKills();
  status: GameStatus = "ready";
  waveIndex = -1;
  countdown: number | null = null;

  zombies: Zombie[] = [];
  towers: Tower[] = [];
  projectiles: Projectile[] = [];
  effects: Effect[] = [];
  padTower: (number | null)[];

  private queue: { at: number; spawn: Spawn }[] = [];
  private queuePos = 0;
  private nextId = 1;
  private rand: () => number;

  constructor(level: number | LevelDef, arsenal: Record<WeaponId, number>) {
    this.level = typeof level === "number" ? getLevel(level) : level;
    this.map = getMap(this.level.mapIndex);
    this.arsenal = { ...arsenal };
    this.lives = this.level.lives;
    this.energy = this.level.startEnergy;
    this.padTower = this.map.pads.map(() => null);
    this.rand = rng(this.level.id * 104729 + 7);
  }

  get waveCount(): number {
    return this.level.waves.length;
  }

  /** Зомби текущей волны ещё выходят на тропу. */
  get spawning(): boolean {
    return this.queuePos < this.queue.length;
  }

  get over(): boolean {
    return this.status === "won" || this.status === "lost";
  }

  get canCallWave(): boolean {
    return !this.over && !this.spawning && this.waveIndex + 1 < this.level.waves.length;
  }

  /** Запускает следующую волну. Досрочный вызов даёт бонус энергии. */
  startNextWave(): boolean {
    if (!this.canCallWave) return false;
    if (this.countdown !== null && this.countdown > 0) {
      this.energy += Math.ceil(this.countdown) * 2;
    }
    this.waveIndex += 1;
    this.countdown = null;
    this.status = "playing";
    const wave = this.level.waves[this.waveIndex];
    this.queue = wave.spawns.map((spawn) => ({ at: this.time + 0.6 + spawn.at, spawn }));
    this.queuePos = 0;
    return true;
  }

  towerById(id: number | null): Tower | null {
    if (id === null) return null;
    return this.towers.find((t) => t.id === id) ?? null;
  }

  build(pad: number, weapon: WeaponId): boolean {
    if (this.over) return false;
    if (pad < 0 || pad >= this.map.pads.length || this.padTower[pad] !== null) return false;
    const level = this.arsenal[weapon] ?? 0;
    if (level < 1) return false;
    const cost = WEAPONS[weapon].buildCost;
    if (this.energy < cost) return false;
    this.energy -= cost;
    const pos = this.map.pads[pad];
    const tower: Tower = {
      id: this.nextId++,
      pad,
      weapon,
      tier: 1,
      x: pos.x,
      y: pos.y,
      angle: -Math.PI / 2,
      cooldown: 0.15,
      recoil: 0,
      spent: cost,
      stats: weaponStats(weapon, level, 1),
      beam: null,
      spin: 0,
    };
    this.towers.push(tower);
    this.padTower[pad] = tower.id;
    return true;
  }

  boostCost(tower: Tower): number | null {
    return tower.tier >= MAX_TIER ? null : tierCost(tower.weapon, tower.tier);
  }

  boost(towerId: number): boolean {
    const tower = this.towerById(towerId);
    if (!tower || this.over) return false;
    const cost = this.boostCost(tower);
    if (cost === null || this.energy < cost) return false;
    this.energy -= cost;
    tower.tier += 1;
    tower.spent += cost;
    tower.stats = weaponStats(tower.weapon, this.arsenal[tower.weapon], tower.tier);
    return true;
  }

  /** Сколько энергии вернётся за башню: до первой волны — всё, в бою — 60%. */
  sellRefund(tower: Tower): number {
    return this.status === "ready" ? tower.spent : sellValue(tower.spent);
  }

  sell(towerId: number): number {
    const tower = this.towerById(towerId);
    if (!tower || this.over) return 0;
    const refund = this.sellRefund(tower);
    this.energy += refund;
    this.padTower[tower.pad] = null;
    this.towers = this.towers.filter((t) => t.id !== towerId);
    return refund;
  }

  update(dt: number): void {
    if (this.status !== "playing") {
      this.tickEffects(dt);
      return;
    }
    this.time += dt;

    while (this.queuePos < this.queue.length && this.queue[this.queuePos].at <= this.time) {
      this.spawn(this.queue[this.queuePos].spawn);
      this.queuePos += 1;
    }

    const end = this.map.path.length;
    for (const z of this.zombies) {
      if (z.dead) continue;
      const slow = this.time < z.slowUntil ? z.slowPct : 0;
      z.dist += z.speed * (1 - slow) * dt;
      z.phase += dt * (4 + z.speed * 0.14) * (1 - slow * 0.6);
      if (z.flash > 0) z.flash = Math.max(0, z.flash - dt * 5);
      if (z.dist >= end) {
        z.dead = true;
        this.lives = Math.max(0, this.lives - ZOMBIES[z.type].leak);
        const tip = this.map.path.pts[this.map.path.pts.length - 1];
        this.fx("leak", tip.x, tip.y, { dur: 0.7, r: 26, value: ZOMBIES[z.type].leak });
        if (this.lives <= 0) this.status = "lost";
      } else {
        this.place(z);
      }
    }

    for (const t of this.towers) this.updateTower(t, dt);
    for (const p of this.projectiles) this.updateProjectile(p, dt);
    this.tickEffects(dt);

    this.zombies = this.zombies.filter((z) => !z.dead);
    this.projectiles = this.projectiles.filter((p) => !p.dead);

    if (this.status === "playing" && !this.spawning) {
      const clear = this.zombies.length === 0;
      if (this.waveIndex + 1 < this.level.waves.length) {
        if (this.countdown === null) this.countdown = BETWEEN_WAVES;
        if (clear && this.countdown > 3) this.countdown = 3;
        this.countdown -= dt;
        if (this.countdown <= 0) {
          this.countdown = null;
          this.startNextWave();
        }
      } else if (clear) {
        this.status = "won";
      }
    }
  }

  private spawn(s: Spawn): void {
    const def = ZOMBIES[s.type];
    const z: Zombie = {
      id: this.nextId++,
      type: s.type,
      hp: s.hp,
      maxHp: s.hp,
      armor: s.armor,
      speed: def.speed * (0.94 + this.rand() * 0.12),
      radius: def.radius,
      dist: 0,
      x: 0,
      y: 0,
      angle: 0,
      offset: (this.rand() - 0.5) * (s.type === "boss" ? 2 : 11),
      phase: this.rand() * 6,
      slowUntil: 0,
      slowPct: 0,
      flash: 0,
      dead: false,
    };
    this.place(z);
    this.zombies.push(z);
  }

  private place(z: Zombie): void {
    const p = pointAt(this.map.path, z.dist);
    z.angle = p.angle;
    z.x = p.x - Math.sin(p.angle) * z.offset;
    z.y = p.y + Math.cos(p.angle) * z.offset;
  }

  private updateTower(t: Tower, dt: number): void {
    t.cooldown -= dt;
    if (t.recoil > 0) t.recoil = Math.max(0, t.recoil - dt * 7);
    const s = t.stats;
    const r2 = s.range * s.range;

    if (t.weapon === "blizzard") {
      t.spin += dt * 1.6;
      if (t.cooldown > 0) return;
      let hit = false;
      for (const z of this.zombies) {
        if (z.dead) continue;
        const dx = z.x - t.x;
        const dy = z.y - t.y;
        if (dx * dx + dy * dy > r2) continue;
        hit = true;
        if (this.time >= z.slowUntil || s.slow >= z.slowPct) z.slowPct = s.slow;
        z.slowUntil = Math.max(z.slowUntil, this.time + s.slowDur);
        this.damage(z, s.damage, s.pierce, false);
      }
      if (hit) {
        t.cooldown = s.interval;
        t.recoil = 1;
        this.fx("snow", t.x, t.y, { r: s.range, dur: 0.6 });
      }
      return;
    }

    let target: Zombie | null = null;
    for (const z of this.zombies) {
      if (z.dead) continue;
      const dx = z.x - t.x;
      const dy = z.y - t.y;
      if (dx * dx + dy * dy <= r2 && (target === null || z.dist > target.dist)) target = z;
    }
    if (target === null) {
      t.beam = null;
      return;
    }

    const want = Math.atan2(target.y - t.y, target.x - t.x);
    t.angle = turnToward(t.angle, want, dt * 12);

    if (t.weapon === "laser") {
      t.beam = { x: target.x, y: target.y };
      if (this.rand() < dt * 16) {
        this.fx("spark", target.x + (this.rand() - 0.5) * 8, target.y + (this.rand() - 0.5) * 8, {
          dur: 0.2,
          r: 5,
          color: "#ff8cc3",
        });
      }
      this.damage(target, s.damage * dt, 1, true);
      return;
    }

    if (t.cooldown > 0) return;
    t.cooldown = s.interval;
    t.recoil = 1;
    t.angle = want;
    const mx = t.x + Math.cos(want) * 14;
    const my = t.y + Math.sin(want) * 14;

    if (t.weapon === "arrow") {
      this.projectiles.push({
        kind: "arrow",
        x: mx,
        y: my,
        sx: mx,
        sy: my,
        tx: target.x,
        ty: target.y,
        target,
        damage: s.damage,
        splash: 0,
        pierce: s.pierce,
        p: 0,
        flight: 0,
        angle: want,
        dead: false,
      });
    } else if (t.weapon === "cannon") {
      const dist = Math.hypot(target.x - t.x, target.y - t.y);
      const flight = 0.25 + dist / 260;
      const slow = this.time < target.slowUntil ? target.slowPct : 0;
      const lead = pointAt(this.map.path, target.dist + target.speed * (1 - slow) * flight);
      this.projectiles.push({
        kind: "ball",
        x: mx,
        y: my,
        sx: mx,
        sy: my,
        tx: lead.x,
        ty: lead.y,
        target: null,
        damage: s.damage,
        splash: s.splash,
        pierce: s.pierce,
        p: 0,
        flight,
        angle: want,
        dead: false,
      });
    } else {
      this.fx("tracer", mx, my, {
        x2: target.x + (this.rand() - 0.5) * 5,
        y2: target.y + (this.rand() - 0.5) * 5,
        dur: 0.07,
      });
      this.damage(target, s.damage, s.pierce, false);
    }
  }

  private updateProjectile(p: Projectile, dt: number): void {
    if (p.kind === "arrow") {
      if (p.target && !p.target.dead) {
        p.tx = p.target.x;
        p.ty = p.target.y;
      } else {
        p.target = null;
      }
      const dx = p.tx - p.x;
      const dy = p.ty - p.y;
      const dist = Math.hypot(dx, dy);
      const step = 380 * dt;
      if (dist <= step + 4) {
        if (p.target) {
          this.fx("spark", p.tx, p.ty, { dur: 0.14, r: 4, color: "#fff3c4" });
          this.damage(p.target, p.damage, p.pierce, false);
        }
        p.dead = true;
        return;
      }
      p.angle = Math.atan2(dy, dx);
      p.x += (dx / dist) * step;
      p.y += (dy / dist) * step;
      return;
    }

    p.p += dt / p.flight;
    if (p.p >= 1) {
      for (const z of this.zombies) {
        if (z.dead) continue;
        const d = Math.hypot(z.x - p.tx, z.y - p.ty);
        if (d > p.splash + z.radius * 0.5) continue;
        this.damage(z, p.damage * (1 - 0.4 * Math.min(1, d / p.splash)), p.pierce, false);
      }
      this.fx("boom", p.tx, p.ty, { r: p.splash, dur: 0.42 });
      p.dead = true;
      return;
    }
    p.x = p.sx + (p.tx - p.sx) * p.p;
    p.y = p.sy + (p.ty - p.sy) * p.p;
  }

  private damage(z: Zombie, amount: number, pierce: number, continuous: boolean): void {
    if (z.dead) return;
    let dmg = amount;
    if (!continuous && z.armor > 0) {
      dmg = Math.max(amount * 0.2, amount - z.armor * (1 - pierce));
    }
    z.hp -= dmg;
    z.flash = continuous ? Math.max(z.flash, 0.45) : 1;
    if (z.hp <= 0) {
      z.dead = true;
      const def = ZOMBIES[z.type];
      this.kills[z.type] += 1;
      this.coins += def.bounty;
      this.energy += def.energy;
      this.fx("puff", z.x, z.y, { r: z.radius, dur: 0.45 });
      this.fx("coin", z.x, z.y - z.radius - 2, { value: def.bounty, dur: 0.9 });
    }
  }

  private fx(kind: EffectKind, x: number, y: number, o: Partial<Effect> = {}): void {
    if (this.effects.length > 260) return;
    this.effects.push({ kind, x, y, x2: 0, y2: 0, t: 0, dur: 0.3, r: 10, value: 0, color: "#ffffff", ...o });
  }

  private tickEffects(dt: number): void {
    if (this.effects.length === 0) return;
    for (const e of this.effects) e.t += dt;
    this.effects = this.effects.filter((e) => e.t < e.dur);
  }
}
