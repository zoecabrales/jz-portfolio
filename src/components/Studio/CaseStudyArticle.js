import React from "react";
import { Link } from "react-router-dom";
import ProjectCover from "./ProjectCover";
import caseStudies from "../data/caseStudies";

/** One project's full case study, without the page around it. */
const CaseStudyArticle = ({ project }) => {
  const index = caseStudies.indexOf(project);
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <article>
      <header className="studio-wrap case-header">
        <Link to="/#projects" className="text-link">
          All projects
        </Link>
        <h1>{project.title}</h1>
        <p className="lead">{project.summary}</p>
        <div className="actions">
          <a
            href={project.view}
            className="btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open app
          </a>
          {project.source && (
            <a
              href={project.source}
              className="btn btn-outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              View code
            </a>
          )}
        </div>
      </header>

      <div className="studio-wrap">
        <ProjectCover {...project} />
        <dl className="facts">
          {Object.entries(project.facts).map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="studio-wrap studio-section split">
        <h2>The problem</h2>
        <p className="lead">{project.problem}</p>
      </section>

      <section className="studio-wrap studio-section split">
        <h2>What I built</h2>
        <ul className="built">
          {project.built.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="studio-wrap studio-section split">
        <h2>Key decisions</h2>
        <div className="decisions">
          {project.decisions.map(({ title, text }) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="studio-wrap gallery">
        {project.gallery.map(({ caption, alt, ...image }) => (
          <figure key={image.src}>
            <img {...image} alt={alt} loading="lazy" />
            <figcaption className="muted">{caption}</figcaption>
          </figure>
        ))}
      </div>

      <section className="studio-wrap studio-section split">
        <h2>Where it stands</h2>
        <p className="lead">{project.result}</p>
      </section>

      <nav className="studio-wrap studio-section" aria-label="Next project">
        <Link to={`/projects/${next.slug}`} className="next-project">
          <span className="muted">Next project</span>
          <span>{next.title}</span>
        </Link>
      </nav>
    </article>
  );
};

export default CaseStudyArticle;
