// Клиентская связь с сервером игры и с ВКонтакте (VK Bridge).

import { LASER_ITEM_ID } from "@/game/config";

const GUEST_STORAGE_KEY = "dead_trail_guest";
let guestMemo: string | null = null;

/** Случайный ключ гостя. Хранится в браузере; внутри ВКонтакте игрок определяется по подписи, а не по нему. */
function guestId(): string {
  if (guestMemo) return guestMemo;
  try {
    const saved = window.localStorage.getItem(GUEST_STORAGE_KEY);
    if (saved && /^[A-Za-z0-9_-]{16,80}$/.test(saved)) {
      guestMemo = saved;
      return saved;
    }
  } catch {
    // Хранилище недоступно (например, приватный режим) — ключ проживёт до закрытия вкладки.
  }
  const bytes = new Uint8Array(24);
  window.crypto.getRandomValues(bytes);
  const id = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  guestMemo = id;
  try {
    window.localStorage.setItem(GUEST_STORAGE_KEY, id);
  } catch {
    // см. выше
  }
  return id;
}

/**
 * Параметры запуска: ВКонтакте дописывает их к адресу игры. Серверу отправляем только то,
 * что участвует в проверке подписи. Мини-приложения получают vk_* и sign,
 * игры-«iframe-приложения» — api_id, viewer_id и auth_key.
 */
export function launchParams(): string {
  const params = new URLSearchParams(window.location.search);
  const out = new URLSearchParams();
  if (params.get("vk_user_id") && params.get("sign")) {
    params.forEach((value, key) => {
      if (key.startsWith("vk_") || key === "sign") out.append(key, value);
    });
    return out.toString();
  }
  const apiId = params.get("api_id");
  const viewerId = params.get("viewer_id");
  const authKey = params.get("auth_key");
  if (apiId && viewerId && authKey) {
    out.set("api_id", apiId);
    out.set("viewer_id", viewerId);
    out.set("auth_key", authKey);
    return out.toString();
  }
  return "";
}

export function insideVk(): boolean {
  return launchParams() !== "";
}

export class RequestError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

export function messageOf(error: unknown): string {
  return error instanceof RequestError ? error.message : "Что-то пошло не так. Попробуйте ещё раз.";
}

export async function api<T>(path: string, body?: unknown): Promise<T> {
  const headers: Record<string, string> = {
    "content-type": "application/json",
    "x-guest-id": guestId(),
  };
  const launch = launchParams();
  if (launch) headers["x-vk-launch"] = launch;

  let res: Response;
  try {
    res = await fetch(path, {
      method: "POST",
      headers,
      body: JSON.stringify(body ?? {}),
      cache: "no-store",
      referrerPolicy: "no-referrer",
    });
  } catch {
    throw new RequestError("Нет связи с сервером. Проверьте интернет и попробуйте ещё раз.", 0);
  }
  const data: unknown = await res.json().catch(() => null);
  if (!res.ok) {
    const message =
      data && typeof data === "object" && typeof (data as { error?: unknown }).error === "string"
        ? (data as { error: string }).error
        : "Что-то пошло не так. Попробуйте ещё раз.";
    throw new RequestError(message, res.status);
  }
  return data as T;
}

// ---------------------------------------------------------------- VK Bridge

type Bridge = (typeof import("@vkontakte/vk-bridge"))["default"];
let bridgePromise: Promise<Bridge> | null = null;

function getBridge(): Promise<Bridge> {
  if (!bridgePromise) {
    bridgePromise = import("@vkontakte/vk-bridge").then((m) => m.default);
  }
  return bridgePromise;
}

/** Сообщает ВКонтакте, что игра загрузилась, и готовит экран под мобильный клиент. */
export async function initVk(): Promise<void> {
  if (!insideVk()) return;
  const platform = new URLSearchParams(window.location.search).get("vk_platform") ?? "";
  if (platform.startsWith("mobile_") && platform !== "mobile_web") {
    // В мобильном клиенте ВКонтакте поверх правого верхнего угла рисует свои кнопки «⋯ ✕».
    document.documentElement.style.setProperty("--vk-controls", "96px");
  }
  try {
    const bridge = await getBridge();
    await bridge.send("VKWebAppInit");
    // Свайп от края экрана не должен закрывать игру посреди боя.
    bridge.send("VKWebAppSetSwipeSettings", { history: false }).catch(() => undefined);
  } catch {
    // Вне ВКонтакте мост недоступен — игра работает и без него.
  }
}

export type OrderOutcome = "confirmed" | "closed" | "unsupported";

/**
 * Открывает окно оплаты ВКонтакте для лазера. Результат окна — только подсказка:
 * лазер выдаёт сервер, когда получит от ВКонтакте подписанное платёжное уведомление.
 */
export async function showLaserOrder(): Promise<OrderOutcome> {
  try {
    const bridge = await getBridge();
    await bridge.send("VKWebAppShowOrderBox", { type: "item", item: LASER_ITEM_ID });
    return "confirmed";
  } catch (error) {
    const code = (error as { error_data?: { error_code?: number } } | null)?.error_data?.error_code;
    return code === 6 ? "unsupported" : "closed";
  }
}
