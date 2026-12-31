/**
 * Makes smaller WebP copies of the pictures in src/assets, so phones don't
 * download computer-sized files. Run it by hand after adding or changing one:
 *
 *   brew install webp
 *   node scripts/photos.mjs
 *
 * It writes public/photos/<name>-<width>.webp and the list used by Photo.jsx.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { basename } from "node:path";

const WIDTHS = [160, 320, 480, 720, 1080, 1440, 2000];
// Shown on the site. The hidden mobile projects still use their originals.
const SHOWN = /^(DR\d+|CS\d+|AC\d+|avatar|agent-camp|playground-.+)\.jpg$/;

const from = new URL("../src/assets/", import.meta.url).pathname;
const to = new URL("../public/photos/", import.meta.url).pathname;
const list = new URL("../src/components/data/photos.json", import.meta.url);

rmSync(to, { recursive: true, force: true });
mkdirSync(to, { recursive: true });

const photos = {};
for (const file of readdirSync(from).filter((name) => SHOWN.test(name)).sort()) {
  const name = basename(file, ".jpg");
  const info = execFileSync("sips", ["-g", "pixelWidth", "-g", "pixelHeight", from + file], { encoding: "utf8" });
  const [width, height] = info.match(/\d+$/gm).map(Number);
  const widths = [...WIDTHS.filter((size) => size < width), width];
  for (const size of widths) {
    execFileSync("cwebp", ["-quiet", "-q", "80", "-m", "6", "-sharp_yuv", "-resize", size, 0, from + file, "-o", `${to}${name}-${size}.webp`].map(String));
  }
  photos[name] = { height, widths };
}

const lines = Object.entries(photos).map(
  ([name, photo]) => `  ${JSON.stringify(name)}: ${JSON.stringify(photo)}`
);
writeFileSync(list, `{\n${lines.join(",\n")}\n}\n`);
console.log(`Made copies of ${lines.length} pictures.`);
