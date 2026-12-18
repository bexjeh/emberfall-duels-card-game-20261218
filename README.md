# EMBERFALL: chain five cards and the sky falls on both boards. 720 card forms, 72 foes, 12 bosses, 48 relics, 36 events

[![bounty](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/bexjeh/emberfall-duels-card-game-20261218/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/bexjeh/emberfall-duels-card-game-20261218/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

Emberfall is a browser card battler built around one dangerous promise:
chain five same-suit cards and the sky falls on **both** boards — 4 damage
to every minion and 3 to both heroes, yours included. The Emberfall meter
survives your turn, so every chain is a decision: finish it and burn your
own board for the kill, or break it with an off-suit card and stay safe.

## Scope (all of it playable, none of it decorative)

- **720 card forms** — 60 base cards (12 archetypes × 5 rarities) × 12 ember
  infusions (Ember, Frost, Storm, Venom, Dawn, Rune, Aegis, Thorn, Blood,
  Sun, Ash, Gilded). Each infusion shifts stats and adds a keyword that fires
  on play. Every dealt, drafted, and event card collects its form in the
  codex (button or `C`), which counts your collection out of 720.
- **72 foe forms** — 24 named foes × 3 act variants (Ashen / Mirebound /
  Embercrowned), rotating by run seed, with the current foe and the coming
  boss named on the campaign panel.
- **12 bosses** — one guards Act 3, rotating by seed, each with a real trait:
  starting shield, poison, bonus mana, per-turn healing, board blast, or a
  starting Guard minion.
- **48 relics** — 12 relic lines × 4 tiers (I–IV) with scaling effects,
  granted by events.
- **36 events** — 12 places × 3 omens between acts. Choices really move HP,
  gold, shield, max HP, relics, deck cards, and infusions; then you draft
  1 of 3 infused forms, which is kept in your deck for the next act.
- Gold economy (kills, Gilded infusions, act clears, event prices), the foe's
  face-down hand on the table with a live count, big colour-and-shape suit
  badges (♠ ♥ ♦ ♣), and staged VICTORY and DEFEAT endings.

## How to play

- Click a glowing card to summon it; mana refills and grows each turn.
- Same suit back to back raises the Emberfall meter ×2–×5: each link buffs
  the minion and bursts the foe hero. At ×5 the skyfall hits both boards
  and the meter resets.
- Click a READY minion, then an enemy target. Guard must be attacked first.
- Clear Act 1 and Act 2 to face an event and a draft; drop the Act 3 boss
  to 0 HP to win the run. Lose your hero and the run ends.
- Keys: `1–7` play card · `E` end turn · `C` codex · `R` restart.

## Run locally

Open `game/index.html` in a browser — the game is a static page with no build
step and no dependencies. To package the entry the way the bounty loader does,
use Node 22 from this folder:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies `game/` and `screenshots/` into `out/` and writes `out/dossier.json`.

## Reading a chain

A strong turn starts with the suit you can repeat, not the single biggest card
in hand. Because the meter survives your turn, a ×4 chain is a loaded weapon
pointed at both boards: check whose minions survive 4 damage before you play
the fifth link. Spend ×4 links on your heaviest plays, keep one off-suit card
in reserve for the turn where breaking the chain is cheaper than the skyfall,
and draft infusions that patch your board's skyfall math — Frost and Thorn
forms live through the rain, Blood forms do not.

## License

MIT
