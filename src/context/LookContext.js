import React, { createContext, useContext, useLayoutEffect, useState } from "react";

/** The designs being compared. "product" is the one that is live. */
export const LOOKS = {
  product: "Product",
  editorial: "Editorial",
  workspace: "Workspace",
  components: "Components",
};
const STORAGE_KEY = "look";

const LookContext = createContext();

export const useLook = () => useContext(LookContext);

/** Takes the design from ?look= in the address, or the last one chosen. */
export const LookProvider = ({ children }) => {
  const [look, setLook] = useState(
    () =>
      [
        new URLSearchParams(window.location.search).get("look"),
        localStorage.getItem(STORAGE_KEY),
      ].find((name) => Object.keys(LOOKS).includes(name)) ?? "product"
  );

  useLayoutEffect(() => {
    localStorage.setItem(STORAGE_KEY, look);
    document.body.classList.add(`look-${look}`);
    return () => document.body.classList.remove(`look-${look}`);
  }, [look]);

  return (
    <LookContext.Provider value={{ look, setLook }}>
      {children}
    </LookContext.Provider>
  );
};
