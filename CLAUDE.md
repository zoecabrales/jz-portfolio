# JZ DevHub portfolio (zoe-portfolio)

The live portfolio, https://jz-portfolio-ebon.vercel.app (Vite, react-router).
The GitHub repo is `zoecabrales/jz-portfolio`.

## Publishing

- Vercel deploys every push to `main`, so a push is a release. Ask before pushing.
- Check with `npm run build`, `npm run lint` and `CI=true npm test` before committing. The tests (Vitest) sit next to
  the code they cover. The build goes to `dist`.
- `npm run test:browser` runs `browser-tests/` (Playwright: dragging, and axe on every page) on a fresh build. Needs
  `npx playwright install` once; GitHub runs it too. A new page goes in the list in `accessibility.spec.js`.
- Files with JSX end in `.jsx`; Vite can't read it in `.js` files.

## Code map

- `vercel.json`: redirects old addresses, gives unknown ones a real 404, and lets browsers keep the files in
  `/assets`, whose names change with their content. The 404 page is made by `scripts/pages.mjs` and drawn by
  `src/routes/NotFound.jsx`, so a new route needs its own page in `scripts/pages.mjs`, or opening it directly gives a 404.
- `src/App.jsx`: the routes, and redirects from old addresses (`/?theme=dive` goes to the playground).
- Main site: `src/routes/Home.jsx` and `src/routes/CaseStudy.jsx` (`/projects/<slug>`), with
  `src/components/Studio/` for the header, footer and styles (all under `body.studio`).
- `src/components/Showcase/`: "Try the details" on the home page: a virtualised table, an offline save queue, a drag-and-drop
  board and a zoomable chart, without extra libraries. Each has a "View code" link to its file on `main`.
- `src/components/data/caseStudies.js`: the projects on the home page and their case studies.
- `src/components/common/Photo.jsx`: shows every picture. After adding or changing one in `src/assets`, run
  `node scripts/photos.mjs` to make its smaller copies in `public/photos`.
- `scripts/pages.mjs`: runs after the build and gives each page its own title, description and link preview,
  plus the sitemap. A new project needs a 1200 x 630 picture in `public/previews/<slug>.jpg`, or the build stops.
- Playground (`/playground`): `src/routes/Playground.jsx`, the same portfolio as illustrated
  scrolling themes, downloaded only when opened. Everything below down to `LiveDemo` belongs to it.
- `src/components/Navbar/Navbar.jsx`: the playground's menu, matched to its section ids.
- `src/components/data/WorkCardData.js`: the playground's project cards (`MobileCardData.js` is hidden for now).
- Themes ("worlds"): `src/context/WorldContext.jsx` lists them, loads one at a time, and reads
  `?theme=camp` or `?theme=dive`. Each is a folder whose `index.js` gives its scenes and section
  classes: `src/components/Camp/` (a day at the camp, the default, fields explained there) and
  `src/components/Dive/` (an island dive, going deeper with each section).
  Colours are at the top of `Camp.css` and `Dive.css`, by day (`light`) and night (`dark`).
- `src/components/Scenery/`: shared by the worlds (the trail through projects and jobs, stars).
  `src/hooks/useScrollProgress.js` sets `--p` (0 to 1) as the page scrolls.
- `src/components/LiveDemo/`: the Agent Camp section. It embeds
  `https://agent-camp.vercel.app/?embed` on wide screens and shows
  `src/assets/agent-camp.jpg` on phones. The demo itself lives in `~/agent-office`.
- `src/components/data/`: text content shared by both (experience, certificates, contact links).
- Colours, theme variables and buttons: `src/index.css` (dark, "night", by default; `body.light` is "day").

## Issues

- Titles start with a ticket number, `PORT-001` for issue #1. `.github/workflows/ticket-number.yml`
  adds it to new issues, and the labels for issues made from the Ticket form.
- Every issue has one type label: `type: new feature`, `type: bug fix`, `type: enhancement`,
  `type: security & privacy`, `type: checks & upkeep` or `type: documentation`.
  A priority label is optional: `priority: high`, `medium` or `low`.
- Write the body as **What happens**, **Notes** (optional) and **Done when**.
