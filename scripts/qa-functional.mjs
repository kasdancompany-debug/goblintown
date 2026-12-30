/**
 * Functional smoke tests for every interactive feature (headless Chrome).
 * Usage: node scripts/qa-functional.mjs [baseUrl]
 */
import puppeteer from "puppeteer-core";

const base = process.argv[2] ?? "http://localhost:3000";
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("dialog", (d) => d.accept());
const results = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const text = () => page.evaluate(() => document.body.innerText);
async function test(name, fn) {
  try {
    await fn();
    results.push(`PASS  ${name}`);
  } catch (e) {
    results.push(`FAIL  ${name} — ${e.message}`);
  }
}
const assert = (c, m) => {
  if (!c) throw new Error(m);
};
async function clickText(selector, label) {
  const ok = await page.evaluate(
    (sel, l) => {
      const el = [...document.querySelectorAll(sel)].find((e) => e.textContent.trim().toLowerCase().includes(l.toLowerCase()) && !e.disabled);
      if (!el) return false;
      el.scrollIntoView({ block: "center" });
      el.click();
      return true;
    },
    selector,
    label,
  );
  assert(ok, `could not click "${label}"`);
  await sleep(1100);
}

await test("Trailer modal opens, is a dialog, closes with Escape", async () => {
  await page.goto(base + "/", { waitUntil: "networkidle0" });
  await clickText("button", "Watch the Trailer");
  assert(await page.$('[role="dialog"]'), "dialog missing");
  await page.keyboard.press("Escape");
  await sleep(1500);
  assert(!(await page.$('[role="dialog"]')), "dialog did not close");
});

await test("Realm map landmark reveals its description", async () => {
  await page.evaluate(() => [...document.querySelectorAll("button")].find((b) => b.textContent.includes("Forgotten Mines"))?.click());
  await page.waitForFunction(() => document.querySelector("#landmark-detail")?.textContent.includes("Shadow Merchant"), { timeout: 12000 });
});

await test("Character showcase switches character", async () => {
  await page.evaluate(() => document.querySelector('[role="tab"][aria-label="Bramblewick"]').click());
  await page.waitForFunction(() => document.body.textContent.includes("Guardian of the Enchanted Hollow"), { timeout: 12000 });
  assert(await page.evaluate(() => document.querySelector("#inhabitants-title").closest("section").textContent.includes("Bramblewick")), "character did not switch");
});

await test("GTM riddle awards demonstration gold", async () => {
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: "networkidle0" });
  await page.evaluate(() => document.querySelector('input[placeholder="Speak, adventurer…"]').scrollIntoView());
  await page.type('input[placeholder="Speak, adventurer…"]', "a coin");
  await clickText("button", "Insert Answer");
  await sleep(600);
  assert((await text()).includes("dispenses 25 demonstration gold"), "no reward message");
  const gold = await page.evaluate(() => JSON.parse(localStorage.getItem("goblintown.demo.v1")).gold);
  assert(gold === 25, `gold=${gold}`);
});

await test("Newsletter validation blocks empty submit; demo result is honest", async () => {
  await page.goto(base + "/join", { waitUntil: "networkidle0" });
  await clickText("main button[type=submit]", "Join the Guild");
  assert((await text()).includes("Please enter a valid email address"), "no email error");
  await page.type('main input[type="email"]', "parent@example.com");
  await page.evaluate(() => document.querySelector('main input[name="consent"]').click());
  await clickText("main button[type=submit]", "Join the Guild");
  await sleep(1500);
  const t = await text();
  if (!t.includes("not yet connected")) console.log("DEBUG newsletter:", t.slice(t.indexOf("Parent or guardian") - 50, t.indexOf("Parent or guardian") + 400));
  assert(t.includes("This form is not yet connected") && t.includes("have not been sent or stored"), "demo messaging missing");
});

await test("Birthday calculator updates totals with tax", async () => {
  await page.goto(base + "/birthdays", { waitUntil: "networkidle0" });
  await page.evaluate(() => document.querySelector("#calculator").scrollIntoView());
  const before = await page.$eval("#calculator aside .display", (e) => e.textContent);
  await page.click('button[aria-label="One more child"]');
  await page.click('button[aria-label="One more child"]');
  await page.evaluate(() => [...document.querySelectorAll("#calculator label")].find((l) => l.textContent.includes("Themed Birthday Cake")).click());
  await sleep(400);
  const after = await page.$eval("#calculator aside .display", (e) => e.textContent);
  // 10 children × $25 = 250 + cake 55 = 305 × 1.13 = 344.65
  assert(before.includes("226") && after.includes("344.65"), `before=${before} after=${after}`);
});

await test("Birthday inquiry validates required fields and returns demo state", async () => {
  await clickText("#inquiry button[type=submit]", "Register");
  assert((await text()).includes("Please provide parent or guardian name"), "no validation");
  await page.type('#inquiry input[name="parentName"]', "Test Parent");
  await page.type('#inquiry input[name="email"]', "parent@example.com");
  const d = new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10);
  await page.$eval('#inquiry input[name="preferredDate"]', (el, v) => {
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    set.call(el, v);
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }, d);
  await clickText("#inquiry button[type=submit]", "Register");
  await sleep(1200);
  assert((await text()).includes("This form is not yet connected"), "no demo state");
});

