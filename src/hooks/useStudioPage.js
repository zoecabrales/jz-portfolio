import { useLayoutEffect } from "react";

/** Gives a page the main site's colours (body.studio) and its title. */
export default function useStudioPage(title) {
  useLayoutEffect(() => {
    document.body.classList.add("studio");
    return () => document.body.classList.remove("studio");
  }, []);

  useLayoutEffect(() => {
    document.title = title;
  }, [title]);
}
