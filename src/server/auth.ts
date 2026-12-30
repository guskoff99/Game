import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
  }
}

/** Защищённый ключ приложения ВКонтакте. Без него вход и платежи через VK не работают. */
export function vkSecret(): string | null {
  const value = process.env.VK_APP_SECRET?.trim();
  return value ? value : null;
}

export function vkAppId(): string | null {
  const value = process.env.VK_APP_ID?.trim();
  return value ? value : null;
}

function safeEqual(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/**
 * Проверка подписи параметров запуска мини-приложения:
 * все vk_* параметры по алфавиту → HMAC-SHA256 защищённым ключом → base64url.
 */
export function verifyLaunchParams(
  query: string,
  secret: string,
): { vkUserId: number; appId: string; issuedAt: number | null } | null {
  const params = new URLSearchParams(query);
  const sign = params.get("sign");
  if (!sign) return null;
  const keys = Array.from(new Set(params.keys()))
    .filter((k) => k.startsWith("vk_"))
    .sort();
  if (keys.length === 0) return null;
  const base = keys.map((k) => `${k}=${encodeURIComponent(params.get(k) ?? "")}`).join("&");
  const expected = createHmac("sha256", secret).update(base).digest("base64url");
  if (!safeEqual(sign, expected)) return null;
  const vkUserId = Number(params.get("vk_user_id"));
  if (!Number.isSafeInteger(vkUserId) || vkUserId <= 0) return null;
  const ts = Number(params.get("vk_ts"));
  return { vkUserId, appId: params.get("vk_app_id") ?? "", issuedAt: Number.isFinite(ts) && ts > 0 ? ts : null };
}

/**
 * Игры-«iframe-приложения» получают параметры запуска в старом формате:
 * auth_key = md5(api_id + "_" + viewer_id + "_" + защищённый ключ).
 */
export function verifyLegacyAuth(
  query: string,
  secret: string,
): { vkUserId: number; appId: string; issuedAt: number | null } | null {
  const params = new URLSearchParams(query);
  const apiId = params.get("api_id") ?? "";
  const viewerId = params.get("viewer_id") ?? "";
  const authKey = (params.get("auth_key") ?? "").toLowerCase();
  if (!/^\d{1,15}$/.test(apiId) || !/^\d{1,15}$/.test(viewerId) || !authKey) return null;
  const expected = createHash("md5").update(`${apiId}_${viewerId}_${secret}`, "utf8").digest("hex");
  if (!safeEqual(authKey, expected)) return null;
  const vkUserId = Number(viewerId);
  if (!Number.isSafeInteger(vkUserId) || vkUserId <= 0) return null;
  return { vkUserId, appId: apiId, issuedAt: null };
}

/**
 * Подпись платёжного уведомления ВКонтакте:
 * пары «ключ=значение» по алфавиту без разделителей + защищённый ключ → MD5.
 */
export function verifyPaymentSig(params: URLSearchParams, secret: string): boolean {
  const sig = (params.get("sig") ?? "").toLowerCase();
  if (!sig) return false;
  const keys = Array.from(new Set(params.keys()))
    .filter((k) => k !== "sig")
    .sort();
  const base = keys.map((k) => `${k}=${params.get(k) ?? ""}`).join("") + secret;
  const expected = createHash("md5").update(base, "utf8").digest("hex");
  return safeEqual(sig, expected);
}

const LAUNCH_MAX_AGE_SECONDS = 7 * 24 * 3600;

export type Identity =
  | { kind: "vk"; vkUserId: number; guestKey: string | null }
  | { kind: "guest"; guestKey: string; launchedFromVk: boolean };

/**
 * Кто делает запрос. Внутри ВКонтакте клиент присылает параметры запуска,
 * и мы доверяем vk_user_id только после проверки подписи. Вне ВКонтакте
 * игрок — гость, привязанный к случайному ключу в браузере.
 */
export function identify(req: Request): Identity {
  const launch = (req.headers.get("x-vk-launch") ?? "").trim();
  const guestRaw = (req.headers.get("x-guest-id") ?? "").trim();
  const guestKey = /^[A-Za-z0-9_-]{16,80}$/.test(guestRaw)
    ? createHash("sha256").update(guestRaw).digest("hex")
    : null;

  const secret = vkSecret();
  if (launch && secret) {
    const verified = verifyLaunchParams(launch, secret) ?? verifyLegacyAuth(launch, secret);
    const appId = vkAppId();
    if (!verified || (appId !== null && verified.appId !== appId)) {
      throw new ApiError("Не удалось подтвердить вход через ВКонтакте. Закройте игру и откройте её заново.", 401);
    }
    // Подписанная ссылка запуска не должна работать вечно, если она куда-то утекла.
    if (verified.issuedAt !== null && Date.now() / 1000 - verified.issuedAt > LAUNCH_MAX_AGE_SECONDS) {
      throw new ApiError("Сессия устарела. Закройте игру и откройте её заново.", 401);
    }
    return { kind: "vk", vkUserId: verified.vkUserId, guestKey };
  }

  if (!guestKey) {
    throw new ApiError("Не удалось определить игрока. Обновите страницу.", 401);
  }
  return { kind: "guest", guestKey, launchedFromVk: launch.length > 0 };
}

/** Общая обёртка для API: понятная ошибка игроку, подробности — в лог сервера. */
export async function respond(handler: () => Promise<unknown>): Promise<Response> {
  try {
    return Response.json(await handler());
  } catch (error) {
    if (error instanceof ApiError) {
      return Response.json({ error: error.message }, { status: error.status });
    }
    console.error("[api]", error);
    return Response.json({ error: "Сервер не смог обработать запрос. Попробуйте ещё раз." }, { status: 500 });
  }
}

export async function readJson(req: Request): Promise<Record<string, unknown>> {
  try {
    const data: unknown = await req.json();
    return data && typeof data === "object" ? (data as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}
