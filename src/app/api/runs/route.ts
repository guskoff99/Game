import { identify, readJson, respond } from "@/server/auth";
import { resolvePlayer, startRun } from "@/server/store";

export const dynamic = "force-dynamic";

/** Начало боя: сервер запоминает уровень и время старта. */
export async function POST(req: Request) {
  return respond(async () => {
    const identity = identify(req);
    const body = await readJson(req);
    const player = await resolvePlayer(identity);
    const runId = await startRun(player, Number(body.level));
    return { runId };
  });
}
