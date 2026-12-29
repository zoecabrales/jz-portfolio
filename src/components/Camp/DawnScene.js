import React from "react";
import Pines from "./Pines";
import Stars from "./Stars";
import { CENTER, HEIGHT, HILLS, WIDTH, front, makeStars } from "./scenery";
import "./Camp.css";

const STARS = makeStars(60, 7);
const TENT_X = CENTER + 400;
const TENT_Y = front(TENT_X) + 12;
const TRAIL_TOP = front(CENTER + 20) + 1;

/** The hills behind the intro. Reads --p from the section around it. */
const DawnScene = () => (
  <div className="dawn" aria-hidden="true">
    <div className="dawn-sky" />
    <div className="dawn-sky dawn-sky-later" />
    <Stars stars={STARS} />
    <div className="dawn-sun" />
    {HILLS.map(({ name, path, trees }) => (
      <svg
        key={name}
        className={`dawn-hill dawn-${name}`}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      >
        <defs>
          {/* Mist gathers at the foot of each hill. */}
          <linearGradient id={`mist-${name}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.15" className="hill-top" />
            <stop offset="0.85" className="hill-foot" />
          </linearGradient>
        </defs>
        {trees && <Pines trees={trees} />}
        <path d={path} fill={`url(#mist-${name})`} />
        {name === "front" && (
          <>
            <path
              className="camp-trail-fill"
              d={`M${CENTER + 16} ${TRAIL_TOP}C${CENTER + 10} ${TRAIL_TOP + 22} ${CENTER + 78} ${HEIGHT - 26} ${CENTER + 77} ${HEIGHT}H${CENTER + 103}C${CENTER + 104} ${HEIGHT - 30} ${CENTER + 24} ${TRAIL_TOP + 20} ${CENTER + 24} ${TRAIL_TOP}Z`}
            />
            <g transform={`translate(${TENT_X} ${TENT_Y})`}>
              <path className="tent-side" d="M0 -62L58 -54L96 0H44Z" />
              <path className="tent-front" d="M0 -62L46 0H-46Z" />
              <path className="tent-door" d="M0 -40L19 0H-19Z" />
            </g>
          </>
        )}
      </svg>
    ))}
  </div>
);

export default DawnScene;
