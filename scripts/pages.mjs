/**
 * Runs after the build. Apps that show link previews often don't run
 * JavaScript, so each page gets its own HTML file with its title, description
 * and picture. The page content is still drawn by React.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { registerHooks } from "node:module";

const SITE = "https://jz-portfolio-ebon.vercel.app";
const NAME = "Jireh Zoe Cabrales";
const BUILD = new URL("../build/", import.meta.url);

// package.json doesn't say so, but the project list is a module.
registerHooks({
  load: (url, context, nextLoad) =>
    nextLoad(url, { ...context, format: "module" }),
});
const { default: caseStudies } = await import(
  "../src/components/data/caseStudies.js"
);

const template = readFileSync(new URL("index.html", BUILD), "utf8");
const [, homeTitle] = template.match(/<title>(.*?)<\/title>/);
const [, homeDescription] = template.match(
  /<meta name="description" content="(.*?)"\s*\/?>/
);

// The pictures are 1200 x 630 and live in public/previews.
const pages = [
  {
    path: "/",
    title: homeTitle,
    description: homeDescription,
    image: "home",
    alt: `${NAME}, frontend developer`,
  },
  {
    path: "/playground",
    title: `Playground | ${NAME}`,
    description:
      "This portfolio again, as two illustrated scrolling worlds in CSS and SVG.",
    image: "playground",
    alt: "The playground’s two themes: a day at the camp and an island dive",
  },
  ...caseStudies.map(({ slug, title, summary, cover }) => ({
    path: `/projects/${slug}`,
    title: `${title} | ${NAME}`,
    description: summary,
    image: slug,
    alt: cover.alt,
  })),
];

const escape = (text) =>
  text
    .replace(/&(?!\w+;)/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");

const makeHead = ({ path, title, description, image, alt }) => {
  const tags = {
    "og:type": "website",
    "og:site_name": NAME,
    "og:title": title,
    "og:description": description,
    "og:url": SITE + path,
    "og:image": `${SITE}/previews/${image}.jpg`,
    "og:image:width": "1200",
    "og:image:height": "630",
    "og:image:alt": alt,
  };
  return [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}">`,
    `<link rel="canonical" href="${SITE + path}">`,
    ...Object.entries(tags).map(
      ([name, value]) => `<meta property="${name}" content="${escape(value)}">`
    ),
    `<meta name="twitter:card" content="summary_large_image">`,
  ].join("");
};

const bare = template
  .replace(/<title>.*?<\/title>/, "")
  .replace(/<meta name="description".*?>/, "");

for (const page of pages) {
  if (!existsSync(new URL(`previews/${page.image}.jpg`, BUILD))) {
    throw new Error(`public/previews/${page.image}.jpg is missing`);
  }
  const folder = new URL(`.${page.path.replace(/\/?$/, "/")}`, BUILD);
  mkdirSync(folder, { recursive: true });
  writeFileSync(
    new URL("index.html", folder),
    bare.replace("</head>", () => `${makeHead(page)}</head>`)
  );
}

// Vercel sends this file, with status 404, for any address without a page.
writeFileSync(
  new URL("404.html", BUILD),
  bare.replace(
    "</head>",
    () =>
      `<title>Page not found | ${NAME}</title><meta name="robots" content="noindex"></head>`
  )
);

writeFileSync(
  new URL("sitemap.xml", BUILD),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(({ path }) => `  <url><loc>${SITE + path}</loc></url>`).join("\n")}
</urlset>
`
);

console.log(`Wrote ${pages.length} pages, 404.html and the sitemap.`);
