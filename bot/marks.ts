// Marks on the map. Only you see them, in the live view of your bot on the website. Each lasts one tick.
import type { Game } from "@scraids/sdk";
import { RANGE } from "./alarm";
import type { Memory } from "./memory";

const CALM = "#43a047";
const DANGER = "#e53935";

export function draw(game: Game, memory: Memory, alarm: boolean) {
  for (const home of game.myStructures("cupboard")) {
    game.draw.circle(home, RANGE, { color: alarm ? DANGER : CALM, dashed: true });
  }
  for (const me of game.myCharacters) {
    // A position with numbers is the corner of a tile, so this is above the middle of the character
    const above = { x: me.x + 0.5, y: me.y - 0.5, z: me.z };
    game.draw.text(above, memory.roles[me.id] ?? "builder");
    const enemy = alarm && game.nearestEnemy(me);
    if (enemy) game.draw.line(me, enemy, { color: DANGER });
  }
}
