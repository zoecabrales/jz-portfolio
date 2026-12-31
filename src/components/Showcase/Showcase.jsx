import React from "react";
import BigTable from "./BigTable";
import Board from "./Board";
import RangeChart from "./RangeChart";
import SyncList from "./SyncList";
import "./Showcase.css";

const CODE =
  "https://github.com/zoecabrales/jz-portfolio/blob/main/src/components/Showcase";

const PIECES = [
  {
    title: "50,000 rows that scroll smoothly",
    note: "Only the rows in view exist on the page. Filter, sort, or click a row and use the arrow keys.",
    file: "BigTable.jsx",
    Piece: BigTable,
  },
  {
    title: "Instant saves on a bad connection",
    note: "Ticks show at once and save in order behind the scenes. Go offline, tick a few, then come back.",
    file: "SyncList.jsx",
    Piece: SyncList,
  },
  {
    title: "Drag and drop for everyone",
    note: "Drag a card with a mouse, or by its handle on a touch screen. With a keyboard, press Space on a handle, then the arrow keys.",
    file: "Board.jsx",
    Piece: Board,
    wide: true,
  },
  {
    title: "A chart you can explore",
    note: "Drag the window or its edges to zoom, and point at the line to read a day. The handles work with arrow keys too.",
    file: "RangeChart.jsx",
    Piece: RangeChart,
    wide: true,
  },
];

/** Harder interface problems, solved without extra libraries. */
const Showcase = () => (
  <section id="components" className="studio-wrap studio-section">
    <h2>Try the details</h2>
    <p className="muted">
      Harder interface problems, written from scratch in React with no extra
      libraries. All the data is made up.
    </p>
    <div className="show-grid">
      {PIECES.map(({ title, note, file, Piece, wide }) => (
        <div key={title} className={`show-piece ${wide ? "is-wide" : ""}`}>
          <h3>{title}</h3>
          <p className="muted">{note}</p>
          <Piece />
          <a
            href={`${CODE}/${file}`}
            className="text-link show-code"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View the code: ${title}`}
          >
            View code
          </a>
        </div>
      ))}
    </div>
  </section>
);

export default Showcase;
