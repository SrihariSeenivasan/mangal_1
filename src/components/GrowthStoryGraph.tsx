"use client";

import { useState, useEffect, useRef } from "react";

const MILESTONES = [
  {
    year: "1965",
    shortLabel: "10 MT",
    title: "Mangal Foundry",
    area: "3,000 Sq. Ft.",
    capacity: "10 MT / PM",
    process: "Grey Cast Iron",
    story:
      "Where it all began: our very first foundry in 1965, making 10 tonnes of grey cast iron parts every month.",
  },
  {
    year: "1974",
    shortLabel: "50 MT",
    title: "Jay Mangal Foundry",
    area: "9,000 Sq. Ft.",
    capacity: "50 MT / PM",
    process: "Grey Cast Iron",
    story:
      "Grew 5 times bigger! Expanded into a 9,000 sq. ft. plant producing 50 tonnes per month.",
  },
  {
    year: "1977",
    shortLabel: "Machine Shop",
    title: "Jay Ram Industries",
    area: "9,000 Sq. Ft.",
    capacity: "Precision Shop",
    process: "Machining",
    story:
      "Opened our first dedicated machine shop so customers could get finished, ready-to-use parts.",
  },
  {
    year: "1980",
    shortLabel: "100 MT",
    title: "Sita Foundry",
    area: "15,000 Sq. Ft.",
    capacity: "100 MT / PM",
    process: "Grey Cast Iron",
    story:
      "Reached a major milestone—100 tonnes per month inside a 15,000 sq. ft. foundry.",
  },
  {
    year: "1983",
    shortLabel: "100 MT",
    title: "Jay Mangal Foundry (Exp.)",
    area: "9,000 Sq. Ft.",
    capacity: "100 MT / PM",
    process: "Grey Cast Iron",
    story:
      "Upgraded our molding lines to produce 100 tonnes per month with higher efficiency.",
  },
  {
    year: "1987",
    shortLabel: "100 MT",
    title: "Jay Casting Company",
    area: "10,000 Sq. Ft.",
    capacity: "100 MT / PM",
    process: "Grey Cast Iron",
    story:
      "Added another 10,000 sq. ft. casting unit to serve growing industrial demand across India.",
  },
  {
    year: "1988",
    shortLabel: "125 MT",
    title: "Mangal Industries",
    area: "22,000 Sq. Ft.",
    capacity: "125 MT / PM",
    process: "Grey Cast Iron",
    story:
      "Opened a 22,000 sq. ft. facility, scaling grey cast iron production to 125 tonnes per month.",
  },
  {
    year: "1995",
    shortLabel: "Group Growth",
    title: "Sudhang Casting",
    area: "Group Unit",
    capacity: "Expanded Ops",
    process: "Foundry Operations",
    story:
      "Expanded group foundry operations, strengthening our supply chain and metallurgical expertise.",
  },
  {
    year: "2004",
    shortLabel: "20 MT Inv.",
    title: "Mangal Invest Cast Pvt. Ltd.",
    area: "9,500 Sq. Ft.",
    capacity: "20 MT / PM",
    process: "Investment Casting",
    story:
      "A big leap forward! Launched our precision lost-wax Investment Casting plant at Aji GIDC, Rajkot.",
  },
  {
    year: "2021",
    shortLabel: "80,000 Sq.Ft.",
    title: "MICPL Shapar Expansion",
    area: "80,000 Sq. Ft.",
    capacity: "90 MT / PM",
    process: "Investment Casting + CNC",
    story:
      "Built our modern 80,000 sq. ft. Shapar mega-campus producing 90 MT/PM of precision alloys + CNC machining.",
  },
];

// Simple linear ascending steps so everyone can read the growth at a glance
const POINTS = MILESTONES.map((m, i) => {
  const x = 58 + i * 88;
  const y = 232 - i * 19;
  return { x, y, ...m };
});

