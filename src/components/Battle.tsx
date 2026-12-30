"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  CHAPTERS,
  FIELD_H,
  FIELD_W,
  MAX_TIER,
  WEAPONS,
  WEAPON_IDS,
  type Kills,
  type WeaponId,
} from "@/game/config";
import { Game, type GameStatus } from "@/game/engine";
import { drawBackground, drawScene, shade, type SceneView } from "@/game/render";
import { BoltIcon, CoinIcon, HeartIcon, LockIcon, PauseIcon, Sprite } from "./ui";

export interface BattleOutcome {
  won: boolean;
  livesLeft: number;
  kills: Kills;
}

interface Props {
  levelId: number;
  arsenal: Record<WeaponId, number>;
  /** Бой закончился сам: победа или поражение. */
  onEnd: (outcome: BattleOutcome) => void;
  /** Игрок вышел из боя через паузу. */
  onQuit: (outcome: BattleOutcome) => void;
}

interface Hud {
  lives: number;
  energy: number;
  coins: number;
  wave: number;
  waves: number;
  countdown: number | null;
  status: GameStatus;
  canCall: boolean;
  towers: number;
  boosts: number;
}

const STEP = 1 / 60;

function readHud(game: Game): Hud {
  return {
    lives: game.lives,
    energy: game.energy,
    coins: game.coins,
    wave: game.waveIndex + 1,
    waves: game.waveCount,
    countdown: game.countdown === null ? null : Math.max(0, Math.ceil(game.countdown)),
    status: game.status,
    canCall: game.canCallWave,
    towers: game.towers.length,
    boosts: game.towers.reduce((sum, t) => sum + t.tier, 0),
  };
}

const hudKey = (h: Hud) =>
  `${h.lives}|${h.energy}|${h.coins}|${h.wave}|${h.countdown}|${h.status}|${h.canCall}|${h.towers}|${h.boosts}`;

