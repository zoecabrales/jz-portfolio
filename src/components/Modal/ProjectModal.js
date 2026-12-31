import React, { useEffect, useRef } from "react";
import "./ProjectModalStyles.css";
import Photo from "../common/Photo";
import { useTheme } from "../../context/ThemeContext";

const ProjectModal = ({ isOpen, onClose, project }) => {
  const { theme } = useTheme();
  const modalRef = useRef(null);
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);

  // Handle modal behavior
  useEffect(() => {
    // Close modal on ESC key press
    const handleEscKey = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    // Find the navbar element
    const navbar = document.querySelector(".header");
    // Read before the body is fixed, which resets it to 0.
    const scrollY = window.scrollY;

    if (isOpen) {
      document.addEventListener("keydown", handleEscKey);
      // Prevent body scrolling when modal is open
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
      document.body.style.top = `-${scrollY}px`;

      // Hide the navbar when modal is open
      if (navbar) {
        navbar.style.display = "none";
      }
    }

    return () => {
      document.removeEventListener("keydown", handleEscKey);
      if (isOpen) {
        document.body.style.overflow = "";
        document.body.style.position = "";
        document.body.style.width = "";
        document.body.style.top = "";
        window.scrollTo({ top: scrollY, behavior: "instant" });

        // Show the navbar again when modal is closed
        if (navbar) {
          navbar.style.display = "";
        }
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const { title, text, tools, screenshots, view, source } = project;

  return (
    <div className={`modal-overlay ${theme}`}>
      <div className="modal-container" ref={modalRef}>
        <button
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>

        <div className="modal-content">
          <h2 className="modal-title">{title}</h2>

          {/* Main Image Display */}
          <div className="modal-image-main">
            {screenshots && screenshots.length > 0 && (
              <Photo
                key={currentImageIndex}
                name={screenshots[currentImageIndex]}
                alt={`${title} screenshot ${currentImageIndex + 1}`}
                sizes="(min-width: 1160px) 1120px, 100vw"
              />
            )}
          </div>

          {/* Thumbnails Row */}
          {screenshots && screenshots.length > 1 && (
            <div className="modal-thumbnails">
              {screenshots.map((screenshot, index) => (
                <button
                  type="button"
                  key={index}
                  className={`thumbnail ${
                    index === currentImageIndex ? "active" : ""
                  }`}
                  onClick={() => setCurrentImageIndex(index)}
                  aria-label={`Show ${title} screenshot ${index + 1}`}
                  aria-pressed={index === currentImageIndex}
                >
                  <Photo name={screenshot} alt="" aria-hidden="true" sizes="80px" />
                </button>
              ))}
            </div>
          )}

          <div className="modal-info">
            <div className="modal-description">
              <h3>Description</h3>
              <p>{text}</p>
            </div>

            <div className="modal-tech">
              <h3>Technologies</h3>
              <p>{tools?.replace(/^Tools Used:\s*/i, "")}</p>
            </div>
          </div>

          {(source || view) && (
            <div className="modal-actions">
              {source && (
                <a
                  href={source}
                  className="btn btn-outline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View code
                </a>
              )}
              {view && (
                <a
                  href={view}
                  className="btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit live site
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
