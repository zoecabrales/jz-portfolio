import React from "react";
import "./FooterStyles.css";

const Footer = () => {
  return (
    <footer className="footer night">
      <p className="page-wrap">
        © {new Date().getFullYear()} Jireh Zoe Cabrales
      </p>
    </footer>
  );
};

export default Footer;