await test("Ticket flow: date → time → guests → upgrades → demo checkout", async () => {
  await page.goto(base + "/tickets", { waitUntil: "networkidle0" });
  await page.evaluate(() => {
    const days = [...document.querySelectorAll('[role="grid"] button:not([disabled])')];
    days[days.length - 1].click();
  });
  await clickText("button", "Continue");
  await page.evaluate(() => document.querySelector('[role="radio"]').click());
  await clickText("button", "Continue");
  await page.waitForSelector('button[aria-label="Add one Adventurer"]', { timeout: 5000 });
  await page.click('button[aria-label="Add one Adventurer"]');
  await page.click('button[aria-label="Add one Adventurer"]');
  await page.click('button[aria-label="Add one Companion"]');
  await clickText("button", "Continue");
  await page.waitForSelector('button[aria-label="Add one Keep Your Wand"]', { timeout: 5000 });
  await page.click('button[aria-label="Add one Keep Your Wand"]');
  await clickText("button", "Continue");
  const summary = await page.$eval('aside[aria-label="Order summary"]', (e) => e.textContent);
  // 2×24 + 9 + 12 = 69 × 1.13 = 77.97
  assert(summary.includes("77.97"), `summary: ${summary.slice(0, 200)}`);
  await clickText("button", "Complete Demonstration Checkout");
  await sleep(1200);
  const t = await text();
  assert(t.includes("No order was placed") && t.includes("no payment was taken"), "demo checkout message missing");
});

await test("Checkout API recomputes prices server-side and stays in demo", async () => {
  const r = await page.evaluate(async () => {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ location: "sault-ste-marie", date: "2027-06-01", time: "10:00", tickets: { adventurer: 1 }, upgrades: {}, total: 0.01 }),
    });
    return res.json();
  });
  assert(r.status === "demo" && r.priced.total === 27.12, JSON.stringify(r));
});

await test("Adventurer's Guild: name → class → wand → riddle → certificate", async () => {
  await page.goto(base + "/guild", { waitUntil: "networkidle0" });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: "networkidle0" });
  await page.type("#adv-name", "Pip Lanternfoot");
  await clickText("button", "Sign the Guild Roll");
  await clickText('[role="radio"]', "Rune Keeper");
  await clickText('[role="radio"]', "Shadow Wand");
  await page.waitForSelector("#guild-guess", { timeout: 5000 });
  await page.type("#guild-guess", "coin");
  await clickText("button", "Answer");
  await clickText("button", "Claim your certificate");
  const cert = await page.$eval("#certificate", (e) => e.textContent);
  assert(cert.includes("Pip Lanternfoot") && cert.includes("Rune Keeper") && cert.includes("25 demonstration gold"), cert);
});

await test("Contact form select + demo state", async () => {
  await page.goto(base + "/contact", { waitUntil: "networkidle0" });
  await page.type('input[name="name"]', "Test");
  await page.type('input[name="email"]', "t@example.com");
  await page.select('select[name="category"]', "Media & press");
  await page.type('textarea[name="message"]', "Hello kingdom");
  await clickText("button[type=submit]", "Send Message");
  await sleep(1200);
  assert((await text()).includes("This form is not yet connected"), "no demo state");
});

await test("Forms API rejects invalid email and unknown form", async () => {
  const r = await page.evaluate(async () => {
    const a = await fetch("/api/forms/contact", { method: "POST", body: JSON.stringify({ name: "x", email: "nope", category: "General question", message: "hi" }) });
    const b = await fetch("/api/forms/hack", { method: "POST", body: "{}" });
    return [a.status, b.status];
  });
  assert(r[0] === 422 && r[1] === 404, JSON.stringify(r));
});

await test("Mobile menu opens, navigates and closes", async () => {
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto(base + "/", { waitUntil: "networkidle0" });
  await page.click('button[aria-controls="mobile-menu"]');
  await sleep(500);
  assert(await page.$("#mobile-menu"), "menu not open");
  await page.evaluate(() => [...document.querySelectorAll("#mobile-menu a")].find((a) => a.textContent.trim() === "Kasdan Tavern").click());
  await page.waitForFunction(() => location.pathname === "/tavern", { timeout: 8000 });
  await sleep(1500);
  assert(!(await page.$("#mobile-menu")), "menu did not close after navigation");
});

await test("Custom 404 shows lost goblin message", async () => {
  await page.goto(base + "/beyond-the-map", { waitUntil: "networkidle0" });
  assert((await text()).includes("You appear to have wandered beyond the known realm."), "404 copy missing");
});

await test("SEO: sitemap, robots, OG image and JSON-LD", async () => {
  const sm = await (await page.goto(base + "/sitemap.xml")).text();
  const rb = await (await page.goto(base + "/robots.txt")).text();
  const og = await page.goto(base + "/opengraph-image");
  assert(sm.includes("/lore/donobaris") && rb.includes("Sitemap") && og.headers()["content-type"].includes("image/png"), "seo route problem");
  await page.goto(base + "/birthdays", { waitUntil: "networkidle0" });
  const ld = await page.$$eval('script[type="application/ld+json"]', (s) => s.map((x) => x.textContent).join(" "));
  assert(ld.includes("TouristAttraction") && ld.includes("FAQPage"), "json-ld missing");
  const canon = await page.$eval('link[rel="canonical"]', (l) => l.href);
  assert(canon.endsWith("/birthdays"), canon);
});

console.log(results.join("\n"));
console.log(errors.length ? `\nPage errors:\n${[...new Set(errors)].join("\n")}` : "\nNo page errors");
await browser.close();
process.exit(results.some((r) => r.startsWith("FAIL")) ? 1 : 0);
