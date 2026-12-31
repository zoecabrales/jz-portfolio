import { render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";
import { routes } from "../vercel.json";
import caseStudies from "./components/data/caseStudies";

// Its scenery is not needed to check the addresses.
jest.mock("./routes/Playground", () => () => <h1>Playground</h1>);

const Address = () => {
  const { pathname, search, hash } = useLocation();
  return <output data-testid="address">{pathname + search + hash}</output>;
};

const open = (address) =>
  render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[address]}>
        <App />
        <Address />
      </MemoryRouter>
    </ThemeProvider>
  );
const address = () => screen.getByTestId("address").textContent;

test("the home page links to every case study", () => {
  open("/");
  caseStudies.forEach(({ slug, title }) =>
    expect(
      screen.getByRole("link", { name: `Read the ${title} case study` })
    ).toHaveAttribute("href", `/projects/${slug}`)
  );
});

test.each(caseStudies.map(({ slug, title }) => [slug, title]))(
  "/projects/%s opens its case study",
  (slug, title) => {
    open(`/projects/${slug}`);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(title);
    expect(document.title).toBe(`${title} | Jireh Zoe Cabrales`);
  }
);

test.each([
  ["/project", "/#projects"],
  ["/work", "/#experience"],
  ["/about", "/#about"],
  ["/certifications", "/#certifications"],
  ["/contact", "/#contact"],
])("%s leads to %s", (from, to) => {
  open(from);
  expect(address()).toBe(to);
  // The section it points to has to exist.
  const id = to.split("#")[1];
  if (id) expect(document.getElementById(id)).toBeInTheDocument();
});

test("the live site redirects the same old addresses", () => {
  const redirects = routes.filter(({ status }) => status === 308);
  redirects.forEach(({ src, headers }) => {
    const { unmount } = open(src.replace("/?", ""));
    expect(address()).toBe(headers.Location);
    unmount();
  });
  expect(redirects).toHaveLength(5);
});

test.each(["/unknown", "/projects/unknown"])("%s is not found", (path) => {
  open(path);
  expect(
    screen.getByRole("heading", { level: 1, name: "Page not found" })
  ).toBeInTheDocument();
  expect(document.title).toBe("Page not found | Jireh Zoe Cabrales");
  expect(address()).toBe(path);
});

test.each(["camp", "dive"])("/?theme=%s opens the playground", async (theme) => {
  open(`/?theme=${theme}`);
  expect(
    await screen.findByRole("heading", { name: "Playground" })
  ).toBeInTheDocument();
  expect(address()).toBe(`/playground?theme=${theme}`);
});
