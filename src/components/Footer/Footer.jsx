import React from "react";
import { useWorld } from "../../context/WorldContext";
import "./FooterStyles.css";

const Footer = () => {
  const { world } = useWorld();

  return (
    <footer className={`footer ${world.sections.contact ?? ""}`}>
      <p className="page-wrap">
        © {new Date().getFullYear()} Jireh Zoe Cabrales
      </p>
    </footer>
  );
};

export default Footer;
