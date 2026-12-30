"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import {
  CHAPTERS,
  LASER_PRICE_VOTES,
  LEVELS_PER_CHAPTER,
  LEVEL_COUNT,
  MAX_WEAPON_LEVEL,
  WEAPONS,
  WEAPON_IDS,
  ZOMBIES,
  ZOMBIE_IDS,
  getLevel,
  upgradeCost,
  weaponStats,
  type WeaponId,
} from "@/game/config";
import { drawTrailSection } from "@/game/render";
import type { FinishResult, PlayerState } from "@/game/types";
import { api, initVk, messageOf, showLaserOrder } from "@/lib/client";
import Battle, { type BattleOutcome } from "./Battle";
import {
  ArsenalIcon,
  COIN_FORMS,
  CloseIcon,
  CoinIcon,
  LockIcon,
  SkullIcon,
  Sprite,
  Stars,
  TrailIcon,
  fmt,
  plural,
} from "./ui";

type ResultView =
  | { phase: "saving"; outcome: BattleOutcome }
  | { phase: "error"; outcome: BattleOutcome; message: string }
  | { phase: "done"; outcome: BattleOutcome; result: FinishResult };

interface Toast {
  id: number;
  text: string;
  tone: "ok" | "bad" | "info";
}

type ArsenalAction = "unlock" | "upgrade";

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
const VOTE_FORMS: [string, string, string] = ["голос", "голоса", "голосов"];
const votesLabel = `${LASER_PRICE_VOTES} ${plural(LASER_PRICE_VOTES, VOTE_FORMS)}`;

function affordableCount(state: PlayerState): number {
  let count = 0;
  for (const id of WEAPON_IDS) {
    const level = state.weapons[id];
    const price = WEAPONS[id].unlockCoins;
    if (level === 0) {
      if (price !== null && state.coins >= price) count += 1;
    } else if (level < MAX_WEAPON_LEVEL && state.coins >= upgradeCost(id, level)) {
      count += 1;
    }
  }
  return count;
}

