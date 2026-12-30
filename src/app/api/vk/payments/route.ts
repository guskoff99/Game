import { LASER_ITEM_ID, LASER_PRICE_VOTES, WEAPONS } from "@/game/config";
import { verifyPaymentSig, vkAppId, vkSecret } from "@/server/auth";
import { recordLaserPurchase, recordLaserRefund } from "@/server/store";

export const dynamic = "force-dynamic";

// Адрес для платёжных уведомлений ВКонтакте (Настройки приложения → Платежи).
// ВКонтакте присылает сюда POST с параметрами в теле и ждёт JSON с HTTP 200.
// Лазер выдаётся только здесь — после проверки подписи защищённым ключом.

function ok(response: Record<string, unknown>): Response {
  return Response.json({ response });
}

function fail(code: number, message: string, critical: boolean): Response {
  return Response.json({ error: { error_code: code, error_msg: message, critical } });
}

function publicOrigin(req: Request): string {
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!host) return new URL(req.url).origin;
  const proto = req.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() ?? "https";
  return `${proto}://${host}`;
}

export async function POST(req: Request) {
  const secret = vkSecret();
  if (!secret) {
    return fail(1, "Payments are not configured: VK_APP_SECRET is not set on the server.", false);
  }

  const params = new URLSearchParams(await req.text());
  if (!verifyPaymentSig(params, secret)) {
    return fail(10, "Несовпадение вычисленной и переданной подписи.", true);
  }
  const appId = vkAppId();
  if (appId !== null && params.get("app_id") !== appId) {
    return fail(11, "Уведомление адресовано другому приложению.", true);
  }

  const type = params.get("notification_type") ?? "";
  const isTest = type.endsWith("_test");
  const kind = isTest ? type.slice(0, -5) : type;

  if (kind === "get_item") {
    if (params.get("item") !== LASER_ITEM_ID) {
      return fail(20, "Такого товара нет.", true);
    }
    return ok({
      item_id: LASER_ITEM_ID,
      title: `${WEAPONS.laser.name} — самое мощное оружие`,
      photo_url: `${publicOrigin(req)}/laser-item.png`,
      price: LASER_PRICE_VOTES,
      expiration: 0,
    });
  }

  if (kind === "order_status_change") {
    const orderId = Number(params.get("order_id"));
    const userId = Number(params.get("receiver_id") || params.get("user_id"));
    if (!Number.isSafeInteger(orderId) || orderId <= 0 || !Number.isSafeInteger(userId) || userId <= 0) {
      return fail(11, "В уведомлении нет номера заказа или пользователя.", true);
    }
    const status = params.get("status") ?? "";

    try {
      if (status === "chargeable") {
        const itemId = params.get("item_id") ?? params.get("item");
        if (itemId !== LASER_ITEM_ID) {
          return fail(20, "Такого товара нет.", true);
        }
        const priceRaw = params.get("item_price");
        if (priceRaw !== null && Number(priceRaw) !== LASER_PRICE_VOTES) {
          return fail(11, "Цена в заказе не совпадает с ценой товара.", true);
        }
        const appOrderId = await recordLaserPurchase({
          orderId,
          vkUserId: userId,
          price: LASER_PRICE_VOTES,
          isTest,
        });
        return ok({ order_id: orderId, app_order_id: appOrderId });
      }

      if (status === "refunded" || status === "refund") {
        const appOrderId = await recordLaserRefund(orderId);
        if (appOrderId === null) {
          return fail(11, "Заказ не найден.", true);
        }
        return ok({ order_id: orderId, app_order_id: appOrderId });
      }
    } catch (error) {
      console.error("[vk payments]", error);
      return fail(2, "Временная ошибка сервера, повторите уведомление позже.", false);
    }

    return fail(100, `Неизвестный статус заказа: ${status}`, true);
  }

  // Подписки в игре не продаются.
  return fail(20, "Такого товара нет.", true);
}
