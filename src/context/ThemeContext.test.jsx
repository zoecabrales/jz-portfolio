import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ThemeButton from "../components/Button/ThemeButton";
import { ThemeProvider } from "./ThemeContext";

const open = () =>
  render(
    <ThemeProvider>
      <ThemeButton />
    </ThemeProvider>
  );

beforeEach(() => {
  localStorage.clear();
  document.body.className = "";
});

test("starts dark, without saving a choice nobody made", () => {
  open();
  expect(document.body).toHaveClass("dark");
  expect(localStorage).toHaveLength(0);
});

test("saves the theme the visitor chooses", () => {
  open();
  userEvent.click(screen.getByRole("button", { name: "Switch to light mode" }));
  expect(document.body).toHaveClass("light");
  expect(document.body).not.toHaveClass("dark");
  expect(localStorage.getItem("color-theme")).toBe("light");
});

test("keeps the theme that index.html has already applied", () => {
  document.body.className = "light";
  open();
  expect(document.body).toHaveClass("light");
});
