import { identify, respond } from "@/server/auth";
import { loadState, resolvePlayer } from "@/server/store";

export const dynamic = "force-dynamic";

/** Вход в игру: находит или создаёт игрока и возвращает его прогресс. */
export async function POST(req: Request) {
  return respond(async () => {
    const identity = identify(req);
    const player = await resolvePlayer(identity);
    return { state: await loadState(player.id, identity) };
  });
}
