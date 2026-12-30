// Persistent storage. Normal variables are lost when new code goes live, but not what you save here.
import type { Game } from "@scraids/sdk";
import type { Role } from "./jobs";

export type Memory = {
  /** The role of each character by its ID. A character keeps its ID when it respawns. */
  roles: Record<number, Role>;
  /** The alarm lasts until this tick. */
  alarmUntil: number;
  /** No notification before this tick. */
  quietUntil: number;
};

/** What the last tick saved. A field that you add later starts with the value you write here. */
export const recall = (game: Game): Memory => ({ roles: {}, alarmUntil: 0, quietUntil: 0, ...game.load() });
