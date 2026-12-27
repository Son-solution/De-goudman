# De Goudman

The new website for De Goudman, buyer of gold, silver, platinum, diamonds, watches and collections in Emmen and Coevorden. Built with Next.js (App Router), React, TypeScript, Tailwind CSS, GSAP, Motion and Three.js. All visitor-facing text is Dutch.

## Start

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. No configuration is needed. Without mail settings the contact form works, but says that nothing was sent.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serves the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm test` | Playwright tests against a production build |

For the tests, run `npx playwright install` once and `npm run build` first.

## Settings

Copy `.env.example` to `.env.local` and fill in what you need. Every variable is explained there. The two that matter most at launch are `SITE_ENV=production`, which lets search engines in, and the SMTP settings for the form. See `docs/contactformulier.md`.

## Where things are

| Path | Contents |
|---|---|
| `src/content/` | All text: services, towns, articles, opening hours, redirects, images |
| `src/app/` | Routes, sitemap, robots, contact endpoint |
| `src/components/` | Header, footer, intro, animations, page sections |
| `src/lib/` | SEO, consent, mail, 3D gold bar |
| `public/` | Images, logo |
| `assets-original/` | Untouched files from the old website |
| `tests/` | Playwright tests |
| `docs/` | Audit, inventories, redirect map, test and performance reports |

Unverified claims and legal questions for the client: `docs/open-questions.md`.

To change text, opening hours or towns, read `docs/contentbeheer.md`.

## Animation

- **Intro**: about four seconds on the homepage, once per browser session, can be skipped (button or Escape). The logo reveal is pure CSS and the exit (logo flies into the header, curtains part) is a small inline script in `src/components/Intro.tsx`, so it never waits for React or GSAP. During development, open `/?intro` to replay it.
- **Continuous**: gold dust, light flares, metallic sweeps, drifting photos, floating ornaments per category (gold bars, silver bars, gems, gears, coins, platinum light beams) and moving section glows. See `src/components/Ambient.tsx`.
- **Hero**: diagonal image wipes with a golden blade, camera push, and pointer depth on desktop (`src/components/HeroStage.tsx`).
- **Scroll and interaction**: reveals, parallax, hover and page transitions.

Rounded corners come from one set of tokens in `src/app/globals.css` (`--radius-btn`, `--radius-field`, `--radius-faq`, `--radius-menu`, `--radius-img`, `--radius-card`, `--radius-stage`), available as Tailwind classes such as `rounded-card`.

Continuous animations only run while their section is on screen and stop when the tab is hidden. The button at the bottom left pauses all continuous movement and remembers that choice. Visitors who ask their device for reduced motion get a still site without the intro. Add `?bar3d=1` to the homepage address to force the 3D bar on devices that would normally get the still image.

## Deploy

The site needs a Node.js server because of the contact form and the redirects. Any host that runs Next.js will do.

1. Set the variables from `.env.example`.
2. `npm ci && npm run build`
3. `npm run start` (behind HTTPS; set `PORT` if needed)
4. Follow the launch checklist in `docs/redirect-map.md`.

Nothing in this project touches the current website or its DNS.
