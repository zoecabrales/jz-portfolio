import React, {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { FaCampground, FaWater } from "react-icons/fa";
import { readSetting, saveSetting } from "./storage";

/**
 * A world is the scenery around the content: its scenes, colours and section
 * classes. Each one is downloaded only when it is shown. `load` returns a
 * module whose default export is described in components/Camp/index.js.
 */
export const WORLDS = {
  camp: {
    label: "camp",
    Icon: FaCampground,
    load: () => import("../components/Camp"),
  },
  dive: {
    label: "island dive",
    Icon: FaWater,
    load: () => import("../components/Dive"),
  },
};
const WORLD_IDS = Object.keys(WORLDS);
const STORAGE_KEY = "world";
const SECTIONS = ["home", "projects", "camp", "experience", "about", "contact"];

const loadWorld = async (id) => ({ id, ...(await WORLDS[id].load()).default });

/** Loads the world from ?theme= in the address, the last visit, or the camp. */
export const loadFirstWorld = async () => {
  const id =
    [
      new URLSearchParams(window.location.search).get("theme"),
      readSetting(STORAGE_KEY),
    ].find((name) => WORLD_IDS.includes(name)) ?? WORLD_IDS[0];
  try {
    return await loadWorld(id);
  } catch {
    // The content still works without any scenery.
    return { id, sections: {} };
  }
};

/** Which section is in the middle of the window, and how far through it. */
const findPlace = () => {
  const middle = window.innerHeight / 2;
  return SECTIONS.map((id) => {
    const box = document.getElementById(id).getBoundingClientRect();
    return { id, part: (middle - box.top) / box.height };
  })
    .filter(({ part }) => part >= 0)
    .pop();
};

const returnTo = ({ id, part }) => {
  const box = document.getElementById(id).getBoundingClientRect();
  window.scrollTo({
    top: window.scrollY + box.top + part * box.height - window.innerHeight / 2,
    behavior: "instant",
  });
};

const WorldContext = createContext();

export const useWorld = () => useContext(WorldContext);

export const WorldProvider = ({ firstWorld, children }) => {
  const [world, setWorld] = useState(firstWorld);
  const place = useRef(null);
  const nextId = WORLD_IDS[(WORLD_IDS.indexOf(world.id) + 1) % WORLD_IDS.length];

  useLayoutEffect(() => {
    document.body.classList.remove(...WORLD_IDS);
    document.body.classList.add(world.id);
    saveSetting(STORAGE_KEY, world.id);
    // Worlds differ in height, so stay with the section being read.
    if (place.current && window.scrollY > 0) returnTo(place.current);
    place.current = null;
  }, [world]);

  // The rest of the site has no scenery.
  useLayoutEffect(() => () => document.body.classList.remove(...WORLD_IDS), []);

  const switchWorld = useCallback(async () => {
    let next;
    try {
      next = await loadWorld(nextId);
    } catch {
      return; // Offline: stay in this world.
    }
    // The choice replaces a ?theme= link, which would win again on reload.
    const url = new URL(window.location.href);
    url.searchParams.delete("theme");
    window.history.replaceState(window.history.state, "", url);

    const change = () => {
      place.current = findPlace();
      flushSync(() => setWorld(next));
    };
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !still) {
      document.startViewTransition(change);
    } else {
      change();
    }
  }, [nextId]);

  return (
    <WorldContext.Provider value={{ world, nextId, switchWorld }}>
      {children}
    </WorldContext.Provider>
  );
};
