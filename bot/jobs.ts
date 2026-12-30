// Who does what. Characters without a job follow plan.json: they build the home, repair it and fill its stock.
import type { Character, Game, Item } from "@scraids/sdk";
import type { Memory } from "./memory";

export type Role = "builder" | "guard" | "gatherer";

/** What the gatherers bring home until the home has this much, the most important first. Characters without a job smelt the ore. */
const WANTED: [item: Item, amount: number][] = [
  ["stone", 3000],
  ["wood", 3000],
  ["metal_ore", 2000],
  ["sulfur_ore", 2000],
];
/** How much one trip brings. */
const TRIP = 1000;

export function assign(game: Game, memory: Memory, alarm: boolean) {
  const people = game.myCharacters;
  if (people.length < 3) return; // Build the home together first
  for (const me of people) {
    const role = (memory.roles[me.id] ??= openRole(people, memory));
    if (alarm) me.guard();
    // loot() returns true when it finds a bag to collect
    else if (role === "guard") me.loot() || me.guard();
    else if (role === "gatherer") gather(game, me);
    else if (isGuarding(me)) me.stop();
  }
}

/** One builder and one guard, all others gather. */
function openRole(people: Character[], memory: Memory): Role {
  const taken = people.map((one) => memory.roles[one.id]);
  return (["builder", "guard"] as const).find((role) => !taken.includes(role)) ?? "gatherer";
}

function gather(game: Game, me: Character) {
  const working = me.job?.status === "working";
  if (working && !isGuarding(me)) return;
  const missing = WANTED.find(([item, amount]) => game.stored(item) < amount);
  if (missing) me.gather(missing[0], TRIP);
  else if (working) me.stop(); // The alarm is over, and the home has enough: help the builder
}

const isGuarding = (me: Character) => me.job?.what === "guard" && me.job.status === "working";
