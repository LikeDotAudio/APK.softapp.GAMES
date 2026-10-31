# 🔍 Architecture audit — GAMES (2026-10-30)

Audited against the APK.audio multi-repo architecture standard: coupling, boundaries, duplication, contracts.
← [Audits](INDEX.md) · Improvements: [🛣Roadmap/IMPROVEMENTS.md](../%F0%9F%9B%A3Roadmap/IMPROVEMENTS.md)

## Bounded context
A parent repo that gathers seven browser games as submodules (`GAME.AmazonNameGen`, `GAME.bingo`, `GAME.BingoCard`, `GAME.coaster`, `GAME.dragon`, `GAME.spin`, `GAME.XandO`). No code of its own: `.gitmodules`, a folder `display.json`, README. Sampled: all tracked files here, plus each child's file list and the bus code in the bingo pair (to judge the group as a whole). Each child gets its own audit.

## Context map
| Talks to | How (topic / endpoint / file / import) | Relationship |
|---|---|---|
| 7 `GAME.*` child repos | `.gitmodules`, pinned commits | Parent (nested submodules — house rule) |
| OS app tree | `display.json` (`category: "GAMES"`, `tech: "folder"`) listed by `OS/system/project-apps.json` | Conformist |
| GAME.bingo → GAME.BingoCard | `APK.audio/Games/Bingo/Drawn` retained, root `contracts/` BingoDrawn v1 | Published Language between two children (root contract) |

## Scorecard
| Category | Score (0–3) | Finding |
|---|---|---|
| Coupling & Cohesion | 3 | Only submodule pointers and a manifest; no file references into other repos |
| Boundary Integrity | 3 | Nothing to leak; the parent publishes nothing |
| Duplication Control | 3 | The bingo pair uses the shared bus helper and the shared contract; the two vendored contract copies are drift-checked |
| Testing & Contracts | 3 | `node --test` runs every child's suite, a manifest check, and a caller↔cards contract test |
| Change management | 3 | Children pinned by commit; the `Bingo/Drawn` payload carries `schemaVersion` |
Score key: 3 meets the standard · 2 minor gaps · 1 significant gaps · 0 absent / violated.

## Findings
1. **Good: a pure aggregator.** [`.gitmodules`](../../.gitmodules) registers all seven children (nested repos stay submodules); [`display.json`](../../display.json) is a folder entry with no `entry`, so the parent cannot drift from its children.
2. **Good: registration lives in each child.** Each `GAME.*/display.json` carries its own `group`/`subGroup`/`app`; this repo keeps no list of games to keep in sync (README "Philosophy").
