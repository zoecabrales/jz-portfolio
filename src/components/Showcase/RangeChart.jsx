import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { random } from "../Scenery/random";
import { peso, prefersStill } from "./format";

const DAYS = 365;
const LEAST = 13; // The shortest range, in days from first to last.
const HEIGHT = 220;
const MINI = 48;
const LEFT = 48;
const TOP = 12;
const BOTTOM = 28;

const day = new Intl.DateTimeFormat("en-PH", { day: "numeric", month: "short" });
const dayName = (index) => day.format(new Date(2026, 0, 1 + index));

// Pay arrives twice a month and is spent in between.
const DATA = (() => {
  const next = random(23);
  let balance = 24000;
  return Array.from({ length: DAYS }, (_, index) => {
    const date = new Date(2026, 0, 1 + index).getDate();
    if (date === 5 || date === 20) balance += 21000 + next() * 3000;
    balance -= 500 + next() * 1750;
    return Math.round(balance);
  });
})();
const LOW = Math.min(...DATA);
const HIGH = Math.max(...DATA);

const clamp = (value, least, most) => Math.min(most, Math.max(least, value));

/** Three to five round values covering the range. */
const niceTicks = (low, high) => {
  const rough = (high - low) / 3;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 5, 10].map((n) => n * power).find((n) => n >= rough);
  const ticks = [];
  for (let at = Math.floor(low / step) * step; at < high + step; at += step) {
    ticks.push(at);
  }
  return ticks;
};

const line = (from, to, x, y) => {
  let path = "";
  for (let i = from; i <= to; i += 1) {
    path += `${path ? "L" : "M"}${x(i).toFixed(1)} ${y(DATA[i]).toFixed(1)}`;
  }
  return path;
};

const PRESETS = [
  { label: "Year", range: [0, DAYS - 1] },
  { label: "3 months", range: [DAYS - 91, DAYS - 1] },
  { label: "1 month", range: [DAYS - 31, DAYS - 1] },
];

