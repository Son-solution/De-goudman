# Redirect map

All redirects are permanent (301) and live in `src/content/redirects.ts`; `next.config.ts` reads that file. The 11 original public URLs are unchanged and need no redirect.

| From | To | Reason |
|---|---|---|
| `/home-nieuw/` | `/` | Niet-gelinkte conceptversie van de homepage |
| `/home/` | `/` | Bestaande WordPress-redirect |
| `/goud-verkopen-in-emmen-de-goudman-betrouwbare-goudinkoop/` | `/goud/` | Oude goudpagina, nog zichtbaar in zoekmachines |
| `/de/` | `/` | Vervallen Duitse startpagina |
| `/de/startseite/` | `/` | Vervallen Duitse pagina |
| `/de/home-deutsch/` | `/` | Vervallen Duitse pagina |
| `/de/gold-verkaufen/` | `/goud/` | Vervallen Duitse pagina |
| `/de/silber-verkaufen/` | `/zilver/` | Vervallen Duitse pagina |
| `/de/diamanten-verkaufen/` | `/diamanten/` | Vervallen Duitse pagina |
| `/de/verkaufen/` | `/edelmetalen-verkopen/` | Vervallen Duitse pagina |
| `/de/ueber-uns/` | `/over-ons/` | Vervallen Duitse pagina |
| `/de/standort/` | `/locatie/` | Vervallen Duitse pagina |
| `/de/:path*/` | `/` | Overige Duitse adressen |
| `/feed/` | `/kennisbank/` | WordPress-feed |
| `/comments/feed/` | `/kennisbank/` | WordPress-feed |
| `/goud-verkopen-emmen/` | `/locatie/emmen/` | Zelfde zoekintentie als de vestigingspagina |
| `/goud-verkopen-coevorden/` | `/locatie/coevorden/` | Zelfde zoekintentie als de vestigingspagina |
| `/privacybeleid/` | `/privacyverklaring/` | Naam die in het oude menu werd gebruikt |

Notes

- A URL without the final slash first gets Next.js' own 308 to the slash version, then the 301 above.
- Old image addresses under `/wp-content/uploads/` are not redirected. Image search results will refresh by themselves after launch. If one image brings in real traffic, add a line to the same file.
- There were no price or calculator URLs on the live site, so nothing had to be removed or redirected for those.

## Migration checklist for launch day

1. Set `NEXT_PUBLIC_SITE_URL=https://degoudman.nl` and `SITE_ENV=production`, then build. This lifts `noindex` and opens `robots.txt`.
2. Fill in the SMTP variables and send one real test message.
3. Check three redirects by hand, for example `/de/gold-verkaufen/`.
4. Submit `https://degoudman.nl/sitemap.xml` in Google Search Console. The existing verification code is already in the page head.
5. Watch the Search Console coverage report for two weeks.
