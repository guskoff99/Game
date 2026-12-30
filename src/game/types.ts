// Типы ответов сервера, общие для клиента и API.

import type { Kills, WeaponId } from "./config";

export interface PlayerState {
  /** vk — вход подтверждён подписью ВКонтакте; guest — игрок привязан к браузеру. */
  mode: "vk" | "guest";
  /** Игра открыта внутри ВКонтакте, но сервер не настроен проверять подпись. */
  vkUnverified: boolean;
  /** Можно ли сейчас купить лазер за голоса. */
  canPay: boolean;
  coins: number;
  /** Последний открытый уровень. */
  maxLevel: number;
  /** Уровень прокачки каждого оружия. 0 — оружие не открыто. */
  weapons: Record<WeaponId, number>;
  /** Лучший результат по уровням: номер уровня → звёзды. */
  stars: Record<string, number>;
}

export interface FinishResult {
  won: boolean;
  stars: number;
  kills: Kills;
  killCoins: number;
  bonus: number;
  coins: number;
  /** Номер уровня, который открылся этой победой. */
  unlocked: number | null;
}
