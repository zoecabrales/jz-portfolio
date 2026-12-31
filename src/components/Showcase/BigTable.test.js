import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BigTable from "./BigTable";

const grid = () => screen.getByRole("grid", { name: "Orders" });
/** The rows on the page as lists of cell texts, without the headings. */
const rows = () =>
  within(grid())
    .getAllByRole("row")
    .slice(1)
    .map((row) => [...row.children].map((cell) => cell.textContent));
const orders = () => rows().map(([order]) => Number(order));
const scrollTo = (scrollTop) =>
  fireEvent.scroll(grid(), { target: { scrollTop } });
const filter = (value) =>
  fireEvent.change(screen.getByRole("searchbox"), { target: { value } });

beforeEach(() => {
  render(<BigTable />);
});

test("keeps only the rows near the view on the page", () => {
  expect(grid()).toHaveAttribute("aria-rowcount", "50001");
  expect(orders()).toHaveLength(15);

  // 4,000 px is 100 rows down, with 6 spare rows above and below.
  scrollTo(4000);
  expect(orders()).toHaveLength(21);
  expect(orders()[0]).toBe(95);
  expect(orders()[20]).toBe(115);
});

test("filters by every word, in any order", () => {
  filter("CEBU lamp");
  expect(rows().length).toBeGreaterThan(0);
  rows().forEach(([, item, city]) =>
    expect([item, city]).toEqual(["Desk lamp", "Cebu"])
  );
});

test("says so when nothing matches", () => {
  filter("zzz");
  expect(screen.getByText("No order matches “zzz”.")).toBeInTheDocument();
  expect(screen.getByRole("status")).toHaveTextContent("0 orders found");
});

test("sorts a column up, then down", () => {
  const amounts = () =>
    rows().map(([, , , amount]) => Number(amount.replace(/\D/g, "")));
  const heading = screen.getByRole("button", { name: /Amount/ });

  userEvent.click(heading);
  expect(amounts()).toEqual([...amounts()].sort((a, b) => a - b));
  expect(heading.parentElement).toHaveAttribute("aria-sort", "ascending");
  const lowest = amounts()[0];

  userEvent.click(heading);
  expect(amounts()).toEqual([...amounts()].sort((a, b) => b - a));
  expect(heading.parentElement).toHaveAttribute("aria-sort", "descending");
  expect(amounts()[0]).toBeGreaterThan(lowest);
});

test("tells screen readers which row is selected", () => {
  const selected = () =>
    document.getElementById(grid().getAttribute("aria-activedescendant"));

  userEvent.click(within(grid()).getAllByRole("row")[3]);
  expect(grid()).toHaveFocus();
  expect(selected()).toHaveAttribute("aria-selected", "true");
  expect(selected()).toHaveTextContent(/^3/);

  userEvent.keyboard("{arrowdown}");
  expect(selected()).toHaveTextContent(/^4/);
});
