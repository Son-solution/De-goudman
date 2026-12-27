import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { quiet } from "./helpers";

test.skip(({ browserName }) => browserName !== "chromium", "axe draait op Chromium, desktop en mobiel");

for (const path of ["/", "/goud/", "/zilver/", "/platina/", "/diamanten/", "/horloges/luxe-horloges-verkopen/", "/verzamelingen/", "/edelmetalen-verkopen/", "/over-ons/", "/werkwijze/", "/taxatie-aan-huis/", "/inkoop-per-post/", "/contact/", "/locatie/", "/locatie/emmen/", "/goud-verkopen-in-uw-regio/", "/goud-verkopen-borger/", "/kennisbank/", "/kennisbank/echt-goud-herkennen/", "/privacyverklaring/", "/algemene-voorwaarden/"]) {
  test(`axe: ${path}`, async ({ page }) => {
    await quiet(page);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await page.waitForTimeout(500);
    const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(r.violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ") + " " + (n.any[0]?.message ?? "")).join(" || ")}`)).toEqual([]);
  });
}
