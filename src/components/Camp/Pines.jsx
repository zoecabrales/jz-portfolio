import React from "react";

const Pines = ({ trees }) => (
  <>
    <path className="pine-trunk" d={trees.trunk} />
    <path className="pine-light" d={trees.light} />
    <path className="pine-dark" d={trees.dark} />
  </>
);

export default Pines;
