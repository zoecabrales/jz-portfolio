import React from "react";
import Pines from "./Pines";
import { TREELINE, WIDTH, HEIGHT, CENTER } from "./scenery";
import "./Camp.css";

/** The end of the day: a campfire in a clearing. */
const Campfire = () => (
  <div className="campfire" aria-hidden="true">
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
      <defs>
        <radialGradient id="fire-glow">
          <stop offset="0" stopColor="#ffb347" stopOpacity="0.6" />
          <stop offset="0.45" stopColor="#f08a3c" stopOpacity="0.2" />
          <stop offset="1" stopColor="#f08a3c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <Pines trees={TREELINE} />
      <path className="campfire-ground" d={`M0 212Q${CENTER} 184 ${WIDTH} 212V${HEIGHT}H0Z`} />
      <ellipse className="campfire-glow" cx={CENTER} cy="196" rx="400" ry="144" fill="url(#fire-glow)" />
      <ellipse className="campfire-clearing" cx={CENTER} cy="286" rx="104" ry="22" />

      <g transform={`translate(${CENTER} 284)`}>
        <path className="flame flame-outer" d="M0 -92C10 -66 34 -52 32 -24C31 -6 16 2 0 2S-31 -6 -32 -24C-33 -42 -18 -50 -14 -66C-8 -62 -4 -74 0 -92Z" />
        <path className="flame flame-middle" d="M2 -64C8 -46 22 -38 21 -19C20 -5 10 1 0 1S-20 -5 -21 -19C-21 -32 -10 -36 -7 -48C-3 -44 0 -54 2 -64Z" />
        <path className="flame flame-inner" d="M0 -38C4 -27 12 -22 11 -11C10 -3 5 0 0 0S-10 -3 -11 -11C-12 -20 -4 -26 0 -38Z" />
        <rect className="log-bark" x="-40" y="-7" width="80" height="13" rx="6" transform="rotate(10)" />
        <rect className="log-bark" x="-40" y="-7" width="80" height="13" rx="6" transform="rotate(-10)" />
      </g>
      <circle className="spark" cx={CENTER - 9} cy="200" r="2.2" />
      <circle className="spark spark-2" cx={CENTER + 12} cy="206" r="1.8" />
      <circle className="spark spark-3" cx={CENTER + 3} cy="196" r="1.6" />
    </svg>
  </div>
);

export default Campfire;
