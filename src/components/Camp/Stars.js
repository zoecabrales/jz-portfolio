import React from "react";

const Stars = ({ stars }) => (
  <div className="camp-stars">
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
