import { render, screen } from "@testing-library/react";
import { WorldProvider, loadFirstWorld, useWorld } from "./WorldContext";

const Name = () => <p>{useWorld().world.id}</p>;

afterEach(() => {
  jest.restoreAllMocks();
  localStorage.clear();
});

test("opens the world from the last visit", async () => {
  localStorage.setItem("world", "dive");
  expect((await loadFirstWorld()).id).toBe("dive");
});

test("opens the camp when the browser blocks storage", async () => {
  const blocked = () => {
    throw new Error("Storage is blocked");
  };
  jest.spyOn(Storage.prototype, "getItem").mockImplementation(blocked);
  jest.spyOn(Storage.prototype, "setItem").mockImplementation(blocked);

  const firstWorld = await loadFirstWorld();
  render(
    <WorldProvider firstWorld={firstWorld}>
      <Name />
    </WorldProvider>
  );
  expect(screen.getByText("camp")).toBeInTheDocument();
});
