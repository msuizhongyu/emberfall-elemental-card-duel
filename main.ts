/**
 * EMBERFALL — Elemental Card Duel
 * Entry / validation script (Node.js 22+, no dependencies).
 *
 * Run:  node main.ts            (Node 22.18+ / 23.6+ strip types by default;
 *        on older Node 22 use: node --experimental-strip-types main.ts)
 *
 * It verifies the submission layout and the required game features are
 * present in game/index.html, then prints how to play. The game itself is a
 * single self-contained HTML file that runs offline in a desktop browser:
 * just open game/index.html — no server, build step, or network needed.
 */
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

interface Check {
  name: string;
  ok: boolean;
  detail: string;
}

const root: string = dirname(fileURLToPath(import.meta.url));
const checks: Check[] = [];

function check(name: string, ok: boolean, detail: string): void {
  checks.push({ name, ok, detail });
}

// --- required files -------------------------------------------------------
const required: string[] = ["main.ts", "README.md", "LICENSE", join("game", "index.html")];
for (const rel of required) {
  const abs: string = join(root, rel);
  const ok: boolean = existsSync(abs) && statSync(abs).size > 0;
  check(`file ${rel}`, ok, ok ? `${statSync(abs).size} bytes` : "missing or empty");
}

// --- required game features (static markers in the single-file game) ------
const htmlPath: string = join(root, "game", "index.html");
const html: string = existsSync(htmlPath) ? readFileSync(htmlPath, "utf8") : "";

const features: Array<[string, string]> = [
  ["title screen", 'id="title-overlay"'],
  ["win/lose screen", 'id="end-overlay"'],
  ["player hand", 'id="hand"'],
  ["opponent hand", 'id="foe-hand"'],
  ["visible life totals", 'id="me-hp"'],
  ["visible score", 'id="hud-score"'],
  ["mana / card costs", "cost"],
  ["AI opponent", "aiTurn"],
  ["element advantage", "advantage"],
  ["combo system", "comboCount"],
  ["keyboard controls", "keydown"],
  ["mouse controls", "addEventListener(\"click\""],
  ["offline: no external scripts", ""],
];
for (const [name, marker] of features) {
  if (name.startsWith("offline")) {
    const external: boolean = /<script[^>]+src=|<link[^>]+href=["']https?:/i.test(html);
    check(name, !external, external ? "external resource found" : "fully self-contained");
  } else {
    check(name, html.includes(marker), html.includes(marker) ? "present" : `marker ${marker} not found`);
  }
}

// --- report ----------------------------------------------------------------
console.log("🔥 EMBERFALL — Elemental Card Duel");
console.log("==================================");
let failed: number = 0;
for (const c of checks) {
  console.log(`${c.ok ? "✅" : "❌"} ${c.name} — ${c.detail}`);
  if (!c.ok) failed++;
}
console.log("");
if (failed > 0) {
  console.log(`❌ ${failed} check(s) failed.`);
  process.exit(1);
}
console.log("✅ All checks passed.");
console.log("");
console.log("How to play:");
console.log("  1. Open game/index.html in a desktop browser (works offline, file:// is fine).");
console.log("  2. Click \"Start the duel\". You and Malachar start at 30 life, 3 mana.");
console.log("  3. Click a card (or press 1-8), then Play / Enter. Space ends your turn.");
console.log("  4. Fire > Nature > Water > Fire. Wards rotate each round: advantaged");
console.log("     hits deal +2, resisted hits -1. Chain same-element cards for combos.");
console.log("  5. Reduce Malachar to 0 life before he does the same to you. Good luck!");
