// Is the home in danger? You get a notification, at most one in 600 ticks.
import { distance, type Game } from "@scraids/sdk";
import type { Memory } from "./memory";

/** An enemy within this many tiles of the home starts the alarm. */
export const RANGE = 12;
/** For how many ticks the alarm lasts after the last sign of danger. */
const LENGTH = 60;
/** At least this many ticks between two notifications. The server does not send the same text again earlier. */
const QUIET = 600;

export function watch(game: Game, memory: Memory): boolean {
  // Nobody can harm you while you have newcomer protection
  const danger = game.protection ? null : signOfDanger(game);
  if (danger) {
    if (game.tick >= memory.alarmUntil) console.log(danger);
    if (game.tick >= memory.quietUntil) {
      game.notify(danger, "alarm");
      memory.quietUntil = game.tick + QUIET;
    }
    memory.alarmUntil = game.tick + LENGTH;
  }
  return game.tick < memory.alarmUntil;
}

function signOfDanger(game: Game): string | null {
  for (const home of game.myStructures("cupboard")) {
    const place = `the home at ${home.x}, ${home.y}`;
    if (game.enemiesNear(home, RANGE).length) return `An enemy is near ${place}`;
    const explosion = game.events.some((event) => event.kind === "explosion" && distance(event, home) <= RANGE);
    if (explosion) return `An explosion at ${place}`;
  }
  return null;
}
