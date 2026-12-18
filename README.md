# makefun-breakfast-express

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/asmil-yul/makefun-breakfast-express/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/asmil-yul/makefun-breakfast-express/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

## Breakfast Express — Duel on the Runaway Dining Car

The dining car has broken loose, and three rival chefs stand between you
and the champion's table. Out-cook Pip the Sous, Madame Brûlée and
Grandma Conductor herself, one course at a time, before the last stop.

![Mid-duel: a Grill combo running, Madame Brûlée winding up an 11-flavour slam](screenshots/1-duel-on-the-dining-car.jpg)

| Suit | Dishes | Character |
|------|--------|-----------|
| **Soup** | Tomato Thunder, Volcano Ramen, Cloud Dumplings… | simmering burns, heals, broth shields |
| **Grill** | Bacon Lightning, Pepper Volcano Steak… | raw flavour, iron lids, spicy risks |
| **Pastry** | Berry Brioche Bomb, Wedding Cake Catapult… | huge finishers, comfort heals, traps |
| **Coffee** | Espresso Express, Turbo Turkish Coffee… | cheap tempo, extra steam, card draw |

## How to play

- **Steam is energy.** Each dish costs steam (blue bubble); steam refills
  and grows every course, 3 → 6. The big red number is **flavour** —
  damage to the rival chef. **Lids** are shields that block it first.
- **Chain a course.** Serving matching suits in a row builds a combo:
  +2 flavour per step, draw a card at ×3. Serve all four suits in one
  course for a **Full Menu** bonus (+4 flavour, +50 score).
- **Read the intent.** The rival chef's next move is always shown —
  signature slam, two quick bites, a raised lid, or a heal. Block the
  big hits, race the heals, weaken or simmer them with the right dish.
- **Campaign:** beat all three chefs in a row (30 → 40 → 52 hearts) for
  the champion's table, or jump into a quick duel. Score, stars, win
  and loss screens included.
- **Controls:** click a dish, or `1`–`5` to serve, `←`/`→` + `Enter`
  to choose, `Space` to ring for service (end turn), `H` help, `M`
  mute, `R` restart. Original WebAudio chimes, scrolling countryside
  through the dining-car windows, everything drawn in code — no image
  files, no fonts, no network.

![Title screen and how to play](screenshots/2-title-and-how-to-play.jpg)
![Champion Chef — campaign won](screenshots/3-champion-chef.jpg)
![Burnt — you lose, the train loops back](screenshots/4-burnt-you-lose.jpg)

## Run it

Open `index.html` (or `game/index.html`) in a desktop browser — the game
is one self-contained file and plays fully offline.

With Node 22+ (standard library only):

```sh
SERVE=1 node main.ts                  # play at http://127.0.0.1:8138/
MAKEFUN_OUTPUT_DIR=out node main.ts   # hand in: game/ + screenshots/ + dossier.json
node tests/check.mjs                  # menu / suit / offline sanity checks
```

## Layout

```
index.html            the whole game, self-contained (repo root)
game/index.html       the same page, as handed in
main.ts               Node 22 entry: copies game/ + screenshots/, writes dossier.json
vendor/makefun-game.ts  the kit's dossier library, unchanged
screenshots/          4 real browser renders, 1280×480 (cover first)
tests/check.mjs       menu, suit and no-network checks
```
