// Capture gameplay screenshots into screenshots/ using Playwright's Chromium.
//
// One-time setup (not a runtime dependency of the game):
//   npm i -D playwright && npx playwright install --only-shell chromium
// Then:
//   node scripts/screenshot.mjs
//
// Loads index.html, screenshots the menu, then plays for real (clicks
// "Take Off", steers with the mouse, holds Shift to boost) for live shots.
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "screenshots");
mkdirSync(outDir, { recursive: true });

let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  console.error("Playwright not installed. Run: npm i -D playwright && npx playwright install --only-shell chromium");
  process.exit(1);
}

const url = pathToFileURL(join(root, "index.html")).href;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
page.on("pageerror", (e) => console.error("pageerror:", e.message));

async function shot(name) {
  await page.screenshot({ path: join(outDir, name), type: "png" });
  console.log(name);
}
async function steer(x, y, ms) {
  await page.mouse.move(x, y, { steps: 20 });
  await page.waitForTimeout(ms);
}

// 1. Menu
await page.goto(url);
await page.waitForTimeout(1500);
await shot("01-menu.png");

// 2. Early gameplay
await page.click("#startBtn");
await steer(800, 300, 3500);
await shot("02-gameplay.png");

// 3. Boosting
await page.keyboard.down("Shift");
await steer(480, 250, 3000);
await shot("03-boost.png");
await page.keyboard.up("Shift");

// 4. Late game (invulnerable so the run survives to higher difficulty)
await page.evaluate(() => { invuln = 9999; });
for (let i = 0; i < 6; i++) {
  await steer(640 + 360 * Math.sin(i * 1.1), 330 + 130 * Math.cos(i * 1.4), 1600);
}
await shot("04-late-game.png");

console.log("final state:", await page.evaluate(() => ({ state, score: Math.floor(score) })));
await browser.close();
