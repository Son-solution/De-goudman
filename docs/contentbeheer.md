# Managing content

All text is in `src/content/`. There is no admin screen in this phase. Change a file, check with `npm run dev`, then build again.

| I want to change | File |
|---|---|
| Address, phone, opening hours, holidays, USPs | `site.ts`, `branches.ts` |
| Homepage text | `home.ts` and `src/app/page.tsx` |
| A service page or its questions | `services/` |
| A town page | `cities.ts` |
| An article | `articles.ts` |
| A photo or its description | `images.ts`, file in `public/images/` |
| A redirect | `redirects.ts` |
| Menus | `navigation.ts` |

Opening hours feed the header, footer, branch pages, "open now" label and search engine data, so change them in one place only.

**Add a town:** add an object to `cities.ts`. The page, footer, regional overview, map and sitemap follow by themselves. Write a text of its own; copied town pages work against you in search.

**Add an article or service:** same approach. TypeScript reports missing fields when you build.

In text you can use `[link text](/goud/)` and `**bold**`.

## Later: prices and an admin screen

Calculators, live prices and an admin screen are deliberately not included. The pages read content through typed objects, so a CMS or price source can replace the files without changing the page components.
