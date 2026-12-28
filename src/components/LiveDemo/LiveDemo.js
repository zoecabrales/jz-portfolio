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
          AI is changing how we build software, and we can’t just watch it
          happen. We have to adapt, and put AI to work as our assistant and
          tool, while we still set the direction and check the results.
        </p>
        <p className="live-demo-intro">
          Agent Camp is how I keep an eye on that teamwork. I built it to show
          my Claude Code sessions as animals at a campsite: busy at the
          workbench, waiting for me by the cabin, or taking a break. The animals
          below are samples.
        </p>

        <div
          ref={frameRef}
          className="live-demo-frame"
          onMouseLeave={() => setActive(false)}
        >
          {wide && near ? (
            <>
              <iframe
                src={`${DEMO_URL}/?embed`}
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

        {!wide && (
          <a
            className="btn live-demo-link"
            href={`${DEMO_URL}/?embed`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Try the demo
          </a>
        )}
      </div>
    </section>
  );
};

export default LiveDemo;
