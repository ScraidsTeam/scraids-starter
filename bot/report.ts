// The log. Read it on the website, or with `npx scraids get_logs`.
import type { Game } from "@scraids/sdk";

/** The number of ticks between two reports. */
const EVERY = 600;

export function report(game: Game) {
  if (game.tick % EVERY) return;
  const { wood = 0, stone = 0, metal = 0, sulfur = 0 } = game.stored();
  console.log(`${game.myCharacters.length} characters. At home: ${wood} wood, ${stone} stone, ${metal} metal, ${sulfur} sulfur`);
  for (const problem of game.homeProblems().slice(0, 3)) console.log(problem);
  for (const { job } of game.myCharacters) {
    if (job?.status === "failed") console.log(`${job.what} failed: ${job.reason}`);
  }
}
