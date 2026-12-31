import React, { Component } from "react";
import { Link } from "react-router-dom";
import StudioLayout from "./StudioLayout";

/**
 * Shows a message when a page can't be downloaded: the connection dropped, or
 * the tab is older than the latest release. Reloading fixes both, as it also
 * gets the new file names.
 */
class LoadBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <StudioLayout title="Page didn’t load | Jireh Zoe Cabrales">
        <section className="studio-wrap case-header" role="alert">
          <h1>This page didn’t load</h1>
          <p className="lead">
            Your connection may have dropped, or the site was just updated.
          </p>
          <div className="actions">
            <button
              type="button"
              className="btn"
              onClick={() => window.location.reload()}
            >
              Try again
            </button>
            <Link to="/" className="btn btn-outline">
              Go to the home page
            </Link>
          </div>
        </section>
      </StudioLayout>
    );
  }
}

export default LoadBoundary;
