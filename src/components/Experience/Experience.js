import React from "react";
import ExpCardData from "../data/ExpCardData";
import Trail, { alongJobs } from "../Camp/Trail";
import SunsetScene from "../Camp/SunsetScene";
import "./Experience.css";

const Experience = () => {
  return (
    <section id="experience" className="page-section golden-hour">
      <div className="page-wrap">
        <h2 className="section-heading">Experience</h2>
        <Trail measure={alongJobs}>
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
        </Trail>
      </div>
      <SunsetScene />
    </section>
  );
};

export default Experience;
