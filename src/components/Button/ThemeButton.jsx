import React from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";

const ThemeToggleButton = () => {
  const { toggleTheme, theme } = useTheme();
  const Icon = theme === "dark" ? FaSun : FaMoon;

  return (
    <button
      type="button"
      className="header-button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      <Icon size={18} aria-hidden="true" />
    </button>
  );
};

export default ThemeToggleButton;
