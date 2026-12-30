// Отрисовка поля боя на canvas. Всё рисуется векторно, без картинок:
// резко на любом экране и ничего не нужно подгружать.

import {
  CHAPTERS,
  FIELD_H,
  FIELD_W,
  ZOMBIES,
  pointAt,
  rng,
  type Chapter,
  type DecorKind,
  type MapGeom,
  type Pt,
  type WeaponId,
  type ZombieId,
} from "./config";
import type { Effect, Game, Projectile, Tower, Zombie } from "./engine";

type Ctx = CanvasRenderingContext2D;

const INK = "#1b1426";
const TAU = Math.PI * 2;
export const CANVAS_FONT = "'Rubik Variable', 'Rubik', system-ui, sans-serif";

function circle(ctx: Ctx, x: number, y: number, r: number): void {
  ctx.beginPath();
  ctx.arc(x, y, Math.max(0, r), 0, TAU);
}

function oval(ctx: Ctx, x: number, y: number, rx: number, ry: number): void {
  ctx.beginPath();
  ctx.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, TAU);
}

function rr(ctx: Ctx, x: number, y: number, w: number, h: number, r: number): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function line(ctx: Ctx, x1: number, y1: number, x2: number, y2: number): void {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

/** amt > 0 — светлее, amt < 0 — темнее. */
export function shade(hex: string, amt: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) =>
    Math.round(amt >= 0 ? c + (255 - c) * amt : c * (1 + amt)),
  );
  return `rgb(${ch[0]},${ch[1]},${ch[2]})`;
}

const easeOut = (k: number) => 1 - (1 - k) * (1 - k);

// ---------------------------------------------------------------- земля и тропа

function drawGround(ctx: Ctx, ch: Chapter, x: number, y: number, w: number, h: number, rand: () => number): void {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, ch.groundA);
  g.addColorStop(1, ch.groundB);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);

  const blotches = Math.round((w * h) / 7000);
  for (let i = 0; i < blotches; i++) {
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = i % 2 ? shade(ch.groundA, 0.08) : shade(ch.groundB, -0.12);
    circle(ctx, x + rand() * w, y + rand() * h, 16 + rand() * 34);
    ctx.fill();
  }
  ctx.strokeStyle = ch.speck;
  ctx.lineWidth = 1.2;
  ctx.lineCap = "round";
  const blades = Math.round((w * h) / 700);
  for (let i = 0; i < blades; i++) {
    const bx = x + rand() * w;
    const by = y + rand() * h;
    ctx.globalAlpha = 0.45 + rand() * 0.45;
    line(ctx, bx, by, bx + (rand() - 0.5) * 3, by - 2 - rand() * 3);
  }
  ctx.globalAlpha = 1;
}

function drawRoad(ctx: Ctx, pts: Pt[], ch: Chapter): void {
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.beginPath();
  pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.strokeStyle = "rgba(0,0,0,0.22)";
  ctx.lineWidth = 39;
  ctx.stroke();
  ctx.strokeStyle = ch.pathEdge;
  ctx.lineWidth = 33;
  ctx.stroke();
  ctx.strokeStyle = ch.path;
  ctx.lineWidth = 27;
  ctx.stroke();
  ctx.globalAlpha = 0.45;
  ctx.strokeStyle = shade(ch.path, 0.16);
  ctx.lineWidth = 14;
  ctx.stroke();
  ctx.globalAlpha = 0.5;
  ctx.setLineDash([2, 10]);
  ctx.strokeStyle = ch.pathEdge;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
}