const RangeChart = () => {
  const [width, setWidth] = useState(0);
  // The ends may fall between days while a change is animated.
  const [[start, end], setRange] = useState(PRESETS[1].range);
  const [picked, setPicked] = useState(DAYS - 40);
  const frameRef = useRef(null);
  const drag = useRef(null);
  const animation = useRef(0);

  useLayoutEffect(() => {
    const measure = () => setWidth(frameRef.current.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frameRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => cancelAnimationFrame(animation.current), []);

  const first = Math.ceil(start);
  const last = Math.floor(end);
  const current = clamp(picked, first, last);

  const plot = Math.max(1, width - LEFT);
  const ticks = niceTicks(
    Math.min(...DATA.slice(first, last + 1)),
    Math.max(...DATA.slice(first, last + 1))
  );
  const bottom = HEIGHT - BOTTOM;
  const x = (index) => LEFT + ((index - start) / (end - start)) * plot;
  const y = (value) =>
    bottom -
    ((value - ticks[0]) / (ticks[ticks.length - 1] - ticks[0])) * (bottom - TOP);
  const miniX = (index) => LEFT + (index / (DAYS - 1)) * plot;
  const miniY = (value) =>
    MINI - 5 - ((value - LOW) / (HIGH - LOW)) * (MINI - 10);

  const labels = width < 480 ? 3 : 6;
  const dates = Array.from({ length: labels }, (_, i) =>
    Math.round(first + ((last - first) * (i + 0.5)) / labels)
  );

  const stop = () => cancelAnimationFrame(animation.current);

  const animateTo = (to) => {
    stop();
    if (prefersStill()) {
      setRange(to);
      return;
    }
    const from = [start, end];
    const began = performance.now();
    const step = (now) => {
      const part = clamp((now - began) / 320, 0, 1);
      const eased = 1 - (1 - part) ** 3;
      setRange(from.map((value, i) => value + (to[i] - value) * eased));
      if (part < 1) animation.current = requestAnimationFrame(step);
    };
    animation.current = requestAnimationFrame(step);
  };

  // Moves one end, or both together, by whole days from where they were.
  const shift = (part, [from, to], days) => {
    if (part === "start") setRange([clamp(from + days, 0, to - LEAST), to]);
    else if (part === "end") setRange([from, clamp(to + days, from + LEAST, DAYS - 1)]);
    else {
      const moved = clamp(days, -from, DAYS - 1 - to);
      setRange([from + moved, to + moved]);
    }
  };

  const dragProps = (part) => ({
    onPointerDown: (event) => {
      stop();
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = { part, at: event.clientX, range: [first, last] };
    },
    onPointerMove: (event) => {
      if (drag.current?.part !== part) return;
      const { at, range } = drag.current;
      const days = Math.round(((event.clientX - at) / plot) * (DAYS - 1));
      shift(part, range, days);
    },
    onPointerUp: () => (drag.current = null),
    onPointerCancel: () => (drag.current = null),
  });

  /** Steps for the arrow keys: a day, or a week with Shift. */
  const keyStep = (event) => {
    const step = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[
      event.key
    ];
    if (!step) return 0;
    event.preventDefault();
    stop();
    return step * (event.shiftKey ? 7 : 1);
  };

  const handle = (part, index, label, least, most) => (
    <div
      className={`range-handle is-${part}`}
      style={{ left: miniX(index) }}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={least}
      aria-valuemax={most}
      aria-valuenow={index}
      aria-valuetext={dayName(index)}
      onKeyDown={(event) => {
        const days = keyStep(event);
        if (days) shift(part, [first, last], days);
      }}
      {...dragProps(part)}
    />
  );

  const pickAt = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    const part = (event.clientX - box.left) / box.width;
    setPicked(clamp(Math.round(start + part * (end - start)), first, last));
  };

  const tipX = clamp(x(current), LEFT + 62, Math.max(LEFT + 62, width - 62));

  return (
    <>
      <div className="show-tabs" role="group" aria-label="Range">
        {PRESETS.map(({ label, range }) => (
          <button
            key={label}
            type="button"
            aria-pressed={range[0] === start && range[1] === end}
            onClick={() => animateTo(range)}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="range-title">
        Account balance, {dayName(first)} to {dayName(last)} 2026
      </p>
      <div ref={frameRef} className="range">
        <svg width={width} height={HEIGHT} aria-hidden="true">
          <clipPath id="range-clip">
            <rect x={LEFT} y="0" width={plot} height={HEIGHT} />
          </clipPath>
          {ticks.map((tick) => (
            <g key={tick}>
              <line className="range-grid" x1={LEFT} x2={width} y1={y(tick)} y2={y(tick)} />
              <text x={LEFT - 8} y={y(tick) + 4} textAnchor="end">
                ₱{tick / 1000}k
              </text>
            </g>
          ))}
          {dates.map((index) => (
            <text key={index} x={x(index)} y={HEIGHT - 6} textAnchor="middle">
              {dayName(index)}
            </text>
          ))}
          <path
            className="range-line"
            clipPath="url(#range-clip)"
            d={line(Math.max(0, first - 1), Math.min(DAYS - 1, last + 1), x, y)}
          />
          <line className="range-cross" x1={x(current)} x2={x(current)} y1={TOP} y2={bottom} />
          <circle className="range-dot" cx={x(current)} cy={y(DATA[current])} r="5" />
        </svg>
        <div
          className="range-plot"
          style={{ left: LEFT, height: bottom }}
          role="slider"
          tabIndex={0}
          aria-label="Day to read"
          aria-valuemin={first}
          aria-valuemax={last}
          aria-valuenow={current}
          aria-valuetext={`${dayName(current)}, ${peso.format(DATA[current])}`}
          onPointerMove={pickAt}
          onPointerDown={pickAt}
          onKeyDown={(event) => {
            const days = keyStep(event);
            if (days) setPicked(clamp(current + days, first, last));
          }}
        />
        <div className="range-tip" style={{ left: tipX }} aria-hidden="true">
          <strong>{peso.format(DATA[current])}</strong> {dayName(current)}
        </div>
      </div>
      <div className="range range-mini">
        <svg width={width} height={MINI} aria-hidden="true">
          <path className="range-line" d={line(0, DAYS - 1, miniX, miniY)} />
        </svg>
        <div
          className="range-window"
          style={{ left: miniX(start), width: miniX(end) - miniX(start) }}
          {...dragProps("both")}
        />
        {handle("start", first, "First day shown", 0, last - LEAST)}
        {handle("end", last, "Last day shown", first + LEAST, DAYS - 1)}
      </div>
    </>
  );
};

export default RangeChart;
