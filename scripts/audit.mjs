// End-to-end functional audit: sections, links, images, form validation, lightbox, mobile menu.
// Usage: node scripts/audit.mjs [baseURL]
import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";

const BASE = process.argv[2] || "http://localhost:3100";
const report = { base: BASE, desktop: {}, mobile: {}, consoleErrors: [], failedRequests: [] };

const browser = await chromium.launch();

async function collectIssues(page, bucket) {
  page.on("console", (msg) => {
    if (msg.type() === "error") report.consoleErrors.push(`[${bucket}] ${msg.text()}`);
  });
  page.on("pageerror", (err) => report.consoleErrors.push(`[${bucket}] pageerror: ${err.message}`));
  page.on("requestfailed", (req) => {
    report.failedRequests.push(`[${bucket}] ${req.url()} — ${req.failure()?.errorText}`);
  });
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.7);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await new Promise((r) => setTimeout(r, 300));
  });
}

async function checkImages(page) {
  return page.evaluate(() =>
    Array.from(document.images).map((img) => ({
      src: img.currentSrc || img.src,
      loaded: img.complete && img.naturalWidth > 0,
      alt: img.alt,
      width: img.naturalWidth,
    })),
  );
}

/* ---------------- Desktop ---------------- */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await collectIssues(page, "desktop");

  const res = await page.goto(BASE, { waitUntil: "networkidle" });
  report.desktop.status = res?.status();
  report.desktop.title = await page.title();
  report.desktop.h1 = await page.locator("h1").innerText();
  report.desktop.sections = await page.evaluate(() =>
    ["top", "about", "menu", "gallery", "reservation", "contact"].map((id) => ({
      id,
      present: !!document.getElementById(id),
    })),
  );

  await scrollThrough(page);
  for (const img of await checkImages(page)) {
    if (!img.loaded) report.desktop.brokenImages = [...(report.desktop.brokenImages || []), img.src];
    if (!img.alt) report.desktop.missingAlt = [...(report.desktop.missingAlt || []), img.src];
  }
  report.desktop.imageCount = (await checkImages(page)).length;

  // Anchor navigation
  await page.locator('header nav[aria-label="Primary"] a[href="#menu"]').click();
  await page.waitForTimeout(900);
  report.desktop.navToMenu = await page.evaluate(() => {
    const el = document.getElementById("menu");
    return el ? Math.round(el.getBoundingClientRect().top) : null;
  });

  // Menu tabs
  const tabs = page.locator('[role="tab"]');
  report.desktop.tabCount = await tabs.count();
  await tabs.filter({ hasText: "Desserts" }).click();
  await page.waitForTimeout(250);
  report.desktop.dessertTab = {
    selected: await tabs.filter({ hasText: "Desserts" }).getAttribute("aria-selected"),
    hasDessert: await page.locator('[role="tabpanel"]').getByText("Burnt Basque cheesecake").first().isVisible(),
    dishCount: await page.locator('[role="tabpanel"] ul > li').count(),
  };
  await tabs.filter({ hasText: "Drinks" }).click();
  await page.waitForTimeout(250);
  report.desktop.drinksDishCount = await page.locator('[role="tabpanel"] ul > li').count();
  await tabs.filter({ hasText: "Starters" }).click();

  // Gallery lightbox
  const firstTile = page.locator("#gallery ul button").first();
  await firstTile.click();
  await page.waitForTimeout(350);
  report.desktop.lightboxOpen = await page.locator('[role="dialog"]').isVisible();
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(200);
  report.desktop.lightboxCounter = await page.locator('[role="dialog"]').getByText(/\/ 10/).innerText();
  await page.keyboard.press("Escape");
  await page.waitForTimeout(250);
  report.desktop.lightboxClosed = (await page.locator('[role="dialog"]').count()) === 0;

  // Empty submit → validation errors
  await page.locator("#reservation").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: /Request reservation/i }).click();
  await page.waitForTimeout(200);
  report.desktop.validationErrors = await page.locator("#reservation [id^='err-']").allInnerTexts();
  report.desktop.focusedAfterInvalid = await page.evaluate(() => document.activeElement?.getAttribute("name"));

  // Bad email + past date
  await page.fill("#res-name", "Ada Lovelace");
  await page.fill("#res-phone", "+44 20 7946 0821");
  await page.fill("#res-email", "not-an-email");
  await page.locator("#res-date").focus();
  await page.fill("#res-date", "2020-01-01");
  await page.locator("#res-time").selectOption("19:30");
  await page.locator("#res-party").selectOption("2 guests");
  await page.getByRole("button", { name: /Request reservation/i }).click();
  await page.waitForTimeout(200);
  report.desktop.invalidEmailError = await page.locator("#err-email").innerText().catch(() => null);
  report.desktop.pastDateError = await page.locator("#err-date").innerText().catch(() => null);

  // Valid submission → success state
  await page.fill("#res-email", "ada@example.com");
  const future = new Date(Date.now() + 5 * 86400000);
  if (future.getDay() === 1) future.setDate(future.getDate() + 1);
  const iso = `${future.getFullYear()}-${String(future.getMonth() + 1).padStart(2, "0")}-${String(future.getDate()).padStart(2, "0")}`;
  await page.fill("#res-date", iso);
  await page.fill("#res-notes", "Window table if possible, celebrating an anniversary.");
  await page.getByRole("button", { name: /Request reservation/i }).click();
  await page.waitForSelector("#reservation h3:has-text('Thank you')", { timeout: 4000 });
  report.desktop.successHeading = await page.locator("#reservation h3").first().innerText();
  report.desktop.successSummary = (await page.locator("#reservation dl").first().innerText()).replace(/\n+/g, " | ");

  // Map iframe + external links
  report.desktop.mapIframe = await page.locator("#contact iframe").getAttribute("src");
  report.desktop.anchors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('a[href^="#"]'))
      .map((a) => a.getAttribute("href"))
      .filter((h) => h && h.length > 1)
      .filter((h, i, arr) => arr.indexOf(h) === i)
      .map((h) => ({ href: h, exists: !!document.querySelector(h) })),
  );
  report.desktop.brokenAnchors = report.desktop.anchors.filter((a) => !a.exists);

  await ctx.close();
}

