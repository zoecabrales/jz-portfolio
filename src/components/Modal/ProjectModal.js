import React, { useEffect, useId, useRef, useState } from "react";
import "./ProjectModalStyles.css";
import Photo from "../common/Photo";

const isOutside = (element, { clientX, clientY }) => {
  const box = element.getBoundingClientRect();
  return (
    clientX < box.left ||
    clientX > box.right ||
    clientY < box.top ||
    clientY > box.bottom
  );
};

/**
 * A project's details, shown over the page while mounted. As a native dialog,
 * the browser keeps the keyboard inside it, closes it on Escape and then
 * returns to the button that opened it.
 */
const ProjectModal = ({ onClose, project }) => {
  const dialog = useRef(null);
  const pressedOutside = useRef(false);
  const titleId = useId();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  const { title, text, tools, screenshots, view, source } = project;

  // A click outside must also start there, so that selecting text and letting
  // go outside doesn't close it.
  const handlePointerDown = (event) => {
    pressedOutside.current = isOutside(dialog.current, event);
  };
  const handleClick = (event) => {
    if (
      event.target === dialog.current &&
      pressedOutside.current &&
      isOutside(dialog.current, event)
    ) {
      dialog.current.close();
    }
  };

  return (
    <dialog
      ref={dialog}
      className="modal"
      aria-labelledby={titleId}
      onClose={onClose}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
    >
      <button
        type="button"
        className="modal-close-btn"
        onClick={() => dialog.current.close()}
        aria-label="Close"
      >
        &times;
      </button>

      <div className="modal-content">
        <h2 id={titleId} className="modal-title">
          {title}
        </h2>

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
    </dialog>
  );
};

export default ProjectModal;