export default function GameApp() {
  const [state, setState] = useState<PlayerState | null>(null);
  const [bootError, setBootError] = useState<string | null>(null);
  const [tab, setTab] = useState<"trail" | "arsenal">("trail");
  const [sheet, setSheet] = useState<number | null>(null);
  const [battle, setBattle] = useState<{ levelId: number; runId: string; key: number } | null>(null);
  const [result, setResult] = useState<ResultView | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const [starting, setStarting] = useState(false);
  const [pending, setPending] = useState<string | null>(null);

  const notify = useCallback((text: string, tone: Toast["tone"] = "info") => {
    setToast({ id: Date.now(), text, tone });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3800);
    return () => clearTimeout(timer);
  }, [toast]);

  const load = useCallback(async () => {
    setBootError(null);
    try {
      const data = await api<{ state: PlayerState }>("/api/session");
      setState(data.state);
    } catch (error) {
      setBootError(messageOf(error));
    }
  }, []);

  useEffect(() => {
    void initVk();
    void load();
  }, [load]);

  const begin = async (levelId: number) => {
    if (starting) return;
    setStarting(true);
    try {
      const data = await api<{ runId: string }>("/api/runs", { level: levelId });
      setSheet(null);
      setResult(null);
      setBattle({ levelId, runId: data.runId, key: Date.now() });
    } catch (error) {
      notify(messageOf(error), "bad");
    } finally {
      setStarting(false);
    }
  };

  const submit = useCallback(async (runId: string, outcome: BattleOutcome) => {
    setResult({ phase: "saving", outcome });
    try {
      const data = await api<{ result: FinishResult; state: PlayerState }>(`/api/runs/${runId}/finish`, outcome);
      setState(data.state);
      setResult({ phase: "done", outcome, result: data.result });
    } catch (error) {
      setResult({ phase: "error", outcome, message: messageOf(error) });
    }
  }, []);

  const quit = async (outcome: BattleOutcome) => {
    const current = battle;
    setBattle(null);
    setResult(null);
    if (!current) return;
    const killed = ZOMBIE_IDS.reduce((sum, id) => sum + outcome.kills[id], 0);
    if (killed === 0) return;
    try {
      const data = await api<{ result: FinishResult; state: PlayerState }>(`/api/runs/${current.runId}/finish`, {
        ...outcome,
        won: false,
      });
      setState(data.state);
      if (data.result.coins > 0) {
        notify(`+${data.result.coins} ${plural(data.result.coins, COIN_FORMS)} за убитых зомби`, "ok");
      }
    } catch (error) {
      notify(messageOf(error), "bad");
    }
  };

  const leaveBattle = (next: "trail" | "arsenal") => {
    setBattle(null);
    setResult(null);
    setTab(next);
  };

  const arsenalAction = async (action: ArsenalAction, weapon: WeaponId) => {
    if (pending) return;
    setPending(`${action}:${weapon}`);
    try {
      const data = await api<{ state: PlayerState }>("/api/arsenal", { action, weapon });
      setState(data.state);
      notify(
        action === "unlock"
          ? `«${WEAPONS[weapon].name}» теперь в вашем арсенале!`
          : `«${WEAPONS[weapon].name}»: уровень ${data.state.weapons[weapon]}`,
        "ok",
      );
    } catch (error) {
      notify(messageOf(error), "bad");
    } finally {
      setPending(null);
    }
  };

  const buyLaser = async () => {
    if (pending || !state?.canPay) return;
    setPending("laser");
    try {
      const outcome = await showLaserOrder();
      if (outcome === "unsupported") {
        notify("На этом устройстве ВКонтакте не поддерживает покупки. Попробуйте с Android или компьютера.", "bad");
        return;
      }
      // Окно оплаты закрылось. Лазер появляется только после того, как сервер игры
      // получит от ВКонтакте подтверждение платежа, — поэтому спрашиваем сервер.
      const attempts = outcome === "confirmed" ? 8 : 1;
      for (let i = 0; i < attempts; i++) {
        const data = await api<{ state: PlayerState }>("/api/session");
        setState(data.state);
        if (data.state.weapons.laser > 0) {
          notify("Лазер ваш! Ставьте его в бою на любую площадку.", "ok");
          return;
        }
        if (i < attempts - 1) await sleep(900);
      }
      notify(
        outcome === "confirmed"
          ? "Платёж ещё обрабатывается. Лазер появится в арсенале, как только ВКонтакте его подтвердит."
          : "Покупка не завершена.",
        "info",
      );
    } catch (error) {
      notify(messageOf(error), "bad");
    } finally {
      setPending(null);
    }
  };

  const toastNode = toast ? (
    <div key={toast.id} className={`toast tone-${toast.tone}`} role="status" aria-live="polite">
      {toast.text}
    </div>
  ) : null;

  if (!state) {
    return (
      <div className="app app-center">
        <div className="boot">
          <h1 className="display brand-xl">Мёртвая тропа</h1>
          {bootError ? (
            <>
              <p className="boot-text" role="alert">
                {bootError}
              </p>
              <button type="button" className="btn btn-lime" onClick={() => void load()}>
                Повторить
              </button>
            </>
          ) : (
            <p className="boot-text" role="status">
              Зомби уже на подходе…
            </p>
          )}
        </div>
      </div>
    );
  }

  if (battle) {
    return (
      <div className="app">
        <Battle
          key={battle.key}
          levelId={battle.levelId}
          arsenal={state.weapons}
          onEnd={(outcome) => void submit(battle.runId, outcome)}
          onQuit={(outcome) => void quit(outcome)}
        />
        {result && (
          <ResultModal
            view={result}
            levelId={battle.levelId}
            busy={starting}
            onResend={() => void submit(battle.runId, result.outcome)}
            onRetry={() => void begin(battle.levelId)}
            onNext={() => void begin(battle.levelId + 1)}
            onLeave={leaveBattle}
          />
        )}
        {toastNode}
      </div>
    );
  }

  const canAfford = affordableCount(state);

  return (
    <div className="app">
      <header className="topbar">
        <h1 className="display brand">Мёртвая тропа</h1>
        <div className="pill" role="img" aria-label={`Монеты: ${state.coins}`}>
          <CoinIcon size={20} />
          <b>{fmt(state.coins)}</b>
        </div>
      </header>

      <main className="scroll">
        {tab === "trail" ? (
          <Trail
            state={state}
            onPick={(id) => {
              if (id > state.maxLevel) notify(`Сначала пройдите уровень ${id - 1}.`, "info");
              else setSheet(id);
            }}
          />
        ) : (
          <Arsenal state={state} pending={pending} onAction={arsenalAction} onBuyLaser={buyLaser} />
        )}
      </main>

      <nav className="tabbar" aria-label="Разделы игры">
        <button
          type="button"
          className="tab"
          aria-current={tab === "trail" ? "page" : undefined}
          onClick={() => setTab("trail")}
        >
          <TrailIcon />
          Тропа
        </button>
        <button
          type="button"
          className="tab"
          aria-current={tab === "arsenal" ? "page" : undefined}
          onClick={() => setTab("arsenal")}
        >
          <ArsenalIcon />
          Арсенал
          {canAfford > 0 && tab !== "arsenal" && (
            <span className="tab-badge" aria-label={`Можно купить: ${canAfford}`}>
              {canAfford}
            </span>
          )}
        </button>
      </nav>

      {sheet !== null && (
        <LevelSheet
          levelId={sheet}
          best={state.stars[String(sheet)] ?? 0}
          busy={starting}
          onClose={() => setSheet(null)}
          onStart={() => void begin(sheet)}
        />
      )}
      {toastNode}
    </div>
  );
}

