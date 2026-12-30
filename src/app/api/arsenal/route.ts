import { isWeaponId } from "@/game/config";
import { ApiError, identify, readJson, respond } from "@/server/auth";
import { loadState, resolvePlayer, unlockWeapon, upgradeWeapon } from "@/server/store";

export const dynamic = "force-dynamic";

/** Арсенал: открыть оружие или прокачать его за монеты. */
export async function POST(req: Request) {
  return respond(async () => {
    const identity = identify(req);
    const body = await readJson(req);
    const weapon = body.weapon;
    if (!isWeaponId(weapon)) throw new ApiError("Такого оружия нет.", 400);
    const player = await resolvePlayer(identity);

    if (body.action === "unlock") {
      await unlockWeapon(player, weapon);
    } else if (body.action === "upgrade") {
      await upgradeWeapon(player, weapon);
    } else {
      throw new ApiError("Неизвестное действие.", 400);
    }
    return { state: await loadState(player.id, identity) };
  });
}
