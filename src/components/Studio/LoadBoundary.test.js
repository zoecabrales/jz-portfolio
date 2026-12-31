import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "../../App";
import { ThemeProvider } from "../../context/ThemeContext";

jest.mock("../../routes/Playground", () => {
  throw new Error("Loading chunk failed");
});

test("a page that can't be downloaded offers a way on", async () => {
  // React reports the error it caught.
  jest.spyOn(console, "error").mockImplementation(() => {});
  render(
    <ThemeProvider>
      <MemoryRouter initialEntries={["/playground"]}>
        <App />
      </MemoryRouter>
    </ThemeProvider>
  );
  expect(screen.getByRole("status")).toHaveTextContent("Loading");

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "This page didn’t load"
  );
  expect(screen.getByRole("button", { name: "Try again" })).toBeInTheDocument();

  // React Router's links work once React has run its effects, just after this.
  await new Promise((resolve) => setTimeout(resolve));
  userEvent.click(screen.getByRole("link", { name: "Go to the home page" }));
  expect(
    screen.getByRole("heading", { level: 1, name: /I’m Jireh/ })
  ).toBeInTheDocument();
});
