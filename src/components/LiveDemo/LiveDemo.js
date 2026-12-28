import React, { useEffect, useRef, useState } from "react";
import preview from "../../assets/agent-camp.jpg";
import "./LiveDemo.css";
import "../common/SectionHeadingStyles.css";

const DEMO_URL = "https://agent-camp.vercel.app";
// The camp and its side list are too cramped to use below this width.
const WIDE_SCREEN = "(min-width: 741px)";

const LiveDemo = () => {
  const frameRef = useRef(null);
  const [wide, setWide] = useState(() => window.matchMedia(WIDE_SCREEN).matches);
  const [near, setNear] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(WIDE_SCREEN);
    const update = () => setWide(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // The 3D scene is heavy, so it only loads once the visitor gets close to it.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(frameRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="live-demo" aria-labelledby="live-demo-title">
      <div className="live-demo-inner">
        <h2 id="live-demo-title" className="section-heading project-heading">
          Agent Camp
        </h2>
        <p className="live-demo-intro">
          A 3D dashboard I built that shows my Claude Code sessions as animals
          at a campsite: working, waiting for me, or idle. This demo uses sample
          animals.
        </p>

        <div
          ref={frameRef}
          className="live-demo-frame"
          onMouseLeave={() => setActive(false)}
        >
          {wide && near ? (
            <>
              <iframe
                src={DEMO_URL}
                title="Agent Camp live demo"
                className={active ? "" : "is-locked"}
              />
              {/* Until clicked, scrolling moves the page and not the camera. */}
              {!active && (
                <button
                  type="button"
                  className="live-demo-unlock"
                  onClick={() => setActive(true)}
                >
                  <span>Click to explore</span>
                </button>
              )}
            </>
          ) : (
            <img
              src={preview}
              alt="3D forest campsite with animals working, resting and waiting"
            />
          )}
        </div>

        <a
          className="btn live-demo-link"
          href={DEMO_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          {wide ? "Open full screen" : "Try the demo"}
        </a>
      </div>
    </section>
  );
};

export default LiveDemo;
