import React, { useEffect, useRef, useState } from "react";
import Photo from "../common/Photo";
import { useWorld } from "../../context/WorldContext";
import "./LiveDemo.css";

const DEMO_URL = "https://agent-camp.vercel.app";
// The camp and its side list are too cramped to use below this width.
const WIDE_SCREEN = "(min-width: 741px)";

const LiveDemo = () => {
  const { world } = useWorld();
  const frameRef = useRef(null);
  const [wide, setWide] = useState(() => window.matchMedia(WIDE_SCREEN).matches);
  const [near, setNear] = useState(false);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(WIDE_SCREEN);
    const update = () => setWide(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // The camp sends this once it has drawn. Until then the frame is only sky.
  useEffect(() => {
    const onMessage = ({ origin, data }) => {
      if (origin === DEMO_URL && data === "agent-camp:ready") setReady(true);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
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
    <section
      id="camp"
      className={`page-section ${world.sections.camp ?? ""}`}
      aria-labelledby="live-demo-title"
    >
      {world.LiveDemoBack && <world.LiveDemoBack />}
      <div className="page-wrap">
        <h2 id="live-demo-title" className="section-heading">
          Try Agent Camp
        </h2>
        <p className="section-intro">
          AI is changing how we build software, so I put it to work as my
          assistant while I set the direction and check the results. Agent Camp
          shows my Claude Code sessions as animals at a campsite: working,
          waiting for me, or taking a break. (Sample animals shown.)
        </p>

        <div
          ref={frameRef}
          className={`live-demo-frame ${active ? "is-active" : ""}`}
          onMouseLeave={() => setActive(false)}
        >
          {wide && near && (
            <iframe
              src={`${DEMO_URL}/?embed`}
              title="Agent Camp live demo"
              className={active ? "" : "is-locked"}
            />
          )}
          {!(wide && ready) && (
            <Photo
              name="agent-camp"
              alt="3D forest campsite with animals working, resting and waiting"
              loading="lazy"
              sizes="(min-width: 1160px) 1120px, calc(100vw - 2.5rem)"
            />
          )}
          {/* Until clicked, scrolling moves the page and not the camera. */}
          {wide && ready && !active && (
            <button
              type="button"
              className="live-demo-unlock"
              onClick={() => setActive(true)}
            >
              <span>Click to explore</span>
            </button>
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
