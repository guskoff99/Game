import { identify, readJson, respond } from "@/server/auth";
import { finishRun, loadState, resolvePlayer } from "@/server/store";

export const dynamic = "force-dynamic";

/** Конец боя: сервер считает монеты за убитых зомби и открывает следующий уровень. */
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  return respond(async () => {
    const { id } = await ctx.params;
    const identity = identify(req);
    const body = await readJson(req);
    const player = await resolvePlayer(identity);
    const kills = body.kills && typeof body.kills === "object" ? (body.kills as Record<string, unknown>) : {};
    const result = await finishRun(player, id, {
      won: body.won === true,
      livesLeft: Number(body.livesLeft),
      kills,
    });
    return { result, state: await loadState(player.id, identity) };
  });
}
