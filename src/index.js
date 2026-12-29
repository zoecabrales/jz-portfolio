import React from "react";
import ReactDOM from "react-dom";
import "./index.css";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import ScrollToSection from "./hooks/ScrollToSection";
import { ThemeProvider } from "./context/ThemeContext";
import { WorldProvider, loadFirstWorld } from "./context/WorldContext";

// const root = ReactDOM.createRoot(document.getElementById("root"));

// The scenery comes first, so the page never jumps when it arrives.
loadFirstWorld().then((firstWorld) =>
  ReactDOM.render(
    <ThemeProvider>
      <WorldProvider firstWorld={firstWorld}>
        <BrowserRouter>
          <ScrollToSection />
          <App />
        </BrowserRouter>
      </WorldProvider>
    </ThemeProvider>,
    document.getElementById("root")
  )
);
