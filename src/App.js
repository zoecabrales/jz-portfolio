import React, { Suspense, lazy } from "react";
import { Navigate, Route, Routes, useSearchParams } from "react-router-dom";

import Editorial from "./components/Looks/Editorial";
import LookSwitcher from "./components/Looks/LookSwitcher";
import Showcase from "./components/Looks/Showcase";
import Workspace from "./components/Looks/Workspace";
import { LookProvider, useLook } from "./context/LookContext";
import Home from "./routes/Home";
import CaseStudy from "./routes/CaseStudy";

import "./index.css";

// Pages from before the site became one page, so old links keep working.
const OLD_PAGES = {
  "/project": "#projects",
  "/work": "#experience",
  "/about": "#about",
  "/certifications": "#certifications",
  "/contact": "#contact",
};

// Its scenery is only downloaded by visitors who open it.
const Playground = lazy(() => import("./routes/Playground"));

const HOMES = {
  product: <Home />,
  editorial: <Editorial />,
  workspace: <Workspace />,
  components: (
    <Home>
      <Showcase />
    </Home>
  ),
};

// The themes used to be the home page, so /?theme=dive links go to them.
const HomeOrTheme = () => {
  const { look } = useLook();
  const [params] = useSearchParams();
  const theme = params.get("theme");

  return theme === "camp" || theme === "dive" ? (
    <Navigate to={`/playground?theme=${theme}`} replace />
  ) : (
    HOMES[look]
  );
};

const App = () => {
  return (
    <LookProvider>
      <Routes>
        <Route path="/" element={<HomeOrTheme />} />
        <Route path="/projects/:slug" element={<CaseStudy />} />
        <Route
          path="/playground"
          element={
            <Suspense fallback={null}>
              <Playground />
            </Suspense>
          }
        />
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
      <LookSwitcher />
    </LookProvider>
  );
};

export default App;
