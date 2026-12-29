/** Random numbers from 0 to 1 that are the same on every visit. */
export const random = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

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
