import React, { useRef } from "react";
import useScrollProgress from "../../hooks/useScrollProgress";
import Pines from "./Pines";
import Stars from "../Scenery/Stars";
import { makeStars } from "../Scenery/random";
import { CENTER, HEIGHT, TREELINE, WIDTH } from "./scenery";

const STARS = makeStars(90, 19);

// Agent Camp's four tent colours, each as [front, side].
const CLOTH = [
  ["#c8923c", "#96692a"],
  ["#4a86a3", "#335f77"],
  ["#bb4a43", "#86322f"],
  ["#57915a", "#3c6a42"],
];
// The middle ones light first, so narrow screens see it happen too.
const TENTS = [-560, -400, -240, -80, 80, 240, 400, 560].map((x, i) => ({
  x: CENTER + x - 15,
  y: 268 + (i % 2) * 22,
  cloth: CLOTH[i % CLOTH.length],
  at: 0.42 + ((i * 3) % 8) * 0.055,
}));

/** Dusk at the end of About: stars come out and the tents light up. */
const TentsScene = () => {
  const ref = useRef(null);
  useScrollProgress(ref, 1);

  return (
    <div ref={ref} className="tents" aria-hidden="true">
      <Stars stars={STARS} />
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        <defs>
          <radialGradient id="tent-glow">
            <stop offset="0" stopColor="#ffc765" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ffc765" stopOpacity="0" />
          </radialGradient>
        </defs>
        <Pines trees={TREELINE} />
        <path
          className="tents-ground"
          d={`M0 214Q${CENTER} 190 ${WIDTH} 214V${HEIGHT}H0Z`}
        />
        {TENTS.map(({ x, y, cloth, at }) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <path d="M0 -62L46 -55L76 0H44Z" fill={cloth[1]} />
            <path d="M0 -62L46 0H-46Z" fill={cloth[0]} />
            <path d="M0 -40L19 0H-19Z" fill="#1b1733" />
            <g className="tent-light" style={{ "--at": at }}>
              <ellipse cy="-8" rx="104" ry="58" fill="url(#tent-glow)" />
              <path d="M0 -40L19 0H-19Z" fill="#ffdc8f" />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
};

export default TentsScene;
