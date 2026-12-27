# Implementation plan

Approach used for the rebuild, with its status. The current website, DNS and domain were not touched.

| Phase | Result | Status |
|---|---|---|
| 1. Audit | All pages, text, media and redirects of the old site recorded | Done |
| 2. Content | Original text kept or rewritten, then expanded in Dutch | Done |
| 3. Structure | Same 11 URLs, extra service, town and article pages, 18 redirects | Done |
| 4. Design | Obsidian, charcoal, champagne, gold and ivory; Newsreader and Hanken Grotesk; original logo as vector | Done |
| 5. Motion | Intro, continuous, scroll and interactive animation, with pause button and reduced motion | Done |
| 6. Functions | Contact form, cookie consent, maps after consent, open-now label | Done, mail account needed |
| 7. Search | Metadata, structured data, sitemap, robots, redirects | Done |
| 8. Testing | See `testing-report.md` and `performance-report.md` | Done |
| 9. Launch | Checklist in `redirect-map.md` | Waits for approval |

## Choices worth knowing

- **Static pages.** All content pages are built in advance. Only the contact endpoint runs per request.
- **Three.js for one object.** The gold bar on the homepage loads only when it comes into view on a capable device. Everyone else gets a still image.
- **No Google Maps until consent.** The map would otherwise set cookies.
- **No analytics.** The old site had none and none was requested.
- **Fonts are local.** No visitor data goes to Google Fonts.
- **Not built in this phase:** price calculators, live prices, charts, price tables, webshop, admin screen.
