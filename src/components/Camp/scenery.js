// Draws the hills, trees and stars as SVG path strings. Everything is seeded,
// so the landscape is the same on every visit.

export const WIDTH = 2880;
export const HEIGHT = 340;
export const CENTER = WIDTH / 2;

const random = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

/** A ridge line: a base height plus waves of [height, length, offset]. */
const ridge = (base, waves) => (x) =>
  waves.reduce((y, [a, length, o]) => y + a * Math.sin(x / length + o), base);

const hill = (line) => {
  let d = `M0 ${HEIGHT}`;
  for (let x = 0; x <= WIDTH; x += 24) d += `L${x} ${line(x).toFixed(1)}`;
  return `${d}L${WIDTH} ${HEIGHT}Z`;
};

/** A three-tier pine like the ones in Agent Camp, lit from the left. */
const pine = (x, y, h) => {
  const n = (v) => v.toFixed(1);
  let light = "";
  let dark = "";
  [
    [0.16, 0.56, 0.25],
    [0.4, 0.78, 0.2],
    [0.64, 1, 0.14],
  ].forEach(([from, to, half]) => {
    const [bottom, top, w] = [y - h * from, y - h * to, h * half];
    light += `M${n(x)} ${n(top)}L${n(x - w)} ${n(bottom)}H${n(x)}Z`;
    dark += `M${n(x)} ${n(top)}L${n(x + w)} ${n(bottom)}H${n(x)}Z`;
  });
  const t = h * 0.035;
  const trunk = `M${n(x - t)} ${n(y - h * 0.17)}H${n(x + t)}V${n(y + 4)}H${n(x - t)}Z`;
  return { light, dark, trunk };
};

const forest = (trees) =>
  trees.reduce(
    (all, [x, y, h]) => {
      const tree = pine(x, y, h);
      return {
        light: all.light + tree.light,
        dark: all.dark + tree.dark,
        trunk: all.trunk + tree.trunk,
      };
    },
    { light: "", dark: "", trunk: "" }
  );

/** Trees along a ridge, thinned out where `keep` returns a low chance. */
const plant = (line, seed, step, [min, max], keep) => {
  const next = random(seed);
  const trees = [];
  for (let x = 0; x < WIDTH; x += step * (0.6 + next() * 0.8)) {
    const h = min + next() * (max - min);
    if (next() < keep(x - CENTER)) trees.push([x, line(x) + 6, h]);
  }
  return forest(trees);
};

const far = ridge(105, [[30, 210, 0.4], [12, 74, 1]]);
const mid = ridge(165, [[22, 170, 2.2], [8, 60, 0]]);
const near = ridge(222, [[16, 240, 5], [6, 80, 2]]);
export const front = ridge(292, [[9, 300, 1.2]]);

export const HILLS = [
  { name: "far", path: hill(far) },
  {
    name: "mid",
    path: hill(mid),
    trees: plant(mid, 11, 26, [20, 36], () => 0.6),
  },
  {
    name: "near",
    path: hill(near),
    trees: plant(near, 29, 34, [46, 88], (x) => (Math.abs(x - 60) < 130 ? 0.1 : 0.75)),
  },
  {
    name: "front",
    path: hill(front),
    trees: forest(
      [-1290, -1180, -1010, -900, -745, -655, -590, 575, 660, 720, 860, 990, 1130, 1260].map(
        (x, i) => [CENTER + x, front(CENTER + x) + 8, 104 + ((i * 37) % 58)]
      )
    ),
  },
];

/** The line of trees behind the campfire. */
export const TREELINE = plant(() => 214, 47, 40, [90, 168], (x) => (Math.abs(x) < 90 ? 0.35 : 0.95));

/** Stars as [x%, y%, size, delay]. */
export const makeStars = (count, seed) => {
  const next = random(seed);
  return Array.from({ length: count }, () => [
    next() * 100,
    next() * 100,
    1 + next() * 1.6,
    next() * 5,
  ]);
};
