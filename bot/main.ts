// The server calls tick(game) once per tick. Each step is in a file of its own.
import type { Game } from "@scraids/sdk";
import { watch } from "./alarm";
import { assign } from "./jobs";
import { draw } from "./marks";
import { recall } from "./memory";
import { report } from "./report";

export function tick(game: Game) {
  const memory = recall(game);
  report(game);
  // The website lists the CPU that each of these steps uses
  const alarm = game.cpu.measure("watch", () => watch(game, memory));
  game.cpu.measure("assign", () => assign(game, memory, alarm));
  game.cpu.measure("draw", () => draw(game, memory, alarm));
  game.save(memory);
}
