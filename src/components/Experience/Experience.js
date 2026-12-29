import React from "react";
import ExpCardData from "../data/ExpCardData";
import Trail, { alongJobs } from "../Scenery/Trail";
import { useWorld } from "../../context/WorldContext";
import "./Experience.css";

const JOBS = (
  <ol className="experience-list">
    {ExpCardData.map(({ company, project, role, contract, dates, duties }) => (
      <li key={company} className="experience-item">
        <div className="experience-sign">
          <h3>{role}</h3>
          <p className="experience-company">{company}</p>
          {dates && <p className="experience-dates">{dates}</p>}
          <p className="experience-contract">{contract}</p>
        </div>
        <div>
          <p className="experience-project">{project}</p>
          <ul className="experience-duties">
            {duties.map((duty) => (
              <li key={duty}>{duty}</li>
            ))}
          </ul>
        </div>
      </li>
    ))}
  </ol>
);

const Experience = () => {
  const { world } = useWorld();

  return (
    <section
      id="experience"
      className={`page-section ${world.sections.experience ?? ""}`}
    >
      <div className="page-wrap">
        <h2 className="section-heading">Experience</h2>
        {world.hasJobTrail ? (
          <Trail measure={alongJobs} stopLabel={world.jobStopLabel}>
            {JOBS}
          </Trail>
        ) : (
          JOBS
        )}
      </div>
      {world.ExperienceEnd && <world.ExperienceEnd />}
    </section>
  );
};

export default Experience;
