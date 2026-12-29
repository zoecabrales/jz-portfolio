import React from "react";
import {
  CENTER,
  FLOOR,
  HEIGHT,
  KELP_BACK,
  KELP_FRONT,
  WIDTH,
  coral,
  floor,
} from "./seascape";

const at = (offset) => CENTER + offset;
const CORAL = [
  { x: at(-172), size: 25, tone: "coral-pink" },
  { x: at(-560), size: 30, tone: "coral-gold" },
  { x: at(236), size: 29, tone: "coral-gold" },
  { x: at(540), size: 26, tone: "coral-pink" },
  { x: at(-900), size: 28, tone: "coral-pink" },
  { x: at(860), size: 31, tone: "coral-gold" },
];
const BUBBLES = [
  [-26, 5], [-18, 3], [-30, 3.5], [30, 4], [22, 2.5], [-22, 2.5],
];

/** The bottom of the sea: a lantern in the sand between kelp and coral. */
const SeaFloor = () => (
  <div className="sea-floor" aria-hidden="true">
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
      <defs>
        <radialGradient id="lantern-glow">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.65" />
          <stop offset="0.4" stopColor="#7fd6c2" stopOpacity="0.2" />
          <stop offset="1" stopColor="#4fb3b8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path className="kelp-stem kelp-back" d={KELP_BACK.stems} />
      <path className="kelp-leaves kelp-back" d={KELP_BACK.leaves} />
      <ellipse className="lantern-glow" cx={CENTER} cy="196" rx="400" ry="144" fill="url(#lantern-glow)" />
      <path className="sea-floor-sand" d={FLOOR} />
      <ellipse className="sea-floor-light" cx={CENTER} cy="284" rx="150" ry="20" />
      {CORAL.map(({ x, size, tone }) => (
        <path key={x} className={`coral ${tone}`} d={coral(x, floor(x) + 8, size)} />
      ))}
      <path className="kelp-stem kelp-front" d={KELP_FRONT.stems} />
      <path className="kelp-leaves kelp-front" d={KELP_FRONT.leaves} />

      {/* The anchor at the end of the line from the boat. */}
      <g className="anchor" transform={`translate(${at(98)} 282) rotate(24)`}>
        <path d="M0 -62V0M-17 -46H17M-30 -20Q-26 2 0 4Q26 2 30 -20M-37 -13L-30 -22L-22 -14M37 -13L30 -22L22 -14" />
        <circle cy="-69" r="7" />
      </g>

      <g transform={`translate(${CENTER} 288)`}>
        <path className="lantern-frame" d="M-13 -74A13 14 0 0 1 13 -74" />
        <path className="lantern-metal" d="M-17 -62L-10 -74H10L17 -62Z" />
        <rect className="lantern-glass" x="-17" y="-60" width="34" height="42" rx="7" />
        <path className="lantern-flame" d="M0 -52C5 -42 10 -38 9 -30C8 -24 4 -22 0 -22S-8 -24 -9 -30C-10 -38 -4 -42 0 -52Z" />
        <path className="lantern-frame lantern-bars" d="M-17 -60V-18M17 -60V-18M-18 -40H18" />
        <path className="lantern-metal" d="M-21 -18H21L25 -4H-25Z" />
      </g>
      {BUBBLES.map(([x, r], i) => (
        <circle
          key={x}
          className="bubble"
          cx={at(x)}
          cy="232"
          r={r}
          style={{ animationDelay: `${-i * 1.1}s` }}
        />
      ))}
    </svg>
  </div>
);

export default SeaFloor;
