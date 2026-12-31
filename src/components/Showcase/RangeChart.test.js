import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import RangeChart from "./RangeChart";

const LAST = 364;
const slider = (name) => screen.getByRole("slider", { name });
const day = (name) => Number(slider(name).getAttribute("aria-valuenow"));
const range = () => [day("First day shown"), day("Last day shown")];
const press = (name, key, times = 1, shiftKey = false) => {
  for (let i = 0; i < times; i += 1) {
    fireEvent.keyDown(slider(name), { key, shiftKey });
  }
};

beforeEach(() => {
  render(<RangeChart />);
});

test("the buttons show a year, three months or a month", () => {
  const choose = (name) => userEvent.click(screen.getByRole("button", { name }));
  expect(range()).toEqual([274, LAST]);

  choose("1 month");
  expect(range()).toEqual([334, LAST]);
  choose("Year");
  expect(range()).toEqual([0, LAST]);
  expect(screen.getByRole("button", { name: "Year" })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
});

test("arrow keys move an edge by a day, or a week with Shift", () => {
  press("First day shown", "ArrowRight");
  expect(range()).toEqual([275, LAST]);
  press("First day shown", "ArrowLeft", 1, true);
  expect(range()).toEqual([268, LAST]);
});

test("the range never gets shorter than 14 days", () => {
  press("First day shown", "ArrowRight", 30, true);
  expect(range()).toEqual([LAST - 13, LAST]);
  press("Last day shown", "ArrowLeft", 5);
  expect(range()).toEqual([LAST - 13, LAST]);
});

test("the edges stop at the first and last day of the year", () => {
  press("Last day shown", "ArrowRight", 3);
  press("First day shown", "ArrowLeft", 60, true);
  expect(range()).toEqual([0, LAST]);
});

test("the day being read stays inside the range", () => {
  press("First day shown", "ArrowRight", 30, true);
  expect(day("Day to read")).toBe(LAST - 13);
  press("Day to read", "ArrowLeft");
  expect(day("Day to read")).toBe(LAST - 13);
  press("Day to read", "ArrowRight", 2);
  expect(day("Day to read")).toBe(LAST - 11);
  expect(slider("Day to read")).toHaveAttribute(
    "aria-valuetext",
    expect.stringMatching(/Dec.*₱/)
  );
});
