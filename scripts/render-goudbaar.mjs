/** Maakt de stilstaande versie van de 3D-goudbaar (public/images/goudbaar-dg.png). Vereist een draaiende site: npm run dev. */
import { chromium } from "@playwright/test";

const base = process.env.BASE_URL ?? "http://localhost:3000";
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ["--enable-unsafe-swiftshader"] });
const page = await browser.newPage({ viewport: { width: 1600, height: 1100 }, deviceScaleFactor: 1.5 });
await page.addInitScript(() => sessionStorage.setItem("dg-intro", "1"));
await page.goto(`${base}/?bar3d=1`);
await page.addStyleTag({ content: "*{background:transparent!important;background-image:none!important}.aura,header,.no-print,[data-testid=consent]{display:none!important}" });
const bar = page.locator("[data-live]");
await bar.scrollIntoViewIfNeeded();
await page.waitForSelector("[data-live=true] canvas", { timeout: 20000 });
await page.waitForTimeout(3500);
await bar.screenshot({ path: "public/images/goudbaar-dg.png", omitBackground: true });
await browser.close();
