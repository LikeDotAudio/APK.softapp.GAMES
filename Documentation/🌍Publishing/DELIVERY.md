# Delivery — GAMES

* **Build**: none, here or in any game.
* **Tests / CI**: none in this repo or the games. Each game's `Documentation/🌍Publishing/DELIVERY.md` lists the headless-Chrome checks run by hand on 2026-10-30.
* **Where it lands**: `https://github.com/LikeDotAudio/APK.softapp.GAMES`, the submodule `PODS/POD.THIN/Softapps/GAMES` of APK.audio. The web-static image (stack `WEB.Frontend-Assets`) bakes the whole Softapps tree, games included, at `/srv/www/Softapps`; an edit reaches the bench only after `PODS/POD.manager/MANAGER.Docktor/K8/up-stack.sh WEB.Frontend-Assets`. Storage-Portal no longer carries Softapps (PLAN-3421.01). The monorepo's `.dockerignore` keeps `*.py` under Softapps and `GAME.XandO/archive` out of every image.
* **Public URL**: none — no workflow publishes the games to a site.

## Not automated

* Pushing each game, then bumping the pointers here and in APK.audio: by hand or with the monorepo's `.apk.scripts/deploy_all.py` (deepest repo first).
* Rebuilding the web-static image.
