import React, { useState } from "react";
import "./WorkCardStyles.css";
import Photo from "../../common/Photo";
import ProjectModal from "../../Modal/ProjectModal";

const WorkCard = ({
  imgsrc,
  cover,
  screenshots,
  category,
  title,
  summary,
  text,
  view,
  tools,
  source,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const previewImage = imgsrc || cover || screenshots?.[0];
  const projectScreenshots = screenshots?.length
    ? cover
      ? [cover, ...screenshots.filter((screenshot) => screenshot !== cover)]
      : screenshots
    : previewImage
      ? [previewImage]
      : [];
  const technologies = tools
    ?.replace(/^Tools Used:\s*/i, "")
    .split(",")
    .map((technology) => technology.trim())
    .filter(Boolean);
  const sourceUrl = source && source !== "#" ? source : null;
  const viewUrl = view && view !== "#" ? view : null;

  return (
    <>
      <article
        className={`project-card ${
          category?.startsWith("Mobile") ? "mobile-project" : ""
        }`}
      >
        {previewImage && (
          <div className="project-preview">
            <Photo
              className="project-image"
              name={previewImage}
              alt={`${title} preview`}
              loading="lazy"
              sizes="(min-width: 741px) 600px, calc(100vw - 2.5rem)"
            />
          </div>
        )}
        <div className="project-card-content">
          {category && <p className="project-category">{category}</p>}
          <h3 className="project-title">{title}</h3>
          <p className="project-description">{summary || text}</p>
          {technologies?.length > 0 && (
            <ul className="project-technologies" aria-label="Technologies used">
              {technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          )}
          <div className="project-card-actions">
            <button
              type="button"
              className="btn btn-outline"
              onClick={(e) => {
                e.stopPropagation();
                setIsModalOpen(true);
              }}
            >
              More details
            </button>
            {sourceUrl && (
              <a
                href={sourceUrl}
                className="text-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${title} source code`}
              >
                Code
              </a>
            )}
            {viewUrl && (
              <a
                href={viewUrl}
                className="text-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${title} live site`}
              >
                Live site
              </a>
            )}
          </div>
        </div>
      </article>

      {/* Project Modal */}
      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        project={{
          title,
          text,
          tools,
          screenshots: projectScreenshots,
          view: viewUrl,
          source: sourceUrl,
        }}
      />
    </>
  );
};

export default WorkCard;
