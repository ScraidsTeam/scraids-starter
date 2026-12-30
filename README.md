# Scraids starter

A TypeScript project for a [Scraids](https://scraids.com) bot. Scraids is a raiding and survival game played with code: the server runs your function `tick(game)` once per tick, and it commands up to 8 characters.

The bot in this project builds a home, keeps it repaired, gathers materials and fights back when somebody attacks. The project also has a type check, matches on your own computer, and a GitHub workflow that deploys each push to `main`.

## Five-minute start

You need Node.js 20 or later and an account on [scraids.com](https://scraids.com).

1. Select **Use this template** on GitHub and create your own repository. Make it private: everybody can read the code in a public one.
2. Clone it, and run these commands in its folder:

   ```bash
   npm install
   npx scraids login
   npx scraids get_bot
   ```

   `login` opens the browser. If you have no bot yet, create one:

   ```bash
   npx scraids create_bot --name MyBot --language js
   ```

3. Run a match on your computer. The result must show `"home":true` and no errors:

   ```bash
   npm run simulate
   ```

4. Save the code to the draft of your bot, and make it live:

   ```bash
   npm run push
   npm run deploy -- --note "First version"
   ```

Open the website to watch your bot. The circle around the home and the names above the characters come from `bot/marks.ts`.

`npm run push` replaces the whole draft with the folder `bot`. If your bot already has other code, you can restore it from the history of the draft: `npx scraids list_changes`.

## Files

| File | Content |
|---|---|
| `bot/main.ts` | The function `tick(game)`, which calls the other files in order |
| `bot/plan.json` | What characters without a job do: the home, the number of characters, the stock |
| `bot/jobs.ts` | The role of each character: one builder, one guard, and gatherers |
| `bot/alarm.ts` | Finds danger near the home, and sends you a notification with `game.notify` |
| `bot/marks.ts` | Marks on the map with `game.draw` |
| `bot/report.ts` | The log, with `console.log` |
| `bot/memory.ts` | Persistent storage with `game.load` and `game.save` |
| `scripts/types.mjs` | Downloads `sdk.d.ts`, the types of `@scraids/sdk`, after `npm install` |
| `.github/workflows/deploy.yml` | The workflow |
| `AGENTS.md` | Instructions for your AI |

Only the folder `bot` is sent to the server.

## Daily work

| Command | What it does |
|---|---|
| `npm run check` | Checks the types. No output means that they are correct |
| `npm run simulate -- --opponent raider` | Runs a match on your computer. The opponents are `none`, `turtle`, `raider` and `rusher` |
| `npm run push` | Makes the draft equal to the folder `bot`, and checks it on the server |
| `npm run deploy -- --note "..."` | Makes the draft live |
| `npm run types` | Downloads the current types, after an update of the game |
| `npx scraids help` | Lists everything else, such as logs, battle reports and `rollback` |

Change one thing at a time. Simulate against `none` first, then against `raider` and `rusher`.

Start with these changes:

- The home, the number of characters and the stock: `bot/plan.json`.
- What the gatherers bring: `WANTED` in `bot/jobs.ts`.
- The distance at which the alarm starts: `RANGE` in `bot/alarm.ts`.

The [documentation](https://docs.scraids.com) describes all functions, jobs and rules.

## Automatic deployment

With a token, each push to `main` that changes the bot is checked and deployed.

1. On the website, open **Connect AI** and create a token under **Tokens**. It needs all three permissions: read, edit code and deploy.
2. In your repository, open **Settings > Secrets and variables > Actions**. On the tab **Secrets**, add the token with the name `SCRAIDS_TOKEN`.
3. If you have several bots, add the name of this one on the tab **Variables**, with the name `SCRAIDS_BOT`.
4. Open **Actions > Deploy** and select **Run workflow**, or push a change of the bot.

- Without the token, the workflow only checks the types.
- For a pull request, it only checks the types, and the token is not used.
- Git is the source: the workflow replaces changes that were made in the draft by other means. They stay in the history of the draft.
- If you turned on deployment approval for the bot, the new version waits until you approve it on the website. The workflow then ends as successful, with a notice.
- Delete the token on the website if somebody else may have seen it.

## Questions

**`npm run check` cannot find the module `@scraids/sdk`.** The types were not downloaded. Run `npm run types`.

**`npm run simulate` asks for the name of a bot.** You have several bots. Run `npm run push -- --bot MyBot` once. The folder then belongs to this bot.

**Windows PowerShell does not allow scripts.** Write `npm.cmd` and `npx.cmd` instead of `npm` and `npx`.

**The workflow stops with "You can deploy once per 60 ticks".** Wait for the number of ticks in the message, and run the workflow again.

**The workflow stops at the check of the draft.** The reply names the file and the line. `npm run push` shows the same on your computer.

**The new version does badly.** `npx scraids rollback --version 3` makes an earlier version live. Then correct the code in Git, because the next push deploys what is there.

**Can I use JavaScript?** Yes. Rename the files to `.js`, remove the types, and add `"allowJs": true` to `tsconfig.json`.

**Can I use packages from npm?** The server only runs the files in `bot`. Bundle the package into one `.js` file there first.

## License

[MIT](LICENSE). The license covers this project. The game and its services have their own [terms](https://docs.scraids.com/legal).
