[![make.fun](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000) [![rank](https://make.fun/badge/best-card-game-20261218-0000/msuizhongyu/emberfall-elemental-card-duel/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard) [![reward](https://make.fun/badge/best-card-game-20261218-0000/msuizhongyu/emberfall-elemental-card-duel/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

# EMBERFALL — Elemental Card Duel

A complete, original card game in a single offline HTML file. No server,
build step, account or network: open `game/index.html` in a desktop browser
(`file://` works) and duel **Malachar, the Ember Tyrant**.

## How to play

Both duelists start at **30 life** with a 39-card deck (21 unique cards),
5 cards in hand and 3 mana that grows by 1 each round up to 10. Reduce
Malachar to 0 life before he does the same to you.

- **Rotating wards.** Fire > Nature > Water > Fire; Light and Dark are
  neutral. Each duelist's element ward rotates every round. Attacking into
  an advantaged ward deals **+2** damage; a resisted hit deals **−1**.
  Cards in hand are tagged `▲ +2 VS WARD` / `▼ −1 VS WARD`, so every play
  is a timing decision: hold your Fire card until his ward turns Nature,
  or burn it now for tempo?
- **Same-element combos.** Chain cards of one element in a turn: the 2nd
  gains **+1 power**, the 3rd and beyond gain **+2** and draw a card.
- **Card kinds.** Strikes, shields, heals, draws, burn-over-time and
  life drain, each with a visible mana cost, element and power.
- **The opponent.** Malachar evaluates every playable card each step: he
  takes lethal when he can, heals when hurt, shields when exposed, prefers
  ward-advantaged hits and combo chains, and holds weak resisted cards
  early instead of wasting mana.
- **Score.** Damage dealt, combos, remaining life and a fast win all raise
  your score; the best score persists between visits (localStorage).

## Controls

- Mouse: click a card to select it, then **PLAY CARD** — or double-click a
  card to play it at once. **END TURN** hands over to Malachar.
- Keyboard: `1`–`8` select, `Enter` play, `Space` end turn, `H` help,
  `R` restart, `Esc` close help / deselect.

## Screenshots

`screenshots/` holds four real renders of the game: the title screen, a
mid-duel table with ward tags and battle log, a ×3 combo chain, and the
victory screen with run stats. The game also accepts showcase URLs
(`game/index.html?shot=title|play|combo|victory&seed=7`) that render those
same states deterministically through the normal play code paths.

## Validate / hand in

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22+, zero dependencies) checks the game file for its title
screen, both hands, ward tags, combo meter and win/lose screens, copies
`game/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library in
`vendor/makefun-game.ts`.

## Tech notes

Vanilla HTML/CSS/JavaScript in one file (~40 KB): no frameworks, fonts,
images, audio files or network calls. Card art is emoji-based, sound is
synthesized with WebAudio, and the best score uses localStorage with a
graceful fallback. All card names, rules and code are original.
MIT licensed — see `LICENSE`.
