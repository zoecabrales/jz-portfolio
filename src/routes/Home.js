import React from "react";
import Navbar from "../components/Navbar/Navbar";
import HeroImg from "../components/Home/HeroImg";
import LiveDemo from "../components/LiveDemo/LiveDemo";
import Footer from "../components/Footer/Footer";
import AboutContent from "../components/About/AboutContent";
import CertCard from "../components/Cards/CertCard/CertCard";
import Exp from "../components/data/Exp";
import Form from "../components/Form/Form";
import WorkCardData from "../components/data/WorkCardData";
import WorkCard from "../components/Cards/WorkCard/WorkCard";
import "../components/common/SectionHeadingStyles.css";

// The section ids are used by the Navbar links and the redirects in App.js.
// Mobile projects (MobileCardData) are hidden for now.
const Home = () => {
  return (
    <div>
      <Navbar />
      <main>
        <HeroImg />
        <div id="projects">
          <section className="work-container" aria-labelledby="projects-title">
            <div className="section-container">
              <h2
                id="projects-title"
                className="section-heading project-heading"
              >
                Projects
              </h2>
              <p className="projects-intro">
                A selection of web apps I’ve built and shipped.
              </p>
              <div className="project-container">
                {WorkCardData.map((item) => (
                  <WorkCard key={item.title} {...item} />
                ))}
              </div>
            </div>
          </section>
          <LiveDemo />
        </div>
        <section id="experience">
          <Exp />
        </section>
        <section id="about">
          <AboutContent />
          <CertCard />
        </section>
        <section id="contact">
          <Form />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
