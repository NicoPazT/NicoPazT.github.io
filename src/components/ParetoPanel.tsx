import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";

/**
 * Illustration of NSGA-II moving a population toward the Pareto front.
 * The data is synthetic and deterministic; the caption says so.
 * Plays once (about 3 s) when it enters the viewport, then holds the final state.
 * With prefers-reduced-motion it renders the final state and never animates.
 */

export interface ParetoLabels {
  title: string;
  x: string;
  y: string;
  min: string;
  front: string;
  generation: string;
  replay: string;
  caption: string;
  desc: string;
}

const W = 360;
const H = 256;
const PLOT = { left: 44, right: 344, top: 20, bottom: 200 };
const DURATION = 3000;
const GENERATIONS = 50;

interface Point {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  delay: number;
  front: boolean;
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Error as a function of the share of selected features (both normalized 0..1). */
const frontCurve = (x: number) => 0.07 + 0.62 * Math.exp(-4.2 * x);

function buildPopulation(): Point[] {
  const rand = mulberry32(20250326);
  const points: Point[] = [];
  const frontCount = 11;
  for (let i = 0; i < frontCount; i++) {
    const x1 = 0.05 + (i / (frontCount - 1)) * 0.82;
    points.push({
      x0: 0.42 + rand() * 0.55,
      y0: 0.42 + rand() * 0.55,
      x1,
      y1: frontCurve(x1),
      delay: rand() * 0.25,
      front: true,
    });
  }
  for (let i = 0; i < 25; i++) {
    const x1 = 0.08 + rand() * 0.84;
    points.push({
      x0: 0.38 + rand() * 0.6,
      y0: 0.38 + rand() * 0.6,
      x1,
      y1: Math.min(0.95, frontCurve(x1) + 0.05 + rand() * 0.3),
      delay: rand() * 0.25,
      front: false,
    });
  }
  return points;
}

const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
const sx = (x: number) => PLOT.left + x * (PLOT.right - PLOT.left);
const sy = (y: number) => PLOT.bottom - y * (PLOT.bottom - PLOT.top);

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function ParetoPanel({ labels }: { labels: ParetoLabels }) {
  const points = useMemo(buildPopulation, []);
  const frontPath = useMemo(() => {
    const f = points.filter((p) => p.front).sort((a, b) => a.x1 - b.x1);
    return f
      .map((p, i) => `${i === 0 ? "M" : "L"}${sx(p.x1).toFixed(1)} ${sy(p.y1).toFixed(1)}`)
      .join(" ");
  }, [points]);

  // Server render and no-JS show the final state.
  const [progress, setProgress] = useState(1);
  const [reduced, setReduced] = useState(false);
  const figureRef = useRef<HTMLElement>(null);
  const frame = useRef<number | null>(null);
  const played = useRef(false);
  const uid = useId();
  const titleId = `${uid}-title`;
  const descId = `${uid}-desc`;

  const play = useCallback(() => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    const start = performance.now();
    setProgress(0);
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      setProgress(t);
      frame.current = t < 1 ? requestAnimationFrame(tick) : null;
    };
    frame.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    const isReduced = prefersReducedMotion();
    setReduced(isReduced);
    if (isReduced || !figureRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !played.current) {
          played.current = true;
          play();
          observer.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    observer.observe(figureRef.current);
    return () => {
      observer.disconnect();
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, [play]);

  const generation = Math.round(progress * GENERATIONS);
  const lineProgress = Math.max(0, Math.min(1, (progress - 0.62) / 0.3));
  const annotationOpacity = Math.max(0, Math.min(1, (progress - 0.85) / 0.15));
  const anchor = points.filter((p) => p.front).sort((a, b) => a.x1 - b.x1)[3];

  return (
    <figure ref={figureRef} className="rounded-md border border-slate-3 bg-slate-1 p-4 sm:p-5">
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="font-mono text-[0.8125rem] text-slate-6" aria-hidden="true">
          NSGA-II
        </span>
        <span className="tabular font-mono text-[0.8125rem] text-slate-6" aria-hidden="true">
          {labels.generation} {String(generation).padStart(2, "0")}/{GENERATIONS}
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className="block h-auto w-full"
      >
        <title id={titleId}>{labels.title}</title>
        <desc id={descId}>{labels.desc}</desc>

        {/* graph-paper grid inside the plot */}
        <g stroke="var(--color-slate-3)" strokeWidth="1" opacity="0.6">
          {Array.from({ length: 7 }, (_, i) => (
            <line
              key={`v${i}`}
              x1={PLOT.left + (i * (PLOT.right - PLOT.left)) / 6}
              x2={PLOT.left + (i * (PLOT.right - PLOT.left)) / 6}
              y1={PLOT.top}
              y2={PLOT.bottom}
            />
          ))}
          {Array.from({ length: 5 }, (_, i) => (
            <line
              key={`h${i}`}
              x1={PLOT.left}
              x2={PLOT.right}
              y1={PLOT.top + (i * (PLOT.bottom - PLOT.top)) / 4}
              y2={PLOT.top + (i * (PLOT.bottom - PLOT.top)) / 4}
            />
          ))}
        </g>

        {/* axes */}
        <g stroke="var(--color-slate-5)" strokeWidth="1">
          <line x1={PLOT.left} x2={PLOT.right} y1={PLOT.bottom} y2={PLOT.bottom} />
          <line x1={PLOT.left} x2={PLOT.left} y1={PLOT.top} y2={PLOT.bottom} />
        </g>
        <text
          x={(PLOT.left + PLOT.right) / 2}
          y={PLOT.bottom + 24}
          textAnchor="middle"
          className="fill-slate-7 text-[15px]"
        >
          {labels.x}
        </text>
        <text
          x={(PLOT.left + PLOT.right) / 2}
          y={PLOT.bottom + 43}
          textAnchor="middle"
          className="fill-slate-6 font-mono text-[13px]"
        >
          ← {labels.min}
        </text>
        <text
          transform={`translate(${PLOT.left - 16} ${(PLOT.top + PLOT.bottom) / 2}) rotate(-90)`}
          textAnchor="middle"
          className="fill-slate-7 text-[14px]"
        >
          {labels.y}
        </text>

        {/* Pareto front line */}
        <path
          d={frontPath}
          fill="none"
          stroke="var(--color-ochre)"
          strokeWidth="1.5"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - lineProgress}
        />

        {/* population */}
        {points.map((p, i) => {
          const local = easeOutExpo(Math.max(0, Math.min(1, (progress - p.delay) / (1 - p.delay))));
          const wobble = (1 - local) * Math.sin(i * 1.7 + progress * 14) * 0.02;
          const x = p.x0 + (p.x1 - p.x0) * local + wobble;
          const y = p.y0 + (p.y1 - p.y0) * local - wobble;
          const highlight = p.front && progress > 0.8;
          return (
            <circle
              key={i}
              cx={sx(x)}
              cy={sy(y)}
              r={highlight ? 3.6 : 3}
              fill={highlight ? "var(--color-ochre)" : "var(--color-slate-1)"}
              stroke={highlight ? "var(--color-ochre)" : "var(--color-slate-6)"}
              strokeWidth="1.25"
            />
          );
        })}

        {/* leader-line annotation pinned to one front point */}
        {anchor && (
          <g opacity={annotationOpacity} aria-hidden="true">
            <line
              x1={sx(anchor.x1) + 4}
              y1={sy(anchor.y1) - 4}
              x2={sx(anchor.x1) + 52}
              y2={sy(anchor.y1) - 52}
              stroke="var(--color-slate-6)"
              strokeWidth="1"
            />
            <text
              x={sx(anchor.x1) + 56}
              y={sy(anchor.y1) - 55}
              className="fill-ochre font-mono text-[14px]"
            >
              {labels.front}
            </text>
          </g>
        )}
      </svg>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <span className="text-[0.875rem] leading-snug text-slate-6">{labels.caption}</span>
        {!reduced && (
          <button type="button" onClick={play} className="btn btn-sm">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v4h4" />
            </svg>
            {labels.replay}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
