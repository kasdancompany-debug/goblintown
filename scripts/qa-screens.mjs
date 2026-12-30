/**
 * Visual QA: scroll through pages in headless Chrome and capture viewport screenshots.
 * Usage: node scripts/qa-screens.mjs <outDir> [baseUrl] [width] [height] [paths...]
 * Requires a local Chrome/Edge (CHROME_PATH env to override). Also reports console errors.
 */
import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const [outDir = "qa", base = "http://localhost:3000", w = "1440", h = "900", ...paths] = process.argv.slice(2);
const executablePath = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
mkdirSync(outDir, { recursive: true });

const browser = await puppeteer.launch({ executablePath, headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--hide-scrollbars"] });
const page = await browser.newPage();
await page.setViewport({ width: Number(w), height: Number(h), deviceScaleFactor: 1 });
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(e.message));

for (const p of paths.length ? paths : ["/"]) {
  await page.goto(base + p, { waitUntil: "networkidle0", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1200));
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  const vh = Number(h);
  let i = 0;
  for (let y = 0; y < total; y += vh * 0.9) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await new Promise((r) => setTimeout(r, 900));
    const name = `${p.replace(/\//g, "_") || "_home"}-${w}-${String(i++).padStart(2, "0")}.png`;
    await page.screenshot({ path: join(outDir, name) });
  }
  console.log(`${p}: ${i} shots, height ${total}`);
}
console.log(errors.length ? `Console errors:\n${[...new Set(errors)].join("\n")}` : "No console errors");
await browser.close();
