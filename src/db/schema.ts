import {
  bigint,
  boolean,
  index,
  integer,
  pgTable,
  primaryKey,
  serial,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

/** Игрок: либо пользователь ВКонтакте (vk_user_id), либо гость (хэш ключа устройства). */
export const players = pgTable("players", {
  id: serial("id").primaryKey(),
  vkUserId: bigint("vk_user_id", { mode: "number" }).unique(),
  guestKey: text("guest_key").unique(),
  coins: integer("coins").notNull().default(0),
  maxLevel: integer("max_level").notNull().default(1),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Оружие игрока. Наличие строки = оружие открыто, level = уровень прокачки. */
export const playerWeapons = pgTable(
  "player_weapons",
  {
    playerId: integer("player_id")
      .notNull()
      .references(() => players.id, { onDelete: "cascade" }),
    weapon: text("weapon").notNull(),
    level: integer("level").notNull().default(1),
  },
  (t) => [primaryKey({ columns: [t.playerId, t.weapon] })],
);

/** Лучший результат по каждому уровню. */
export const levelProgress = pgTable(
  "level_progress",
  {
    playerId: integer("player_id")
      .notNull()
      .references(() => players.id, { onDelete: "cascade" }),
    level: integer("level").notNull(),
    stars: integer("stars").notNull().default(0),
    wins: integer("wins").notNull().default(0),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.playerId, t.level] })],
);

/** Забег по уровню. Монеты начисляются сервером только при закрытии забега. */
export const runs = pgTable(
  "runs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    playerId: integer("player_id")
      .notNull()
      .references(() => players.id, { onDelete: "cascade" }),
    level: integer("level").notNull(),
    startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
    finishedAt: timestamp("finished_at", { withTimezone: true }),
    won: boolean("won"),
    coins: integer("coins").notNull().default(0),
  },
  (t) => [index("runs_player_idx").on(t.playerId)],
);

/** Заказы из платёжных уведомлений ВКонтакте (покупка лазера за голоса). */
export const vkOrders = pgTable("vk_orders", {
  id: serial("id").primaryKey(),
  vkOrderId: bigint("vk_order_id", { mode: "number" }).notNull().unique(),
  vkUserId: bigint("vk_user_id", { mode: "number" }).notNull(),
  item: text("item").notNull(),
  price: integer("price").notNull(),
  status: text("status").notNull(),
  isTest: boolean("is_test").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
