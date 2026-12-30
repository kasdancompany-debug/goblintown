/**
 * Quick visual QA: capture the first N viewports of many pages.
 * Usage: node scripts/qa-first.mjs <outDir> <width> <height> <frames> <paths...>
 */
import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const [outDir, w, h, frames, ...paths] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--hide-scrollbars"],
});
const page = await browser.newPage();
await page.setViewport({ width: Number(w), height: Number(h), deviceScaleFactor: 1, isMobile: Number(w) < 768, hasTouch: Number(w) < 768 });
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(`${page.url()} :: ${m.text()}`));
page.on("pageerror", (e) => errors.push(`${page.url()} :: ${e.message}`));
for (const p of paths) {
  const res = await page.goto(`http://localhost:3000${p}`, { waitUntil: "networkidle0", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1000));
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  for (let i = 0; i < Number(frames); i++) {
    await page.evaluate((y) => window.scrollTo(0, y), i * Number(h) * 0.9);
    await new Promise((r) => setTimeout(r, 800));
    await page.screenshot({ path: join(outDir, `${p.replace(/\//g, "_") || "_home"}-${w}-${i}.png`) });
  }
  console.log(`${p} → ${res?.status()}${overflow ? "  ⚠ horizontal overflow" : ""}`);
}
console.log(errors.length ? `Console errors:\n${[...new Set(errors)].join("\n")}` : "No console errors");
await browser.close();
