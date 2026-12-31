import React, { useLayoutEffect } from "react";
import { Link } from "react-router-dom";
import ThemeButton from "../Button/ThemeButton";
import { RESUME_URL } from "../data/links";
import "./Studio.css";

const SECTIONS = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

/** The header, footer and colours of every page outside the playground. */
const StudioLayout = ({ title, children }) => {
  useLayoutEffect(() => {
    document.body.classList.add("studio");
    return () => document.body.classList.remove("studio");
  }, []);

  useLayoutEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <>
      <header className="studio-header">
        <div className="studio-wrap">
          <Link to="/" className="studio-brand">
            Jireh Zoe Cabrales
          </Link>
          <nav aria-label="Sections">
            <ul>
              {SECTIONS.map(({ id, label }) => (
                <li key={id}>
                  <Link to={`/#${id}`}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeButton />
        </div>
      </header>
      <main>{children}</main>
      <footer className="studio-footer">
        <div className="studio-wrap">
          <p>© {new Date().getFullYear()} Jireh Zoe Cabrales</p>
          <Link to="/playground" className="text-link">
            Playground
          </Link>
          <a
            href={RESUME_URL}
            className="text-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </a>
        </div>
      </footer>
    </>
  );
};

export default StudioLayout;
