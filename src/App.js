import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import Home from "./routes/Home";

import "./index.css";

// Pages from before the site became one page, so old links keep working.
const OLD_PAGES = {
  "/project": "#projects",
  "/work": "#experience",
  "/about": "#about",
  "/certifications": "#certifications",
  "/contact": "#contact",
};

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {Object.entries(OLD_PAGES).map(([path, hash]) => (
        <Route
          key={path}
          path={path}
          element={
            <Navigate
              to={{ pathname: "/", hash }}
              state={{ redirected: true }}
              replace
            />
          }
        />
      ))}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
