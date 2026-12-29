import React, { useRef } from "react";
import useScrollProgress from "../../hooks/useScrollProgress";
import Hills from "./Hills";
import "./Camp.css";

/** The sun goes down behind the hills, between Experience and About. */
const SunsetScene = () => {
  const ref = useRef(null);
  useScrollProgress(ref, 1);

  return (
    <div ref={ref} className="sunset" aria-hidden="true">
      <div className="sun" />
      <Hills id="sunset" />
    </div>
  );
};

export default SunsetScene;
