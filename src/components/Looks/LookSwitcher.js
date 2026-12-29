import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LOOKS, useLook } from "../../context/LookContext";
import "./LookSwitcher.css";

/** For comparing the designs. Take this out before publishing one of them. */
const LookSwitcher = () => {
  const { look, setLook } = useLook();
  const { pathname, search } = useLocation();
  const navigate = useNavigate();

  if (pathname === "/playground") return null;

  const choose = (id) => {
    setLook(id);
    // A ?look= link would win again on reload.
    if (search) navigate(pathname, { replace: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <div className="look-switcher" role="group" aria-label="Compare designs">
      {Object.entries(LOOKS).map(([id, label]) => (
        <button
          key={id}
          type="button"
          aria-pressed={look === id}
          onClick={() => choose(id)}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default LookSwitcher;
