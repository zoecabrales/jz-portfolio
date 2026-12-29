# JZ DevHub portfolio (zoe-portfolio)

The live portfolio, https://jz-portfolio-ebon.vercel.app (Create React App, react-router).
The GitHub repo is `zoecabrales/jz-portfolio`.

## Publishing

- Vercel deploys every push to `main`, so a push is a release. Ask before pushing.
- Check with `npx react-scripts build` before committing.

## Code map

- The site is one page. `src/routes/Home.js`: section order and ids. `src/App.js`: redirects from the old page URLs.
- `src/components/Navbar/Navbar.js`: menu links, matched to the section ids.
- `src/components/data/WorkCardData.js`: project cards (`MobileCardData.js` is hidden for now).
- Themes ("worlds"): `src/context/WorldContext.js` lists them, loads one at a time, and reads
  `?theme=camp` or `?theme=dive`. Each is a folder whose `index.js` gives its scenes and section
  classes: `src/components/Camp/` (a day at the camp, the default, fields explained there) and
  `src/components/Dive/` (an island dive; Experience and About have no scenery yet).
  Colours are at the top of `Camp.css` and `Dive.css`, by day (`light`) and night (`dark`).
- `src/components/Scenery/`: shared by the worlds (the trail through projects and jobs, stars).
  `src/hooks/useScrollProgress.js` sets `--p` (0 to 1) as the page scrolls.
- `src/components/LiveDemo/`: the Agent Camp section. It embeds
  `https://agent-camp.vercel.app/?embed` on wide screens and shows
  `src/assets/agent-camp.jpg` on phones. The demo itself lives in `~/agent-office`.
- `src/components/data/`: text content (projects, experience, certificates, contact links).
- Colours, theme variables and buttons: `src/index.css` (light, "day", by default; `body.dark` is "night").
