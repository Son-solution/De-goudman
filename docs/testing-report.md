# Testing report

24 December 2026, on the production build of the delivered source. Playwright 1.66.

## Result

| Project | Passed | Failed | Skipped |
|---|---|---|---|
| Chromium, desktop | 118 | 0 | 0 |
| Firefox, desktop | 93 | 0 | 25 |
| WebKit (Safari engine), desktop | 93 | 0 | 25 |
| Chromium, Pixel 7 size | 112 | 0 | 6 |
| **Total** | **416** | **0** | **56** |

Skipped on purpose: 42 accessibility scans that run in Chromium only, 12 HTTP checks that need one browser only, and 2 desktop menu tests on the phone size. ESLint, TypeScript and the production build finish without errors.

## What is covered

| Area | Check |
|---|---|
| All 74 routes, in all four projects | Status 200, one visible H1, no script errors, nothing sticking out of the screen |
| Menus | Mouse, keyboard, Escape, mobile menu with focus kept inside |
| Footer | All 19 towns present, opened with the keyboard, links work |
| Form | Validation, honest notice when mail is not set up |
| Cookies | Map only after consent, choice remembered |
| Questions, article filter | Open, close, filter |
| Intro | Plays once, ends in time, can be skipped |
| Continuous animation | 35 seconds without touching anything on the homepage and all six main service pages. Movement was measured at each of seven points |
| Pause and reduced motion | Everything stops, choice remembered |
| Page transition | Header stays, page opens at the top |
| Redirects | All 18 give a 301 to an existing page |
| Metadata | Every page has its own title, description and canonical link |
| Links | Every internal link, anchor, `tel:` and `mailto:` link, and the sitemap |
| Accessibility | axe with WCAG 2.2 A and AA rules on 21 pages, desktop and phone: no violations |

Screens from 320 px to 3840 px were also checked by eye for the main page types.

## Contact form with a real mail server

Tested separately against a local dummy mail server with TLS and login:

| Case | Result |
|---|---|
| Valid message | Accepted and delivered, all fields correct, reply address is the visitor |
| Request from another website | 403 |
| Sixth attempt within ten minutes | 429 |
| Mail server down | 502 and a notice that nothing was sent |

Delivery through De Goudman's own mailbox could not be tested, because no account details are available.

## Logo

The vector logo was laid over the largest original. 0.2% of the pixels differ, all of them on the edges of letters, and no difference is thicker than two pixels.

## Found and fixed along the way

- The logo was drawn as a gold plate with cut-out letters. Automated tests had not noticed; the pixel comparison did.
- Text that had not scrolled into view was hidden from screen readers.
- Page changes could hang in WebKit about one time in six. The transition was rebuilt.
- The intro could take more than eight seconds on a slow device. It now stops after 4.5 seconds.
- 21 accessibility scans failed at first on list structure and button labels.
- The cookie notice appeared late, which made pages feel slow.

## Not tested

- Real iPhones, iPads and Android devices. WebKit on Linux is close to Safari but not the same.
- Screen readers by hand.
- Google Maps with a live connection, because the test environment has no access to it. The embed address was checked.
- Behaviour on the final host.
