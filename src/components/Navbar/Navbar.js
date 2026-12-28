import React, { useEffect, useState } from "react";
import "./NavbarStyles.css";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import ThemeToggleButton from "../Button/ThemeButton";
import useActiveSection from "../../hooks/useActiveSection";

const SECTIONS = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];
const SECTION_IDS = SECTIONS.map(({ id }) => id);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY >= 1);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`header ${scrolled ? "header-bg" : ""} ${
        open ? "menu-open" : ""
      }`}
    >
      <div className="header-inner">
        <Link
          to="/"
          className="header-brand"
          aria-label="JZ DevHub home"
          onClick={close}
        >
          JZ DevHub
        </Link>
        <nav aria-label="Sections">
          <ul
            id="primary-navigation"
            className={`nav-menu ${open ? "active" : ""}`}
          >
            {SECTIONS.map(({ id, label }) => (
              <li key={id}>
                <Link
                  to={`/#${id}`}
                  onClick={close}
                  aria-current={activeSection === id ? "location" : undefined}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggleButton />
        <button
          type="button"
          className="header-button hamburger"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="primary-navigation"
        >
          {open ? (
            <FaTimes size={20} aria-hidden="true" />
          ) : (
            <FaBars size={20} aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
