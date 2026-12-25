# Contracts — GAMES

← [Repo README](../../README.md)

## Group manifest

`display.json` of this repo names the folder (`category: GAMES`, `tech: folder`, no `entry`).

## Child manifest

Each child `display.json` keeps: `id` (unique), `name`, `icon`, `group: Games`, `subGroup`, `kind: web`, `class`, `app` (its own page), `description`, `autostart`. An optional `topic` is `APK.audio/Gui/Display/<id>`. `_tests/manifests.test.js` holds the children to this.

## Bus

| Topic | Publisher | Subscriber | Payload |
|---|---|---|---|
| `APK.audio/Games/Bingo/Drawn` (retained) | `GAME.bingo` | `GAME.BingoCard` | BingoDrawn v1 from `contracts/src/games-rule.ts` |

`_tests/bingo-pair.test.js` checks that both vendored copies are identical and that the cards read what the caller publishes.

## Submodules

`.gitmodules` lists seven repos, `https://github.com/LikeDotAudio/APK.softapp.GAME.<name>.git`.

## Tests

`node --test` in this folder runs `_tests/` and the tests of each child. `_tests/manifests.test.js` also parses each inline script and checks each local script file. The one absolute script it permits is `/FrontEnd/shared/apk-bus.js` (`_tests/manifests.test.js:52`).

The group `display.json` keys are `name, category, icon, description, tech`.

## Audit coverage

Read in full: `display.json`, `.gitmodules`, `_tests/manifests.test.js`, `_tests/bingo-pair.test.js`. The files of each child are listed in that child.

Not read: `README.md` and the other pages in `Documentation/`.
