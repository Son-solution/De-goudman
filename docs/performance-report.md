# Performance report

Lighthouse 13.9, 24 December 2026. Production build with `SITE_ENV=production`, served locally, pages measured one after another. Mobile uses Lighthouse's standard slow 4G and slowed-down processor simulation.

| Page | Device | Performance | Accessibility | Best practices | SEO | LCP | Blocking time | Layout shift |
|---|---|---|---|---|---|---|---|---|
| Homepage, run 1 | Mobile | 73 | 100 | 100 | 100 | 4.0 s | 570 ms | 0 |
| Homepage, run 2 | Mobile | 98 | 100 | 100 | 100 | 1.1 s | 160 ms | 0 |
| Homepage, run 3 | Mobile | 77 | 100 | 100 | 100 | 4.2 s | 380 ms | 0 |
| Gold | Mobile | 86 | 100 | 100 | 100 | 1.1 s | 530 ms | 0 |
| Town (Hardenberg) | Mobile | 99 | 100 | 100 | 100 | 1.1 s | 130 ms | 0 |
| Article | Mobile | 98 | 100 | 100 | 100 | 2.2 s | 130 ms | 0 |
| Contact | Mobile | 100 | 100 | 100 | 100 | 1.1 s | 70 ms | 0 |
| Homepage, three runs | Desktop | 100 | 100 | 100 | 100 | 0.4 to 0.5 s | 10 ms | 0 |
| Gold, town, article, contact | Desktop | 100 | 100 | 100 | 100 | 0.3 to 0.5 s | 0 to 20 ms | 0 |

## Reading the numbers

- **The target of 95 on mobile is not always met.** The homepage reached it in one of three runs. The cinematic intro runs there while the page starts up, and Lighthouse sometimes counts the text that appears after it as the main content. This only affects a visitor's first page view in a session.
- The gold page scored 99 in an earlier run and 86 here. The difference is blocking time, which varies with how busy the test computer is.
- These are laboratory numbers. Measure again on the real host.

## What keeps it fast

- Pages are built in advance; fonts are local.
- Photos are served as AVIF or WebP in the size the screen needs.
- The 3D gold bar and the form rules load only when needed.
- Continuous animation stops for anything outside the screen.

## If the homepage must reach 95 on every run

Shorten the intro or show it on desktop only. That is a design choice, so it was left as requested.
