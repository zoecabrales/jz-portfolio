import React, { useRef } from "react";
import useScrollProgress from "../../hooks/useScrollProgress";
import Stars from "../Scenery/Stars";
import { makeStars } from "../Scenery/random";
import { CENTER, WIDTH } from "./seascape";

const PLANKTON = makeStars(80, 61);
const GLOWS = ["#7fe3e0", "#f59ac0", "#b7a2f5", "#ffd27a"];

// As [distance from the centre, height, size]. They light in this order, with
// the middle ones early so narrow screens see it happen too.
const JELLYFISH = [
  [-96, 150, 1.05],
  [300, 120, 0.85],
  [98, 262, 0.8],
  [-330, 220, 1.2],
  [500, 235, 1.15],
  [-560, 118, 0.75],
  [740, 130, 0.8],
  [-800, 240, 1],
  [980, 250, 1.05],
  [-1080, 140, 0.9],
  [1230, 140, 0.8],
].map(([x, y, size], i) => ({
  x: CENTER + x,
  y,
  size,
  glow: GLOWS[i % GLOWS.length],
  at: 0.34 + i * 0.045,
}));

const Body = () => (
  <>
    <path d="M-46 6C-46 -34 -24 -52 0 -52S46 -34 46 6Q38 -3 30 6Q22 -3 15 6Q7 -3 0 6Q-7 -3 -15 6Q-22 -3 -30 6Q-38 -3 -46 6Z" />
    <path
      className="jellyfish-arms"
      d="M-32 8Q-42 34 -30 56T-34 100M-15 8Q-22 40 -10 68T-14 128M0 8Q8 36 -2 62T4 112M15 8Q24 40 12 70T18 134M32 8Q42 32 32 54T36 96"
    />
  </>
);

/** The deep at the end of About: jellyfish light up on the way down. */
const JellyfishScene = () => {
  const ref = useRef(null);
  useScrollProgress(ref, 1);

  return (
    <div ref={ref} className="jellyfish-scene" aria-hidden="true">
      <Stars stars={PLANKTON} />
      <svg viewBox={`0 0 ${WIDTH} 520`}>
        <defs>
          {GLOWS.map((color, i) => (
            <radialGradient key={color} id={`jelly-glow-${i}`}>
              <stop offset="0" stopColor={color} stopOpacity="0.42" />
              <stop offset="1" stopColor={color} stopOpacity="0" />
            </radialGradient>
          ))}
        </defs>
        {JELLYFISH.map(({ x, y, size, glow, at }, i) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${size})`}>
            <g className="jellyfish" style={{ animationDelay: `${-i * 1.7}s` }}>
              <g className="jellyfish-dim">
                <Body />
              </g>
              <g className="jellyfish-lit" style={{ "--at": at, "--glow": glow }}>
                <circle cy="6" r="130" fill={`url(#jelly-glow-${i % GLOWS.length})`} />
                <Body />
                <path
                  className="jellyfish-shine"
                  d="M-32 -12C-30 -32 -18 -42 -6 -44C-18 -36 -24 -26 -26 -10Z"
                />
              </g>
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
};

export default JellyfishScene;
