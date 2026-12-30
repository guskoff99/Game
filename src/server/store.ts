import { and, eq, gte, isNull, lt, ne, sql } from "drizzle-orm";
import { db } from "@/db";
import { levelProgress, playerWeapons, players, runs, vkOrders } from "@/db/schema";
import {
  LASER_ITEM_ID,
  LEVEL_COUNT,
  MAX_WEAPON_LEVEL,
  WEAPONS,
  ZOMBIE_IDS,
  emptyKills,
  getLevel,
  isWeaponId,
  killCoins,
  minRunSeconds,
  starsFor,
  upgradeCost,
  winBonus,
  type WeaponId,
} from "@/game/config";
import type { FinishResult, PlayerState } from "@/game/types";
import { ApiError, vkSecret, type Identity } from "./auth";

export type PlayerRow = typeof players.$inferSelect;

async function giveStarterWeapon(playerId: number): Promise<void> {
  await db.insert(playerWeapons).values({ playerId, weapon: "arrow", level: 1 }).onConflictDoNothing();
}

/** Находит игрока или создаёт нового. Гостевой прогресс переезжает на аккаунт ВКонтакте при первом входе. */
export async function resolvePlayer(identity: Identity): Promise<PlayerRow> {
  if (identity.kind === "vk") {
    const [found] = await db.select().from(players).where(eq(players.vkUserId, identity.vkUserId)).limit(1);
    if (found) return found;

    if (identity.guestKey) {
      const [adopted] = await db
        .update(players)
        .set({ vkUserId: identity.vkUserId, guestKey: null, updatedAt: new Date() })
        .where(and(eq(players.guestKey, identity.guestKey), isNull(players.vkUserId)))
        .returning();
      if (adopted) return adopted;
    }

    const [created] = await db
      .insert(players)
      .values({ vkUserId: identity.vkUserId })
      .onConflictDoNothing({ target: players.vkUserId })
      .returning();
    const row =
      created ?? (await db.select().from(players).where(eq(players.vkUserId, identity.vkUserId)).limit(1))[0];
    await giveStarterWeapon(row.id);
    return row;
  }

  const [found] = await db.select().from(players).where(eq(players.guestKey, identity.guestKey)).limit(1);
  if (found) return found;
  const [created] = await db
    .insert(players)
    .values({ guestKey: identity.guestKey })
    .onConflictDoNothing({ target: players.guestKey })
    .returning();
  const row = created ?? (await db.select().from(players).where(eq(players.guestKey, identity.guestKey)).limit(1))[0];
  await giveStarterWeapon(row.id);
  return row;
}

export async function loadState(playerId: number, identity: Identity): Promise<PlayerState> {
  const [[player], weaponRows, progressRows] = await Promise.all([
    db.select().from(players).where(eq(players.id, playerId)).limit(1),
    db.select().from(playerWeapons).where(eq(playerWeapons.playerId, playerId)),
    db.select().from(levelProgress).where(eq(levelProgress.playerId, playerId)),
  ]);
  if (!player) throw new ApiError("Игрок не найден. Обновите страницу.", 404);

  const weapons: Record<WeaponId, number> = { arrow: 1, cannon: 0, blizzard: 0, gun: 0, laser: 0 };
  for (const row of weaponRows) {
    if (isWeaponId(row.weapon)) weapons[row.weapon] = Math.max(1, row.level);
  }
  const stars: Record<string, number> = {};
  for (const row of progressRows) stars[String(row.level)] = row.stars;

  return {
    mode: identity.kind,
    vkUnverified: identity.kind === "guest" && identity.launchedFromVk,
    canPay: identity.kind === "vk" && vkSecret() !== null,
    coins: player.coins,
    maxLevel: player.maxLevel,
    weapons,
    stars,
  };
}

// ---------------------------------------------------------------- забеги

export async function startRun(player: PlayerRow, level: number): Promise<string> {
  if (!Number.isInteger(level) || level < 1 || level > LEVEL_COUNT) {
    throw new ApiError("Такого уровня нет.", 400);
  }
  if (level > player.maxLevel) {
    throw new ApiError("Этот уровень ещё закрыт: сначала пройдите предыдущий.", 403);
  }
  // Брошенные забеги (игрок закрыл игру посреди боя) не копим.
  await db
    .delete(runs)
    .where(
      and(
        eq(runs.playerId, player.id),
        isNull(runs.finishedAt),
        lt(runs.startedAt, new Date(Date.now() - 24 * 3600 * 1000)),
      ),
    );
  const [run] = await db.insert(runs).values({ playerId: player.id, level }).returning({ id: runs.id });
  return run.id;
}

