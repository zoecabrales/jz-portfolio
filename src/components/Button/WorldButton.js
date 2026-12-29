import React from "react";
import { WORLDS, useWorld } from "../../context/WorldContext";

const WorldButton = () => {
  const { nextId, switchWorld } = useWorld();
  const { label, Icon } = WORLDS[nextId];

  return (
    <button
      type="button"
      className="header-button"
      onClick={switchWorld}
      aria-label={`Switch to the ${label} theme`}
      title={`Switch to the ${label} theme`}
    >
      <Icon size={20} aria-hidden="true" />
    </button>
  );
};

export default WorldButton;
