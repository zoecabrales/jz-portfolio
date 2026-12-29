import React, { useEffect, useRef, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import ThemeButton from "../Button/ThemeButton";
import CaseStudyArticle from "../Studio/CaseStudyArticle";
import "../Studio/Studio.css";
import CertData from "../data/CertData";
import ExpCardData from "../data/ExpCardData";
import caseStudies from "../data/caseStudies";
import { EMAIL, PHONE, RESUME_URL, SOCIAL_LINKS } from "../data/links";
import useStudioPage from "../../hooks/useStudioPage";
import avatar from "../../assets/avatar.jpg";
import QuickSearch from "./QuickSearch";
import "./Workspace.css";

const IS_MAC = /Mac|iPhone|iPad/.test(navigator.platform);
const OUTSIDE = { target: "_blank", rel: "noopener noreferrer" };

const ProjectTable = () => (
  <ul className="ws-table">
    {caseStudies.map(({ slug, title, summary, facts, cover }) => (
      <li key={slug}>
        <Link to={`/projects/${slug}`}>
          <img src={cover.src} alt="" />
          <span>
            <strong>{title}</strong>
            <span className="muted">{summary}</span>
          </span>
          <span className="ws-status">{facts.Status}</span>
        </Link>
      </li>
    ))}
  </ul>
);

const Overview = () => (
  <>
    <div className="ws-intro">
      <img src={avatar} alt="Portrait of Jireh" width="800" height="800" />
      <div>
        <h1>Jireh Zoe Cabrales</h1>
        <p className="muted">Frontend developer in Cebu, Philippines</p>
      </div>
    </div>
    <p className="lead">
      I build web and mobile apps with React, React Native and TypeScript, and
      take projects from the first screen to a tested release.
    </p>
    <div className="actions">
      <a href={RESUME_URL} className="btn" {...OUTSIDE}>
        View resume
      </a>
      <a href={`mailto:${EMAIL}`} className="btn btn-outline">
        Email me
      </a>
    </div>
    <h2>Projects</h2>
    <ProjectTable />
  </>
);

const Projects = () => (
  <>
    <h1>Projects</h1>
    <ProjectTable />
  </>
);

const Experience = () => {
  const [open, setOpen] = useState(ExpCardData[0].company);
  const job = ExpCardData.find(({ company }) => company === open);

  return (
    <>
      <h1>Experience</h1>
      <div className="ws-split">
        <ul className="ws-list">
          {ExpCardData.map(({ company, role }) => (
            <li key={company}>
              <button
                type="button"
                aria-pressed={company === open}
                onClick={() => setOpen(company)}
              >
                <strong>{company}</strong>
                <span className="muted">{role}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="ws-detail" aria-live="polite">
          <h2>{job.role}</h2>
          <p className="muted">
            {[job.company, job.contract, job.dates].filter(Boolean).join(", ")}
          </p>
          <h3>{job.project}</h3>
          <ul className="built">
            {job.duties.map((duty) => (
              <li key={duty}>{duty}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

const About = () => (
  <>
    <h1>About</h1>
    <p className="lead">
      I like apps that stay clear when real life gets messy: a weak signal, a
      small screen, a shared budget. I use AI tools as assistants, while I set
      the direction and check the results.
    </p>
    <h2>Certificates</h2>
    <ul className="certs">
      {CertData.map(({ title, date, link }) => (
        <li key={link}>
          <a href={link} className="text-link" {...OUTSIDE}>
            {title}
          </a>
          <span className="muted">Udemy, {date}</span>
        </li>
      ))}
    </ul>
  </>
);

const Contact = () => (
  <>
    <h1>Contact</h1>
    <p className="lead">
      Have a role or a project in mind? I’d like to hear about it.
    </p>
    <a href={`mailto:${EMAIL}`} className="contact-email">
      {EMAIL}
    </a>
    <ul className="contact-links">
      <li>
        <a href={PHONE.href} className="text-link">
          {PHONE.label}
        </a>
      </li>
      {SOCIAL_LINKS.map(({ href, label }) => (
        <li key={label}>
          <a href={href} className="text-link" {...OUTSIDE}>
            {label}
          </a>
        </li>
      ))}
    </ul>
  </>
);

// The address decides the panel, so links, Back and reload all work.
const PANELS = {
  "": { label: "Overview", Panel: Overview },
  "#projects": { label: "Projects", Panel: Projects },
  "#experience": { label: "Experience", Panel: Experience },
  "#about": { label: "About", Panel: About },
  "#contact": { label: "Contact", Panel: Contact },
};

/** The portfolio laid out like a web app: sidebar, panels and quick search. */
const Workspace = ({ project }) => {
  const { hash } = useLocation();
  const searchRef = useRef(null);
  const navRef = useRef(null);
  const current = project
    ? "#projects"
    : hash === "#certifications"
    ? "#about"
    : hash in PANELS
    ? hash
    : "";
  const { label, Panel } = PANELS[current];
  useStudioPage(`${project?.title ?? label} | Jireh Zoe Cabrales`);

  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current.open();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // On phones the menu is one sideways row, so keep the current link in view.
  useEffect(() => {
    const nav = navRef.current;
    const link = nav.querySelector("[aria-current]");
    const { left, width } = link.getBoundingClientRect();
    nav.scrollLeft += left + width / 2 - window.innerWidth / 2;
  }, [current]);

  return (
    <div className="ws">
      <aside className="ws-side">
        <div className="ws-top">
          <Link to="/" className="studio-brand">
            Jireh Zoe Cabrales
          </Link>
          <ThemeButton />
        </div>
        <button
          type="button"
          className="ws-search"
          onClick={() => searchRef.current.open()}
        >
          <FaSearch size={13} aria-hidden="true" /> Search
          <kbd>{IS_MAC ? "⌘K" : "Ctrl K"}</kbd>
        </button>
        <nav ref={navRef} aria-label="Sections">
          <ul>
            {Object.entries(PANELS).map(([id, panel]) => (
              <li key={id}>
                <Link
                  to={`/${id}`}
                  aria-current={
                    current !== id ? undefined : project ? "true" : "page"
                  }
                >
                  {panel.label}
                </Link>
                {id === "#projects" && (
                  <ul className="ws-sub">
                    {caseStudies.map(({ slug, title }) => (
                      <li key={slug}>
                        <Link
                          to={`/projects/${slug}`}
                          aria-current={
                            project?.slug === slug ? "page" : undefined
                          }
                        >
                          {title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li>
              <Link to="/playground">Playground</Link>
            </li>
          </ul>
        </nav>
      </aside>
      <main className="ws-main">
        {project ? (
          <CaseStudyArticle key={project.slug} project={project} />
        ) : (
          <div className="ws-panel">
            <Panel />
          </div>
        )}
      </main>
      <QuickSearch ref={searchRef} />
    </div>
  );
};

export default Workspace;
