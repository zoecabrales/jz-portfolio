import React from "react";
import Navbar from "../components/Navbar/Navbar";
import HeroImg from "../components/Home/HeroImg";
import LiveDemo from "../components/LiveDemo/LiveDemo";
import ProjectTrail from "../components/Camp/ProjectTrail";
import Nightfall from "../components/Camp/Nightfall";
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
  return (
    <>
      <Navbar />
      <main>
        <HeroImg />
        <div id="projects">
          <ProjectTrail>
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
          </ProjectTrail>
          <LiveDemo />
        </div>
        <Experience />
        <AboutContent />
        <Nightfall />
        <Form />
      </main>
      <Footer />
    </>
  );
};

export default Home;
