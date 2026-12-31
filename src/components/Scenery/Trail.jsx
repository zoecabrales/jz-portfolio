import React, { useEffect, useRef, useState } from "react";
import useScrollProgress from "../../hooks/useScrollProgress";
import "./Trail.css";

// The trail's place in the left margin on narrow screens; its marks need 13.
const MARGIN_X = 13;
// Where each world's intro hands the trail over, right of the centre.
const START = 90;

/** Builds a path that always leaves and arrives heading straight down. */
const makePath = (x, y) => {
  const path = {
    d: `M${x} ${y}`,
    from: y,
    to: y,
    curveTo(nextX, nextY) {
      const half = (y + nextY) / 2;
      path.d += `C${x} ${half} ${nextX} ${half} ${nextX} ${nextY}`;
      [x, y] = [nextX, nextY];
      path.to = y;
    },
  };
  return path;
};

/** Between the picture and the text of each project. */
export const alongProjects = (area) => {
  const box = area.getBoundingClientRect();
  const stops = [...area.querySelectorAll(".project-card")].map((card) => {
    const outer = card.getBoundingClientRect();
    const image = card.querySelector(".project-preview").getBoundingClientRect();
    const text = card.querySelector(".project-card-content").getBoundingClientRect();
    const narrow = text.top >= image.bottom;
    // Beside each other: run between them. Stacked: run down the left margin.
    const x = narrow
      ? outer.left + MARGIN_X
      : (Math.min(image.right, text.right) + Math.max(image.left, text.left)) / 2;
    return {
      narrow,
      x: x - box.left,
      top: Math.min(image.top, text.top) - box.top,
      bottom: Math.max(image.bottom, text.bottom) - box.top,
      y: (image.top + image.bottom) / 2 - box.top,
    };
  });
  if (!stops.length) return null;

  const { narrow } = stops[0];
  const path = narrow
    ? makePath(stops[0].x, stops[0].top)
    : makePath(box.width / 2 + START, 0);
  stops.forEach((stop) => {
    path.curveTo(stop.x, stop.top);
    path.curveTo(stop.x, stop.bottom);
  });
  if (!narrow) path.curveTo(box.width / 2, box.height);
  const gaps = stops
    .slice(1)
    .map((stop, i) => (stops[i].bottom + stop.top) / 2);
  return { path, narrow, stops, gaps };
};

/** Down the left of the jobs, swinging from side to side past each sign. */
export const alongJobs = (area) => {
  const box = area.getBoundingClientRect();
  const jobs = [...area.querySelectorAll(".experience-item")];
  if (!jobs.length) return null;

  const space = parseFloat(getComputedStyle(jobs[0]).paddingLeft);
  const narrow = space < 60;
  const stops = jobs.map((job, i) => {
    const sign = job.querySelector(".experience-company").getBoundingClientRect();
    return {
      x: narrow ? MARGIN_X : i % 2 ? space - 50 : 24,
      y: (sign.top + sign.bottom) / 2 - box.top,
    };
  });
  const path = makePath(narrow ? MARGIN_X : space / 2, 0);
  stops.forEach(({ x, y }) => path.curveTo(x, y));
  path.curveTo(narrow ? MARGIN_X : space / 2, box.height);
  return { path, narrow, stops };
};

/**
 * Draws a trail through its children as the page scrolls. `measure` gets the
 * wrapper and returns the path and its stops; use one of the two above. `Gap` is
 * drawn halfway between stops, on alternate sides, with its number as `index`.
 * `stopLabel` gives the text beside each stop where there is room for it.
 */
const Trail = ({ measure, className, Gap, stopLabel, children }) => {
  const areaRef = useRef(null);
  const [trail, setTrail] = useState(null);
  useScrollProgress(areaRef, 0.7);

  useEffect(() => {
    const area = areaRef.current;
    const observer = new ResizeObserver(() => {
      const { width, height } = area.getBoundingClientRect();
      const route = measure(area);
      setTrail(route && { ...route, width, height });
    });
    observer.observe(area);
    return () => observer.disconnect();
  }, [measure]);

  return (
    <div ref={areaRef} className={`trail-area ${className ?? ""}`}>
      {trail && (
        <svg
          className={`trail ${trail.narrow ? "trail-narrow" : ""}`}
          width={trail.width}
          height={trail.height}
          aria-hidden="true"
        >
          <path className="trail-ahead" d={trail.path.d} />
          <path className="trail-walked" d={trail.path.d} pathLength="1" />
          {Gap &&
            trail.gaps?.map((y, index) => (
              <g
                key={y}
                transform={`translate(${trail.width * (index % 2 ? 0.24 : 0.76)} ${y}) scale(${trail.narrow ? 0.6 : 1})`}
              >
                <Gap index={index} />
              </g>
            ))}
          {trail.stops.map(({ x, y }, index) => (
            <g key={y} transform={`translate(${x} ${y})`}>
              <circle className="trail-mark" r="11" />
              <circle
                className="trail-mark-lit"
                r="5.5"
                style={{
                  "--at": (y - trail.path.from) / (trail.path.to - trail.path.from),
                }}
              />
              {stopLabel && !trail.narrow && (
                <text
                  className="trail-label"
                  x={index % 2 ? -22 : 22}
                  y="5"
                  textAnchor={index % 2 ? "end" : "start"}
                >
                  {stopLabel(index)}
                </text>
              )}
            </g>
          ))}
        </svg>
      )}
      {children}
    </div>
  );
};

export default Trail;
