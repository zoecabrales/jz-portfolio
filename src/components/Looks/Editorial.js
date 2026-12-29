import React from "react";
import { Link } from "react-router-dom";
import ProjectCover from "../Studio/ProjectCover";
import StudioLayout from "../Studio/StudioLayout";
import CertData from "../data/CertData";
import ExpCardData from "../data/ExpCardData";
import caseStudies from "../data/caseStudies";
import { EMAIL, PHONE, RESUME_URL, SOCIAL_LINKS } from "../data/links";
import "./Editorial.css";

const OUTSIDE = { target: "_blank", rel: "noopener noreferrer" };

/** Large type and pictures, one column of attention at a time. */
const Editorial = () => (
  <StudioLayout title="Jireh Zoe Cabrales | Frontend Developer">
    <section className="studio-wrap ed-intro">
      <h1>
        Jireh Zoe Cabrales is a frontend developer in Cebu, building web and
        mobile apps with React and React Native.
      </h1>
      <p>
        <a href={RESUME_URL} className="text-link" {...OUTSIDE}>
          Resume
        </a>
        <a href={`mailto:${EMAIL}`} className="text-link">
          {EMAIL}
        </a>
      </p>
    </section>

    <section id="projects" aria-label="Projects">
      {caseStudies.map((project) => (
        <article key={project.slug} className="studio-wrap ed-project">
          <Link
            to={`/projects/${project.slug}`}
            tabIndex={-1}
            aria-hidden="true"
          >
            <ProjectCover {...project} lazy />
          </Link>
          <h2>
            <Link to={`/projects/${project.slug}`}>{project.title}</Link>
          </h2>
          <div>
            <p>{project.summary}</p>
            <Link
              to={`/projects/${project.slug}`}
              className="text-link"
              aria-label={`Read about ${project.title}`}
            >
              Read the story
            </Link>
          </div>
        </article>
      ))}
    </section>

    <section id="experience" className="studio-wrap ed-section">
      <h2>Experience</h2>
      <ol className="ed-jobs">
        {ExpCardData.map(({ company, role, contract, dates }) => (
          <li key={company}>
            <h3>{company}</h3>
            <p>{role}</p>
            <p className="muted">{dates ?? contract}</p>
          </li>
        ))}
      </ol>
    </section>

    <section id="about" className="studio-wrap ed-section">
      <h2>About</h2>
      <div className="ed-columns">
        <p>
          I like apps that stay clear when real life gets messy: a weak signal,
          a small screen, a shared budget. I use AI tools as assistants, while I
          set the direction and check the results.
        </p>
        <p id="certifications">
          I have 3+ years of experience, and certificates in{" "}
          {CertData.map(({ title, link }, index) => (
            <React.Fragment key={link}>
              {index > 0 && (index === CertData.length - 1 ? " and " : ", ")}
              <a href={link} className="text-link" {...OUTSIDE}>
                {title}
              </a>
            </React.Fragment>
          ))}
          .
        </p>
      </div>
    </section>

    <section id="contact" className="studio-wrap ed-section">
      <h2>Contact</h2>
      <a href={`mailto:${EMAIL}`} className="ed-email">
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
    </section>
  </StudioLayout>
);

export default Editorial;
