import JellyfishScene from "./JellyfishScene";
import ReefScene from "./ReefScene";
import SeaFloor from "./SeaFloor";
import SeaLife from "./SeaLife";
import SurfaceScene from "./SurfaceScene";
import "./Dive.css";

/** Scrolling goes down instead of forward: from the surface to the sea floor. */
const dive = {
  sections: {
    home: "surface-colors",
    projects: "shallows",
    camp: "lagoon",
    experience: "reef",
    about: "deep",
    contact: "sea-bed",
  },
  Intro: SurfaceScene,
  ProjectGap: SeaLife,
  ExperienceEnd: ReefScene,
  AboutEnd: JellyfishScene,
  ContactEnd: SeaFloor,
  hasJobTrail: true,
  // Only how deep the line has gone, nothing about the job itself.
  jobStopLabel: (index) => `${(index + 1) * 5} m`,
  contactTitle: "Drop me a line",
};

export default dive;