export default function Battle({ levelId, arsenal, onEnd, onQuit }: Props) {
  const [game] = useState(() => new Game(levelId, arsenal));
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLCanvasElement | null>(null);
  const viewRef = useRef<SceneView>({ selectedPad: null, selectedTower: null, hintPads: true, previewRange: null });
  const speedRef = useRef(1);
  const pausedRef = useRef(false);
  const endedRef = useRef(false);
  const hudKeyRef = useRef("");
  const onEndRef = useRef(onEnd);

  const [hud, setHud] = useState<Hud>(() => readHud(game));
  const [sel, setSel] = useState<{ pad: number | null; tower: number | null }>({ pad: null, tower: null });
  const [speed, setSpeed] = useState(1);
  const [paused, setPaused] = useState(false);
  const [hint, setHint] = useState<string | null>(null);

  useEffect(() => {
    onEndRef.current = onEnd;
  }, [onEnd]);
  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);
  useEffect(() => {
    viewRef.current.selectedPad = sel.pad;
    viewRef.current.selectedTower = sel.tower;
  }, [sel]);

  // Размер поля: вписываем в свободное место, фон уровня рисуем один раз на размер.
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const fit = () => {
      const w = Math.max(120, Math.floor(Math.min(wrap.clientWidth, (wrap.clientHeight * FIELD_W) / FIELD_H)));
      const h = Math.round((w * FIELD_H) / FIELD_W);
      const dpr = Math.min(3, window.devicePixelRatio || 1);
      const pw = Math.round(w * dpr);
      const ph = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      if (canvas.width === pw && canvas.height === ph && bgRef.current) return;
      canvas.width = pw;
      canvas.height = ph;
      const bg = document.createElement("canvas");
      bg.width = pw;
      bg.height = ph;
      const bctx = bg.getContext("2d");
      if (bctx) {
        const s = pw / FIELD_W;
        bctx.setTransform(s, 0, 0, s, 0, 0);
        drawBackground(bctx, game.level.chapter, game.map, game.level.id);
        bgRef.current = bg;
      }
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(wrap);
    return () => observer.disconnect();
  }, [game]);

  // Игровой цикл: фиксированный шаг симуляции, отрисовка каждый кадр.
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!pausedRef.current) {
        acc += dt * speedRef.current;
        let steps = 0;
        while (acc >= STEP && steps < 12) {
          game.update(STEP);
          acc -= STEP;
          steps += 1;
        }
        if (steps === 12) acc = 0;
      }
      viewRef.current.hintPads = game.towers.length === 0 && !game.over;
      const ctx = canvas.getContext("2d");
      if (ctx && canvas.width > 0) {
        const s = canvas.width / FIELD_W;
        ctx.setTransform(s, 0, 0, s, 0, 0);
        drawScene(ctx, game, bgRef.current, viewRef.current, now / 1000);
      }
      const next = readHud(game);
      const key = hudKey(next);
      if (key !== hudKeyRef.current) {
        hudKeyRef.current = key;
        setHud(next);
      }
      if (game.over && !endedRef.current) {
        endedRef.current = true;
        setSel({ pad: null, tower: null });
        onEndRef.current({ won: game.status === "won", livesLeft: game.lives, kills: { ...game.kills } });
      }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [game]);

  const onPointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    if (game.over) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * FIELD_W;
    const y = ((e.clientY - rect.top) / rect.height) * FIELD_H;
    let best = -1;
    let bestDist = 25;
    game.map.pads.forEach((p, i) => {
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setHint(null);
    if (best === -1) {
      setSel({ pad: null, tower: null });
      return;
    }
    const towerId = game.padTower[best];
    setSel(towerId === null ? { pad: best, tower: null } : { pad: null, tower: towerId });
  };

  const build = (weapon: WeaponId) => {
    if (sel.pad === null) return;
    const def = WEAPONS[weapon];
    if ((arsenal[weapon] ?? 0) < 1) {
      setHint(
        weapon === "laser"
          ? "Лазер покупается в арсенале за голоса ВКонтакте."
          : `«${def.name}» ещё не открыто: в арсенале за ${def.unlockCoins} монет.`,
      );
      return;
    }
    if (game.energy < def.buildCost) {
      setHint(`Не хватает энергии: нужно ${def.buildCost}, есть ${game.energy}. Энергия падает с убитых зомби.`);
      return;
    }
    if (game.build(sel.pad, weapon)) {
      setSel({ pad: null, tower: null });
      setHint(null);
      setHud(readHud(game));
    }
  };

  const callWave = () => {
    if (game.startNextWave()) setHud(readHud(game));
  };

  const outcome = (): BattleOutcome => ({ won: false, livesLeft: game.lives, kills: { ...game.kills } });

  const chapter = CHAPTERS[game.level.chapter];
  const tower = sel.tower !== null ? game.towerById(sel.tower) : null;
  const boostCost = tower ? game.boostCost(tower) : null;

  return (
    <div className="battle">
      <header className="hud">
        <span className="hud-stat" role="img" aria-label={`Жизни: ${hud.lives}`}>
          <HeartIcon />
          <b>{hud.lives}</b>
        </span>
        <span className="hud-stat" role="img" aria-label={`Энергия для башен: ${hud.energy}`}>
          <BoltIcon />
          <b>{hud.energy}</b>
        </span>
        <span className="hud-stat hud-coins" role="img" aria-label={`Монеты за этот бой: ${hud.coins}`}>
          <CoinIcon />
          <b>+{hud.coins}</b>
        </span>
        <span className="hud-wave">
          Волна <b>{Math.max(1, hud.wave)}</b>/{hud.waves}
        </span>
      </header>

      <div
        className="field-wrap"
        ref={wrapRef}
        style={{ background: `linear-gradient(${shade(chapter.groundA, -0.16)}, ${shade(chapter.groundB, -0.16)})` }}
      >
        <canvas
          ref={canvasRef}
          className="field"
          onPointerDown={onPointerDown}
          role="img"
          aria-label={`Поле боя, уровень ${levelId}`}
        />
      </div>

      <div className="panel">
        <div className="panel-main">
          {sel.pad !== null ? (
            <>
              <div className="build-grid">
                {WEAPON_IDS.map((id) => {
                  const def = WEAPONS[id];
                  const locked = (arsenal[id] ?? 0) < 1;
                  const poor = !locked && hud.energy < def.buildCost;
                  return (
                    <button
                      key={id}
                      type="button"
                      className={`build-btn${locked ? " is-locked" : ""}${poor ? " is-poor" : ""}`}
                      onClick={() => build(id)}
                      aria-label={
                        locked
                          ? def.unlockCoins === null
                            ? `${def.name}: не куплен, продаётся в арсенале за голоса`
                            : `${def.name}: не открыто, в арсенале за ${def.unlockCoins} монет`
                          : `Поставить: ${def.name}, ${def.buildCost} энергии`
                      }
                    >
                      <span className="build-art">
                        <Sprite kind="weapon" id={id} size={36} />
                        {locked && (
                          <span className="build-lock">
                            <LockIcon size={14} />
                          </span>
                        )}
                      </span>
                      <span className="build-name">{def.short}</span>
                      <span className="build-cost">
                        {locked ? (
                          def.unlockCoins === null ? (
                            "голоса"
                          ) : (
                            <>
                              <CoinIcon size={12} />
                              {def.unlockCoins}
                            </>
                          )
                        ) : (
                          <>
                            <BoltIcon size={12} />
                            {def.buildCost}
                          </>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="panel-note" role="status">
                {hint ?? "Выберите, что поставить на площадку."}
              </p>
            </>
          ) : tower ? (
            <div className="tower-panel">
              <Sprite kind="weapon" id={tower.weapon} size={46} />
              <div className="tower-info">
                <b>{WEAPONS[tower.weapon].name}</b>
                <span>
                  Усиление {tower.tier}/{MAX_TIER} ·{" "}
                  {tower.weapon === "blizzard"
                    ? `замедляет на ${Math.round(tower.stats.slow * 100)}%`
                    : tower.weapon === "laser"
                      ? `урон ${Math.round(tower.stats.damage)} в сек.`
                      : `урон ${Math.round(tower.stats.damage)}`}
                </span>
              </div>
              <div className="tower-actions">
                <button
                  type="button"
                  className="btn btn-lime btn-sm"
                  disabled={boostCost === null || hud.energy < boostCost}
                  onClick={() => {
                    if (game.boost(tower.id)) setHud(readHud(game));
                  }}
                >
                  {boostCost === null ? (
                    "Максимум"
                  ) : (
                    <>
                      Усилить <BoltIcon size={14} />
                      {boostCost}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    game.sell(tower.id);
                    setSel({ pad: null, tower: null });
                    setHud(readHud(game));
                  }}
                >
                  Продать <BoltIcon size={14} />+{game.sellRefund(tower)}
                </button>
              </div>
            </div>
          ) : hud.status === "ready" ? (
            <div className="panel-row">
              <p className="panel-text">
                {hud.towers === 0 ? (
                  "Нажмите на каменную площадку у тропы и поставьте башню."
                ) : (
                  <>
                    Башни строятся за энергию <BoltIcon size={13} /> — её дают убитые зомби. Монеты{" "}
                    <CoinIcon size={13} /> копятся на прокачку в арсенале.
                  </>
                )}
              </p>
              <button type="button" className="btn btn-lime" onClick={callWave} disabled={hud.towers === 0}>
                В бой!
              </button>
            </div>
          ) : hud.canCall && hud.status === "playing" ? (
            <div className="panel-row">
              <p className="panel-text">
                Следующая волна через <b>{hud.countdown ?? 0} с</b>. Вызовите раньше — получите энергию.
              </p>
              <button type="button" className="btn btn-gold" onClick={callWave}>
                Вызвать <BoltIcon size={15} />+{(hud.countdown ?? 0) * 2}
              </button>
            </div>
          ) : (
            <p className="panel-text">
              {hud.status !== "playing"
                ? "Бой окончен."
                : hud.wave >= hud.waves
                  ? "Последняя волна! Держите оборону."
                  : `Идёт волна ${hud.wave} из ${hud.waves}. Нажмите на площадку, чтобы поставить башню, или на башню — чтобы усилить её.`}
            </p>
          )}
        </div>
        <div className="panel-side">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setSpeed((s) => (s === 1 ? 2 : 1))}
            aria-label={speed === 1 ? "Ускорить бой вдвое" : "Вернуть обычную скорость"}
            aria-pressed={speed === 2}
          >
            ×{speed}
          </button>
          <button type="button" className="icon-btn" onClick={() => setPaused(true)} aria-label="Пауза">
            <PauseIcon />
          </button>
        </div>
      </div>

      {paused && !game.over && (
        <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="pause-title">
          <div className="overlay-card">
            <h2 id="pause-title" className="display title-lg">
              Пауза
            </h2>
            <button type="button" className="btn btn-lime btn-wide" onClick={() => setPaused(false)} autoFocus>
              Продолжить
            </button>
            <button type="button" className="btn btn-ghost btn-wide" onClick={() => onQuit(outcome())}>
              Выйти из боя
            </button>
            <p className="fine">Монеты за уже убитых зомби сохранятся.</p>
          </div>
        </div>
      )}
    </div>
  );
}
