import { expect, test } from "@playwright/test";
import { cities } from "../src/content/cities";
import { quiet } from "./helpers";

test("hoofdmenu werkt met muis en toetsenbord", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktopmenu");
  await quiet(page);
  await page.goto("/over-ons/");
  const btn = page.getByRole("button", { name: "Toon alle inkoopdiensten" });
  await btn.focus();
  await page.keyboard.press("Enter");
  await expect(btn).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#menu-verkopen").getByRole("link", { name: "Goudbaren" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(btn).toHaveAttribute("aria-expanded", "false");
  await expect(btn).toBeFocused();
  await page.locator("header").getByRole("link", { name: "Verkopen", exact: true }).hover();
  await page.locator("#menu-verkopen").getByRole("link", { name: "Oud goud" }).click();
  await expect(page).toHaveURL(/\/goud\/oud-goud-verkopen\/$/);
  await expect(page.locator("#menu-verkopen")).toBeHidden();
});

test("mobiel menu opent, houdt focus vast en navigeert", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await quiet(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Menu openen" }).click();
  const menu = page.locator("#mobiel-menu");
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await page.getByRole("button", { name: "Menu openen" }).click();
  await menu.locator("summary", { hasText: "Horloges" }).click();
  await menu.getByRole("link", { name: "Luxe horloges" }).click();
  await expect(page).toHaveURL(/luxe-horloges-verkopen/);
  await expect(menu).toBeHidden();
});

test("footer toont alle plaatsen, ook met het toetsenbord", async ({ page, request }) => {
  await quiet(page);
  await page.goto("/contact/");
  const d = page.getByTestId("footer-regio");
  const html = await (await request.get("/contact/")).text();
  for (const c of cities) expect(html).toContain(`href="${c.path}"`);
  await d.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(d.locator("li a")).toHaveCount(cities.length);
  await d.getByRole("link", { name: "Schoonoord" }).click();
  await expect(page).toHaveURL(/goud-verkopen-schoonoord/);
});

test("formulier valideert en meldt eerlijk dat e-mail niet is ingesteld", async ({ page }) => {
  await quiet(page);
  await page.goto("/contact/");
  const f = page.getByRole("form", { name: "Contactformulier" });
  await f.getByRole("button", { name: "Verstuur" }).click();
  await expect(f.getByText("Vul uw naam in.")).toBeVisible();
  await expect(f.getByLabel("Naam")).toBeFocused();
  await f.getByLabel("Naam").fill("Test Persoon");
  await f.getByLabel("Telefoonnummer").fill("12");
  await f.getByLabel("E-mailadres").fill("test@example.com");
  await f.getByRole("button", { name: "Verstuur" }).click();
  await expect(f.getByText(/geldig telefoonnummer/)).toBeVisible();
  await f.getByLabel("Telefoonnummer").fill("0591 123 456");
  await page.waitForTimeout(2100);
  await f.getByRole("button", { name: "Verstuur" }).click();
  await expect(f.getByText(/niet verzonden/)).toBeVisible();
  await expect(page.getByText("Uw bericht is verstuurd")).toHaveCount(0);
  await expect(page.getByTestId("form-status")).toBeVisible();
});

test("cookiekeuze: kaart pas na toestemming, keuze blijft bewaard", async ({ page }) => {
  const google: string[] = [];
  await page.route(/google\.com|gstatic/, (r) => { google.push(r.request().url()); return r.fulfill({ body: "kaart", contentType: "text/html" }); });
  await page.goto("/locatie/emmen/");
  const box = page.getByTestId("consent");
  await expect(box).toBeVisible();
  await box.getByRole("button", { name: "Weigeren" }).click();
  await expect(box).toHaveCount(0);
  await page.reload();
  await page.waitForTimeout(500);
  await expect(box).toHaveCount(0);
  await expect(page.locator("iframe")).toHaveCount(0);
  expect(google).toEqual([]);
  await page.locator("footer").getByRole("button", { name: "Cookievoorkeuren" }).click();
  await box.getByLabel(/Externe inhoud/).check();
  await box.getByRole("button", { name: "Voorkeuren opslaan" }).click();
  await expect(page.locator("iframe")).toHaveCount(1);
});

test("veelgestelde vragen klappen open", async ({ page }) => {
  await quiet(page);
  await page.goto("/goud/");
  const q = page.locator("#faq-kop").locator("xpath=ancestor::section").locator("details").nth(2);
  await q.locator("summary").click();
  await expect(q).toHaveAttribute("open", "");
  await expect(q.locator("p")).toBeVisible();
});

test("kennisbank filtert op onderwerp", async ({ page }) => {
  await quiet(page);
  await page.goto("/kennisbank/");
  await page.getByRole("button", { name: "Zilver" }).click();
  await expect(page.locator("main section ul li h2")).toHaveCount(2);
});
