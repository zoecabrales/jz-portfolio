import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import CertData from "../data/CertData";
import ExpCardData from "../data/ExpCardData";
import caseStudies from "../data/caseStudies";
import { EMAIL, RESUME_URL } from "../data/links";

// `words` are searched along with the label but not shown.
const ITEMS = [
  ...caseStudies.map(({ slug, title, facts, summary }) => ({
    label: title,
    kind: "Project",
    words: `${facts.Stack} ${summary}`,
    to: `/projects/${slug}`,
  })),
  ...ExpCardData.map(({ company, role, project, duties }) => ({
    label: `${role}, ${company}`,
    kind: "Experience",
    words: `${project} ${duties.join(" ")}`,
    to: "/#experience",
  })),
  ...CertData.map(({ title, link }) => ({
    label: title,
    kind: "Certificate",
    words: "Udemy",
    href: link,
  })),
  { label: "View resume", kind: "Action", words: "cv", href: RESUME_URL },
  {
    label: "Send an email",
    kind: "Action",
    words: "contact hire",
    href: `mailto:${EMAIL}`,
  },
];

/** Search over the whole portfolio. Call `open()` on its ref to show it. */
const QuickSearch = forwardRef((_, ref) => {
  const dialogRef = useRef(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const navigate = useNavigate();

  useImperativeHandle(ref, () => ({
    open: () => {
      if (dialogRef.current.open) return;
      setQuery("");
      setActive(0);
      dialogRef.current.showModal();
    },
  }));

  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = ITEMS.filter(({ label, kind, words }) => {
    const text = `${label} ${kind} ${words}`.toLowerCase();
    return terms.every((term) => text.includes(term));
  });

  const choose = ({ to, href }) => {
    dialogRef.current.close();
    if (to) navigate(to);
    else if (href.startsWith("mailto:")) window.location.href = href;
    else window.open(href, "_blank", "noopener,noreferrer");
  };

  const onKeyDown = (event) => {
    if (!results.length) return;
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step) {
      event.preventDefault();
      const next = (active + step + results.length) % results.length;
      setActive(next);
      document
        .getElementById(`quick-${next}`)
        ?.scrollIntoView({ block: "nearest" });
    } else if (event.key === "Enter") {
      event.preventDefault();
      choose(results[active]);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="quick"
      aria-label="Search the portfolio"
      onClick={(event) =>
        event.target === dialogRef.current && dialogRef.current.close()
      }
    >
      <div className="quick-box">
        <input
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="quick-results"
          aria-activedescendant={results.length ? `quick-${active}` : undefined}
          aria-label="Search projects, jobs and skills"
          placeholder="Search projects, jobs and skills"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
        />
        <ul id="quick-results" role="listbox" aria-label="Results">
          {results.map((item, index) => (
            <li
              key={item.label}
              id={`quick-${index}`}
              role="option"
              aria-selected={index === active}
              onMouseMove={() => setActive(index)}
              onClick={() => choose(item)}
            >
              {item.label}
              <span className="muted">{item.kind}</span>
            </li>
          ))}
        </ul>
        {!results.length && (
          <p className="muted" role="status">
            Nothing matches “{query}”. Try “React” or “Firebase”.
          </p>
        )}
      </div>
    </dialog>
  );
});

export default QuickSearch;
