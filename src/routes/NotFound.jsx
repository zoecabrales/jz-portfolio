import React from "react";
import { Link } from "react-router-dom";
import StudioLayout from "../components/Studio/StudioLayout";

/** Vercel sends this page with status 404, from the 404.html in pages.mjs. */
const NotFound = () => (
  <StudioLayout title="Page not found | Jireh Zoe Cabrales">
    <section className="studio-wrap case-header">
      <h1>Page not found</h1>
      <p className="lead">
        The address may be mistyped, or the page may have moved.
      </p>
      <div className="actions">
        <Link to="/" className="btn">
          Go to the home page
        </Link>
        <Link to="/#projects" className="btn btn-outline">
          See my projects
        </Link>
      </div>
    </section>
  </StudioLayout>
);

export default NotFound;
