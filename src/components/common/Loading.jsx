import React from "react";

/** Appears only when loading takes a moment, so quick loads don't flicker. */
const Loading = ({ children }) => (
  <p className="page-loading" role="status">
    {children}
  </p>
);

export default Loading;
