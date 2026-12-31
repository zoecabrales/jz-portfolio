import React from "react";
import Stars from "../Scenery/Stars";
import { makeStars } from "../Scenery/random";
import {
  FAR_ISLANDS,
  HEIGHT,
  HORIZON,
  LINE_X,
  NEAR_ISLANDS,
  PALM_LEAVES,
  PALM_TRUNKS,
  WIDTH,
  wave,
} from "./seascape";

const STARS = makeStars(70, 23);
const BOX = `0 0 ${WIDTH} ${HEIGHT}`;

/** A bangka: a slim Filipino boat with an outrigger on each side. */
const Bangka = () => (
  <g transform={`translate(${LINE_X + 34} 206)`}>
    <g className="bangka">
      <path className="bangka-mast" d="M4 -2V-112" />
      <path className="bangka-sail" d="M9 -108Q74 -62 78 -18L9 -14Z" />
      <path className="bangka-stripe" d="M9 -76Q46 -58 65 -52L73 -36Q40 -44 9 -48Z" />
      <path className="bangka-jib" d="M0 -100Q-34 -54 -62 -16L0 -14Z" />
      <path className="bangka-hull" d="M-112 -20Q-84 -4 -60 -4H66Q92 -6 116 -24Q104 14 62 17H-58Q-98 14 -112 -20Z" />
      <path className="bangka-trim" d="M-105 -12Q-84 1 -60 2H66Q92 0 110 -14" />
      <path className="bangka-arm" d="M-46 0Q-52 20 -58 25M48 0Q54 20 60 25" />
      <path className="bangka-float" d="M-104 23Q-90 28 -70 28H72Q92 28 106 22" />
    </g>
  </g>
);

/** The surface of the sea behind the intro. Reads --p from around it. */
const SurfaceScene = () => (
  <div className="surface" aria-hidden="true">
    <Stars stars={STARS} />
    <div className="surface-sun" />
    <svg className="surface-cloud surface-cloud-1" viewBox="0 0 260 60">
      <path d="M20 52a16 16 0 0 1 6-31 34 34 0 0 1 58-8 26 26 0 0 1 44 8 30 30 0 0 1 52 2 18 18 0 0 1 32 6 12 12 0 0 1 22 23Z" />
    </svg>
    <svg className="surface-cloud surface-cloud-2" viewBox="0 0 260 60">
      <path d="M20 52a16 16 0 0 1 6-31 34 34 0 0 1 58-8 26 26 0 0 1 44 8 30 30 0 0 1 52 2 18 18 0 0 1 32 6 12 12 0 0 1 22 23Z" />
    </svg>
    <svg className="sea sea-far" viewBox={BOX}>
      <path className="island-far" d={FAR_ISLANDS} />
      <path className="island-near" d={NEAR_ISLANDS} />
      <path className="palm-trunk" d={PALM_TRUNKS} />
      <path className="palm-leaves" d={PALM_LEAVES} />
      <rect className="sea-water" y={HORIZON} width={WIDTH} height={HEIGHT} />
    </svg>
    <svg className="sea sea-mid" viewBox={BOX}>
      <path className="sea-water swell" d={wave(158, 7, 160)} />
    </svg>
    <svg className="sea sea-near" viewBox={BOX}>
      <path className="anchor-line" d={`M${LINE_X} 214V${HEIGHT + 10}`} />
      <Bangka />
      <path className="sea-water swell" d={wave(222, 10, 240)} />
    </svg>
    <svg className="sea sea-front" viewBox={BOX}>
      <path className="sea-water swell" d={wave(284, 15, 320)} />
      <path className="anchor-line" d={`M${LINE_X} 294V${HEIGHT}`} />
    </svg>
  </div>
);

export default SurfaceScene;
