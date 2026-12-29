import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./Showcase.css";

// Made-up bills, only here to give the pieces something to show.
const BILLS = [
  { name: "Internet", due: 5, amount: 1699 },
  { name: "Rent", due: 1, amount: 14500 },
  { name: "Electricity", due: 18, amount: 3240 },
  { name: "Water", due: 22, amount: 560 },
  { name: "Phone plan", due: 15, amount: 999 },
];
const COLUMNS = [
  { key: "name", label: "Bill" },
  { key: "due", label: "Due day" },
  { key: "amount", label: "Amount" },
];
const peso = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});

const SortableTable = () => {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState({ key: "due", down: false });

  const rows = BILLS.filter(({ name }) =>
    name.toLowerCase().includes(query.trim().toLowerCase())
  ).sort((a, b) => {
    const order =
      sort.key === "name"
        ? a.name.localeCompare(b.name)
        : a[sort.key] - b[sort.key];
    return sort.down ? -order : order;
  });

  return (
    <>
      <label htmlFor="bill-filter">Filter bills</label>
      <input
        id="bill-filter"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <table>
        <thead>
          <tr>
            {COLUMNS.map(({ key, label }) => {
              const on = sort.key === key;
              return (
                <th
                  key={key}
                  scope="col"
                  aria-sort={
                    on ? (sort.down ? "descending" : "ascending") : undefined
                  }
                >
                  <button
                    type="button"
                    onClick={() => setSort({ key, down: on && !sort.down })}
                  >
                    {label}{" "}
                    <span aria-hidden="true">
                      {on ? (sort.down ? "↓" : "↑") : ""}
                    </span>
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ name, due, amount }) => (
            <tr key={name}>
              <td>{name}</td>
              <td>{due}</td>
              <td>{peso.format(amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!rows.length && (
        <p className="muted" role="status">
          No bill matches “{query}”.
        </p>
      )}
    </>
  );
};

const CHECKS = {
  name: (value) => (value.trim() ? "" : "Enter a name for the bill."),
  amount: (value) =>
    Number(value) > 0 ? "" : "Enter an amount above zero, such as 500.",
};

const CheckedForm = () => {
  const [values, setValues] = useState({ name: "", amount: "" });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState("");
  const formRef = useRef(null);

  const field = (id, label, props) => (
    <>
      <label htmlFor={`bill-${id}`}>{label}</label>
      <input
        id={`bill-${id}`}
        name={id}
        value={values[id]}
        aria-invalid={Boolean(errors[id])}
        aria-describedby={errors[id] ? `bill-${id}-error` : undefined}
        onChange={(event) => {
          const { value } = event.target;
          setValues({ ...values, [id]: value });
          setSaved("");
          // An error goes away as soon as it is fixed.
          if (errors[id]) setErrors({ ...errors, [id]: CHECKS[id](value) });
        }}
        {...props}
      />
      {errors[id] && (
        <p id={`bill-${id}-error`} className="show-error">
          {errors[id]}
        </p>
      )}
    </>
  );

  const submit = (event) => {
    event.preventDefault();
    const found = Object.fromEntries(
      Object.entries(CHECKS).map(([id, check]) => [id, check(values[id])])
    );
    setErrors(found);
    const firstWrong = Object.keys(found).find((id) => found[id]);
    if (firstWrong) {
      formRef.current.elements[firstWrong].focus();
      return;
    }
    setSaved(`${values.name.trim()}, ${peso.format(values.amount)}, looks good.`);
    setValues({ name: "", amount: "" });
  };

  return (
    <form ref={formRef} onSubmit={submit} noValidate>
      {field("name", "Bill name", { autoComplete: "off" })}
      {field("amount", "Amount in pesos", { inputMode: "decimal" })}
      <button type="submit" className="btn">
        Check bill
      </button>
      <p role="status">{saved}</p>
    </form>
  );
};

const STATES = ["Loading", "Loaded", "Empty", "Error"];

const RequestStates = () => {
  const [state, setState] = useState("Loaded");

  // "Try again" loads for a moment, as a real request would.
  const [retrying, setRetrying] = useState(false);
  useEffect(() => {
    if (!retrying) return undefined;
    const timer = setTimeout(() => {
      setState("Loaded");
      setRetrying(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, [retrying]);

  const choose = (next) => {
    setRetrying(false);
    setState(next);
  };

  return (
    <>
      <div className="show-tabs" role="group" aria-label="State to show">
        {STATES.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={state === name}
            onClick={() => choose(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="show-state" aria-live="polite">
        {state === "Loading" && (
          <>
            <span className="sr-only">Loading bills</span>
            <div className="show-bone" />
            <div className="show-bone" />
            <div className="show-bone" />
          </>
        )}
        {state === "Loaded" && (
          <ul>
            {BILLS.slice(0, 3).map(({ name, amount }) => (
              <li key={name}>
                {name} <span>{peso.format(amount)}</span>
              </li>
            ))}
          </ul>
        )}
        {state === "Empty" && (
          <p>
            <strong>Nothing due this week</strong>
            <br />
            Bills you add will show here.
          </p>
        )}
        {state === "Error" && (
          <>
            <p>
              <strong>Your bills didn’t load</strong>
              <br />
              Check your connection, then try again.
            </p>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setState("Loading");
                setRetrying(true);
              }}
            >
              Try again
            </button>
          </>
        )}
      </div>
    </>
  );
};

const UndoList = () => {
  const [items, setItems] = useState(BILLS.slice(0, 3));
  const [removed, setRemoved] = useState(null);
  const [restored, setRestored] = useState(null);
  const nextFocus = useRef(null);

  // The pressed button is gone, so keyboard users continue from Undo, or from
  // the row that came back.
  useLayoutEffect(() => {
    if (removed || restored) nextFocus.current?.focus({ preventScroll: true });
  }, [removed, restored]);

  return (
    <>
      <ul className="show-rows">
        {items.map((item, index) => (
          <li key={item.name}>
            {item.name}
            <button
              ref={!removed && item === restored ? nextFocus : undefined}
              type="button"
              className="text-link"
              aria-label={`Remove ${item.name}`}
              onClick={() => {
                setItems(items.filter((other) => other !== item));
                setRemoved({ item, index });
                setRestored(null);
              }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      {removed && (
        <p className="show-toast" role="status">
          {removed.item.name} removed
          <button
            ref={nextFocus}
            type="button"
            onClick={() => {
              const next = [...items];
              next.splice(removed.index, 0, removed.item);
              setItems(next);
              setRestored(removed.item);
              setRemoved(null);
            }}
          >
            Undo
          </button>
        </p>
      )}
    </>
  );
};

const PIECES = [
  {
    title: "Sort and filter",
    note: "Real table markup, so screen readers announce the sort order.",
    Piece: SortableTable,
  },
  {
    title: "Form with clear errors",
    note: "Submit it empty: each error says how to fix it. Nothing is sent.",
    Piece: CheckedForm,
  },
  {
    title: "Every state of a request",
    note: "Loading, empty and error screens get the same care as the good one.",
    Piece: RequestStates,
  },
  {
    title: "Undo instead of “Are you sure?”",
    note: "Removing is quick, and a mistake is easy to take back.",
    Piece: UndoList,
  },
];

/** Small working interface pieces to try, on sample data. */
const Showcase = () => (
  <section id="components" className="studio-wrap studio-section">
    <h2>Try the details</h2>
    <p className="muted">
      Working pieces like the ones in my apps, with sample data. Use a mouse,
      touch or only the keyboard.
    </p>
    <div className="show-grid">
      {PIECES.map(({ title, note, Piece }) => (
        <div key={title} className="show-piece">
          <h3>{title}</h3>
          <p className="muted">{note}</p>
          <Piece />
        </div>
      ))}
    </div>
  </section>
);

export default Showcase;
