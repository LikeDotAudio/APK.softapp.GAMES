# Games — operator manual

← [Repo README](../../README.md)

## Purpose

This repo groups seven small browser games. Each game is its own repo, held here as a submodule.

## Before you start

- Use a current web browser. No build is necessary.
- To get the game folders, use Git.

## Get the games

1. Run `git submodule update --init`.
2. Open the `index.html` of a game, or start the game from the OS **Games** menu.

## The games

![The start screens of the seven games](../%F0%9F%93%B8Shots/seven-games.png)

This picture joins one screenshot of each game. Each game has its own manual.

| Game | Menu | Manual |
|---|---|---|
| Amazon Store Name Generator | Chance | [open](../../GAME.AmazonNameGen/Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/MANUAL.md) |
| Bingo Caller | Chance | [open](../../GAME.bingo/Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/MANUAL.md) |
| Bingo Cards | Chance | [open](../../GAME.BingoCard/Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/MANUAL.md) |
| Spin | Chance | [open](../../GAME.spin/Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/MANUAL.md) |
| Diamond Coaster | Arcade | [open](../../GAME.coaster/Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/MANUAL.md) |
| Dragon Tycoon | Arcade | [open](../../GAME.dragon/Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/MANUAL.md) |
| Tic-Tac-Toe | Board | [open](../../GAME.XandO/Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/MANUAL.md) |

## Test the group

1. Run `node --test` in this folder.

## Troubleshooting

| Problem | Cause | Action |
|---|---|---|
| A game folder is empty | The submodule is not initialised | Run `git submodule update --init`. |
| The bingo cards do not follow the caller | No shared broker or browser | Open both games in one browser, or connect both to the broker. |
| A change does not show on the bench | Games are copied into the web image | Rebuild the web stack (see Delivery). |

## Limits

- Only the bingo pair uses the message bus.
