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

// Not "theme": the old site saved "dark" there for every visitor, chosen or not.
const STORAGE_KEY = "camp-theme";

export const ThemeProvider = ({ children }) => {
  // The script in public/index.html has already applied the saved theme.
  const [theme, setTheme] = useState(() =>
    document.body.classList.contains("dark") ? "dark" : "light"
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, theme);
    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
  }, [theme]);

  const toggleTheme = () => {
    document.body.classList.add("theme-fade");
    setTheme((previousTheme) =>
      previousTheme === "dark" ? "light" : "dark"
    );
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
