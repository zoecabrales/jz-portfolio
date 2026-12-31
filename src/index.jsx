import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import ScrollToSection from "./hooks/ScrollToSection";
import { ThemeProvider } from "./context/ThemeContext";

// Keeps React Router 6's behaviour. Left out, version 6 logs a note about each.
const future = { v7_startTransition: false, v7_relativeSplatPath: false };

createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <BrowserRouter future={future}>
      <ScrollToSection />
      <App />
    </BrowserRouter>
  </ThemeProvider>
);