export interface FinishInput {
  won: boolean;
  livesLeft: number;
  kills: Record<string, unknown>;
}

/**
 * Закрывает забег и начисляет монеты. Клиент сообщает только, сколько зомби
 * какого вида убито; сумму считает сервер, сверяясь с составом уровня и
 * временем боя — так монеты нельзя «нарисовать» запросом.
 */
export async function finishRun(player: PlayerRow, runId: string, input: FinishInput): Promise<FinishResult> {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(runId)) {
    throw new ApiError("Бой не найден.", 404);
  }
  return db.transaction(async (tx) => {
    const [run] = await tx
      .select()
      .from(runs)
      .where(and(eq(runs.id, runId), eq(runs.playerId, player.id)))
      .for("update")
      .limit(1);
    if (!run) throw new ApiError("Бой не найден.", 404);
    if (run.finishedAt) throw new ApiError("Этот бой уже засчитан.", 409);

    const level = getLevel(run.level);
    const kills = emptyKills();
    let killed = 0;
    for (const type of ZOMBIE_IDS) {
      const k = Math.max(0, Math.min(level.counts[type], Math.floor(Number(input.kills[type]) || 0)));
      kills[type] = k;
      killed += k;
    }

    const won = input.won === true;
    const elapsed = (Date.now() - run.startedAt.getTime()) / 1000;
    const needed = minRunSeconds(level) * (won ? 1 : 0.8 * (killed / level.total));
    if (elapsed < needed) {
      throw new ApiError("Бой закончился слишком быстро — результат не засчитан.", 422);
    }

    let stars = 0;
    let bonus = 0;
    if (won) {
      const livesLeft = Math.floor(Number(input.livesLeft));
      const leaksAllowed = level.lives - livesLeft;
      if (!(livesLeft >= 1 && livesLeft <= level.lives) || killed < level.total - leaksAllowed) {
        throw new ApiError("Результат боя не сходится с уровнем — он не засчитан.", 422);
      }
      stars = starsFor(livesLeft, level.lives);
      bonus = winBonus(level.id, stars);
    }
    const fromKills = killCoins(level, kills);
    const coins = fromKills + bonus;

    await tx.update(runs).set({ finishedAt: new Date(), won, coins }).where(eq(runs.id, run.id));

    const [current] = await tx.select().from(players).where(eq(players.id, player.id)).for("update").limit(1);
    let unlocked: number | null = null;
    let maxLevel = current.maxLevel;
    if (won && run.level === current.maxLevel && current.maxLevel < LEVEL_COUNT) {
      maxLevel = current.maxLevel + 1;
      unlocked = maxLevel;
    }
    await tx
      .update(players)
      .set({ coins: sql`${players.coins} + ${coins}`, maxLevel, updatedAt: new Date() })
      .where(eq(players.id, player.id));

    if (won) {
      await tx
        .insert(levelProgress)
        .values({ playerId: player.id, level: run.level, stars, wins: 1 })
        .onConflictDoUpdate({
          target: [levelProgress.playerId, levelProgress.level],
          set: {
            stars: sql`greatest(${levelProgress.stars}, ${stars})`,
            wins: sql`${levelProgress.wins} + 1`,
            updatedAt: new Date(),
          },
        });
    }

    return { won, stars, kills, killCoins: fromKills, bonus, coins, unlocked };
  });
}

// ---------------------------------------------------------------- арсенал

export async function unlockWeapon(player: PlayerRow, weapon: WeaponId): Promise<void> {
  const price = WEAPONS[weapon].unlockCoins;
  if (price === null) {
    throw new ApiError("Лазер нельзя купить за монеты — только за голоса ВКонтакте.", 403);
  }
  await db.transaction(async (tx) => {
    const [owned] = await tx
      .select()
      .from(playerWeapons)
      .where(and(eq(playerWeapons.playerId, player.id), eq(playerWeapons.weapon, weapon)))
      .limit(1);
    if (owned) throw new ApiError("Это оружие уже открыто.", 409);
    const paid = await tx
      .update(players)
      .set({ coins: sql`${players.coins} - ${price}`, updatedAt: new Date() })
      .where(and(eq(players.id, player.id), gte(players.coins, price)))
      .returning({ id: players.id });
    if (paid.length === 0) throw new ApiError("Не хватает монет.", 402);
    await tx.insert(playerWeapons).values({ playerId: player.id, weapon, level: 1 });
  });
}

