# 1010soccer

Football-only news site: news, ongoing competitions, league tables, match centres and player stats.
Built with Next.js (App Router) and TypeScript. All data is demo data.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (pre-renders every page)
npm run start    # serve the production build
```

## Theme

The red of the logo (`#ed2629`) on near-black with Poppins type, round shapes, and a faint stadium glow (night sky at the top, turf at the bottom). The light theme uses a deeper red so text stays readable. The brand name and logo live in `lib/brand.ts` and `public/brand/`. Colours and fonts are tokens at the top of `app/globals.css` and `app/layout.tsx`.

## Routes

| Route | Page |
|---|---|
| `/` | Home: live strip, top story, competitions, matches, news |
| `/league/[id]` | League: matches, table, top scorers, news (`pl`, `ll`, `sa`, `bl`, `l1`, `ucl`, `spl`) |
| `/match/[id]` | Match centre, for example `/match/mci-ars` |
| `/player/[id]` | Player profile, for example `/player/erling-haaland` |
| `/news/[slug]` | Article with author byline and an About the author box |
| `/authors` | Author listing |
| `/author/[slug]` | Author profile with their stories, for example `/author/aarav-mehta` |
| `/flow` | The page flow diagram (no longer linked from the menu or footer) |

## Where things live

- `lib/data.ts`: all demo data and the lookup functions the pages call (`getFixture`, `getMatchDetail`, `getPlayer`, `getNews`, ...). Replace these with API calls to make the site live.
- `lib/types.ts`: the data shapes.
- `components/`: shared UI. Files that start with `'use client'` hold the interactions (tabs, sortable tables, filters, theme toggle); everything else renders on the server.
- `app/globals.css`: the whole design system (colours, cards, tables, layout). Dark theme by default, light theme via `data-theme="light"`.
- `static-prototype/`: the earlier plain HTML version, kept for reference.
