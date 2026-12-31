import React, { useEffect, useReducer } from "react";
import { peso } from "./format";

const BILLS = [
  { id: "rent", name: "Rent", amount: 14500 },
  { id: "internet", name: "Internet", amount: 1699 },
  { id: "power", name: "Electricity", amount: 3240 },
  { id: "water", name: "Water", amount: 560 },
];
const nameOf = (id) => BILLS.find((bill) => bill.id === id).name;

const NETWORKS = ["Online", "Unstable", "Offline", "Refusing"];
const TRIES = 3;
const LOG_LINES = 4;

/**
 * `server` is what has really been saved. `queue` holds changes on their way,
 * oldest first. The screen shows the server with the queue on top, so undoing
 * a refused change is only a matter of dropping it from the queue.
 */
const START = {
  server: {},
  queue: [],
  network: "Online",
  log: [],
  nextKey: 1,
};

const write = (state, text) => ({
  ...state,
  log: [{ key: state.nextKey, text }, ...state.log].slice(0, LOG_LINES),
  nextKey: state.nextKey + 1,
});

const shownPaid = ({ server, queue }, id) =>
  queue.reduce(
    (paid, change) => (change.id === id ? change.paid : paid),
    Boolean(server[id])
  );

const reducer = (state, action) => {
  const { server, queue, network } = state;

  if (action.type === "network") {
    return write(
      { ...state, network: action.network },
      `Connection: ${action.network.toLowerCase()}`
    );
  }

  if (action.type === "toggle") {
    const { id } = action;
    // A change that has not been sent yet is simply taken back.
    const waiting = queue.findIndex(
      (change, index) =>
        change.id === id && (index > 0 || network === "Offline")
    );
    if (waiting >= 0) {
      return write(
        { ...state, queue: queue.filter((_, index) => index !== waiting) },
        `${nameOf(id)}: change taken back before sending`
      );
    }
    const change = {
      key: state.nextKey,
      id,
      paid: !shownPaid(state, id),
      tries: 0,
    };
    return { ...state, queue: [...queue, change], nextKey: state.nextKey + 1 };
  }

  // The made-up server has answered the oldest change.
  const [change, ...rest] = queue;
  const name = nameOf(change.id);
  if (network === "Unstable" && change.tries < TRIES - 1) {
    return write(
      { ...state, queue: [{ ...change, tries: change.tries + 1 }, ...rest] },
      `${name}: no answer, trying again`
    );
  }
  if (network === "Refusing") {
    // Later changes to the same bill were built on this one, so they go too.
    return write(
      { ...state, queue: rest.filter(({ id }) => id !== change.id) },
      `${name}: refused, so the tick was put back`
    );
  }
  return write(
    { ...state, server: { ...server, [change.id]: change.paid }, queue: rest },
    `${name}: saved as ${change.paid ? "paid" : "unpaid"}`
  );
};

const SyncList = () => {
  const [state, dispatch] = useReducer(reducer, START);
  const { queue, network, log } = state;
  const current = queue[0];

  // One request at a time, in order. Each retry waits twice as long.
  useEffect(() => {
    if (!current || network === "Offline") return undefined;
    const timer = setTimeout(
      () => dispatch({ type: "answer" }),
      700 * 2 ** current.tries
    );
    return () => clearTimeout(timer);
  }, [current, network]);

  const statusOf = (id) => {
    if (!queue.some((change) => change.id === id)) return "";
    if (network === "Offline") return "Waiting";
    if (current.id !== id) return "Queued";
    return current.tries ? `Try ${current.tries + 1} of ${TRIES}` : "Saving";
  };

  return (
    <>
      <div className="show-tabs" role="group" aria-label="Connection">
        {NETWORKS.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={network === name}
            onClick={() =>
              name !== network && dispatch({ type: "network", network: name })
            }
          >
            {name}
          </button>
        ))}
      </div>
      <ul className="sync-list">
        {BILLS.map(({ id, name, amount }) => (
          <li key={id}>
            <label>
              <input
                type="checkbox"
                checked={shownPaid(state, id)}
                onChange={() => dispatch({ type: "toggle", id })}
              />
              {name}
            </label>
            <span className="muted">{statusOf(id) || peso.format(amount)}</span>
          </li>
        ))}
      </ul>
      <p id="sync-title" className="sync-title">
        What the server sees
      </p>
      <div className="sync-log muted" role="log" aria-labelledby="sync-title">
        <ol>
          {log.length ? (
            log.map(({ key, text }) => <li key={key}>{text}</li>)
          ) : (
            <li>Nothing yet. Tick a bill.</li>
          )}
        </ol>
      </div>
    </>
  );
};

export default SyncList;
