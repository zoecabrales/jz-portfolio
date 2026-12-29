import React from "react";

const Fish = ({ x, y, size = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path className="fish-fin" d="M15 0L30 -10Q26 0 30 10Z" />
    <path className="fish-fin" d="M-4 -9Q4 -17 11 -7ZM-2 9Q4 15 9 7Z" />
    <path className="fish-body" d="M-22 0Q-8 -14 18 0Q-8 14 -22 0Z" />
    <path className="fish-stripe" d="M-7 -6.6Q-3 0 -7 6.6L-2 6.8Q2 0 -2 -6.8Z" />
    <circle className="fish-eye" cx="-14" cy="-1.5" r="1.8" />
  </g>
);

const School = () => (
  <g className="sea-life">
    <Fish x={-62} y={-8} />
    <Fish x={-14} y={-30} size={0.8} />
    <Fish x={-6} y={14} size={0.95} />
    <Fish x={44} y={-10} size={0.75} />
    <Fish x={62} y={26} size={0.7} />
  </g>
);

const Turtle = () => (
  <g className="sea-life sea-life-slow">
    <path className="turtle-skin" d="M-26 8Q-44 34 -66 38Q-56 14 -36 0Z" />
    <path className="turtle-skin" d="M-20 -16Q-26 -42 -46 -52Q-46 -28 -34 -10Z" />
    <path className="turtle-skin" d="M34 12Q50 24 62 24Q54 8 40 2ZM36 -10Q50 -20 60 -18Q52 -6 40 0Z" />
    <ellipse className="turtle-skin" cx="-56" cy="-4" rx="14" ry="10" />
    <circle className="fish-eye" cx="-61" cy="-7" r="2" />
    <ellipse className="turtle-shell" rx="44" ry="28" />
    <path className="turtle-plates" d="M-18 -12L0 -18L18 -12V10L0 17L-18 10ZM-18 -12L-34 -16M18 -12L33 -17M-18 10L-33 15M18 10L33 16M0 -18V-28M0 17V28" />
  </g>
);

/** Swims in the space between two projects. */
const SeaLife = ({ index }) => (index % 2 ? <Turtle /> : <School />);

export default SeaLife;
