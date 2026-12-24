// Captures polished full-page and per-section screenshots of a running build.
// Usage: node scripts/screenshots.mjs [baseURL] [outDir]
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const BASE = process.argv[2] || "http://localhost:3100";
const OUT = process.argv[3] || "screenshots";
await mkdir(OUT, { recursive: true });

const browser = await chromium.launch();

// Freeze motion so every frame is deterministic and fully revealed.
const FREEZE = `
  *, *::before, *::after { animation: none !important; transition: none !important; caret-color: transparent !important; }
  [data-reveal] { opacity: 1 !important; transform: none !important; }
`;

async function prepare(page) {
  await page.goto(BASE, { waitUntil: "networkidle" });
  // Walk the page once so every lazy image and scroll-reveal is triggered.
  await page.evaluate(async () => {
    // Smooth scrolling would leave programmatic scrolls mid-flight — switch it off for capture.
    document.documentElement.style.scrollBehavior = "auto";
    const step = Math.round(window.innerHeight * 0.6);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 110));
    }
    window.scrollTo(0, 0);
  });
  // Wait until every image is decoded.
  await page.evaluate(async () => {
    await Promise.all(
      Array.from(document.images)
        .filter((img) => !img.complete)
        .map((img) => new Promise((res) => { img.onload = img.onerror = res; })),
    );
    if (document.fonts?.ready) await document.fonts.ready;
  });
  await page.addStyleTag({ content: FREEZE });
  await page.waitForTimeout(400);
}

async function captureSection(page, selector, file) {
  const el = page.locator(selector).first();
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  // The fixed header would otherwise sit on top of the section's first pixels.
  await page.evaluate(() => {
    const header = document.querySelector("header");
    if (header) header.style.visibility = "hidden";
  });
  await page.waitForTimeout(80);
  await el.screenshot({ path: `${OUT}/${file}` });
  await page.evaluate(() => {
    const header = document.querySelector("header");
    if (header) header.style.visibility = "";
  });
  console.log(`✓ ${file}`);
}

/* ---------- Desktop 1440×900 ---------- */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await prepare(page);

  await page.screenshot({ path: `${OUT}/desktop-hero.png` });
  console.log("✓ desktop-hero.png");

  await captureSection(page, "#about", "desktop-about.png");
  await captureSection(page, "#menu", "desktop-menu.png");

  // A second menu frame: the Desserts tab, to show the tab system working.
  await page.locator('[role="tab"]', { hasText: "Desserts" }).click();
  await page.waitForTimeout(250);
  await page.locator("#menu").screenshot({ path: `${OUT}/desktop-menu-desserts.png` });
  console.log("✓ desktop-menu-desserts.png");
  await page.locator('[role="tab"]', { hasText: "Starters" }).click();

  await captureSection(page, "#gallery", "desktop-gallery.png");
  await captureSection(page, "#reservation", "desktop-reservation.png");
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.waitForTimeout(3500); // give the embedded map tiles time to paint
  await captureSection(page, "#contact", "desktop-contacts.png");
  await captureSection(page, "body > footer", "desktop-footer.png");

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(200);
  await page.screenshot({ path: `${OUT}/desktop-full.png`, fullPage: true });
  console.log("✓ desktop-full.png");

  // Reservation success state for documentation.
  await page.locator("#reservation").scrollIntoViewIfNeeded();
  await page.fill("#res-name", "Alexandra Whitmore");
  await page.fill("#res-phone", "+44 20 7946 0821");
  await page.fill("#res-email", "alexandra@example.com");
  await page.locator("#res-date").focus();
  const d = new Date(Date.now() + 4 * 86400000);
  if (d.getDay() === 1) d.setDate(d.getDate() + 1);
  await page.fill("#res-date", `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`);
  await page.locator("#res-time").selectOption("19:30");
  await page.locator("#res-party").selectOption("2 guests");
  await page.fill("#res-notes", "A quiet corner, celebrating an anniversary.");
  await page.getByRole("button", { name: /Request reservation/i }).click();
  await page.waitForSelector("#reservation h3:has-text('Thank you')", { timeout: 4000 });
  await page.waitForTimeout(300);
  await page.locator("#reservation").screenshot({ path: `${OUT}/desktop-reservation-success.png` });
  console.log("✓ desktop-reservation-success.png");

  await ctx.close();
}

/* ---------- Mobile 390×844 ---------- */
{
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const page = await ctx.newPage();
  await prepare(page);

  await page.screenshot({ path: `${OUT}/mobile-hero.png` });
  console.log("✓ mobile-hero.png");

  // Scroll the map into view and let its tiles paint before the full-page capture.
  await page.locator("#contact iframe").scrollIntoViewIfNeeded();
  await page.waitForTimeout(4000);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${OUT}/mobile-full.png`, fullPage: true });
  console.log("✓ mobile-full.png");

  await ctx.close();
}

await browser.close();
console.log("done");
