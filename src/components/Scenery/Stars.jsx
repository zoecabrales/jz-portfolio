import React from "react";
import "./Stars.css";

const Stars = ({ stars }) => (
  <div className="stars">
    {stars.map(([x, y, size, delay]) => (
      <i
        key={`${x}-${y}`}
        style={{
          left: `${x}%`,
          top: `${y}%`,
          width: size,
          height: size,
          animationDelay: `-${delay}s`,
        }}
      />
    ))}
  </div>
);

export default Stars;