// ---------------------------------------------------------------- тропа (карта уровней)

const NODE_GAP = 92;
const SECTION_TOP = 78;
const SECTION_H = SECTION_TOP + LEVELS_PER_CHAPTER * NODE_GAP;

function trailX(width: number, globalY: number): number {
  return width / 2 + Math.sin((globalY / NODE_GAP) * 1.05 + 0.6) * width * 0.25;
}

function Trail({ state, onPick }: { state: PlayerState; onPick: (level: number) => void }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const currentRef = useRef<HTMLButtonElement>(null);
  const [width, setWidth] = useState(0);
  const ready = width > 0;

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const measure = () => setWidth(el.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (ready) currentRef.current?.scrollIntoView({ block: "center" });
  }, [ready]);

  const done = Object.keys(state.stars).length;
  const starTotal = Object.values(state.stars).reduce((sum, s) => sum + s, 0);

  return (
    <div ref={boxRef} className="trail">
      {ready &&
        CHAPTERS.map((_, index) => (
          <ChapterSection
            key={index}
            index={index}
            width={width}
            state={state}
            onPick={onPick}
            currentRef={currentRef}
          />
        ))}
      {ready && (
        <p className="trail-end">
          Пройдено {done} из {LEVEL_COUNT} · звёзд {starTotal} из {LEVEL_COUNT * 3}
        </p>
      )}
    </div>
  );
}

function ChapterSection({
  index,
  width,
  state,
  onPick,
  currentRef,
}: {
  index: number;
  width: number;
  state: PlayerState;
  onPick: (level: number) => void;
  currentRef: RefObject<HTMLButtonElement | null>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chapter = CHAPTERS[index];
  const first = index * LEVELS_PER_CHAPTER + 1;
  const locked = first > state.maxLevel;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(SECTION_H * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawTrailSection(ctx, index, width, SECTION_H, (y) => trailX(width, index * SECTION_H + y));
  }, [index, width]);

  return (
    <section
      className={`chapter${locked ? " is-locked" : ""}`}
      style={{ height: SECTION_H }}
      aria-label={`Глава ${index + 1}: ${chapter.name}`}
    >
      <canvas ref={canvasRef} className="chapter-bg" aria-hidden="true" />
      <div className="chapter-plaque" style={{ borderColor: chapter.accent }}>
        <span>Глава {index + 1}</span>
        <h2 className="display" style={{ color: chapter.accent }}>
          {chapter.name}
        </h2>
      </div>
      {Array.from({ length: LEVELS_PER_CHAPTER }, (_, j) => {
        const id = first + j;
        const y = SECTION_TOP + NODE_GAP / 2 + j * NODE_GAP;
        const x = trailX(width, index * SECTION_H + y);
        const stars = state.stars[String(id)] ?? 0;
        const open = id <= state.maxLevel;
        const kind = !open ? "is-locked" : stars > 0 ? "is-done" : "is-current";
        const boss = id % 3 === 0;
        return (
          <button
            key={id}
            type="button"
            ref={id === Math.min(state.maxLevel, LEVEL_COUNT) ? currentRef : undefined}
            className={`node ${kind}`}
            style={{ left: x, top: y }}
            onClick={() => onPick(id)}
            aria-label={
              open
                ? `Уровень ${id}${boss ? ", с боссом" : ""}${stars > 0 ? `, пройден на ${stars} из 3 звёзд` : ""}`
                : `Уровень ${id}, закрыт`
            }
          >
            <span className="node-disc">{open ? id : <LockIcon size={20} />}</span>
            {boss && (
              <span className="node-boss">
                <SkullIcon size={15} />
              </span>
            )}
            {open && (
              <span className="node-stars" aria-hidden="true">
                <Stars value={stars} size={13} />
              </span>
            )}
          </button>
        );
      })}
    </section>
  );
}

