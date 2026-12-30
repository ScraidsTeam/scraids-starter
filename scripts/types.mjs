// Downloads the types of @scraids/sdk for your editor and for `npm run check`. It runs after `npm install`.
import { writeFile } from "node:fs/promises";

const ADDRESS = "https://docs.scraids.com/sdk/js.d.ts";

try {
  const reply = await fetch(ADDRESS, { signal: AbortSignal.timeout(30_000) });
  if (!reply.ok) throw new Error(`the server answered with status ${reply.status}`);
  await writeFile("sdk.d.ts", await reply.text());
  console.log("sdk.d.ts has the current types of @scraids/sdk");
} catch (error) {
  console.error(`The types of @scraids/sdk were not downloaded: ${error.cause?.message ?? error.message}
Everything else is installed. Without the types, "npm run check" fails, and your editor does not know the names of the game.
Check that you can open ${ADDRESS}, then run: npm run types`);
  process.exitCode = 1;
}
