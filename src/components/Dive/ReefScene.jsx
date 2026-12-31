import React, { useRef } from "react";
import useScrollProgress from "../../hooks/useScrollProgress";
import { HEIGHT, REEF, SHOAL, WIDTH, coral } from "./seascape";

/** Four kinds of coral and sponge, each `s` tall and growing from 0,0. */
const KINDS = [
  // Branching coral.
  (s) => <path className="growth-lines" d={coral(0, 0, s * 0.36)} />,
  // Tube sponges.
  (s) =>
    [
      [-0.3, 0.62],
      [0.28, 0.74],
      [0, 1],
    ].map(([x, h]) => (
      <g key={x} transform={`translate(${x * s} 0)`}>
        <path
          className="growth-body"
          d={`M${-s * 0.1} 0L${-s * 0.15} ${-s * h}H${s * 0.15}L${s * 0.1} 0Z`}
        />
        <ellipse className="growth-mouth" cy={-s * h} rx={s * 0.15} ry={s * 0.06} />
      </g>
    )),
  // Sea fan.
  (s) => (
    <>
      <path
        className="growth-body"
        d={`M0 0Q${-s * 0.75} ${-s * 0.35} ${-s * 0.5} ${-s * 0.8}Q0 ${-s * 1.25} ${s * 0.5} ${-s * 0.8}Q${s * 0.75} ${-s * 0.35} 0 0Z`}
      />
      <path
        className="growth-detail"
        d={[-0.4, -0.2, 0, 0.2, 0.4]
          .map((x) => `M0 ${-s * 0.12}Q${x * s * 0.8} ${-s * 0.4} ${x * s} ${-s * (0.92 - Math.abs(x) * 0.4)}`)
          .join("")}
      />
    </>
  ),
  // Brain coral.
  (s) => (
    <>
      <path
        className="growth-body"
        d={`M${-s * 0.6} 4Q${-s * 0.62} ${-s * 0.6} 0 ${-s * 0.62}T${s * 0.6} 4Z`}
      />
      <path
        className="growth-detail"
        d={`M${-s * 0.4} ${-s * 0.12}q${s * 0.1} ${-s * 0.16} ${s * 0.2} 0t${s * 0.2} 0t${s * 0.2} 0t${s * 0.18} 0M${-s * 0.28} ${-s * 0.36}q${s * 0.1} ${-s * 0.14} ${s * 0.19} 0t${s * 0.19} 0t${s * 0.17} 0`}
      />
    </>
  ),
];

/** The edge of the reef below the jobs, before it drops into the deep. */
const ReefScene = () => {
  const ref = useRef(null);
  useScrollProgress(ref, 1);

  return (
    <div ref={ref} className="reef-scene" aria-hidden="true">
      {REEF.map(({ name, rock, growths }) => (
        <svg
          key={name}
          className={`reef-layer reef-${name}`}
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        >
          {name === "middle" && <path className="shoal" d={SHOAL} />}
          {growths.map(({ x, y, size, kind, tone }) => (
            <g
              key={x}
              className={`growth growth-${tone}`}
              transform={`translate(${x} ${y})`}
            >
              {KINDS[kind](size)}
            </g>
          ))}
          <path className="reef-rock" d={rock} />
        </svg>
      ))}
    </div>
  );
};

export default ReefScene;
