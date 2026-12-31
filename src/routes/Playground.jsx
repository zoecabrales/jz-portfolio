import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar/Navbar";
import HeroImg from "../components/Home/HeroImg";
import LiveDemo from "../components/LiveDemo/LiveDemo";
import Trail, { alongProjects } from "../components/Scenery/Trail";
import {
  WorldProvider,
  loadFirstWorld,
  useWorld,
} from "../context/WorldContext";
import Footer from "../components/Footer/Footer";
import Loading from "../components/common/Loading";
import AboutContent from "../components/About/AboutContent";
import Experience from "../components/Experience/Experience";
import Form from "../components/Form/Form";
import WorkCardData from "../components/data/WorkCardData";
import WorkCard from "../components/Cards/WorkCard/WorkCard";
import "../components/common/SectionHeadingStyles.css";

// The section ids (home, projects, camp, experience, about, contact) are used by
// the Navbar links and WorldContext.
// Mobile projects (MobileCardData) are hidden for now.
const ThemedPage = () => {
  const { world } = useWorld();

  // This page arrives after the first scroll to the section in the address.
  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    section?.scrollIntoView({ behavior: "instant" });
  }, []);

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

/** The portfolio told as a camp day or an island dive. */
const Playground = () => {
  const [firstWorld, setFirstWorld] = useState(null);

  useEffect(() => {
    let left = false;
    document.title = "Playground | Jireh Zoe Cabrales";
    // The scenery comes first, so the page never jumps when it arrives.
    loadFirstWorld().then((world) => !left && setFirstWorld(world));
    return () => {
      left = true;
    };
  }, []);

  if (!firstWorld) return <Loading>Loading the playground…</Loading>;

  return (
    <WorldProvider firstWorld={firstWorld}>
      <ThemedPage />
    </WorldProvider>
  );
};

export default Playground;
