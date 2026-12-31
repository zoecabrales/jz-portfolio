import { random } from "../Scenery/random";

// Draws the sea, islands and plants as SVG path strings.

export const WIDTH = 2880;
export const HEIGHT = 340;
export const CENTER = WIDTH / 2;
/** The anchor line. The project trail carries on from here (see Trail.jsx). */
export const LINE_X = CENTER + 90;
export const HORIZON = 112;

const n = (v) => v.toFixed(1);

/** Swell that repeats every `length`, with spare at the left to drift into. */
export const wave = (y, height, length) => {
  let d = `M${-length} ${y}`;
  for (let x = -length; x < WIDTH + length; x += length / 2) {
    const side = Math.round(x / (length / 2)) % 2 ? 1 : -1;
    d += `Q${n(x + length / 4)} ${n(y + side * height)} ${n(x + length / 2)} ${y}`;
  }
  return `${d}V${HEIGHT + 10}H${-length}Z`;
};

/** Islands as [distance from the centre, height, half width]. */
const range = (bumps) => {
  let d = `M0 ${HORIZON + 4}`;
  for (let x = 0; x <= WIDTH; x += 16) {
    const h = bumps.reduce(
      (sum, [at, height, half]) =>
        sum + height * Math.exp(-(((x - CENTER - at) / half) ** 2) * 1.6),
      0
    );
    d += `L${x} ${n(HORIZON + 4 - h)}`;
  }
  return `${d}V${HORIZON + 4}Z`;
};

export const FAR_ISLANDS = range([
  [-1180, 50, 190], [-820, 74, 170], [-640, 42, 150], [-330, 26, 120],
  [430, 34, 130], [640, 66, 180], [830, 44, 140], [1210, 58, 210],
]);
export const NEAR_ISLANDS = range([
  [-960, 30, 130], [-215, 15, 75], [520, 22, 105], [1010, 34, 140],
]);

/** A palm: a leaning trunk with leaves fanned out from the top. */
const palm = (x, y, h, lean) => {
  const [tx, ty] = [x + lean, y - h];
  const trunk = `M${n(x)} ${n(y)}Q${n(x + lean * 0.2)} ${n(y - h * 0.6)} ${n(tx)} ${n(ty)}`;
  const leaves = [-2.95, -2.45, -1.9, -1.2, -0.65, -0.15]
    .map((angle) => {
      const [ex, ey] = [
        tx + Math.cos(angle) * h * 0.55,
        ty + Math.sin(angle) * h * 0.22 + h * 0.2,
      ];
      const [mx, my] = [(tx + ex) / 2, Math.min(ty, ey) - h * 0.13];
      return `M${n(tx)} ${n(ty)}Q${n(mx)} ${n(my - h * 0.05)} ${n(ex)} ${n(ey)}Q${n(mx)} ${n(my + h * 0.12)} ${n(tx)} ${n(ty)}`;
    })
    .join("");
  return { trunk, leaves };
};

const palms = [
  [-240, 9, 34, -8], [-212, 13, 42, 9], [-190, 9, 29, 11],
  [488, 17, 36, -9], [520, 21, 44, 8], [552, 16, 32, 12],
  [-985, 26, 40, -8], [-950, 28, 46, 10], [985, 30, 40, -9], [1025, 32, 46, 9],
].map(([x, up, h, lean]) => palm(CENTER + x, HORIZON + 6 - up, h, lean));
export const PALM_TRUNKS = palms.map(({ trunk }) => trunk).join("");
export const PALM_LEAVES = palms.map(({ leaves }) => leaves).join("");

/** The sea floor: long, low dunes. */
export const floor = (x) =>
  262 + 9 * Math.sin(x / 210 + 0.6) + 4 * Math.sin(x / 90);
export const FLOOR = (() => {
  let d = `M0 ${HEIGHT}`;
  for (let x = 0; x <= WIDTH; x += 24) d += `L${x} ${n(floor(x))}`;
  return `${d}L${WIDTH} ${HEIGHT}Z`;
})();

