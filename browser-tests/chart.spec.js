import { expect, startDrag, test } from "./test";

const range = (page) =>
  Promise.all(
    ["First day shown", "Last day shown"].map(async (name) =>
      Number(await page.getByRole("slider", { name }).getAttribute("aria-valuenow"))
    )
  );

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  expect(await range(page)).toEqual([274, 364]);
});

test("dragging an edge changes one end of the range", async ({ page }) => {
  await startDrag(page, page.getByRole("slider", { name: "First day shown" }), {
    by: -300,
  });
  await page.mouse.up();
  const [first, last] = await range(page);
  expect(first).toBeLessThan(250);
  expect(last).toBe(364);
});

test("an edge stops 14 days from the other one", async ({ page }) => {
  await startDrag(page, page.getByRole("slider", { name: "First day shown" }), {
    by: 300,
  });
  await page.mouse.up();
  expect(await range(page)).toEqual([351, 364]);
});

test("dragging the window moves both ends together", async ({ page }) => {
  await startDrag(page, page.locator(".range-window"), { by: -200 });
  await page.mouse.up();
  const [first, last] = await range(page);
  expect(last).toBeLessThan(364);
  expect(last - first).toBe(90);
});
