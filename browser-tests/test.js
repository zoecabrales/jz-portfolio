import { test as base } from "@playwright/test";

export { expect } from "@playwright/test";

/** Playwright's test, without the web fonts and the embedded Agent Camp. */
export const test = base.extend({
  page: async ({ page }, run) => {
    await page.route(
      ({ hostname }) => hostname !== "localhost",
      (route) => route.abort()
    );
    await run(page);
  },
});

const centre = async (locator) => {
  await locator.scrollIntoViewIfNeeded();
  const { x, y, width, height } = await locator.boundingBox();
  return { x: x + width / 2, y: y + height / 2 };
};

/** Presses on `from` and moves by `by`, or onto `to`, without letting go. */
export const startDrag = async (page, from, { to, by = 0 }) => {
  const start = await centre(from);
  const end = to ? await centre(to) : { x: start.x + by, y: start.y };
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(end.x, end.y, { steps: 10 });
};
