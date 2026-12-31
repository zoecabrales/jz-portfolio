import React from "react";
import Photo from "../common/Photo";

const GAPS = "calc(100vw - 2.5rem)";

/**
 * A project's main screenshot, with its phone screenshot over it if any.
 * `large` is for the top of a case study, where it is the main thing on screen.
 */
const ProjectCover = ({ cover, phone, large }) => {
  const loading = large ? undefined : "lazy";

  return (
    <div className={`cover ${phone ? "has-phone" : ""}`}>
      <Photo
        {...cover}
        loading={loading}
        fetchpriority={large ? "high" : undefined}
        sizes={
          large
            ? `(min-width: 1160px) 1120px, ${GAPS}`
            : `(min-width: 1160px) 675px, (min-width: 900px) 58vw, ${GAPS}`
        }
      />
      {phone && (
        <Photo
          {...phone}
          loading={loading}
          className="cover-phone"
          sizes={`(min-width: 1160px) ${large ? 215 : 130}px, 19vw`}
        />
      )}
    </div>
  );
};

export default ProjectCover;
