# Delivery — GAMES

* **Build**: none, here or in any game.
* **Tests / CI**: `node --test` in this folder (Node 18+, no dependencies, submodules checked out) runs the whole group — each game's own tests and the parent's `_tests/manifests.test.js` and `_tests/bingo-pair.test.js`. No CI by house rule (checks run by hand before push). Each game's `Documentation/🌍Publishing/DELIVERY.md` also lists the headless-Chrome checks run by hand on 2026-10-30.
* **Where it lands**: `https://github.com/LikeDotAudio/APK.softapp.GAMES`, the submodule `PODS/POD.THIN/Softapps/GAMES` of APK.audio. The web-static image (stack `WEB.Frontend-Assets`) bakes the whole Softapps tree, games included, at `/srv/www/Softapps`; an edit reaches the bench only after `PODS/POD.manager/MANAGER.Docktor/K8/up-stack.sh WEB.Frontend-Assets`. Storage-Portal no longer carries Softapps (PLAN-3421.01). The monorepo's `.dockerignore` keeps `*.py` under Softapps and `GAME.XandO/archive` out of every image.
* **Public URL**: none — no workflow publishes the games to a site.

## Not automated

* Pushing each game, then bumping the pointers here and in APK.audio: by hand or with the monorepo's `.apk.scripts/deploy_all.py` (deepest repo first).
* Rebuilding the web-static image.

## Delivered from the 2026-10-30 audit

GAMES is the folder of seven softapp tiles (Games group) in the APK:OS Launch Pad, all served from the web-static image.

- **Bingo/Drawn declared in the root contract, with a test that both sides agree** — the payload is BingoDrawn in root `contracts/` (`src/games-rule.ts`, schema `src/games.ts`, vectors `vectors/payloads/BingoDrawn/`; foundation W01) with `schemaVersion` 1; both halves vendor its browser bundle and use `Topics.games.bingoDrawn()` / `parseBingoDrawn`, and the caller now sends the version. `_tests/bingo-pair.test.js` (5 cases) runs the real caller against the real cards. Pass.
- **One shared bus helper for the bingo pair** — both inline broker-URL/mqtt.js-loader copies replaced by `/FrontEnd/shared/apk-bus.js` (WEB.Frontend-Assets, foundation W09), keeping "silent when no broker". See GAME.bingo and GAME.BingoCard DELIVERY.
- **Group smoke check** — `_tests/manifests.test.js` validates every child's `display.json` against the fields OsApi reads and parses every inline script; with the children's own suites, `node --test` here runs 76 tests, 76 pass. (There is no launcher manifest JSON Schema in the tree to validate against; the test encodes what `WEB.OsApi/SRC/server.py` reads.)
- **No tests or CI in the group** — every child now has a `node --test` suite (AmazonNameGen 5, bingo 9, BingoCard 12, coaster 12, dragon 6, spin 6, XandO 5). CI: none by house rule; the single command is `node --test` here.
- **Child pointers** — this commit bumps all seven submodules to their audit-remediation commits.
- **Bingo pair's key and TTL from the contract** (e9371df) — `_tests/bingo-pair.test.js` asserts both pages read `BINGO_DRAWN_STORAGE_KEY`, `bingoDrawnIsLive` and the topic from the vendored contract (the children's change, see their DELIVERY). Later pointer bumps carry only contract re-vendors. Verified: `node --test` here 76/76 (2026-10-31).

## Delivered 2026-11-11 – 2026-11-12

From this repository's own commits (the commit message is the record):

- bump: apk-contracts re-vendored in nested repos (report.ts: LogLine + ProblemRecord) (`b1bab01`)
- bump: apk-softapp re-vendored in every game (every problem card reported through the SDK, ROAD-3695 step 2) (`e4ad5b0`)
- bump: apk-contracts re-vendored in nested repos (five report codes, ROAD-3695) (`edb4c7b`)
- bump 7 submodule(s): apk-contracts web bundle re-vendored, contracts 2.4.0 retires APK.audio/Tests/{suite} (ROAD-3729) (`3f11be1`)
- wiki: lanes, README and smoke result refreshed (wiki.py + smoke.py) (`374380d`)
- docs(smoke): pass — results in the wiki (`435d91c`)

## Releases
- **Released `2.0.0`, tag `v2.0.0`** (2026-11-01, ROAD-3452, the owner's V2) — no SDK pin; every manifest says 2.0.0; GitHub release `v2.0.0`.
