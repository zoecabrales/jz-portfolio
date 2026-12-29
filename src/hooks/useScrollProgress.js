import { useEffect } from "react";

/**
 * Keeps the CSS variable --p on an element at how far the page has scrolled
 * through it: 0 when its top reaches `line`, 1 when its bottom does. `line` is
 * a height in the window, from 0 (top edge) to 1 (bottom edge).
 * With reduced motion --p is never set, so styles use their own fallback.
 */
export default function useScrollProgress(ref, line = 0) {
  useEffect(() => {
    const element = ref.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const { top, height } = element.getBoundingClientRect();
      const progress = (window.innerHeight * line - top) / height;
      element.style.setProperty(
        "--p",
        Math.min(1, Math.max(0, progress)).toFixed(4)
      );
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const stop = () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const start = () => {
      stop();
      if (still.matches) {
        element.style.removeProperty("--p");
        return;
      }
      window.addEventListener("scroll", request, { passive: true });
      window.addEventListener("resize", request);
      update();
    };

    start();
    still.addEventListener("change", start);
    return () => {
      stop();
      still.removeEventListener("change", start);
    };
  }, [ref, line]);
}
