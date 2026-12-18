# Emberfall Duels — 60-card deck · 12 relics · chain-combo card duels

[![bounty](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/bexjeh/emberfall-duels-card-game-20261218/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/bexjeh/emberfall-duels-card-game-20261218/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

Emberfall Duels is a browser card battler about stringing same-suit plays into
burning chains. Face an AI duelist across three acts, shape your deck from a
60-card pool, collect 12 rule-bending relics, and claim a reward after every
act you survive.

## How to play

- Duel the AI through 3 acts; win an act to advance, lose and the run ends.
  The foe's face-down hand sits on the table as card backs with a live count,
  every card carries a big colour-and-shape suit badge (♠ ♥ ♦ ♣), and both
  endings are staged: a VICTORY banner over the Dragon's hoard and a DEFEAT
  banner when Kael falls.
- Play cards of the same suit back to back to build a chain combo that climbs
  from x1 to x5, multiplying the value of each link in the chain.
- Draft from the 60-card pool so your suits line up often enough to keep long
  chains alive instead of fizzling on an off-suit card.
- Pick up any of the 12 relics to bend the duel in your favour, then choose a
  between-act reward to patch weaknesses before the next, harder act.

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
in hand. Lead with a modest same-suit pair to raise the multiplier, spend the
x4 and x5 links on your heaviest plays, and keep one off-suit card in reserve
for the turn where breaking the chain is cheaper than wasting a finisher.
Relics that reward long chains pay off only when the deck is drafted around
two main suits, so let the between-act reward fix your suit balance first.

## License

MIT