/* ---------------- Mobile ---------------- */
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await collectIssues(page, "mobile");

  const res = await page.goto(BASE, { waitUntil: "networkidle" });
  report.mobile.status = res?.status();

  report.mobile.horizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );

  // Mobile menu
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.waitForTimeout(600);
  report.mobile.menuOpen = await page.locator("#mobile-nav").evaluate((el) => getComputedStyle(el).opacity);
  await page.locator('#mobile-nav a[href="#gallery"]').click();
  await page.waitForTimeout(900);
  report.mobile.menuClosedAfterNav = await page.evaluate(() => document.body.style.overflow !== "hidden");
  report.mobile.scrolledToGallery = await page.evaluate(() => {
    const el = document.getElementById("gallery");
    return el ? Math.round(el.getBoundingClientRect().top) : null;
  });

  await scrollThrough(page);
  report.mobile.horizontalOverflowAfterScroll = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  const broken = (await checkImages(page)).filter((i) => !i.loaded);
  report.mobile.brokenImages = broken.map((i) => i.src);

  // Tap a gallery tile & close
  await page.locator("#gallery ul button").nth(2).click();
  await page.waitForTimeout(300);
  report.mobile.lightboxOpen = await page.locator('[role="dialog"]').isVisible();
  await page.getByRole("button", { name: "Close photograph" }).click();
  await page.waitForTimeout(200);
  report.mobile.lightboxClosed = (await page.locator('[role="dialog"]').count()) === 0;

  await ctx.close();
}

await browser.close();

// Annotate a couple of pass/fail signals
report.ok =
  report.desktop.status === 200 &&
  report.mobile.status === 200 &&
  report.consoleErrors.length === 0 &&
  report.failedRequests.length === 0 &&
  report.desktop.brokenAnchors.length === 0 &&
  (report.desktop.brokenImages || []).length === 0 &&
  (report.mobile.brokenImages || []).length === 0 &&
  report.desktop.lightboxOpen &&
  report.desktop.lightboxClosed &&
  report.desktop.successHeading?.includes("Thank you") &&
  report.mobile.horizontalOverflow <= 0 &&
  report.mobile.horizontalOverflowAfterScroll <= 0;

await mkdir("_tmp", { recursive: true });
await writeFile("_tmp/audit.json", JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
console.log(report.ok ? "\nAUDIT PASSED" : "\nAUDIT FOUND ISSUES");
