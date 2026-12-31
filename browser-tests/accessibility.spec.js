import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./test";

const PAGES = [
  "/",
  "/projects/devo-reflect",
  "/projects/caishen-budget",
  "/projects/agent-camp",
  "/unknown",
  "/playground?theme=camp",
  "/playground?theme=dive",
];

/** The problems axe finds, as short lines that are easy to read in a report. */
const problems = async (page) => {
  // The embedded Agent Camp is another site.
  const { violations } = await new AxeBuilder({ page }).exclude("iframe").analyze();
  return violations.flatMap(({ id, nodes }) =>
    nodes.map(({ target }) => `${id}: ${target.join(" ")}`)
  );
};

test.use({ contextOptions: { reducedMotion: "reduce" } });

for (const theme of ["dark", "light"]) {
  test.describe(theme, () => {
    test.beforeEach(({ page }) =>
      page.addInitScript(
        (value) => localStorage.setItem("color-theme", value),
        theme
      )
    );

    for (const path of PAGES) {
      test(`${path} has no accessibility problems`, async ({ page }) => {
        await page.goto(path);
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
        expect(await problems(page)).toEqual([]);
      });
    }

    test("the demos have no accessibility problems while in use", async ({ page }) => {
      await page.goto("/");
      // The rows are made when the table comes into view.
      await page.getByRole("grid", { name: "Orders" }).scrollIntoViewIfNeeded();
      await page.getByRole("row").nth(3).click();
      await page.getByRole("checkbox", { name: "Rent" }).click();
      await page.getByRole("button", { name: "Move Offline banner" }).press("Space");
      await expect(page.getByText(/^Offline banner picked up/)).toBeVisible();
      expect(await problems(page)).toEqual([]);
    });
  });
}
