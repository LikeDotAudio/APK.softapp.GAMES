# Architecture — GAMES

A parent repository with no code: `.gitmodules`, `display.json`, the README and this wiki.

## How a game reaches a person

1. The game's `display.json` (`kind: "web"`, `class: "artifact"`, `group: "Games"`, `subGroup` Chance / Arcade / Board, `app: "APK:Softapps/GAMES/GAME.<name>/index.html"`) is read by the OS app tree.
2. The OS frames the `app` path in an iframe (`OS/Apps/Web/mount-web-app/mount-web-app.js`) from the web-static image, which serves `/APK:Softapps/` → `/srv/www/Softapps`.
3. The page runs on its own. Only the bingo pair uses the bus, and only when a broker is reachable: it asks the shell (`parent.OS.brokerUrl()`, same origin) and borrows the shell's mqtt.js.

## The games

| Submodule | What | Bus | Saves |
| --- | --- | --- | --- |
| `GAME.AmazonNameGen` | slot machine for brand names | — | — |
| `GAME.bingo` | bingo caller | publishes `APK.audio/Games/Bingo/Drawn` (retained) | draw in `localStorage` |
| `GAME.BingoCard` | three bingo cards | subscribes to the same | — |
| `GAME.spin` | prize drum, 48–100 slices | — | — |
| `GAME.coaster` | dress-up coaster ride | — | per-player save in `localStorage` |
| `GAME.dragon` | canvas collecting game | — | — |
| `GAME.XandO` | tic-tac-toe with scanned tokens | — | — |

Working on one: `git submodule update --init` here, edit inside `GAME.<name>`, commit there, then commit the moved pointer here.