function drawDecor(ctx: Ctx, kind: DecorKind, ch: Chapter, x: number, y: number, s: number, rand: () => number): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  const shadow = (rx: number, ry: number, oy = 3) => {
    ctx.fillStyle = "rgba(0,0,0,0.25)";
    oval(ctx, 1.5, oy, rx, ry);
    ctx.fill();
  };
  switch (kind) {
    case "tomb": {
      shadow(9, 4, 8);
      ctx.fillStyle = "#a3a9b1";
      ctx.beginPath();
      ctx.moveTo(-6.5, 8);
      ctx.lineTo(-6.5, -3);
      ctx.arc(0, -3, 6.5, Math.PI, 0);
      ctx.lineTo(6.5, 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#6f757d";
      ctx.lineWidth = 1.3;
      line(ctx, 0, -5, 0, 2);
      line(ctx, -2.6, -2.4, 2.6, -2.4);
      break;
    }
    case "cross": {
      shadow(7, 3, 9);
      ctx.fillStyle = "#93714d";
      rr(ctx, -1.8, -9, 3.6, 18, 1);
      ctx.fill();
      ctx.stroke();
      rr(ctx, -6, -5.4, 12, 3.4, 1);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case "bush": {
      shadow(11, 5, 5);
      ctx.fillStyle = shade(ch.speck, -0.18);
      for (const [bx, by, br] of [[-5, 1, 6], [5, 1.5, 6.5], [0, -3, 7.5]] as const) {
        circle(ctx, bx, by, br);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = shade(ch.speck, 0.12);
      circle(ctx, -1.5, -4.5, 2.6);
      ctx.fill();
      break;
    }
    case "puddle": {
      ctx.fillStyle = "rgba(20,48,58,0.55)";
      oval(ctx, 0, 0, 14, 8);
      ctx.fill();
      ctx.fillStyle = "#3d8b93";
      oval(ctx, 0, -0.8, 12.5, 6.6);
      ctx.fill();
      ctx.strokeStyle = "rgba(210,250,250,0.55)";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.ellipse(-2, -2, 7, 3, 0, Math.PI * 1.1, Math.PI * 1.7);
      ctx.stroke();
      break;
    }
    case "reed": {
      for (const [rx, rh] of [[-4, 13], [0, 17], [4.5, 12]] as const) {
        ctx.strokeStyle = "#6f9a52";
        ctx.lineWidth = 1.6;
        line(ctx, rx, 6, rx + 1, 6 - rh);
        ctx.strokeStyle = "#6b4526";
        ctx.lineWidth = 3.2;
        line(ctx, rx + 1, 6 - rh, rx + 1.2, 2 - rh);
      }
      break;
    }
    case "stump": {
      shadow(8.5, 5, 4);
      ctx.fillStyle = "#7a5433";
      circle(ctx, 0, 0, 7.5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#c59a63";
      circle(ctx, 0, -1, 5.4);
      ctx.fill();
      ctx.strokeStyle = "#8a6238";
      ctx.lineWidth = 1;
      circle(ctx, 0, -1, 3);
      ctx.stroke();
      break;
    }
    case "tree": {
      shadow(15, 9, 7);
      ctx.fillStyle = shade(ch.groundB, -0.25);
      circle(ctx, 0, 0, 13.5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = shade(ch.speck, -0.05);
      circle(ctx, -2.5, -2.5, 9);
      ctx.fill();
      ctx.fillStyle = shade(ch.speck, 0.14);
      circle(ctx, -4.5, -5, 4.2);
      ctx.fill();
      break;
    }
    case "crate": {
      shadow(9, 4.5, 8);
      ctx.fillStyle = "#b07d43";
      rr(ctx, -7, -7, 14, 14, 1.5);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#6b4526";
      ctx.lineWidth = 1.3;
      line(ctx, -7, -7, 7, 7);
      line(ctx, 7, -7, -7, 7);
      break;
    }
    case "fence": {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4.4;
      line(ctx, -11, -1, 11, -1);
      ctx.strokeStyle = "#a47b4e";
      ctx.lineWidth = 2.2;
      line(ctx, -11, -1, 11, -1);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.3;
      ctx.fillStyle = "#b98d5c";
      for (const fx of [-9, 0, 9]) {
        rr(ctx, fx - 1.8, -7, 3.6, 13, 1);
        ctx.fill();
        ctx.stroke();
      }
      break;
    }
    case "rock": {
      shadow(10, 4.5, 5);
      ctx.fillStyle = "#8f8b97";
      ctx.beginPath();
      ctx.moveTo(-8, 4);
      ctx.lineTo(-6, -4);
      ctx.lineTo(0, -7);
      ctx.lineTo(7, -3);
      ctx.lineTo(8.5, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.4)";
      ctx.lineWidth = 1.3;
      line(ctx, -4, -3, 0, -5);
      break;
    }
    case "bones": {
      ctx.rotate(rand() * TAU);
      for (const pass of [0, 1]) {
        ctx.strokeStyle = pass === 0 ? INK : "#efe7d6";
        ctx.lineWidth = pass === 0 ? 4.6 : 2.4;
        line(ctx, -7, -4, 7, 4);
        line(ctx, -7, 4, 7, -4);
      }
      ctx.fillStyle = "#efe7d6";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      circle(ctx, 0, 0, 3.6);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case "pool": {
      ctx.fillStyle = "rgba(20,10,30,0.5)";
      oval(ctx, 0, 0, 13.5, 8.5);
      ctx.fill();
      ctx.fillStyle = "#86f08f";
      oval(ctx, 0, -0.6, 12, 7);
      ctx.fill();
      ctx.fillStyle = "#d6ffd0";
      circle(ctx, -4, -2, 1.8);
      ctx.fill();
      circle(ctx, 3.5, 1.5, 1.2);
      ctx.fill();
      break;
    }
  }
  ctx.restore();
}

function drawPad(ctx: Ctx, x: number, y: number): void {
  ctx.fillStyle = "rgba(0,0,0,0.3)";
  oval(ctx, x + 1, y + 3, 16.5, 15);
  ctx.fill();
  circle(ctx, x, y, 15);
  ctx.fillStyle = "#918e9b";
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  circle(ctx, x, y, 10.5);
  ctx.fillStyle = "#726e7d";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.3)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(x, y, 12.8, Math.PI * 1.05, Math.PI * 1.65);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.4)";
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  line(ctx, x - 3.6, y, x + 3.6, y);
  line(ctx, x, y - 3.6, x, y + 3.6);
}

function drawBase(ctx: Ctx, map: MapGeom): void {
  const pts = map.path.pts;
  const end = pts[pts.length - 1];
  const prev = pts[pts.length - 2];
  const a = Math.atan2(end.y - prev.y, end.x - prev.x);
  ctx.save();
  ctx.translate(end.x, end.y);
  ctx.rotate(a);
  ctx.fillStyle = "rgba(0,0,0,0.3)";
  rr(ctx, -1, -27, 17, 58, 6);
  ctx.fill();
  ctx.fillStyle = "#6f4727";
  rr(ctx, -3, -28, 16, 56, 6);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.stroke();
  for (let i = -2; i <= 2; i++) {
    circle(ctx, 5, i * 10.4, 5);
    ctx.fillStyle = "#b47c45";
    ctx.fill();
    ctx.lineWidth = 1.3;
    ctx.strokeStyle = INK;
    ctx.stroke();
    circle(ctx, 5, i * 10.4, 2.2);
    ctx.strokeStyle = "#7a4f2b";
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.restore();
  const fx = end.x + Math.cos(a) * 9;
  const fy = end.y + Math.sin(a) * 9;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";
  line(ctx, fx, fy, fx, fy - 24);
  ctx.fillStyle = "#ff5a5f";
  ctx.beginPath();
  ctx.moveTo(fx, fy - 24);
  ctx.lineTo(fx + 13, fy - 19.5);
  ctx.lineTo(fx, fy - 15);
  ctx.closePath();
  ctx.fill();
  ctx.lineWidth = 1.4;
  ctx.stroke();
}

/** Статичный фон уровня: земля, декорации, тропа, площадки, застава. */
export function drawBackground(ctx: Ctx, chapterIndex: number, map: MapGeom, seed: number): void {
  const ch = CHAPTERS[chapterIndex];
  const rand = rng(seed * 31 + 5);
  drawGround(ctx, ch, 0, 0, FIELD_W, FIELD_H, rand);
  drawRoad(ctx, map.path.pts, ch);

  for (let i = 0; i < 80; i++) {
    const p = pointAt(map.path, rand() * map.path.length);
    const off = (rand() - 0.5) * 20;
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = i % 3 === 0 ? shade(ch.path, 0.25) : ch.pathEdge;
    oval(ctx, p.x - Math.sin(p.angle) * off, p.y + Math.cos(p.angle) * off, 1 + rand() * 1.4, 0.8 + rand());
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const samples: Pt[] = [];
  for (let d = 0; d <= map.path.length; d += 10) samples.push(pointAt(map.path, d));
  const placed: Pt[] = [];
  let tries = 0;
  while (placed.length < 22 && tries++ < 500) {
    const x = 12 + rand() * (FIELD_W - 24);
    const y = 14 + rand() * (FIELD_H - 28);
    if (samples.some((s) => Math.hypot(s.x - x, s.y - y) < 33)) continue;
    if (map.pads.some((p) => Math.hypot(p.x - x, p.y - y) < 31)) continue;
    if (placed.some((p) => Math.hypot(p.x - x, p.y - y) < 30)) continue;
    placed.push({ x, y });
  }
  placed.sort((p, q) => p.y - q.y);
  for (const p of placed) {
    drawDecor(ctx, ch.decor[Math.floor(rand() * ch.decor.length)], ch, p.x, p.y, 0.9 + rand() * 0.35, rand);
  }

  for (const p of map.pads) drawPad(ctx, p.x, p.y);
  drawBase(ctx, map);

  const v = ctx.createRadialGradient(FIELD_W / 2, FIELD_H / 2, FIELD_H * 0.36, FIELD_W / 2, FIELD_H / 2, FIELD_H * 0.78);
  v.addColorStop(0, "rgba(12,6,22,0)");
  v.addColorStop(1, "rgba(12,6,22,0.38)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, FIELD_W, FIELD_H);
}

/** Кусок карты кампании: одна глава, тропа идёт синусоидой сверху вниз. */
export function drawTrailSection(
  ctx: Ctx,
  chapterIndex: number,
  width: number,
  height: number,
  trailX: (localY: number) => number,
): void {
  const ch = CHAPTERS[chapterIndex];
  const rand = rng(chapterIndex * 977 + 3);
  drawGround(ctx, ch, 0, 0, width, height, rand);
  const pts: Pt[] = [];
  for (let y = -30; y <= height + 30; y += 6) pts.push({ x: trailX(y), y });
  drawRoad(ctx, pts, ch);
  const placed: Pt[] = [];
  let tries = 0;
  const want = Math.round((width * height) / 8500);
  while (placed.length < want && tries++ < 600) {
    const x = 14 + rand() * (width - 28);
    const y = 18 + rand() * (height - 36);
    if (Math.abs(x - trailX(y)) < 52) continue;
    if (placed.some((p) => Math.hypot(p.x - x, p.y - y) < 34)) continue;
    placed.push({ x, y });
  }
  placed.sort((p, q) => p.y - q.y);
  for (const p of placed) {
    drawDecor(ctx, ch.decor[Math.floor(rand() * ch.decor.length)], ch, p.x, p.y, 1 + rand() * 0.4, rand);
  }
}

// ---------------------------------------------------------------- зомби

const Z_STYLE: Record<ZombieId, { skin: string; shirt: string; hair: string }> = {
  walker: { skin: "#a8d858", shirt: "#5b7fc0", hair: "#3d3a2c" },
  runner: { skin: "#bbe571", shirt: "#e0574f", hair: "#5a2f22" },
  imp: { skin: "#d0ec7e", shirt: "#a070dd", hair: "#4a2f66" },
  brute: { skin: "#88bf4a", shirt: "#d6953f", hair: "#3b2a1a" },
  armored: { skin: "#9aca62", shirt: "#7c8794", hair: "#aab4c0" },
  boss: { skin: "#76aa41", shirt: "#62387a", hair: "#2a1838" },
};

/** Зомби в локальных координатах: смотрит вправо, вид сверху. */
function zombieShape(ctx: Ctx, type: ZombieId, r: number, phase: number): void {
  const st = Z_STYLE[type];
  const sw = Math.sin(phase);
  const wide = type === "brute" || type === "boss" ? 1.1 : type === "runner" ? 0.86 : 0.97;
  const arm = r * (type === "runner" ? 1.08 : 1.3);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.fillStyle = INK;
  for (const side of [-1, 1]) {
    oval(ctx, side * sw * r * 0.5 - r * 0.1, side * r * 0.5, r * 0.36, r * 0.27);
    ctx.fill();
  }

  for (const pass of [0, 1]) {
    ctx.strokeStyle = pass === 0 ? INK : st.skin;
    ctx.lineWidth = r * (pass === 0 ? 0.64 : 0.4);
    for (const side of [-1, 1]) {
      line(ctx, r * 0.1, side * r * 0.78 * wide, arm + side * sw * r * 0.22, side * r * 0.5);
    }
  }

  oval(ctx, 0, 0, r * 0.72, r * wide);
  ctx.fillStyle = st.shirt;
  ctx.fill();
  ctx.lineWidth = Math.max(1.2, r * 0.16);
  ctx.strokeStyle = INK;
  ctx.stroke();

  if (type === "boss") {
    ctx.fillStyle = "#e6dfcc";
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(-r * 0.3, side * r * 0.78);
      ctx.lineTo(0, side * r * 1.38);
      ctx.lineTo(r * 0.3, side * r * 0.78);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }
  if (type === "armored") {
    ctx.fillStyle = "#c9d1da";
    for (const side of [-1, 1]) {
      circle(ctx, -r * 0.15, side * r * 0.62, r * 0.12);
      ctx.fill();
    }
  }

  const hr = r * (type === "imp" ? 0.74 : 0.6);
  const hx = r * 0.22;
  circle(ctx, hx, 0, hr);
  ctx.fillStyle = type === "armored" ? "#b4bec9" : st.skin;
  ctx.fill();
  ctx.stroke();

  if (type === "armored") {
    ctx.lineWidth = Math.max(1.2, r * 0.2);
    line(ctx, hx + hr * 0.42, -hr * 0.5, hx + hr * 0.42, hr * 0.5);
    ctx.strokeStyle = "rgba(255,255,255,0.55)";
    ctx.lineWidth = Math.max(1, r * 0.12);
    ctx.beginPath();
    ctx.arc(hx, 0, hr * 0.62, Math.PI * 0.75, Math.PI * 1.2);
    ctx.stroke();
    return;
  }

  ctx.fillStyle = st.hair;
  ctx.beginPath();
  ctx.arc(hx, 0, hr * 0.96, Math.PI * 0.6, Math.PI * 1.4);
  ctx.closePath();
  ctx.fill();

  const ex = hx + hr * 0.44;
  const ey = hr * 0.42;
  ctx.fillStyle = type === "boss" ? "#ff5252" : "#fff8d6";
  circle(ctx, ex, -ey, hr * 0.27);
  ctx.fill();
  circle(ctx, ex, ey, hr * 0.2);
  ctx.fill();
  if (type !== "boss") {
    ctx.fillStyle = INK;
    circle(ctx, ex + hr * 0.08, -ey, hr * 0.12);
    ctx.fill();
    circle(ctx, ex + hr * 0.06, ey, hr * 0.09);
    ctx.fill();
  }
}

function drawZombie(ctx: Ctx, z: Zombie, time: number): void {
  const r = z.radius;
  ctx.save();
  ctx.translate(z.x, z.y);
  ctx.fillStyle = "rgba(0,0,0,0.28)";
  oval(ctx, 1, 2.5, r * 0.98, r * 0.82);
  ctx.fill();
  ctx.rotate(z.angle);
  const bob = 1 + Math.sin(z.phase * 2) * 0.035;
  ctx.scale(bob, bob);
  zombieShape(ctx, z.type, r, z.phase);
  const slowed = time < z.slowUntil;
  if (slowed || z.flash > 0) {
    oval(ctx, r * 0.12, 0, r * 0.98, r * 1.08);
    if (slowed) {
      ctx.fillStyle = "rgba(150,228,255,0.45)";
      ctx.fill();
    }
    if (z.flash > 0) {
      ctx.fillStyle = `rgba(255,255,255,${(0.55 * z.flash).toFixed(3)})`;
      ctx.fill();
    }
  }
  ctx.restore();

  if (z.hp < z.maxHp || z.type === "boss") {
    const w = Math.max(14, r * 2.2);
    const h = z.type === "boss" ? 4 : 3;
    const x = z.x - w / 2;
    const y = z.y - r - 8;
    const ratio = Math.max(0, z.hp / z.maxHp);
    ctx.fillStyle = "rgba(20,14,30,0.88)";
    ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
    ctx.fillStyle = ratio > 0.5 ? "#9be04a" : ratio > 0.25 ? "#ffc93c" : "#ff5a5f";
    ctx.fillRect(x, y, w * ratio, h);
  }
}

// ---------------------------------------------------------------- башни

const BASES: Record<WeaponId, [string, string]> = {
  arrow: ["#8a5a33", "#aa7641"],
  cannon: ["#7d8794", "#9aa4af"],
  blizzard: ["#3f6c9a", "#62a4d4"],
  gun: ["#56703a", "#71934a"],
  laser: ["#2a2140", "#3c2f60"],
};

export function drawTower(
  ctx: Ctx,
  weapon: WeaponId,
  x: number,
  y: number,
  angle: number,
  tier: number,
  recoil = 0,
  spin = 0,
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  ctx.fillStyle = "rgba(0,0,0,0.32)";
  oval(ctx, 1.5, 3.5, 16.5, 15);
  ctx.fill();
  circle(ctx, 0, 0, 15);
  ctx.fillStyle = BASES[weapon][0];
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.stroke();
  circle(ctx, 0, 0, 10.5);
  ctx.fillStyle = BASES[weapon][1];
  ctx.fill();
  if (weapon === "laser") {
    ctx.strokeStyle = "#ff4d9d";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(255,255,255,0.28)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, 0, 12.8, Math.PI * 1.05, Math.PI * 1.65);
  ctx.stroke();

  for (let i = 0; i < tier; i++) {
    circle(ctx, (i - (tier - 1) / 2) * 6.2, 13.6, 2.4);
    ctx.fillStyle = "#ffd24a";
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  ctx.rotate(weapon === "blizzard" ? spin : angle);
  ctx.strokeStyle = INK;

  if (weapon === "arrow") {
    ctx.fillStyle = "#5b3a21";
    rr(ctx, -8, -2.3, 17, 4.6, 1.5);
    ctx.fill();
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(2, -11.5);
    ctx.quadraticCurveTo(12, 0, 2, 11.5);
    ctx.lineWidth = 4.4;
    ctx.strokeStyle = INK;
    ctx.stroke();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = "#e6c88f";
    ctx.stroke();
    const pull = -5 + recoil * 5.5;
    ctx.strokeStyle = "#f4efe6";
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(2, -11.5);
    ctx.lineTo(pull, 0);
    ctx.lineTo(2, 11.5);
    ctx.stroke();
    if (recoil < 0.45) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.8;
      line(ctx, pull, 0, 13, 0);
      ctx.strokeStyle = "#f4efe6";
      ctx.lineWidth = 1.3;
      line(ctx, pull, 0, 13, 0);
      ctx.fillStyle = "#d3dae2";
      ctx.beginPath();
      ctx.moveTo(16.5, 0);
      ctx.lineTo(11.5, -2.6);
      ctx.lineTo(11.5, 2.6);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }
  } else if (weapon === "cannon") {
    const k = recoil * 3.5;
    ctx.lineWidth = 1.5;
    ctx.fillStyle = "#2d3440";
    rr(ctx, -2 - k, -4.7, 18, 9.4, 2.5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#5c6677";
    rr(ctx, 12.5 - k, -5.7, 4.2, 11.4, 1.5);
    ctx.fill();
    ctx.stroke();
    circle(ctx, -3 - k, 0, 6.7);
    ctx.fillStyle = "#3b4452";
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.32)";
    ctx.lineWidth = 1.2;
    line(ctx, -k, -2.6, 11 - k, -2.6);
    if (recoil > 0.55) {
      ctx.fillStyle = "#ffcf6e";
      circle(ctx, 21, 0, 6 * recoil);
      ctx.fill();
      ctx.fillStyle = "#fff6dc";
      circle(ctx, 20, 0, 3 * recoil);
      ctx.fill();
    }
  } else if (weapon === "blizzard") {
    const arms = () => {
      for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI) / 3;
        const cx = Math.cos(a);
        const sy = Math.sin(a);
        line(ctx, -cx * 11.5, -sy * 11.5, cx * 11.5, sy * 11.5);
        for (const dir of [-1, 1]) {
          const bx = cx * 7.5 * dir;
          const by = sy * 7.5 * dir;
          line(ctx, bx, by, bx + Math.cos(a + 0.9) * 3.4 * dir, by + Math.sin(a + 0.9) * 3.4 * dir);
          line(ctx, bx, by, bx + Math.cos(a - 0.9) * 3.4 * dir, by + Math.sin(a - 0.9) * 3.4 * dir);
        }
      }
    };
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.8;
    arms();
    ctx.strokeStyle = "#eefcff";
    ctx.lineWidth = 1.8;
    arms();
    circle(ctx, 0, 0, 4 + recoil * 1.6);
    ctx.fillStyle = "#bff3ff";
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  } else if (weapon === "gun") {
    const k = recoil * 1.6;
    ctx.lineWidth = 1;
    ctx.fillStyle = "#1f2917";
    for (const s of [-2.8, 2.8]) {
      rr(ctx, 3 - k, s - 1.5, 13.5, 3, 1);
      ctx.fill();
      ctx.stroke();
    }
    ctx.lineWidth = 1.5;
    ctx.fillStyle = "#4a5f32";
    rr(ctx, -8.5, -6.6, 13.5, 13.2, 3);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.fillStyle = "#d1a83c";
    rr(ctx, -6.5, 4.2, 7.5, 5.2, 1);
    ctx.fill();
    ctx.stroke();
    circle(ctx, -2, -1.4, 2.7);
    ctx.fillStyle = "#7a9a4e";
    ctx.fill();
    ctx.stroke();
    if (recoil > 0.3) {
      ctx.fillStyle = "#fff2a8";
      for (const s of [-2.8, 2.8]) {
        circle(ctx, 18.5, s, 3 * recoil);
        ctx.fill();
      }
    }
  } else {
    ctx.lineWidth = 1.5;
    ctx.fillStyle = "#4a3a78";
    ctx.beginPath();
    ctx.moveTo(-9, -6.6);
    ctx.lineTo(6, -4.2);
    ctx.lineTo(10.5, 0);
    ctx.lineTo(6, 4.2);
    ctx.lineTo(-9, 6.6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#ff4d9d";
    ctx.lineWidth = 1.7;
    line(ctx, -5.5, 0, 6, 0);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1;
    circle(ctx, -5, 0, 2.7);
    ctx.fillStyle = "#ff7ab8";
    ctx.fill();
    ctx.stroke();
    ctx.shadowColor = "#ff4d9d";
    ctx.shadowBlur = 8;
    circle(ctx, 10.8, 0, 3.7);
    ctx.fillStyle = "#ffd9ec";
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.stroke();
  }
  ctx.restore();
}

function drawBeam(ctx: Ctx, t: Tower, time: number): void {
  if (!t.beam) return;
  const mx = t.x + Math.cos(t.angle) * 14;
  const my = t.y + Math.sin(t.angle) * 14;
  const flick = 1 + Math.sin(time * 52) * 0.2;
  const wide = 1 + (t.tier - 1) * 0.3;
  ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(255,77,157,0.32)";
  ctx.lineWidth = 7.5 * flick * wide;
  line(ctx, mx, my, t.beam.x, t.beam.y);
  ctx.strokeStyle = "#ff5fa8";
  ctx.lineWidth = 3.2 * flick * wide;
  line(ctx, mx, my, t.beam.x, t.beam.y);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1.2 * wide;
  line(ctx, mx, my, t.beam.x, t.beam.y);
  ctx.fillStyle = "rgba(255,220,238,0.92)";
  circle(ctx, t.beam.x, t.beam.y, 4.6 * flick);
  ctx.fill();
}

function drawProjectile(ctx: Ctx, p: Projectile): void {
  if (p.kind === "arrow") {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.lineCap = "round";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    line(ctx, -7, 0, 3, 0);
    ctx.strokeStyle = "#f4efe6";
    ctx.lineWidth = 1.3;
    line(ctx, -7, 0, 3, 0);
    ctx.fillStyle = "#d3dae2";
    ctx.beginPath();
    ctx.moveTo(6.5, 0);
    ctx.lineTo(2, -2.4);
    ctx.lineTo(2, 2.4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    return;
  }
  const h = Math.sin(Math.min(1, p.p) * Math.PI) * 16;
  ctx.fillStyle = "rgba(0,0,0,0.28)";
  oval(ctx, p.x, p.y, 4, 2.6);
  ctx.fill();
  circle(ctx, p.x, p.y - h, 4.2 + h * 0.07);
  ctx.fillStyle = "#262b33";
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  circle(ctx, p.x - 1.3, p.y - h - 1.4, 1.2);
  ctx.fill();
}

function drawEffect(ctx: Ctx, e: Effect): void {
  const k = Math.min(1, e.t / e.dur);
  ctx.lineCap = "round";
  switch (e.kind) {
    case "boom": {
      const r = e.r * (0.35 + 0.65 * easeOut(k));
      ctx.globalAlpha = 1 - k;
      circle(ctx, e.x, e.y, r);
      ctx.fillStyle = "#ffb347";
      ctx.fill();
      ctx.strokeStyle = "#5a2d12";
      ctx.lineWidth = 2;
      ctx.stroke();
      circle(ctx, e.x, e.y, r * 0.58);
      ctx.fillStyle = "#fff1c2";
      ctx.fill();
      break;
    }
    case "snow": {
      const r = e.r * easeOut(k);
      circle(ctx, e.x, e.y, r);
      ctx.globalAlpha = (1 - k) * 0.18;
      ctx.fillStyle = "#9fe8ff";
      ctx.fill();
      ctx.globalAlpha = (1 - k) * 0.85;
      ctx.strokeStyle = "#dff8ff";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      for (let i = 0; i < 10; i++) {
        const a = (i * TAU) / 10 + k * 1.6;
        circle(ctx, e.x + Math.cos(a) * r * 0.78, e.y + Math.sin(a) * r * 0.78, 1.7);
        ctx.fill();
      }
      break;
    }
    case "spark": {
      ctx.globalAlpha = 1 - k;
      ctx.strokeStyle = e.color;
      ctx.lineWidth = 1.6;
      for (let i = 0; i < 4; i++) {
        const a = (i * TAU) / 4 + 0.6;
        const r1 = e.r * 0.3;
        const r2 = e.r * (0.7 + k);
        line(ctx, e.x + Math.cos(a) * r1, e.y + Math.sin(a) * r1, e.x + Math.cos(a) * r2, e.y + Math.sin(a) * r2);
      }
      break;
    }
    case "puff": {
      ctx.globalAlpha = (1 - k) * 0.9;
      ctx.fillStyle = "#4f7a2a";
      circle(ctx, e.x, e.y, e.r * (0.7 - 0.35 * k));
      ctx.fill();
      ctx.fillStyle = "#8cc94a";
      for (let i = 0; i < 6; i++) {
        const a = i * 1.047 + 0.3;
        const d = e.r * (0.35 + k * 1.4);
        circle(ctx, e.x + Math.cos(a) * d, e.y + Math.sin(a) * d, e.r * 0.34 * (1 - k * 0.6));
        ctx.fill();
      }
      break;
    }
    case "coin": {
      const y = e.y - 16 * easeOut(k);
      ctx.globalAlpha = k < 0.7 ? 1 : (1 - k) / 0.3;
      ctx.font = `800 10px ${CANVAS_FONT}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      ctx.lineJoin = "round";
      ctx.lineWidth = 3;
      ctx.strokeStyle = INK;
      ctx.strokeText(`+${e.value}`, e.x, y);
      ctx.fillStyle = "#ffd24a";
      ctx.fillText(`+${e.value}`, e.x, y);
      break;
    }
    case "tracer": {
      ctx.globalAlpha = 1 - k;
      ctx.strokeStyle = "#fff2a8";
      ctx.lineWidth = 1.5;
      line(ctx, e.x, e.y, e.x2, e.y2);
      ctx.fillStyle = "#fff8d0";
      circle(ctx, e.x2, e.y2, 2);
      ctx.fill();
      break;
    }
    case "leak": {
      ctx.globalAlpha = 1 - k;
      ctx.strokeStyle = "#ff5a5f";
      ctx.lineWidth = 4;
      circle(ctx, e.x, e.y, e.r * (0.5 + k));
      ctx.stroke();
      ctx.font = `800 13px ${CANVAS_FONT}`;
      ctx.textAlign = "center";
      ctx.lineJoin = "round";
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = INK;
      const ty = Math.max(16, e.y - 30 - 12 * k);
      ctx.strokeText(`−${e.value}`, e.x, ty);
      ctx.fillStyle = "#ff8a8e";
      ctx.fillText(`−${e.value}`, e.x, ty);
      break;
    }
  }
  ctx.globalAlpha = 1;
}

// ---------------------------------------------------------------- сцена

export interface SceneView {
  selectedPad: number | null;
  selectedTower: number | null;
  /** Подсветить свободные площадки (пока игрок не поставил первую башню). */
  hintPads: boolean;
  /** Показать радиус для оружия, которое игрок собирается поставить. */
  previewRange: number | null;
}

function rangeRing(ctx: Ctx, x: number, y: number, r: number, color: string): void {
  circle(ctx, x, y, r);
  ctx.fillStyle = "rgba(255,255,255,0.09)";
  ctx.fill();
  ctx.setLineDash([5, 5]);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.setLineDash([]);
}

export function drawScene(ctx: Ctx, game: Game, bg: CanvasImageSource | null, view: SceneView, now: number): void {
  if (bg) ctx.drawImage(bg, 0, 0, FIELD_W, FIELD_H);
  const pulse = 0.5 + 0.5 * Math.sin(now * 4.5);

  game.map.pads.forEach((p, i) => {
    if (game.padTower[i] !== null) return;
    if (view.selectedPad === i) {
      if (view.previewRange) rangeRing(ctx, p.x, p.y, view.previewRange, "rgba(255,255,255,0.75)");
      circle(ctx, p.x, p.y, 17 + pulse * 2);
      ctx.strokeStyle = "#c6f55a";
      ctx.lineWidth = 3;
      ctx.stroke();
    } else if (view.hintPads) {
      circle(ctx, p.x, p.y, 16.5 + pulse * 3);
      ctx.strokeStyle = `rgba(198,245,90,${(0.35 + pulse * 0.5).toFixed(3)})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  });

  const selected = game.towerById(view.selectedTower);
  if (selected) rangeRing(ctx, selected.x, selected.y, selected.stats.range, "rgba(255,255,255,0.75)");

  for (const z of game.zombies) drawZombie(ctx, z, game.time);
  for (const t of game.towers) drawTower(ctx, t.weapon, t.x, t.y, t.angle, t.tier, t.recoil, t.spin);
  if (selected) {
    circle(ctx, selected.x, selected.y, 17.5 + pulse * 1.5);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  for (const t of game.towers) drawBeam(ctx, t, now);
  for (const p of game.projectiles) drawProjectile(ctx, p);
  for (const e of game.effects) drawEffect(ctx, e);
}

// ---------------------------------------------------------------- значки для интерфейса

export function drawWeaponIcon(ctx: Ctx, weapon: WeaponId, size: number): void {
  ctx.save();
  ctx.translate(size / 2, size / 2 - size * 0.02);
  const s = size / 39;
  ctx.scale(s, s);
  drawTower(ctx, weapon, 0, 0, -Math.PI / 4, 0, 0, 0.5);
  ctx.restore();
}

export function drawZombieIcon(ctx: Ctx, type: ZombieId, size: number): void {
  const r = 9 + (ZOMBIES[type].radius - 9) * 0.45;
  ctx.save();
  ctx.translate(size / 2, size / 2 + size * 0.08);
  const s = size / 36;
  ctx.scale(s, s);
  ctx.rotate(-Math.PI / 2);
  zombieShape(ctx, type, r, 0.9);
  ctx.restore();
}
