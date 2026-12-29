import React from "react";
import { Navigate, useParams } from "react-router-dom";
import Workspace from "../components/Looks/Workspace";
import CaseStudyArticle from "../components/Studio/CaseStudyArticle";
import StudioLayout from "../components/Studio/StudioLayout";
import caseStudies from "../components/data/caseStudies";
import { useLook } from "../context/LookContext";

const CaseStudy = () => {
  const { slug } = useParams();
  const { look } = useLook();
  const project = caseStudies.find((item) => item.slug === slug);

  if (!project) return <Navigate to="/#projects" replace />;
  if (look === "workspace") return <Workspace project={project} />;

  return (
    <StudioLayout title={`${project.title} | Jireh Zoe Cabrales`}>
      <CaseStudyArticle key={slug} project={project} />
    </StudioLayout>
  );
};

export default CaseStudy;
