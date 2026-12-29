import React from "react";
import Navbar from "../components/Navbar/Navbar";
import HeroImg from "../components/Home/HeroImg";
import LiveDemo from "../components/LiveDemo/LiveDemo";
import Trail, { alongProjects } from "../components/Scenery/Trail";
import { useWorld } from "../context/WorldContext";
import Footer from "../components/Footer/Footer";
import AboutContent from "../components/About/AboutContent";
import Experience from "../components/Experience/Experience";
import Form from "../components/Form/Form";
import WorkCardData from "../components/data/WorkCardData";
import WorkCard from "../components/Cards/WorkCard/WorkCard";
import "../components/common/SectionHeadingStyles.css";

// The section ids (home, projects, experience, about, certifications, contact) are
// used by the Navbar links and the redirects in App.js.
// Mobile projects (MobileCardData) are hidden for now.
const Home = () => {
  const { world } = useWorld();

  return (
    <>
      <Navbar />
      <main>
        <HeroImg />
        <div id="projects">
          <Trail
            measure={alongProjects}
            className={world.sections.projects}
            Gap={world.ProjectGap}
          >
            <section className="page-section" aria-labelledby="projects-title">
              <div className="page-wrap">
                <h2 id="projects-title" className="section-heading">
                  Projects
                </h2>
                <p className="section-intro">
                  A selection of web apps I’ve built and shipped.
                </p>
                <div className="project-list">
                  {WorkCardData.map((item) => (
                    <WorkCard key={item.title} {...item} />
                  ))}
                </div>
              </div>
            </section>
          </Trail>
          <LiveDemo />
        </div>
        <Experience />
        <AboutContent />
        <Form />
      </main>
      <Footer />
    </>
  );
};

export default Home;
