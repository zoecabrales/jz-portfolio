# Jireh Zoe Cabrales: portfolio

My portfolio as a frontend developer, with case studies of three apps I built and a set of working interface demos.

**[Visit the site](https://jz-portfolio-ebon.vercel.app)**

[![The home page, with an introduction, a portrait and links to my resume and email](docs/home.jpg)](https://jz-portfolio-ebon.vercel.app)

Built with React 18, React Router, Vite and plain CSS, and hosted on Vercel.

## Worth a look

### Interface demos

[Try them on the site.](https://jz-portfolio-ebon.vercel.app/#components) They are written from scratch, without table, drag-and-drop or chart libraries.

| Demo | How it works |
|---|---|
| [A table with 50,000 rows](src/components/Showcase/BigTable.jsx) | Keeps only about 20 rows on the page and swaps them as you scroll. Each column is sorted once and remembered. |
| [Instant saves on a bad connection](src/components/Showcase/SyncList.jsx) | Shows a change at once, saves in order, retries with longer waits, and undoes what the server refuses. The server is simulated. |
| [A drag-and-drop board](src/components/Showcase/Board.jsx) | Works with a mouse, touch or keyboard. Every move goes through one function. |
| [A chart you can zoom](src/components/Showcase/RangeChart.jsx) | SVG with hand-written scales, a draggable range and keyboard control. |

[![The table and the save queue side by side](docs/demos.jpg)](https://jz-portfolio-ebon.vercel.app/#components)

### Playground

[The same portfolio as two illustrated, scrolling worlds](https://jz-portfolio-ebon.vercel.app/playground): [a day at the camp](src/components/Camp) and [an island dive](src/components/Dive). The scenery is CSS and SVG, and is only downloaded when someone opens it.

### Link previews

[A small script](scripts/pages.mjs) runs after the build and gives each page its own HTML file with a title, description and picture, because many preview tools don't run JavaScript.

## Run it on your computer

You need [Node.js](https://nodejs.org) 26.

```bash
git clone https://github.com/zoecabrales/jz-portfolio.git
cd jz-portfolio
npm ci
npm start
```

The site opens at http://localhost:3000. To make the version that goes live, run `npm run build`. To run the tests, use `npm test`, and to look for mistakes in the code, `npm run lint`.

The browser tests drag things around and check accessibility in Chromium, Firefox and WebKit (Safari's engine). Run `npx playwright install` once to get the browsers, then `npm run test:browser`.

## Where things are

| Folder or file | What it holds |
|---|---|
| `src/routes` | The home page, case studies and playground |
| `src/components/Showcase` | The interface demos |
| `src/components/Studio` | The header, footer and styles of the main site |
| `src/components/Camp`, `src/components/Dive` | The two playground worlds |
| `src/components/data` | The text: projects, jobs, certificates and links |
| `browser-tests` | Tests for dragging and accessibility in real browsers |
| `scripts/pages.mjs` | Link previews and the sitemap |

## Releases

[A check](.github/workflows/checks.yml) builds the site, lints the code and runs the tests, also in real browsers, for every pull request. Once a change is merged into `main`, Vercel puts it live.

Planned work and known problems are in the [issues](https://github.com/zoecabrales/jz-portfolio/issues).