// ---------------------------------------------------------------- арсенал

function Arsenal({
  state,
  pending,
  onAction,
  onBuyLaser,
}: {
  state: PlayerState;
  pending: string | null;
  onAction: (action: ArsenalAction, weapon: WeaponId) => void;
  onBuyLaser: () => void;
}) {
  return (
    <div className="arsenal">
      <p className="lead">
        Монеты падают с каждого убитого зомби. Открывайте новое оружие и прокачивайте его — прокачка действует во всех
        боях.
      </p>
      {WEAPON_IDS.map((id) => (
        <WeaponCard key={id} id={id} state={state} pending={pending} onAction={onAction} onBuyLaser={onBuyLaser} />
      ))}
      {state.mode === "guest" && !state.vkUnverified && (
        <p className="guest-note">Вы играете как гость: прогресс сохраняется для этого браузера.</p>
      )}
    </div>
  );
}

function WeaponCard({
  id,
  state,
  pending,
  onAction,
  onBuyLaser,
}: {
  id: WeaponId;
  state: PlayerState;
  pending: string | null;
  onAction: (action: ArsenalAction, weapon: WeaponId) => void;
  onBuyLaser: () => void;
}) {
  const def = WEAPONS[id];
  const level = state.weapons[id];
  const owned = level > 0;
  const maxed = level >= MAX_WEAPON_LEVEL;
  const cur = weaponStats(id, Math.max(1, level));
  const next = owned && !maxed ? weaponStats(id, level + 1) : null;
  const busy = pending !== null;

  const stats: { label: string; value: string; next: string | null }[] = [
    {
      label: id === "laser" ? "Урон в сек." : "Урон",
      value: String(Math.round(cur.damage)),
      next: next ? String(Math.round(next.damage)) : null,
    },
    id === "blizzard"
      ? {
          label: "Замедление",
          value: `${Math.round(cur.slow * 100)}%`,
          next: next ? `${Math.round(next.slow * 100)}%` : null,
        }
      : id === "laser"
        ? { label: "Броня", value: "насквозь", next: null }
        : { label: "Темп огня", value: `${(1 / def.interval).toFixed(1).replace(".", ",")} в сек.`, next: null },
    { label: "Дальность", value: String(Math.round(cur.range)), next: next ? String(Math.round(next.range)) : null },
  ];

  let action: React.ReactNode;
  if (owned && maxed) {
    action = <p className="maxed">Прокачано до предела</p>;
  } else if (owned) {
    const cost = upgradeCost(id, level);
    const lack = cost - state.coins;
    action = (
      <>
        <button
          type="button"
          className="btn btn-gold btn-wide"
          disabled={busy || lack > 0}
          onClick={() => onAction("upgrade", id)}
        >
          Прокачать до {level + 1} ур. <CoinIcon size={17} />
          {fmt(cost)}
        </button>
        {lack > 0 && (
          <p className="need">
            Не хватает {fmt(lack)} {plural(lack, COIN_FORMS)}
          </p>
        )}
      </>
    );
  } else if (def.unlockCoins !== null) {
    const lack = def.unlockCoins - state.coins;
    action = (
      <>
        <button
          type="button"
          className="btn btn-lime btn-wide"
          disabled={busy || lack > 0}
          onClick={() => onAction("unlock", id)}
        >
          Открыть <CoinIcon size={17} />
          {fmt(def.unlockCoins)}
        </button>
        {lack > 0 && (
          <p className="need">
            Не хватает {fmt(lack)} {plural(lack, COIN_FORMS)}
          </p>
        )}
      </>
    );
  } else {
    action = (
      <>
        <button type="button" className="btn btn-laser btn-wide" disabled={busy || !state.canPay} onClick={onBuyLaser}>
          {pending === "laser" ? "Ждём подтверждения…" : `Купить за ${votesLabel}`}
        </button>
        <p className="need">
          {state.canPay
            ? "Покупка навсегда. Оплата голосами ВКонтакте."
            : state.vkUnverified
              ? "Оплата голосами в игре ещё не подключена — купить лазер пока нельзя."
              : "Лазер продаётся только за голоса. Откройте игру во ВКонтакте, чтобы купить его."}
        </p>
      </>
    );
  }

  return (
    <article className={`weapon-card${id === "laser" ? " is-laser" : ""}${owned ? "" : " is-closed"}`}>
      <div className="weapon-art">
        <Sprite kind="weapon" id={id} size={64} />
        {!owned && (
          <span className="weapon-lock">
            <LockIcon size={15} />
          </span>
        )}
      </div>
      <div className="weapon-body">
        <div className="weapon-head">
          <h2 className="weapon-name">{def.name}</h2>
          {owned ? (
            <span className="level-chip">
              ур. {level}/{MAX_WEAPON_LEVEL}
            </span>
          ) : id === "laser" ? (
            <span className="level-chip chip-laser">только за голоса</span>
          ) : (
            <span className="level-chip chip-closed">не открыто</span>
          )}
        </div>
        <p className="weapon-tagline">{def.tagline}</p>
        {owned && (
          <div className="pips" aria-hidden="true">
            {Array.from({ length: MAX_WEAPON_LEVEL }, (_, i) => (
              <span key={i} className={`pip${i < level ? " is-on" : ""}`} />
            ))}
          </div>
        )}
      </div>
      <dl className="stat-grid">
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <dt>{s.label}</dt>
            <dd>
              {s.value}
              {s.next && s.next !== s.value && <span className="stat-next"> → {s.next}</span>}
            </dd>
          </div>
        ))}
      </dl>
      <div className="weapon-foot">{action}</div>
    </article>
  );
}

