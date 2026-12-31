import React from "react";
import Pines from "./Pines";
import { HEIGHT, HILLS, WIDTH } from "./scenery";

/**
 * Four rows of hills. They take their colours from the scene around them, and
 * far ones move slower than near ones as its --p goes from 0 to 1.
 * `children` are drawn on the nearest hill.
 */
const Hills = ({ id, children }) =>
  HILLS.map(({ name, path, trees }) => (
    <svg
      key={name}
      className={`hill hill-${name}`}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
    >
      <defs>
        {/* Mist gathers at the foot of each hill. */}
        <linearGradient id={`${id}-${name}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.15" className="hill-top" />
          <stop offset="0.85" className="hill-foot" />
        </linearGradient>
      </defs>
      {trees && <Pines trees={trees} />}
      <path d={path} fill={`url(#${id}-${name})`} />
      {name === "front" && children}
    </svg>
  ));

export default Hills;
