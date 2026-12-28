import React from "react";
import ExpCardData from "../data/ExpCardData";
import "./Experience.css";

const Experience = () => {
  return (
    <section id="experience" className="page-section">
      <div className="page-wrap">
        <h2 className="section-heading">Experience</h2>
        <ol className="experience-list">
          {ExpCardData.map(({ company, project, role, contract, duties }) => (
            <li key={company} className="experience-item">
              <div>
                <h3>{role}</h3>
                <p className="experience-company">{company}</p>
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
      </div>
    </section>
  );
};

export default Experience;
