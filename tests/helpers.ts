import type { Page } from "@playwright/test";
import { articles } from "../src/content/articles";
import { cities } from "../src/content/cities";
import { services } from "../src/content/services";

export const fixed = ["/", "/edelmetalen-verkopen/", "/over-ons/", "/werkwijze/", "/taxatie-aan-huis/", "/inkoop-per-post/", "/contact/", "/locatie/", "/locatie/emmen/", "/locatie/coevorden/", "/goud-verkopen-in-uw-regio/", "/kennisbank/", "/privacyverklaring/", "/algemene-voorwaarden/"];
export const routes = [...fixed, ...services.map((s) => `/${s.path}/`), ...cities.map((c) => c.path), ...articles.map((a) => `/kennisbank/${a.slug}/`)];

/** Slaat introductie en cookiemelding over. */
export async function quiet(page: Page) {
  await page.addInitScript(() => {
    sessionStorage.setItem("dg-intro", "1");
    if (!localStorage.getItem("dg-consent")) localStorage.setItem("dg-consent", '{"v":1,"media":false}');
  });
}
export function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("response", (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  return errors;
}
