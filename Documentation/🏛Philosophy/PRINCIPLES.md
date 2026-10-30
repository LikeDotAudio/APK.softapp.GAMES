# Principles — GAMES

What this parent repo holds itself to. It has no code; each game's own `Documentation/🏛Philosophy/PRINCIPLES.md` covers its page. Ecosystem laws: the monorepo's `Documentation/🏛Philosophy/Soft Apps/readme.Soft Apps.md`, cited not copied.

* **A repo per game, a group per folder.** Each game is its own git repository, registered here in `.gitmodules` (seven entries, `https://github.com/LikeDotAudio/APK.softapp.GAME.<name>.git`); nested repos stay submodules, never flattened.
* **The manifest is the registration** (Soft Apps law 1). A game reaches the launcher through its own `display.json` (`group: "Games"`, `subGroup`, `app`); this repo keeps no list of them. Its own `display.json` only names the folder.
* **One page, no build.** Every game is an `index.html` that opens from disk or any static server.
* **Two pages join by topic, not by code** (law 2). The bingo caller publishes `APK.audio/Games/Bingo/Drawn` retained; the cards subscribe. Neither reads the other.
* **No person in a game.** No game carries a real person's name or data (the coaster's named rich start was removed).

**Drift.** `display.json` here still says `"entry": "main.py"` and `"description": "System Application component…"` — neither is true of a folder of web games.
