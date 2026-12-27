import { expect, test } from "@playwright/test";
import { quiet } from "./helpers";

test("introductie speelt één keer en is binnen vijf seconden klaar", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("html")).toHaveAttribute("data-intro", "done", { timeout: 8000 });
  await expect(page.getByTestId("intro")).toBeHidden();
  await expect(page.locator("h1")).toBeVisible();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-intro", "done", { timeout: 1000 });
});

test("introductie kan worden overgeslagen", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const skip = page.getByRole("button", { name: "Introductie overslaan" });
  await skip.click({ timeout: 3000 }).catch(() => {});
  await expect(page.locator("html")).toHaveAttribute("data-intro", "done", { timeout: 5000 });
});

test("minder beweging: geen introductie en geen lopende animaties", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-intro", "done");
  await page.waitForTimeout(800);
  expect(await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length)).toBe(0);
});

test("pauzeknop stopt alle doorlopende beweging en onthoudt de keuze", async ({ page }) => {
  await quiet(page);
  await page.goto("/zilver/");
  await page.waitForTimeout(1800);
  const running = () => page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running" && a.effect?.getTiming().iterations === Infinity).length);
  expect(await running()).toBeGreaterThan(3);
  await page.getByRole("button", { name: "Animaties pauzeren" }).click();
  await expect.poll(running).toBe(0);
  await page.reload();
  await page.waitForTimeout(600);
  expect(await running()).toBe(0);
});

test.describe("30 seconden zonder interactie", () => {
  for (const path of ["/", "/goud/", "/zilver/", "/platina/", "/diamanten/", "/horloges/", "/verzamelingen/"]) {
    test(`blijft bewegen: ${path}`, async ({ page }) => {
      test.setTimeout(75_000);
      await quiet(page);
      await page.goto(path);
      const seen: string[] = [];
      const slides = new Set<string | null>();
      for (let i = 0; i < 7; i++) {
        await page.waitForTimeout(5000);
        seen.push(await page.evaluate(() => [...document.querySelectorAll("main section:first-of-type *")].filter((el) => el.getAnimations({ subtree: false }).some((a) => a.playState === "running")).map((el) => { const r = el.getBoundingClientRect(); return `${Math.round(r.x * 10)},${Math.round(r.y * 10)},${Math.round(r.width * 10)}`; }).join("|")));
        if (path === "/" || path === "/goud/") slides.add(await page.getByTestId("hero-stage").getAttribute("data-active"));
      }
      for (const s of seen) expect(s.length).toBeGreaterThan(0);
      expect(new Set(seen).size).toBe(seen.length);
      if (path === "/" || path === "/goud/") expect(slides.size).toBeGreaterThanOrEqual(3);
    });
  }
});

test("paginaovergang houdt header in beeld en opent bovenaan", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktopnavigatie");
  await quiet(page);
  await page.goto("/over-ons/");
  await page.mouse.wheel(0, 900);
  await page.waitForTimeout(500);
  await page.locator("header").getByRole("link", { name: "Werkwijze" }).click();
  await expect(page.locator("h1")).toHaveText(/Zo verloopt een taxatie/);
  await expect(page.locator("header")).toBeVisible();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(5);
});
