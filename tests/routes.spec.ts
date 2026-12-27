import { expect, test } from "@playwright/test";
import { redirects } from "../src/content/redirects";
import { quiet, routes, watchErrors } from "./helpers";

test.describe("alle routes", () => {
  for (const path of routes) {
    test(`laadt zonder fouten: ${path}`, async ({ page }) => {
      const errors = watchErrors(page);
      await quiet(page);
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toBeVisible();
      await page.waitForTimeout(400);
      // Niets steekt buiten beeld, ook niet als een sectie het afknipt.
      const wide = await page.evaluate(() => {
        if (document.documentElement.scrollWidth > innerWidth + 1) return ["document"];
        return [...document.querySelectorAll("main h1, main h2, main h3, main p, main a, main button, main input, footer a, header a, header button")]
          .filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && !el.closest("[aria-hidden=true], [aria-hidden=''], .marquee, .sr-only, .skip, .nav-panel, table") && (r.right > innerWidth + 2 || r.left < -2); })
          .map((el) => `${el.tagName} ${el.textContent?.slice(0, 40)}`);
      });
      expect(wide).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
});

test.describe("techniek", () => {
  test.skip(({ browserName, isMobile }) => browserName !== "chromium" || !!isMobile, "alleen HTTP, één browser volstaat");

  test("redirects geven 301 naar een bestaande pagina", async ({ request }) => {
    for (const r of redirects) {
      const a = await request.get(`${r.from}/`.replace(/\/\/$/, "/"), { maxRedirects: 0 });
      expect(a.status(), r.from).toBe(301);
      expect(new URL(a.headers().location, "http://x").pathname, r.from).toBe(r.to.split("#")[0]);
      expect((await request.get(r.to)).status(), r.to).toBe(200);
    }
  });

  test("metadata is compleet en uniek", async ({ request }) => {
    const titles = new Map<string, string>(), desc = new Map<string, string>();
    for (const path of routes) {
      const html = await (await request.get(path)).text();
      const t = html.match(/<title>([^<]+)</)?.[1] ?? "", d = html.match(/name="description" content="([^"]+)"/)?.[1] ?? "";
      expect(t.length, `titel ${path}`).toBeGreaterThan(15);
      expect(t.length, `titel ${path}: ${t}`).toBeLessThanOrEqual(80);
      expect(d.length, `omschrijving ${path}`).toBeGreaterThan(70);
      expect(d.length, `omschrijving ${path}: ${d}`).toBeLessThanOrEqual(175);
      expect(titles.get(t), `dubbele titel ${path}`).toBeUndefined();
      expect(desc.get(d), `dubbele omschrijving ${path}`).toBeUndefined();
      titles.set(t, path); desc.set(d, path);
      expect(html, `canonical ${path}`).toContain(`rel="canonical" href="https://degoudman.nl${path}"`);
      expect(html).toContain('property="og:image"');
      expect(html).toContain('lang="nl"');
      for (const m of html.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/g)) expect(() => JSON.parse(m[1]), path).not.toThrow();
      if (path !== "/") expect(html, `kruimelpad ${path}`).toContain("BreadcrumbList");
      const alts = [...html.matchAll(/<img [^>]*>/g)].filter((x) => !/alt="/.test(x[0]));
      expect(alts, `alt ${path}`).toHaveLength(0);
    }
  });

  test("interne links, ankers en sitemap kloppen", async ({ request }) => {
    const known = new Set(routes);
    for (const path of routes) {
      const html = await (await request.get(path)).text();
      for (const m of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
        const h = m[1];
        if (h.startsWith("/")) expect(known.has(h.split("#")[0]), `${path} -> ${h}`).toBe(true);
        else if (h.startsWith("#")) expect(html, `${path} -> ${h}`).toContain(`id="${h.slice(1)}"`);
        else expect(h, path).toMatch(/^(tel:\+31(591547900|651897175)|mailto:info@degoudman\.nl|https:\/\/(www\.google\.com\/maps\/dir|www\.facebook\.com\/profile|www\.instagram\.com\/de_goudman|wa\.me\/31591547900))/);
      }
    }
    const map = await (await request.get("/sitemap.xml")).text();
    const locs = [...map.matchAll(/<loc>https:\/\/degoudman\.nl([^<]+)</g)].map((m) => m[1]);
    expect(new Set(locs)).toEqual(known);
  });

  test("testomgeving wordt niet geïndexeerd en headers staan goed", async ({ request }) => {
    const r = await request.get("/");
    expect(r.headers()["x-robots-tag"]).toContain("noindex");
    expect(r.headers()["content-security-policy"]).toContain("default-src 'self'");
    expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
    expect((await request.get("/bestaat-niet/")).status()).toBe(404);
  });
});
