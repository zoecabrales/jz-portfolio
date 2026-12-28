import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import HeroImg from "../components/Home/HeroImg";
import LiveDemo from "../components/LiveDemo/LiveDemo";
import Footer from "../components/Footer/Footer";
import About from "../components/About/AboutContent";
import Exp from "../components/data/Exp";
import WorkCardData from "../components/data/WorkCardData";
import WorkCard from "../components/Cards/WorkCard/WorkCard";
import YouTubeSection from "../components/YouTube/YouTubeSection";
import FigmaSection from "../components/Figma/FigmaSection";
import "../components/common/SectionHeadingStyles.css";

// Mobile projects (MobileCardData) are hidden for now.
const FeaturedProjects = WorkCardData.filter(
  ({ showOnHome }) => showOnHome !== false
);

const Home = () => {
  return (
    <div>
      <Navbar />
      <HeroImg />
      <section
        className="work-container"
        aria-labelledby="selected-projects-title"
      >
        <div className="section-container">
          <h2
            id="selected-projects-title"
            className="section-heading project-heading"
          >
            Selected Projects
          </h2>
          <p className="projects-intro">
            A selection of web apps I’ve built and shipped.
            <Link to="/project" className="projects-all-link">
              Explore all projects
            </Link>
          </p>
          <div className="project-container">
            {FeaturedProjects.map((item) => (
              <WorkCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>
      <LiveDemo />
      <Exp />
      <About />
      <FigmaSection />
      <YouTubeSection />
      <Footer />
    </div>
  );
};

export default Home;
