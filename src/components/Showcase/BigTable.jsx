import React, { useEffect, useMemo, useRef, useState } from "react";
import { random } from "../Scenery/random";
import { count, peso } from "./format";

const TOTAL = 50000;
const ROW = 40; // px, the same as --row in Showcase.css
const VIEW = 320;
const SPARE = 6; // Extra rows above and below, so fast scrolling shows no gaps.

const ITEMS = ["Keyboard", "Desk lamp", "Notebook", "Headphones", "Backpack", "Water bottle", "Monitor", "Webcam"];
const CITIES = ["Cebu", "Manila", "Davao", "Iloilo", "Baguio", "Tagbilaran"];
const COLUMNS = [
  { key: "id", label: "Order" },
  { key: "item", label: "Item" },
  { key: "city", label: "City" },
  { key: "amount", label: "Amount" },
];

const makeOrders = () => {
  const next = random(7);
  const pick = (list) => list[Math.floor(next() * list.length)];
  return Array.from({ length: TOTAL }, (_, index) => {
    const item = pick(ITEMS);
    const city = pick(CITIES);
    const id = index + 1;
    return {
      id,
      item,
      city,
      amount: 100 + Math.floor(next() * 9900),
      text: `${id} ${item} ${city}`.toLowerCase(),
    };
  });
};

const compare = (key) => (a, b) =>
  (typeof a[key] === "string"
    ? a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0
    : a[key] - b[key]) || a.id - b.id;

const BigTable = () => {
  const [orders, setOrders] = useState(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState({ key: "id", down: false });
  const [first, setFirst] = useState(0);
  const [active, setActive] = useState(0);
  const frameRef = useRef(null);
  const scrollRef = useRef(null);
  const sorted = useRef({}); // Each column is only sorted once.

  // Making the rows takes a moment, so wait until the visitor is close.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setOrders(makeOrders());
      },
      { rootMargin: "400px" }
    );
    observer.observe(frameRef.current);
    return () => observer.disconnect();
  }, []);

  const { rows, time } = useMemo(() => {
    if (!orders) return { rows: [], time: 0 };
    const start = performance.now();
    sorted.current[sort.key] ??= [...orders].sort(compare(sort.key));
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const found = sorted.current[sort.key].filter(({ text }) =>
      words.every((word) => text.includes(word))
    );
    if (sort.down) found.reverse();
    return { rows: found, time: performance.now() - start };
  }, [orders, query, sort]);

  const toTop = () => {
    scrollRef.current.scrollTop = 0;
    setFirst(0);
    setActive(0);
  };

  const onKeyDown = (event) => {
    const page = Math.floor(VIEW / ROW) - 1;
    const next = {
      ArrowDown: active + 1,
      ArrowUp: active - 1,
      PageDown: active + page,
      PageUp: active - page,
      Home: 0,
      End: rows.length - 1,
    }[event.key];
    if (next === undefined || !rows.length) return;
    event.preventDefault();
    const row = Math.min(rows.length - 1, Math.max(0, next));
    setActive(row);
    const box = scrollRef.current;
    if (row * ROW < box.scrollTop) box.scrollTop = row * ROW;
    else {
      const height = box.clientHeight - ROW; // Without the headings.
      if ((row + 1) * ROW > box.scrollTop + height)
        box.scrollTop = (row + 1) * ROW - height;
    }
  };

  const from = Math.max(0, first - SPARE);
  const shown = rows.slice(from, first + Math.ceil(VIEW / ROW) + 1 + SPARE);
  const activeShown = active >= from && active < from + shown.length;

  return (
    <div ref={frameRef}>
      <label htmlFor="order-filter">Filter orders</label>
      <input
        id="order-filter"
        type="search"
        placeholder="Try “lamp cebu”"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          toTop();
        }}
      />
      {/* The grid itself scrolls, so it is the only thing to focus. */}
      <div
        ref={scrollRef}
        className="big-table"
        style={{ height: VIEW + ROW }}
        role="grid"
        tabIndex={0}
        aria-label="Orders"
        aria-rowcount={rows.length + 1}
        aria-activedescendant={activeShown ? `order-${active}` : undefined}
        onKeyDown={onKeyDown}
        onScroll={(event) =>
          setFirst(Math.floor(event.currentTarget.scrollTop / ROW))
        }
      >
        <div className="big-row big-head" role="row" aria-rowindex={1}>
          {COLUMNS.map(({ key, label }) => {
            const on = sort.key === key;
            return (
              <span
                key={key}
                role="columnheader"
                aria-sort={on ? (sort.down ? "descending" : "ascending") : undefined}
              >
                <button
                  type="button"
                  onClick={() => {
                    setSort({ key, down: on && !sort.down });
                    toTop();
                  }}
                >
                  {label}{" "}
                  <span aria-hidden="true">{on ? (sort.down ? "↓" : "↑") : ""}</span>
                </button>
              </span>
            );
          })}
        </div>
        <div className="big-body" role="rowgroup">
          <div role="presentation" style={{ height: rows.length * ROW }}>
            <div
              role="presentation"
              style={{ transform: `translateY(${from * ROW}px)` }}
            >
              {shown.map(({ id, item, city, amount }, offset) => {
                const index = from + offset;
                return (
                  <div
                    key={id}
                    id={`order-${index}`}
                    className="big-row"
                    role="row"
                    aria-rowindex={index + 2}
                    aria-selected={index === active}
                    onClick={() => setActive(index)}
                  >
                    <span role="gridcell">{id}</span>
                    <span role="gridcell">{item}</span>
                    <span role="gridcell">{city}</span>
                    <span role="gridcell">{peso.format(amount)}</span>
                  </div>
                );
              })}
            </div>
          </div>
          {orders && !rows.length && (
            <p className="big-none">No order matches “{query}”.</p>
          )}
        </div>
      </div>
      <p className="muted show-foot" role="status">
        {orders
          ? `${count.format(rows.length)} orders found in ${Math.max(1, Math.round(time))} ms, ${shown.length} on the page`
          : "Preparing orders"}
      </p>
    </div>
  );
};

export default BigTable;
