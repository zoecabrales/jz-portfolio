import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import WorkCard from "../Cards/WorkCard/WorkCard";
import workCards from "../data/WorkCardData";

const [project] = workCards;

const openProject = () => {
  render(<WorkCard {...project} />);
  userEvent.click(screen.getByRole("button", { name: "More details" }));
  const dialog = screen.getByRole("dialog", { name: project.title });
  dialog.getBoundingClientRect = () => ({
    left: 100,
    right: 900,
    top: 50,
    bottom: 700,
  });
  return dialog;
};

// The test page ignores positions in pointer events, so these are mouse events
// with the pointer event's name.
const press = (element, clientX) =>
  fireEvent(
    element,
    new MouseEvent("pointerdown", { bubbles: true, clientX, clientY: 300 })
  );
const release = (element, clientX) =>
  fireEvent.click(element, { clientX, clientY: 300 });

test("opens as a dialog named after the project, and closes", () => {
  expect(openProject()).toHaveAttribute("open");
  userEvent.click(screen.getByRole("button", { name: "Close" }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

test("closes when clicking outside", () => {
  const dialog = openProject();
  press(dialog, 20);
  release(dialog, 20);
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

test("stays open when a click starts or ends inside", () => {
  const dialog = openProject();
  press(dialog, 500);
  release(dialog, 500);
  // Selecting text and letting go outside.
  press(screen.getByText(project.text), 500);
  release(dialog, 20);
  expect(dialog).toBeInTheDocument();
});
