import Campfire from "./Campfire";
import Clouds from "./Clouds";
import DawnScene from "./DawnScene";
import SunsetScene from "./SunsetScene";
import TentsScene from "./TentsScene";
import "./Camp.css";

/**
 * Everything the page needs from a world. Only `sections` is required:
 * - sections: a class for each section, also given to the menu bar above it.
 * - Intro, LiveDemoBack: drawn behind the content of those sections.
 * - ExperienceEnd, AboutEnd, ContactEnd: drawn below it.
 * - ProjectGap: drawn on the trail between two projects.
 * - hasJobTrail: whether a trail runs past the jobs.
 * - jobStopLabel: gives the text beside each job's stop, from its number.
 * - contactTitle: the heading of the contact section.
 */
const camp = {
  sections: {
    home: "dawn-colors",
    projects: "morning",
    camp: "midday",
    experience: "golden-hour",
    about: "dusk",
    contact: "night",
  },
  Intro: DawnScene,
  LiveDemoBack: Clouds,
  ExperienceEnd: SunsetScene,
  AboutEnd: TentsScene,
  ContactEnd: Campfire,
  hasJobTrail: true,
  contactTitle: "Have a seat, let’s talk",
};

export default camp;
