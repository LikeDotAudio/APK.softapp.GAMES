# Architecture — GAMES

A parent repository with no code: `.gitmodules`, `display.json`, the README and this wiki.

## How a game reaches a person

1. The game's `display.json` (`kind: "web"`, `class: "artifact"`, `group: "Games"`, `subGroup` Chance / Arcade / Board, `app: "APK:Softapps/GAMES/GAME.<name>/index.html"`) is read by the OS app tree.
2. The OS frames the `app` path in an iframe (`OS/Apps/Web/mount-web-app/mount-web-app.js`) from the web-static image, which serves `/APK:Softapps/` → `/srv/www/Softapps`.
3. The page runs on its own. Only the bingo pair uses the bus, and only when a broker is reachable, through the shell's one softapp bus helper `/FrontEnd/shared/apk-bus.js` (WEB.Frontend-Assets), which asks the shell and loads the one vendored mqtt.js. The payload is the root `contracts/` BingoDrawn, vendored into each half as `vendor/apk-contracts/`.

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

## Group tests

`node --test` here runs every child's `test/` as well as the parent's two files:

| File | What it holds the group to |
| --- | --- |
| `_tests/manifests.test.js` | `.gitmodules` lists the seven games; the parent is a folder entry; each `display.json` carries the keys WEB.OsApi reads (`id`, `name`, `icon`, `group: Games`, `subGroup`, `kind: web`, `class`, `app` = this page, `description`, `autostart`), ids are unique, `topic` (when declared) is the window address `APK.audio/Gui/Display/<id>`; every inline script parses and every local `<script src>` exists. |
| `_tests/bingo-pair.test.js` | The consumer-driven contract test only the parent can run: both vendored contract copies are identical, both pages take key, TTL and topic from the contract, and the real caller page's publishes are read back by the real cards page — late join (retained), live update, RESET, one-browser `localStorage`, reload/restore. |
