import React from "react";
import { Link } from "react-router-dom";
import Showcase from "../components/Showcase/Showcase";
import Photo from "../components/common/Photo";
import ProjectCover from "../components/Studio/ProjectCover";
import StudioLayout from "../components/Studio/StudioLayout";
import CertData from "../components/data/CertData";
import ExpCardData from "../components/data/ExpCardData";
import caseStudies from "../components/data/caseStudies";
import {
  EMAIL,
  PHONE,
  RESUME_URL,
  SOCIAL_LINKS,
} from "../components/data/links";

const SKILLS = {
  Frontend: "React, React Native, Expo, TypeScript, JavaScript, HTML, CSS",
  "Data and services": "Firebase Auth, Firestore, push notifications",
  "Quality and delivery": "Unit and browser tests, GitHub Actions, Vercel",
  Platforms: "ServiceNow",
};

const THEMES = [
  { id: "camp", title: "A day at the camp" },
  { id: "dive", title: "An island dive" },
];

// The section ids are used by StudioLayout and the redirects in App.jsx.
const Home = () => (
  <StudioLayout title="Jireh Zoe Cabrales | Frontend Developer">
    <section className="studio-wrap intro">
      <div>
        <h1>I’m Jireh, a frontend developer building web and mobile apps.</h1>
        <p className="lead">
          I work mostly with React, React Native and TypeScript, and take
          projects from the first screen to a tested release.
        </p>
        <div className="actions">
          <a
            href={RESUME_URL}
            className="btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            View resume
          </a>
          <a href={`mailto:${EMAIL}`} className="btn btn-outline">
            Email me
          </a>
        </div>
      </div>
      <div className="intro-card">
        <Photo
          name="avatar"
          alt="Portrait of Jireh"
          sizes="(min-width: 900px) 200px, 72px"
        />
        <p>
          Cebu, Philippines
          <br />
          3+ years of experience
        </p>
      </div>
    </section>

    <section id="projects" className="studio-wrap studio-section">
      <h2>Projects</h2>
      <ul className="projects">
        {caseStudies.map((project) => (
          <li key={project.slug} className="project">
            <Link
              to={`/projects/${project.slug}`}
              className="project-cover-link"
              tabIndex={-1}
              aria-hidden="true"
            >
              <ProjectCover {...project} />
            </Link>
            <div className="project-text">
              <h3>
                <Link to={`/projects/${project.slug}`}>{project.title}</Link>
              </h3>
              <p>{project.summary}</p>
              <ul className="highlights">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <div className="actions">
                <Link
                  to={`/projects/${project.slug}`}
                  className="text-link"
                  aria-label={`Read case study: ${project.title}`}
                >
                  Read case study
                </Link>
                <a
                  href={project.view}
                  className="text-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open app: ${project.title}`}
                >
                  Open app
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>

    <Showcase />

    <section id="experience" className="studio-wrap studio-section split">
      <h2>Experience</h2>
      <ol className="jobs">
        {ExpCardData.map(({ company, project, role, contract, dates, duties }) => (
          <li key={company}>
            <div>
              <h3>{role}</h3>
              <p>
                {company}, {project}
              </p>
              <p className="muted">{duties.slice(0, 4).join(", ")}</p>
            </div>
            <p className="muted job-dates">
              {dates && <span>{dates}</span>}
              <span>{contract}</span>
            </p>
          </li>
        ))}
      </ol>
    </section>

    <section id="about" className="studio-wrap studio-section split">
      <h2>About</h2>
      <div>
        <p className="lead">
          I like apps that stay clear when real life gets messy: a weak signal,
          a small screen, a shared budget. I use AI tools as assistants, while I
          set the direction and check the results.
        </p>
        <dl className="skills">
          {Object.entries(SKILLS).map(([group, skills]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{skills}</dd>
            </div>
          ))}
        </dl>
        <div id="certifications">
          <h3>Certificates</h3>
          <ul className="certs">
            {CertData.map(({ title, date, link }) => (
              <li key={link}>
                <a
                  href={link}
                  className="text-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {title}
                </a>
                <span className="muted">Udemy, {date}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <section id="playground" className="studio-wrap studio-section split">
      <div>
        <h2>Playground</h2>
        <p className="muted">
          This portfolio again, as two illustrated scrolling worlds in CSS and
          SVG.
        </p>
      </div>
      <ul className="themes">
        {THEMES.map(({ id, title }) => (
          <li key={id}>
            <Link to={`/playground?theme=${id}`}>
              <Photo
                name={`playground-${id}`}
                alt=""
                loading="lazy"
                sizes="(min-width: 900px) 370px, (min-width: 641px) 48vw, calc(100vw - 2.5rem)"
              />
              <span className="text-link">{title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>

    <section id="contact" className="studio-wrap studio-section split">
      <h2>Contact</h2>
      <div>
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
              <a
                href={href}
                className="text-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  </StudioLayout>
);

export default Home;