// ---------------------------------------------------------------- окно уровня

function LevelSheet({
  levelId,
  best,
  busy,
  onClose,
  onStart,
}: {
  levelId: number;
  best: number;
  busy: boolean;
  onClose: () => void;
  onStart: () => void;
}) {
  const level = getLevel(levelId);
  const chapter = CHAPTERS[level.chapter];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="sheet-close" aria-label="Закрыть" onClick={onClose}>
          <CloseIcon />
        </button>
        <p className="eyebrow" style={{ color: chapter.accent }}>
          {chapter.name}
        </p>
        <div className="sheet-head">
          <h2 id="sheet-title" className="display title-lg">
            Уровень {levelId}
          </h2>
          <Stars value={best} size={24} />
        </div>
        <ul className="facts">
          <li>
            <b>{level.waves.length}</b> {plural(level.waves.length, ["волна", "волны", "волн"])}
          </li>
          <li>
            <b>{level.total}</b> зомби
          </li>
          <li>
            до <b>{fmt(level.maxCoins)}</b> <CoinIcon size={16} />
          </li>
        </ul>
        <h3 className="sub">Кто идёт по тропе</h3>
        <ul className="zombie-list">
          {level.types.map((type) => (
            <li key={type}>
              <Sprite kind="zombie" id={type} size={42} />
              <div>
                <b>
                  {ZOMBIES[type].name} <span className="times">× {level.counts[type]}</span>
                </b>
                <p>{ZOMBIES[type].trait}</p>
              </div>
              <span className="bounty">
                +{ZOMBIES[type].bounty} <CoinIcon size={15} />
              </span>
            </li>
          ))}
        </ul>
        <button type="button" className="btn btn-lime btn-wide btn-big" onClick={onStart} disabled={busy} autoFocus>
          {busy ? "Готовим поле…" : "В бой!"}
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- итоги боя

function ResultModal({
  view,
  levelId,
  busy,
  onResend,
  onRetry,
  onNext,
  onLeave,
}: {
  view: ResultView;
  levelId: number;
  busy: boolean;
  onResend: () => void;
  onRetry: () => void;
  onNext: () => void;
  onLeave: (to: "trail" | "arsenal") => void;
}) {
  if (view.phase === "saving") {
    return (
      <div className="overlay" role="dialog" aria-modal="true" aria-label="Подсчёт добычи">
        <div className="overlay-card">
          <span className="spinner" aria-hidden="true" />
          <p className="boot-text" role="status">
            Считаем добычу…
          </p>
        </div>
      </div>
    );
  }

  if (view.phase === "error") {
    return (
      <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="result-title">
        <div className="overlay-card">
          <h2 id="result-title" className="display title-lg">
            Не удалось сохранить бой
          </h2>
          <p className="boot-text" role="alert">
            {view.message}
          </p>
          <button type="button" className="btn btn-lime btn-wide" onClick={onResend}>
            Отправить ещё раз
          </button>
          <button type="button" className="btn btn-ghost btn-wide" onClick={() => onLeave("trail")}>
            На тропу без награды
          </button>
        </div>
      </div>
    );
  }

  const { result } = view;
  const hasNext = levelId < LEVEL_COUNT;
  const rows = ZOMBIE_IDS.filter((id) => result.kills[id] > 0);

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="result-title">
      <div className={`overlay-card result ${result.won ? "is-won" : "is-lost"}`}>
        <h2 id="result-title" className="display result-title">
          {result.won ? "Победа!" : "Зомби прорвались"}
        </h2>
        {result.won ? (
          <div className="result-stars">
            <Stars value={result.stars} size={46} />
          </div>
        ) : (
          <p className="boot-text">
            {result.coins > 0
              ? "Монеты за убитых всё равно ваши. Прокачайте оружие и возвращайтесь."
              : "В этот раз без добычи. Поставьте башни ближе к началу тропы или прокачайте оружие."}
          </p>
        )}

        <ul className="loot">
          {rows.map((id) => (
            <li key={id}>
              <Sprite kind="zombie" id={id} size={30} />
              <span>
                {ZOMBIES[id].name} × {result.kills[id]}
              </span>
              <b>+{fmt(result.kills[id] * ZOMBIES[id].bounty)}</b>
            </li>
          ))}
          {rows.length === 0 && (
            <li>
              <span>Ни одного зомби не убито</span>
              <b>0</b>
            </li>
          )}
          {result.bonus > 0 && (
            <li>
              <span className="loot-bonus">Бонус за победу</span>
              <b>+{fmt(result.bonus)}</b>
            </li>
          )}
          <li className="loot-total">
            <span>Итого</span>
            <b>
              +{fmt(result.coins)} <CoinIcon size={20} />
            </b>
          </li>
        </ul>

        {result.won && !hasNext && <p className="boot-text">Тропа пройдена до конца — все {LEVEL_COUNT} уровней!</p>}

        <div className="result-actions">
          {result.won ? (
            <>
              {hasNext && (
                <button type="button" className="btn btn-lime btn-wide" onClick={onNext} disabled={busy} autoFocus>
                  Дальше: уровень {levelId + 1}
                </button>
              )}
              <button type="button" className="btn btn-gold btn-wide" onClick={() => onLeave("arsenal")}>
                В арсенал
              </button>
              <button type="button" className="btn btn-ghost btn-wide" onClick={() => onLeave("trail")}>
                На тропу
              </button>
            </>
          ) : (
            <>
              <button type="button" className="btn btn-gold btn-wide" onClick={() => onLeave("arsenal")} autoFocus>
                В арсенал
              </button>
              <button type="button" className="btn btn-lime btn-wide" onClick={onRetry} disabled={busy}>
                Ещё раз
              </button>
              <button type="button" className="btn btn-ghost btn-wide" onClick={() => onLeave("trail")}>
                На тропу
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
