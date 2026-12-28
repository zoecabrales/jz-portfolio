import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// Scrolls to the section named in the URL hash, or to the top without one.
export default function ScrollToSection() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const isFirstRender = useRef(true);

  useEffect(() => {
    const isFirst = isFirstRender.current;
    isFirstRender.current = false;

    // The browser restores the position itself on back, forward and reload.
    if (navigationType === "POP" && !(isFirst && location.hash)) return;

    const jump =
      isFirst ||
      location.state?.redirected ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = jump ? "instant" : "smooth";
    const section = document.getElementById(location.hash.slice(1));

    if (section) {
      section.scrollIntoView({ behavior });
    } else {
      window.scrollTo({ top: 0, behavior });
    }
  }, [location, navigationType]);

  return null;
}
