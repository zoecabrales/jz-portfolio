import { existsSync } from "fs";
import { render, screen } from "@testing-library/react";
import Photo from "./Photo";
import photos from "../data/photos.json";
import caseStudies from "../data/caseStudies";
import workCards from "../data/WorkCardData";

test("every picture has its smaller copies", () => {
  Object.entries(photos).forEach(([name, { widths }]) =>
    widths.forEach((width) => {
      const file = `public/photos/${name}-${width}.webp`;
      expect([file, existsSync(file)]).toEqual([file, true]);
    })
  );
});

test("the projects only use pictures that exist", () => {
  const used = [
    ...caseStudies.flatMap(({ cover, phone, gallery }) => [
      cover.name,
      ...(phone ? [phone.name] : []),
      ...gallery.map(({ name }) => name),
    ]),
    ...workCards.flatMap(({ screenshots }) => screenshots),
  ];
  expect(used.length).toBeGreaterThan(20);
  expect(used.filter((name) => !photos[name])).toEqual([]);
});

test("offers the browser several widths", () => {
  render(<Photo name="CS4" alt="Bills" sizes="50vw" />);
  const image = screen.getByAltText("Bills");
  expect(image).toHaveAttribute("sizes", "50vw");
  expect(image).toHaveAttribute(
    "srcset",
    "/photos/CS4-160.webp 160w, /photos/CS4-320.webp 320w, /photos/CS4-480.webp 480w, /photos/CS4-720.webp 720w, /photos/CS4-880.webp 880w"
  );
});
