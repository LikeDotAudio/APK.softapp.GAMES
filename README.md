# Games (`GAMES`)

Documentation: [Manual](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/MANUAL.md) · [Contracts](Documentation/%F0%9F%A4%9DStandards%20and%20Protocols/CONTRACTS.md) · [Character](Documentation/%F0%9F%8F%9BPhilosophy/CHARACTER.md) · [Development ideas](Documentation/%F0%9F%92%A1Notes%20and%20Ideas/DEVELOPMENT-IDEAS.md)

> 🎲 The **Games** group of the APK.audio Softapps: a parent repo that holds seven small browser games, each one its own git repo registered here as a submodule.

---

## 📌 What this repo is

This repo has no code of its own. It holds:

- `.gitmodules` — the seven `GAME.*` submodules, each at `https://github.com/LikeDotAudio/APK.softapp.GAME.<name>.git`.
- `display.json` — the folder's own manifest (`category: "GAMES"`), which the OS app tree (`OS/system/project-apps.json`) lists as a folder entry.
- This README.

Each game is a self-contained page: an `index.html` (GAME.spin adds `css/` and `js/`), a `display.json` that puts it on the launcher, and a README. None needs a build. Only the bingo pair touches the bus: the caller publishes its draw (the root `contracts/` BingoDrawn, `schemaVersion: 1`) retained on `APK.audio/Games/Bingo/Drawn` and the cards subscribe, through the shell's one softapp bus helper `/FrontEnd/shared/apk-bus.js`, when a bench broker is reachable.

**Test the group:** `node --test` in this folder runs every child's own tests plus the parent's `_tests/manifests.test.js` (every `display.json` is a launcher tile, every inline script parses, every local script exists) and `_tests/bingo-pair.test.js` (the real caller and the real cards, end to end over an in-memory broker and over shared `localStorage`). The launcher opens a game as a `kind: "web"` window: the OS frames the manifest's `app` path (`APK:Softapps/GAMES/GAME.<name>/index.html`) in an iframe (`OS/Apps/Web/mount-web-app/mount-web-app.js`).

| Submodule | Launcher name | `id` | Sub-group | What it is (from its `display.json`) |
| :-- | :-- | :-- | :-- | :-- |
| `GAME.AmazonNameGen` | Name Generator 🎰 | `AmazonNameGen` | Chance | A slot machine for pronounceable brand names from tables of onsets, vowel cores and codas |
| `GAME.bingo` | Bingo Caller 🎱 | `Games_Bingo` | Chance | A hall bingo console: 75-lamp flashboard, blower, countdown, traditional calls |
| `GAME.BingoCard` | Bingo Cards 🎟️ | `Games_BingoCard` | Chance | Three 5×5 cards to dab, four win conditions, CSV export — the card half of Bingo Caller |
| `GAME.spin` | Spin 🎡 | `Games_Spin` | Chance | A prize drum of 48–100 slices (one per entry) flicked with the mouse, from a pasted list or three built-in lists |
| `GAME.coaster` | Diamond Coaster 🎢 | `Games_Coaster` | Arcade | Name yourself, shop an emoji boutique, ride a coaster whose track follows what you wear |
| `GAME.dragon` | Dragon Tycoon 🐉 | `Games_Dragon` | Arcade | A 400×400 canvas arena collecting elemental boxes |
| `GAME.XandO` | Tic-Tac-Toe ⭕ | `Games_XandO` | Board | Tic-tac-toe with scanned, hand-drawn tokens on a photographed card |

All seven use launcher group `Games`, `kind: "web"`, `class: "artifact"` and `autostart: false`.

---

## 🚀 Usage

- **Web Portal Entry**: Launch Pad → *Games* → Chance / Arcade / Board.
- **Run one on its own**: open its `index.html` in a browser; there is nothing to install.
- **Clone with the games**: `git submodule update --init` in this folder.
- **Wiki**: [Documentation/README.md](Documentation/README.md) — [principles](Documentation/🏛Philosophy/PRINCIPLES.md), [architecture](Documentation/🧩Manual%20and%20Artifacts/ARCHITECTURE.md), [delivery](Documentation/🌍Publishing/DELIVERY.md).
- **Remote Repository**: https://github.com/LikeDotAudio/APK.softapp.GAMES

---

## 🧭 Philosophy

- **One page, no build.** Every game is a file you can open directly (`GAME.*/index.html`); none imports a framework. The one bus topic, the bingo draw, is game state between two pages; no game can be the thing between a person and a change to the bench.
- **A repo per game, a group per folder.** Each game keeps its own history and remote; this repo only gathers them (`.gitmodules`), the same nesting the rest of the Softapps tree uses.
- **The manifest is the registration.** A game reaches the launcher through its own `display.json` (`group`, `subGroup`, `app`), not through a list kept here.

---

## 🗺 Plans

None in this repo. Plans live in `Documentation/🛣Roadmap/roadmap.htm` of the APK.audio repo.

<!-- wiki:smoke -->
**Smoke test** — ✅ PASS 1/1 since 2026-11-12 00:40 EST — [results](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md)
<!-- /wiki:smoke -->
