import React from "react";
import "./Camp.css";

/** Midday clouds, drifting behind the live camp. */
const Clouds = () => (
  <div className="clouds" aria-hidden="true">
    {[1, 2, 3, 4].map((n) => (
      <svg key={n} className={`cloud cloud-${n}`} viewBox="0 0 200 80">
        <path d="M34 72a26 26 0 0 1 2-52 40 40 0 0 1 74-6 32 32 0 0 1 48 20 20 20 0 0 1 6 38Z" />
      </svg>
    ))}
  </div>
);

export default Clouds;
