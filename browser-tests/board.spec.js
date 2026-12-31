import { expect, startDrag, test } from "./test";

const card = (page, name) => page.getByRole("listitem").filter({ hasText: name });
const column = (page, name) => page.getByRole("list", { name });
const START = {
  "To do": ["Keep the reading position", "Dark mode for charts", "Speed up first load"],
  Doing: ["Offline banner", "Share as an image"],
  Done: ["Sign-in errors"],
};
const expectBoard = async (page, columns) => {
  for (const [name, cards] of Object.entries(columns)) {
    await expect(column(page, name).getByRole("listitem")).toHaveText(cards);
  }
};

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await column(page, "Doing").scrollIntoViewIfNeeded();
});

test("a mouse drags a card to another column", async ({ page }) => {
  await startDrag(page, card(page, "Dark mode for charts"), {
    to: card(page, "Sign-in errors"),
  });
  await expect(page.locator(".board-ghost")).toBeVisible();
  await page.mouse.up();

  await expect(page.locator(".board-ghost")).toHaveCount(0);
  await expect(column(page, "To do").getByRole("listitem")).toHaveCount(2);
  await expect(column(page, "Done")).toContainText("Dark mode for charts");
  await expect(
    page.getByText(/^Dark mode for charts dropped in Done, \d of 2$/)
  ).toBeVisible();
});

test("Escape during a drag puts the card back", async ({ page }) => {
  await startDrag(page, card(page, "Dark mode for charts"), {
    to: card(page, "Sign-in errors"),
  });
  await expect(column(page, "Done").getByRole("listitem")).toHaveCount(2);
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await expectBoard(page, START);
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 375, height: 800 }, hasTouch: true });
  test.skip(
    ({ browserName }) => browserName !== "chromium",
    "Playwright can only drag by touch in Chromium"
  );

  const swipe = async (page, from, to) => {
    const client = await page.context().newCDPSession(page);
    const touch = (type, touchPoints) =>
      client.send("Input.dispatchTouchEvent", { type, touchPoints });
    await touch("touchStart", [from]);
    for (let i = 1; i <= 10; i += 1) {
      const y = from.y + ((to - from.y) * i) / 10;
      await touch("touchMove", [{ x: from.x, y }]);
    }
    await touch("touchEnd", []);
  };

  test("the handle drags a card, and the rest of it scrolls", async ({ page }) => {
    const name = "Keep the reading position";
    const doing = await column(page, "Doing").boundingBox();
    const box = await page.getByRole("button", { name: `Move ${name}` }).boundingBox();
    const scrolled = () => page.evaluate(() => window.scrollY);
    const before = await scrolled();

    await swipe(
      page,
      { x: box.x + box.width / 2, y: box.y + box.height / 2 },
      doing.y + 10
    );
    await expect(column(page, "Doing")).toContainText(name);
    expect(await scrolled()).toBe(before);

    const other = await card(page, "Speed up first load").boundingBox();
    await swipe(page, { x: other.x + 20, y: other.y + 20 }, other.y - 150);
    await expect.poll(scrolled).toBeGreaterThan(before);
    await expect(column(page, "To do")).toContainText("Speed up first load");
  });
});
