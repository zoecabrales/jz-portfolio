import React from "react";

/** A project's main screenshot, with its phone screenshot over it if any. */
const ProjectCover = ({ cover, phone, lazy }) => {
  const loading = lazy ? "lazy" : undefined;

  return (
    <div className={`cover ${phone ? "has-phone" : ""}`}>
      <img {...cover} alt={cover.alt} loading={loading} />
      {phone && (
        <img
          {...phone}
          alt={phone.alt}
          className="cover-phone"
          loading={loading}
        />
      )}
    </div>
  );
};

export default ProjectCover;