/** One strand of kelp: a winding stem with a leaf at every bend. */
const strand = (x, y, h, side) => {
  const bends = Math.round(h / 26);
  let stem = `M${n(x)} ${n(y)}`;
  let leaves = "";
  for (let i = 1; i <= bends; i++) {
    const top = y - (h * i) / bends;
    const out = side * (i % 2 ? 1 : -1);
    stem += `Q${n(x + out * 9)} ${n(top + h / bends / 2)} ${n(x)} ${n(top)}`;
    const size = 22 - (12 * i) / bends;
    leaves += `M${n(x)} ${n(top + 8)}Q${n(x + out * size * 0.5)} ${n(top - 8)} ${n(x + out * size)} ${n(top - 10)}Q${n(x + out * size * 0.8)} ${n(top + 6)} ${n(x)} ${n(top + 8)}Z`;
  }
  return { stem, leaves };
};

/** Clumps of kelp across the floor, leaving the middle clear. */
const forest = (seed, step, [min, max], clear) => {
  const next = random(seed);
  const all = [];
  for (let x = 20; x < WIDTH; x += step * (0.5 + next())) {
    const h = min + next() * (max - min);
    if (Math.abs(x - CENTER) > clear && next() < 0.8) {
      all.push(strand(x, floor(x) + 8, h, next() < 0.5 ? 1 : -1));
    }
  }
  return {
    stems: all.map(({ stem }) => stem).join(""),
    leaves: all.map(({ leaves }) => leaves).join(""),
  };
};
export const KELP_BACK = forest(31, 46, [90, 215], 120);
export const KELP_FRONT = forest(53, 118, [50, 130], 190);

/** A branching fan of coral, drawn as thick lines. */
export const coral = (x, y, size, angle = -Math.PI / 2, depth = 4) => {
  if (!depth) return "";
  const [ex, ey] = [x + Math.cos(angle) * size, y + Math.sin(angle) * size];
  return (
    `M${n(x)} ${n(y)}L${n(ex)} ${n(ey)}` +
    coral(ex, ey, size * 0.72, angle - 0.45, depth - 1) +
    coral(ex, ey, size * 0.72, angle + 0.4, depth - 1)
  );
};

/** The reef, in three layers. Each has rock and coral growing on it. */
const reefLayer = (name, base, seed, step, [min, max]) => {
  const top = (x) =>
    base +
    16 * Math.sin(x / 170 + seed) +
    9 * Math.sin(x / 61 + seed * 2) +
    4 * Math.sin(x / 23);
  let rock = `M0 ${HEIGHT}`;
  for (let x = 0; x <= WIDTH; x += 14) rock += `L${x} ${n(top(x))}`;
  rock += `L${WIDTH} ${HEIGHT}Z`;

  const next = random(seed);
  const growths = [];
  for (let x = 10; x < WIDTH; x += step * (0.65 + next() * 0.7)) {
    growths.push({
      x: Math.round(x),
      y: Math.round(top(x) + 7),
      size: Math.round(min + next() * (max - min)),
      kind: Math.floor(next() * 4),
      tone: Math.floor(next() * 4),
    });
  }
  return { name, rock, growths };
};
export const REEF = [
  reefLayer("back", 150, 5, 74, [46, 92]),
  reefLayer("middle", 214, 17, 82, [40, 78]),
  reefLayer("front", 284, 41, 92, [38, 84]),
];

/** A shoal of small fish facing left, as one path. */
export const SHOAL = (() => {
  const next = random(77);
  let d = "";
  for (let i = 0; i < 34; i++) {
    const angle = next() * Math.PI * 2;
    const reach = Math.sqrt(next());
    const x = CENTER + Math.cos(angle) * reach * 170;
    const y = 72 + Math.sin(angle) * reach * 44;
    const s = 7 + next() * 4;
    d += `M${n(x - s)} ${n(y)}Q${n(x)} ${n(y - s * 0.62)} ${n(x + s)} ${n(y)}L${n(x + s * 1.6)} ${n(y - s * 0.45)}V${n(y + s * 0.45)}L${n(x + s)} ${n(y)}Q${n(x)} ${n(y + s * 0.62)} ${n(x - s)} ${n(y)}Z`;
  }
  return d;
})();
