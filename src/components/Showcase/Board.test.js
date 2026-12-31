import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Board from "./Board";

const cards = () =>
  screen
    .getAllByRole("list")
    .map((list) =>
      within(list).queryAllByRole("listitem").map((card) => card.textContent)
    );
const handle = (name) => screen.getByRole("button", { name: `Move ${name}` });
const press = (...keys) =>
  keys.forEach((key) => userEvent.keyboard(`{${key}}`));

const START = [
  ["Keep the reading position", "Dark mode for charts", "Speed up first load"],
  ["Offline banner", "Share as an image"],
  ["Sign-in errors"],
];

beforeEach(() => {
  render(<Board />);
});

test("moves a card to another column with the keyboard", () => {
  handle("Dark mode for charts").focus();
  press("space", "arrowright", "arrowup", "space");

  expect(cards()).toEqual([
    ["Keep the reading position", "Speed up first load"],
    ["Dark mode for charts", "Offline banner", "Share as an image"],
    ["Sign-in errors"],
  ]);
  expect(screen.getByRole("status")).toHaveTextContent(
    "Dark mode for charts dropped in Doing, 1 of 3"
  );
});

test("keeps focus on the card while it moves", () => {
  handle("Offline banner").focus();
  press("space", "arrowright");
  expect(handle("Offline banner")).toHaveFocus();
  expect(handle("Offline banner")).toHaveAttribute("aria-pressed", "true");
});

test("Escape puts the card back where it started", () => {
  handle("Keep the reading position").focus();
  press("space", "arrowright", "arrowright", "arrowdown", "esc");

  expect(cards()).toEqual(START);
  expect(screen.getByRole("status")).toHaveTextContent(
    "Keep the reading position put back"
  );
});

test("a card stops at the edges of the board", () => {
  handle("Keep the reading position").focus();
  press("space", "arrowleft", "arrowup", "space");
  expect(cards()).toEqual(START);
});

test("arrow keys do nothing until a card is picked up", () => {
  handle("Offline banner").focus();
  press("arrowright");
  expect(cards()).toEqual(START);
});
