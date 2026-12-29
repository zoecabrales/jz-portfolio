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
- `src/components/Camp/`: the "day at the camp" scenery (dawn hills, project trail, midday
  clouds, job trail, sunset, tents, campfire). `scenery.js` draws the hills and trees; colours are at the top of `Camp.css`.
  `src/hooks/useScrollProgress.js` sets `--p` (0 to 1) as the page scrolls.
- `src/components/LiveDemo/`: the Agent Camp section. It embeds
  `https://agent-camp.vercel.app/?embed` on wide screens and shows
  `src/assets/agent-camp.jpg` on phones. The demo itself lives in `~/agent-office`.
- `src/components/data/`: text content (projects, experience, certificates, contact links).
- Colours, theme variables and buttons: `src/index.css` (light, "day", by default; `body.dark` is "night").
