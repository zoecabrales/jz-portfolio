import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SyncList from "./SyncList";

const bill = (name) => screen.getByRole("checkbox", { name });
const connect = (name) => userEvent.click(screen.getByRole("button", { name }));
const wait = (ms) => act(() => jest.advanceTimersByTime(ms));
/** Long enough for every waiting change. Each answer starts the next request. */
const finish = () => {
  for (let i = 0; i < 10; i += 1) wait(3000);
};
/** What the server has seen, oldest first. */
const log = () =>
  within(screen.getByRole("log"))
    .getAllByRole("listitem")
    .map((item) => item.textContent)
    .reverse();

beforeEach(() => {
  jest.useFakeTimers();
  render(<SyncList />);
});
afterEach(() => jest.useRealTimers());

test("shows a tick at once and saves it afterwards", () => {
  userEvent.click(bill("Rent"));
  expect(bill("Rent")).toBeChecked();
  expect(screen.getByText("Saving")).toBeInTheDocument();

  wait(700);
  expect(log()).toEqual(["Rent: saved as paid"]);
  expect(screen.queryByText("Saving")).not.toBeInTheDocument();
});

test("saves one change at a time, in the order they were made", () => {
  userEvent.click(bill("Water"));
  userEvent.click(bill("Rent"));

  wait(700);
  expect(log()).toEqual(["Water: saved as paid"]);
  wait(700);
  expect(log()).toEqual(["Water: saved as paid", "Rent: saved as paid"]);
});

test("holds changes while offline and sends them on return", () => {
  connect("Offline");
  userEvent.click(bill("Rent"));
  finish();
  expect(screen.getByText("Waiting")).toBeInTheDocument();
  expect(log()).toEqual(["Connection: offline"]);

  connect("Online");
  wait(700);
  expect(log()).toContain("Rent: saved as paid");
});

test("drops a change that is undone before it was sent", () => {
  connect("Offline");
  userEvent.click(bill("Rent"));
  userEvent.click(bill("Rent"));
  expect(bill("Rent")).not.toBeChecked();

  connect("Online");
  finish();
  expect(log()).not.toContain("Rent: saved as paid");
});

test("tries again, waiting twice as long each time", () => {
  connect("Unstable");
  userEvent.click(bill("Rent"));

  wait(700);
  expect(screen.getByText("Try 2 of 3")).toBeInTheDocument();
  wait(1399);
  expect(screen.getByText("Try 2 of 3")).toBeInTheDocument();
  wait(1);
  expect(screen.getByText("Try 3 of 3")).toBeInTheDocument();
  wait(2800);
  expect(log()).toContain("Rent: saved as paid");
});

test("puts the tick back when the server refuses", () => {
  userEvent.click(bill("Rent"));
  wait(700);

  connect("Refusing");
  userEvent.click(bill("Rent"));
  expect(bill("Rent")).not.toBeChecked();
  wait(700);
  expect(bill("Rent")).toBeChecked();
  expect(log()).toContain("Rent: refused, so the tick was put back");
});

test("a refusal also drops later changes to the same bill, but no others", () => {
  connect("Refusing");
  userEvent.click(bill("Rent"));
  userEvent.click(bill("Water"));
  userEvent.click(bill("Rent"));

  wait(700);
  expect(bill("Rent")).not.toBeChecked();
  expect(bill("Water")).toBeChecked();
  connect("Online");
  finish();
  expect(log()).toContain("Water: saved as paid");
  expect(log().filter((line) => line.startsWith("Rent"))).toEqual([
    "Rent: refused, so the tick was put back",
  ]);
});