function buildSmoothPath(pts: typeof POINTS) {
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

const FULL_CURVE = buildSmoothPath(POINTS);
const AREA_CURVE = `${FULL_CURVE} L ${POINTS[POINTS.length - 1].x} 252 L ${POINTS[0].x} 252 Z`;

export default function GrowthStoryGraph() {
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      lastTimeRef.current = null;
      return;
    }

    const durationMs = 11000;
    const tick = (now: number) => {
      if (lastTimeRef.current === null) lastTimeRef.current = now;
      const dt = now - lastTimeRef.current;
      lastTimeRef.current = now;

      setProgress((prev) => {
        const next = prev + dt / durationMs;
        return next >= 1 ? 0 : next;
      });
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying]);

  const activeIdx = Math.min(MILESTONES.length - 1, Math.floor(progress * MILESTONES.length));
  const active = MILESTONES[activeIdx];

  const exactIdx = progress * (POINTS.length - 1);
  const i0 = Math.floor(exactIdx);
  const i1 = Math.min(POINTS.length - 1, i0 + 1);
  const frac = exactIdx - i0;
  const glideX = POINTS[i0].x + (POINTS[i1].x - POINTS[i0].x) * frac;
  const glideY = POINTS[i0].y + (POINTS[i1].y - POINTS[i0].y) * frac;

  return (
    <div className="bg-white rounded border-2 border-[#002E63] overflow-hidden">
      {/* Clear Header Bar */}
      <div className="bg-[#002E63] text-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#FFCC00]">
            Graph of Success • 1965 to 2021
          </span>
          <p className="mt-0.5 text-sm text-slate-200">
            Click any year below to see how Mangal grew from 3,000 sq. ft. to 80,000 sq. ft.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          className="inline-flex items-center justify-center px-5 py-2 text-xs font-semibold uppercase tracking-[0.1em] bg-[#FF6200] text-white hover:bg-[#FFCC00] hover:text-[#002E63] rounded transition-colors cursor-pointer shrink-0"
        >
          {isPlaying ? "⏸ Pause Story" : "▶ Play Story"}
        </button>
      </div>

      {/* High-Contrast, Easy-to-Read Growth Graph */}
      <div className="p-4 sm:p-6 bg-[#F8FAFC] overflow-x-auto">
        <div className="min-w-[700px]">
          <svg viewBox="0 0 920 295" className="w-full h-64 sm:h-72 overflow-visible">
            <defs>
              <clipPath id="growthSweepClip">
                <rect x="0" y="0" width={glideX + 10} height="295" />
              </clipPath>
            </defs>

            {/* Simple Y-Axis Growth Labels */}
            <text x="12" y="236" className="text-[10px] font-semibold fill-slate-500">
              START
            </text>
            <text x="12" y="146" className="text-[10px] font-semibold fill-slate-500">
              SCALE UP
            </text>
            <text x="12" y="64" className="text-[10px] font-semibold fill-[#FF6200]">
              80,000 SQ.FT
            </text>

            {/* Horizontal Grid Lines */}
            {[60, 145, 232].map((y) => (
              <line
                key={y}
                x1="50"
                y1={y}
                x2="885"
                y2={y}
                stroke="#CBD5E1"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            ))}

            {/* Base Faint Trajectory */}
            <path
              d={FULL_CURVE}
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="3"
              strokeDasharray="6 6"
            />

            {/* Smoothly Sweeping Active Curve & Area */}
            <g clipPath="url(#growthSweepClip)">
              <path d={AREA_CURVE} fill="#FF6200" fillOpacity="0.12" />
              <path d={FULL_CURVE} fill="none" stroke="#FF6200" strokeWidth="4" />
            </g>

            {/* Gliding Highlight Ring */}
            <circle cx={glideX} cy={glideY} r="13" fill="#FFCC00" fillOpacity="0.45" />

            {/* Milestone Nodes with Clear Year & Output Labels */}
            {POINTS.map((pt, i) => {
              const isActive = i === activeIdx;
              const isPassed = i <= activeIdx;
              return (
                <g
                  key={pt.year}
                  onClick={() => {
                    setIsPlaying(false);
                    setProgress((i + 0.05) / MILESTONES.length);
                  }}
                  className="cursor-pointer"
                >
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isActive ? 9 : 6.5}
                    fill={isActive ? "#FF6200" : isPassed ? "#002E63" : "#FFFFFF"}
                    stroke={isActive ? "#FFCC00" : "#002E63"}
                    strokeWidth="2.5"
                  />
                  {/* Short Capacity Label Above Dot */}
                  <text
                    x={pt.x}
                    y={pt.y - 14}
                    textAnchor="middle"
                    className={`text-[10px] font-semibold ${
                      isActive ? "fill-[#FF6200]" : "fill-[#002E63]/75"
                    }`}
                  >
                    {pt.shortLabel}
                  </text>
                  {/* Year Label Along Bottom Axis */}
                  <text
                    x={pt.x}
                    y={278}
                    textAnchor="middle"
                    className={`text-[12px] font-semibold ${
                      isActive ? "fill-[#FF6200]" : "fill-[#002E63]"
                    }`}
                  >
                    {pt.year}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Plain-English Chapter Story Card */}
      <div className="p-5 sm:p-6 bg-[#002E63] text-white border-t-4 border-[#FF6200]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-block px-3 py-1 text-xs font-semibold bg-[#FF6200] text-white rounded">
            Year {active.year} • Step {activeIdx + 1} of {MILESTONES.length}
          </span>
          <span className="text-xs font-medium uppercase tracking-wider text-[#FFCC00]">
            {active.process}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-8">
            <h3 className="text-xl sm:text-2xl font-semibold text-white">{active.title}</h3>
            <p className="mt-1.5 text-base text-slate-100 leading-relaxed">{active.story}</p>
          </div>
          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            <div className="p-3 bg-white/10 rounded">
              <p className="text-[10px] uppercase tracking-wider text-[#FFCC00]">Plant Area</p>
              <p className="mt-0.5 text-sm sm:text-base font-semibold text-white">{active.area}</p>
            </div>
            <div className="p-3 bg-white/10 rounded">
              <p className="text-[10px] uppercase tracking-wider text-[#FFCC00]">Output</p>
              <p className="mt-0.5 text-sm sm:text-base font-semibold text-white">
                {active.capacity}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
