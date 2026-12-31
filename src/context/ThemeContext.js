import React, { createContext, useContext, useState, useEffect } from 'react';

// Create the Theme Context
const ThemeContext = createContext();

// Custom hook to use the ThemeContext
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Holds only a theme the visitor chose. Not "theme" or "camp-theme": older
// versions saved their default there for everyone.
const STORAGE_KEY = "color-theme";

export const ThemeProvider = ({ children }) => {
  // The script in public/index.html has already applied the saved theme.
  const [theme, setTheme] = useState(() =>
    document.body.classList.contains("light") ? "light" : "dark"
  );

  useEffect(() => {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.body.classList.add("theme-fade");
    setTheme(nextTheme);
    try {
      localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // Storage is blocked, so the choice lasts until the page is closed.
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
