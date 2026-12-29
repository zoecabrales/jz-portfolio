import React, { useRef } from "react";
import useScrollProgress from "../../hooks/useScrollProgress";
import Stars from "./Stars";
import { makeStars } from "./scenery";
import "./Camp.css";

const STARS = makeStars(90, 19);

/** The sunset between the last daytime section and the campfire. */
const Nightfall = () => {
  const ref = useRef(null);
  useScrollProgress(ref, 1);

  return (
    <div ref={ref} className="nightfall" aria-hidden="true">
      <Stars stars={STARS} />
    </div>
  );
};

export default Nightfall;