export async function upgradeWeapon(player: PlayerRow, weapon: WeaponId): Promise<number> {
  return db.transaction(async (tx) => {
    const [owned] = await tx
      .select()
      .from(playerWeapons)
      .where(and(eq(playerWeapons.playerId, player.id), eq(playerWeapons.weapon, weapon)))
      .for("update")
      .limit(1);
    if (!owned) throw new ApiError("Сначала откройте это оружие.", 409);
    if (owned.level >= MAX_WEAPON_LEVEL) throw new ApiError("Оружие уже прокачано до предела.", 409);
    const cost = upgradeCost(weapon, owned.level);
    const paid = await tx
      .update(players)
      .set({ coins: sql`${players.coins} - ${cost}`, updatedAt: new Date() })
      .where(and(eq(players.id, player.id), gte(players.coins, cost)))
      .returning({ id: players.id });
    if (paid.length === 0) throw new ApiError("Не хватает монет.", 402);
    await tx
      .update(playerWeapons)
      .set({ level: owned.level + 1 })
      .where(and(eq(playerWeapons.playerId, player.id), eq(playerWeapons.weapon, weapon)));
    return owned.level + 1;
  });
}

// ---------------------------------------------------------------- платежи ВКонтакте

export interface LaserOrder {
  orderId: number;
  vkUserId: number;
  price: number;
  isTest: boolean;
}

/** Оплаченный заказ: записываем и выдаём лазер. Повторное уведомление ничего не ломает. */
export async function recordLaserPurchase(order: LaserOrder): Promise<number> {
  return db.transaction(async (tx) => {
    const [existing] = await tx.select().from(vkOrders).where(eq(vkOrders.vkOrderId, order.orderId)).limit(1);
    if (existing && existing.status === "refunded") return existing.id;

    let appOrderId = existing?.id;
    if (appOrderId === undefined) {
      const [created] = await tx
        .insert(vkOrders)
        .values({
          vkOrderId: order.orderId,
          vkUserId: order.vkUserId,
          item: LASER_ITEM_ID,
          price: order.price,
          status: "chargeable",
          isTest: order.isTest,
        })
        .returning({ id: vkOrders.id });
      appOrderId = created.id;
    }

    let [player] = await tx.select().from(players).where(eq(players.vkUserId, order.vkUserId)).limit(1);
    if (!player) {
      [player] = await tx.insert(players).values({ vkUserId: order.vkUserId }).returning();
      await tx.insert(playerWeapons).values({ playerId: player.id, weapon: "arrow", level: 1 }).onConflictDoNothing();
    }
    await tx.insert(playerWeapons).values({ playerId: player.id, weapon: "laser", level: 1 }).onConflictDoNothing();
    return appOrderId;
  });
}

/** Возврат платежа: помечаем заказ и забираем лазер, если других оплаченных заказов нет. */
export async function recordLaserRefund(orderId: number): Promise<number | null> {
  return db.transaction(async (tx) => {
    const [order] = await tx.select().from(vkOrders).where(eq(vkOrders.vkOrderId, orderId)).for("update").limit(1);
    if (!order) return null;
    if (order.status !== "refunded") {
      await tx.update(vkOrders).set({ status: "refunded", updatedAt: new Date() }).where(eq(vkOrders.id, order.id));
      const [otherPaid] = await tx
        .select({ id: vkOrders.id })
        .from(vkOrders)
        .where(
          and(eq(vkOrders.vkUserId, order.vkUserId), eq(vkOrders.status, "chargeable"), ne(vkOrders.id, order.id)),
        )
        .limit(1);
      if (!otherPaid) {
        const [player] = await tx.select().from(players).where(eq(players.vkUserId, order.vkUserId)).limit(1);
        if (player) {
          await tx
            .delete(playerWeapons)
            .where(and(eq(playerWeapons.playerId, player.id), eq(playerWeapons.weapon, "laser")));
        }
      }
    }
    return order.id;
  });
}
