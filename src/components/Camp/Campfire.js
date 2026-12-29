import React from "react";
import Pines from "./Pines";
import { TREELINE, WIDTH, HEIGHT, CENTER } from "./scenery";
import "./Camp.css";

/** One of the Agent Camp animals, sitting and facing right. */
const Animal = ({ x, flip, coat, shade, pointed }) => (
  <g transform={`translate(${x} 262) scale(${flip ? -1 : 1} 1)`}>
    <ellipse cx="-4" cy="-4" rx="25" ry="27" fill={shade} />
    <ellipse cx="4" cy="-3" rx="17" ry="21" fill={coat} />
    {pointed ? (
      <>
        <path d="M-25 -62L-22 -90L-4 -73Z" fill={shade} />
        <path d="M6 -74L22 -89L25 -62Z" fill={coat} />
      </>
    ) : (
      <>
        <circle cx="-19" cy="-73" r="9" fill={shade} />
        <circle cx="19" cy="-73" r="9" fill={coat} />
      </>
    )}
    <ellipse cx="0" cy="-52" rx="28" ry="25" fill={coat} />
    <ellipse cx="13" cy="-44" rx="12" ry="9" fill="#f5e6cf" />
    <ellipse cx="17" cy="-48" rx="4" ry="3" fill="#2a1d1a" />
    <circle cx="4" cy="-55" r="2.8" fill="#2a1d1a" />
    <circle cx="22" cy="-56" r="2.8" fill="#2a1d1a" />
    <ellipse cx="18" cy="-14" rx="11" ry="6" fill={coat} transform="rotate(-24 18 -14)" />
    <ellipse cx="14" cy="18" rx="15" ry="8" fill={shade} />
  </g>
);

const Log = ({ x, y, half }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect className="log-bark" x={-half} y="-13" width={half * 2} height="26" rx="13" />
    <ellipse className="log-end" cx={half - 9} cy="0" rx="9" ry="13" />
    <ellipse className="log-ring" cx={half - 9} cy="0" rx="4.5" ry="7" />
  </g>
);

/** The end of the day: two animals at the fire, and a free seat. */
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
      <ellipse className="campfire-clearing" cx={CENTER} cy="282" rx="176" ry="34" />

      <Log x={CENTER - 118} y={276} half={44} />
      <Animal x={CENTER - 118} coat="#c98a4b" shade="#9c6433" />
      <Log x={CENTER + 118} y={276} half={44} />
      <Animal x={CENTER + 118} flip coat="#e5793a" shade="#b5552a" pointed />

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

      {/* The free seat, nearest the visitor. */}
      <Log x={CENTER} y={322} half={56} />
    </svg>
  </div>
);

export default Campfire;
