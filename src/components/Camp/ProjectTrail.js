import React, { useEffect, useRef, useState } from "react";
import useScrollProgress from "../../hooks/useScrollProgress";
import "./Camp.css";

// Where the trail in DawnScene leaves the last hill, right of the centre.
const START = 90;

/** Measures the project cards and returns the trail that links them. */
const measure = (area) => {
  const box = area.getBoundingClientRect();
  const stops = [...area.querySelectorAll(".project-card")].map((card) => {
    const outer = card.getBoundingClientRect();
    const image = card.querySelector(".project-preview").getBoundingClientRect();
    const text = card.querySelector(".project-card-content").getBoundingClientRect();
    const stacked = text.top >= image.bottom;
    // Beside each other: run between them. Stacked: run down the left margin.
    const x = stacked
      ? outer.left + 9
      : (Math.min(image.right, text.right) + Math.max(image.left, text.left)) / 2;
    return {
      stacked,
      x: x - box.left,
      top: Math.min(image.top, text.top) - box.top,
      bottom: Math.max(image.bottom, text.bottom) - box.top,
      middle: (image.top + image.bottom) / 2 - box.top,
    };
  });
  if (!stops.length) return null;

  const { stacked } = stops[0];
  let [x, y] = stacked ? [stops[0].x, stops[0].top] : [box.width / 2 + START, 0];
  let path = `M${x} ${y}`;
  const curveTo = (nextX, nextY) => {
    const half = (y + nextY) / 2;
    path += `C${x} ${half} ${nextX} ${half} ${nextX} ${nextY}`;
    [x, y] = [nextX, nextY];
  };
  stops.forEach((stop) => {
    curveTo(stop.x, stop.top);
    curveTo(stop.x, stop.bottom);
  });
  if (!stacked) curveTo(box.width / 2, box.height);

  const [from, length] = [stacked ? stops[0].top : 0, y];
  return {
    width: box.width,
    height: box.height,
    stacked,
    path,
    marks: stops.map((stop) => ({
      x: stop.x,
      y: stop.middle,
      at: (stop.middle - from) / (length - from),
    })),
  };
};

/** Wraps the projects and draws a trail between them as the page scrolls. */
const ProjectTrail = ({ children }) => {
  const areaRef = useRef(null);
  const [trail, setTrail] = useState(null);
  useScrollProgress(areaRef, 0.7);

  useEffect(() => {
    const area = areaRef.current;
    const observer = new ResizeObserver(() => setTrail(measure(area)));
    observer.observe(area);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={areaRef} className="trail-area">
      {trail && (
        <svg
          className={`trail ${trail.stacked ? "trail-stacked" : ""}`}
          width={trail.width}
          height={trail.height}
          aria-hidden="true"
        >
          <path className="trail-ahead" d={trail.path} />
          <path className="trail-walked" d={trail.path} pathLength="1" />
          {trail.marks.map(({ x, y, at }) => (
            <g key={at} transform={`translate(${x} ${y})`}>
              <circle className="trail-mark" r="11" />
              <circle className="trail-mark-lit" r="5.5" style={{ "--at": at }} />
            </g>
          ))}
        </svg>
      )}
      {children}
    </div>
  );
};

export default ProjectTrail;
