import "./HeroImgStyles.css";

import React, { useRef } from "react";
import { Link } from "react-router-dom";
import Avatar from "../../assets/avatar.jpg";
import { RESUME_URL } from "../data/links";
import { useWorld } from "../../context/WorldContext";
import useScrollProgress from "../../hooks/useScrollProgress";

const HeroImg = () => {
  const { world } = useWorld();
  const ref = useRef(null);
  useScrollProgress(ref);

  return (
    <section
      ref={ref}
      id="home"
      className="hero"
      aria-labelledby="hero-title"
    >
      {world.Intro && <world.Intro />}
      <div className="page-wrap hero-inner">
        <div className="hero-copy">
          <h1 id="hero-title">
            Hi, I’m Jireh. <span>I build web and mobile apps.</span>
          </h1>
          <p className="hero-description">
            Software developer in Cebu, Philippines, working with React, React
            Native, Firebase and ServiceNow.
          </p>
          <div className="hero-actions">
            <Link to="/#projects" className="btn">
              View projects
            </Link>
            <Link to="/#contact" className="btn btn-outline">
              Contact me
            </Link>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Resume
            </a>
          </div>
        </div>
        <img
          className="hero-portrait"
          src={Avatar}
          alt="Portrait of Jireh"
          width="800"
          height="800"
        />
      </div>
    </section>
  );
};

export default HeroImg;
