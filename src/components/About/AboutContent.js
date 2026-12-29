import React from "react";
import CertData from "../data/CertData";
import { useWorld } from "../../context/WorldContext";
import "./AboutContentStyles.css";

const SKILLS = [
  "React",
  "React Native",
  "Expo",
  "TypeScript",
  "JavaScript",
  "HTML",
  "CSS",
  "Firebase",
  "ServiceNow",
  "GitHub",
];

const AboutContent = () => {
  const { world } = useWorld();

  return (
    <section id="about" className={`page-section ${world.sections.about ?? ""}`}>
      <div className="page-wrap about-grid">
        <div>
          <h2 className="section-heading">About</h2>
          <p className="section-intro">
            I’m a software developer with 3+ years of experience. I enjoy
            discussing new project ideas and design challenges.
          </p>
          <h3 className="about-subheading">What I work with</h3>
          <ul className="about-skills">
            {SKILLS.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
        <div id="certifications">
          <h3 className="about-subheading">Udemy certificates</h3>
          <ul className="cert-list">
            {CertData.map(({ title, instructor, date, length, link }) => (
              <li key={link}>
                <a
                  href={link}
                  className="text-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {title}
                </a>
                <p>
                  {instructor}. {length}, {date}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {world.AboutEnd && <world.AboutEnd />}
    </section>
  );
};

export default AboutContent;
