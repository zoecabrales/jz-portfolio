import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FaGripVertical } from "react-icons/fa";
import { prefersStill } from "./format";

const COLUMNS = [
  { id: "todo", title: "To do" },
  { id: "doing", title: "Doing" },
  { id: "done", title: "Done" },
];
const CARDS = {
  a: "Keep the reading position",
  b: "Dark mode for charts",
  c: "Speed up first load",
  d: "Offline banner",
  e: "Share as an image",
  f: "Sign-in errors",
};
const START = { todo: ["a", "b", "c"], doing: ["d", "e"], done: ["f"] };

const findCard = (board, id) => {
  const column = COLUMNS.findIndex((item) => board[item.id].includes(id));
  return { column, index: board[COLUMNS[column].id].indexOf(id) };
};

const moveCard = (board, id, column, index) => {
  const next = Object.fromEntries(
    Object.entries(board).map(([name, ids]) => [
      name,
      ids.filter((other) => other !== id),
    ])
  );
  next[COLUMNS[column].id].splice(index, 0, id);
  return next;
};

const Board = () => {
  const [board, setBoard] = useState(START);
  // The card being moved, by "pointer" or by "keys".
  const [held, setHeld] = useState(null);
  const [message, setMessage] = useState("");
  const boardRef = useRef(null);
  const ghostRef = useRef(null);
  const cardRefs = useRef({});
  const columnRefs = useRef([]);
  const places = useRef({});
  const drag = useRef(null);

  // Cards slide from where they were to where they are now. offsetLeft and
  // offsetTop ignore running animations, so quick moves stay correct.
  useLayoutEffect(() => {
    const still = prefersStill();
    Object.entries(cardRefs.current).forEach(([id, card]) => {
      if (!card) return;
      const old = places.current[id];
      const now = { x: card.offsetLeft, y: card.offsetTop };
      places.current[id] = now;
      if (!old || still || (old.x === now.x && old.y === now.y)) return;
      card.animate(
        [
          { transform: `translate(${old.x - now.x}px, ${old.y - now.y}px)` },
          { transform: "none" },
        ],
        { duration: 180, easing: "ease-out" }
      );
    });
    // A card that changes column is a new element, so give focus back to it.
    if (held?.by === "keys") {
      cardRefs.current[held.id].querySelector("button").focus();
    }
  }, [board, held]);

  const say = (id, next, verb) => {
    const { column, index } = findCard(next, id);
    const { title, id: name } = COLUMNS[column];
    setMessage(
      `${CARDS[id]} ${verb} ${title}, ${index + 1} of ${next[name].length}`
    );
  };

  const placeGhost = ({ clientX, clientY }) => {
    const { dx, dy } = drag.current;
    ghostRef.current.style.transform = `translate(${clientX - dx}px, ${clientY - dy}px)`;
  };

  const onPointerDown = (event, id) => {
    const byHandle = event.target.closest("button");
    // On touch screens the rest of the card still scrolls the page.
    if (event.button !== 0 || (event.pointerType !== "mouse" && !byHandle)) return;
    const box = cardRefs.current[id].getBoundingClientRect();
    drag.current = {
      id,
      pointer: event.pointerId,
      dx: event.clientX - box.left,
      dy: event.clientY - box.top,
      height: box.height,
      from: board,
    };
    // The board gets the moves, as the card itself may change column.
    boardRef.current.setPointerCapture(event.pointerId);
    setHeld({ id, by: "pointer", width: box.width, x: box.left, y: box.top });
  };

  const onPointerMove = (event) => {
    if (event.pointerId !== drag.current?.pointer) return;
    placeGhost(event);
    const { id, dy, height } = drag.current;
    const middle = event.clientY - dy + height / 2;

    // The nearest column, whether they sit side by side or stacked.
    const distances = columnRefs.current.map((element) => {
      const box = element.getBoundingClientRect();
      const x = Math.max(box.left - event.clientX, 0, event.clientX - box.right);
      const y = Math.max(box.top - middle, 0, middle - box.bottom);
      return Math.hypot(x, y);
    });
    const column = distances.indexOf(Math.min(...distances));
    const top = boardRef.current.getBoundingClientRect().top;
    const index = board[COLUMNS[column].id].filter((other) => {
      const card = cardRefs.current[other];
      return (
        other !== id && top + card.offsetTop + card.offsetHeight / 2 < middle
      );
    }).length;

    const now = findCard(board, id);
    if (now.column !== column || now.index !== index) {
      setBoard(moveCard(board, id, column, index));
    }
  };

  const endDrag = (event, cancelled) => {
    if (!drag.current || event.pointerId !== drag.current.pointer) return;
    const { id, from } = drag.current;
    drag.current = null;
    if (cancelled) setBoard(from);
    else say(id, board, "dropped in");
    setHeld(null);
  };

  const cancel = () => {
    setBoard(held.from ?? drag.current.from);
    drag.current = null;
    setHeld(null);
    setMessage(`${CARDS[held.id]} put back`);
  };

  // Escape works from anywhere, as a mouse drag does not focus the board.
  useEffect(() => {
    if (!held) return undefined;
    const onEscape = (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      cancel();
    };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  });

  const onKeyDown = (event) => {
    const step = {
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
    }[event.key];
    if (held?.by !== "keys" || !step) return;
    event.preventDefault();
    const now = findCard(board, held.id);
    const column = Math.min(COLUMNS.length - 1, Math.max(0, now.column + step[0]));
    const others = board[COLUMNS[column].id].filter((id) => id !== held.id);
    const index = Math.min(others.length, Math.max(0, now.index + step[1]));
    if (column === now.column && index === now.index) return;
    const next = moveCard(board, held.id, column, index);
    setBoard(next);
    say(held.id, next, "moved to");
  };

  const onHandleClick = (event, id) => {
    if (event.detail !== 0) return; // Only Space and Enter; not a mouse click.
    if (held) {
      say(held.id, board, "dropped in");
      setHeld(null);
    } else {
      setHeld({ id, by: "keys", from: board });
      setMessage(
        `${CARDS[id]} picked up. Arrow keys move it, Space drops it, Escape puts it back.`
      );
    }
  };

  return (
    <>
      <div
        ref={boardRef}
        className={`board ${held?.by === "pointer" ? "is-dragging" : ""}`}
        onPointerMove={onPointerMove}
        onPointerUp={(event) => endDrag(event, false)}
        onPointerCancel={(event) => endDrag(event, true)}
        onKeyDown={onKeyDown}
      >
        {COLUMNS.map(({ id: name, title }, column) => (
          <div
            key={name}
            ref={(element) => (columnRefs.current[column] = element)}
            className="board-column"
          >
            <h4 id={`board-${name}`}>
              {title} <span className="muted">{board[name].length}</span>
            </h4>
            <ul aria-labelledby={`board-${name}`}>
              {board[name].map((id) => (
                <li
                  key={id}
                  ref={(element) => {
                    if (element) cardRefs.current[id] = element;
                  }}
                  className={`board-card ${
                    held?.id === id ? `is-held by-${held.by}` : ""
                  }`}
                  onPointerDown={(event) => onPointerDown(event, id)}
                >
                  {CARDS[id]}
                  <button
                    type="button"
                    aria-label={`Move ${CARDS[id]}`}
                    aria-pressed={held?.id === id}
                    onClick={(event) => onHandleClick(event, id)}
                    onBlur={({ relatedTarget }) => {
                      if (held?.by === "keys" && relatedTarget) setHeld(null);
                    }}
                  >
                    <FaGripVertical size={14} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {held?.by === "pointer" && (
        <div
          ref={ghostRef}
          className="board-card board-ghost"
          style={{
            width: held.width,
            transform: `translate(${held.x}px, ${held.y}px)`,
          }}
          aria-hidden="true"
        >
          {CARDS[held.id]}
          <FaGripVertical size={14} />
        </div>
      )}
      <p className="muted show-foot" role="status">
        {message}
      </p>
    </>
  );
};

export default Board;
