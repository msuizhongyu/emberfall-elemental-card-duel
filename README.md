# 🔥 EMBERFALL — Elemental Card Duel

An original, complete card game in a **single HTML file**. Duel **Malachar, the
Ember Tyrant** (AI opponent) in a fast elemental timing battle: rotating
element wards mean the *same* card can be a finisher this round and a dud the
next — hold it, or burn it now for tempo?

> 📸 Screenshots: capture `game/index.html` in a desktop browser — title
> screen, mid-duel, a combo play, and the victory screen (3–4 shots).

## ▶️ How to run

- **Play:** open [`game/index.html`](game/index.html) in any desktop browser.
  Works fully **offline** (`file://` is fine) — no server, build step, account,
  or network access required.
- **Validate the package** (Node.js 22+, zero dependencies):

  ```bash
  node main.ts
  ```

  This checks the required files and game features and prints instructions.

## 🎮 How to play

| Control | Action |
|---|---|
| 🖱️ Click card, then **Play** (or double-click) | Play the selected card |
| 🖱️ **End turn** button | Pass to Malachar |
| ⌨️ `1`–`8` | Select a card in hand |
| ⌨️ `Enter` | Play selected card |
| ⌨️ `Space` | End turn |
| ⌨️ `H` / `Esc` / `R` | Help / deselect / restart after the duel |

### Rules

- Both duelists start at **30 ❤️ life**, a **39-card deck**, 5 cards in hand,
  and **3 💧 mana**. Max mana grows +1 each round (cap 10) and refills; you
  draw a card each turn (hand limit 8, empty deck = escalating fatigue).
- Every card shows its **mana cost** (blue orb), **element**, **power**, and
  effect text. Cards deal damage, grant 🛡️ shield, heal, draw, apply 🔥 Burn
  (ticks at the start of the victim's turn), or drain life.
- **Element cycle:** 🔥 Fire › 🌿 Nature › 💧 Water › 🔥 Fire
  (☀️ Light and 🌑 Dark are neutral). Each duelist has an **element ward that
  rotates every round**: attacking into an advantaged ward deals **+2 damage**,
  a resisted hit deals **−1**. Cards in hand are tagged `▲ +2 VS WARD` /
  `▼ −1 VS WARD` so the timing puzzle is always readable.
- **Combo:** chain cards of the **same element** in one turn — the 2nd gains
  **+1 power**, the 3rd and beyond gain **+2 power and draw a card**.
- **Score** grows with damage dealt, combos, remaining life, and a fast win.
  Reduce Malachar to 0 life to win; if you hit 0 first, he keeps the ember.

### The AI

Malachar evaluates every playable card each step: it takes lethal when it can,
heals when hurt, shields up when exposed, prefers advantaged elements and
same-element combos, and holds weak cards early instead of wasting mana. Its
hand is shown face-down, its plays are animated in the arena, and every action
is written to the battle log.

## 📁 Project layout

```
.
├── main.ts            # Node 22 entry: validation + how-to-play (no deps)
├── README.md
├── LICENSE            # MIT
└── game/
    └── index.html     # the entire game: HTML + CSS + JS, offline, single file
```

## 🛠️ Tech notes

- Vanilla HTML/CSS/JavaScript — no frameworks, fonts, images, or network calls.
- Title screen, player & opponent hands, readable cost/element/power on every
  card, visible life/shield/mana/score, battle log, combo meter, and
  victory/defeat screen with run stats.
- Synthesized sound effects (WebAudio, no audio files) and a persistent
  best score (`localStorage`, degrades gracefully if storage is blocked).
- Responsive layout down to ~1024px wide / 720px tall windows.
- Designed for a desktop browser window (≥ ~1100px wide recommended).

## 📜 License

MIT — see [LICENSE](LICENSE). All card names, art (emoji-based), rules, and
code are original to this project.
