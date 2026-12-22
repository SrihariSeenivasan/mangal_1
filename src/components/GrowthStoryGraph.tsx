"use client";

import { useState, useEffect, useRef } from "react";

const MILESTONES = [
  {
    year: "1965",
    title: "Mangal Foundry",
    area: "3,000 Sq. Ft.",
    areaNum: 3,
    capacity: "10 MT / PM",
    process: "Grey Cast Iron Castings",
    story:
      "The foundation stone of Mangal Group—beginning with grey cast iron manufacturing in a 3,000 sq. ft. facility.",
  },
  {
    year: "1974",
    title: "Jay Mangal Foundry",
    area: "9,000 Sq. Ft.",
    areaNum: 9,
    capacity: "50 MT / PM",
    process: "Grey Cast Iron Castings",
    story:
      "Expanded capacity 5× to 50 MT/PM, establishing regional leadership in industrial grey iron castings.",
  },
  {
    year: "1977",
    title: "Jay Ram Industries",
    area: "9,000 Sq. Ft.",
    areaNum: 9,
    capacity: "Precision Shop",
    process: "Dedicated Machine Shop",
    story:
      "Added in-house machining capabilities to deliver semi-finished and finished components.",
  },
  {
    year: "1980",
    title: "Sita Foundry",
    area: "15,000 Sq. Ft.",
    areaNum: 15,
    capacity: "100 MT / PM",
    process: "Grey Cast Iron Castings",
    story:
      "Crossed the 100 MT/PM production milestone with a 15,000 sq. ft. heavy foundry unit.",
  },
  {
    year: "1983",
    title: "Jay Mangal Foundry (Exp.)",
    area: "9,000 Sq. Ft.",
    areaNum: 16,
    capacity: "100 MT / PM",
    process: "Grey Cast Iron Castings",
    story:
      "Modernized molding lines to double output within the existing 9,000 sq. ft. footprint.",
  },
  {
    year: "1987",
    title: "Jay Casting Company",
    area: "10,000 Sq. Ft.",
    areaNum: 18,
    capacity: "100 MT / PM",
    process: "Grey Cast Iron Castings",
    story:
      "Expanded multi-unit group capacity to serve growing domestic OEM demand.",
  },
  {
    year: "1988",
    title: "Mangal Industries",
    area: "22,000 Sq. Ft.",
    areaNum: 22,
    capacity: "125 MT / PM",
    process: "Grey Cast Iron Castings",
    story:
      "Commissioned a 22,000 sq. ft. plant, scaling grey iron output to 125 MT/PM.",
  },
  {
    year: "1995",
    title: "Sudhang Casting",
    area: "Group Unit",
    areaNum: 26,
    capacity: "Expanded Ops",
    process: "Foundry Operations",
    story:
      "Strengthened group metallurgical capabilities and customer supply reliability.",
  },
  {
    year: "2004",
    title: "Mangal Invest Cast Pvt. Ltd.",
    area: "9,500 Sq. Ft.",
    areaNum: 38,
    capacity: "20 MT / PM",
    process: "Lost-Wax Investment Casting",
    story:
      "Entered precision lost-wax investment casting at Aji GIDC, Rajkot across ferrous & non-ferrous alloys.",
  },
  {
    year: "2021",
    title: "MICPL Shapar Expansion",
    area: "80,000 Sq. Ft.",
    areaNum: 80,
    capacity: "90 MT / PM",
    process: "Investment Casting + CNC Shop",
    story:
      "Commissioned our 80,000 sq. ft. Shapar mega-campus with 36,000 sq. ft. foundry & 9,000 sq. ft. CNC machine shop.",
  },
];

// Plot 10 smooth ascending points inside viewBox 0 0 900 300
const POINTS = MILESTONES.map((m, i) => {
  const x = 48 + i * 89;
  // Non-linear scale emphasizing the 2004 -> 2021 leap
  const normalized = Math.pow((i + 1) / MILESTONES.length, 1.25);
  const y = 245 - normalized * 185;
  return { x, y, ...m };
});

function buildSmoothPath(pts: typeof POINTS) {
  if (pts.length === 0) return "";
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
const AREA_CURVE = `${FULL_CURVE} L ${POINTS[POINTS.length - 1].x} 260 L ${POINTS[0].x} 260 Z`;

export default function GrowthStoryGraph() {
  // Continuous float progress from 0 to 1
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      lastTimeRef.current = null;
      return;
    }

    const durationMs = 9500; // Smooth 9.5s story sweep
    const tick = (now: number) => {
      if (lastTimeRef.current === null) lastTimeRef.current = now;
      const dt = now - lastTimeRef.current;
      lastTimeRef.current = now;

      setProgress((prev) => {
        const next = prev + dt / durationMs;
        if (next >= 1) {
          return 0; // Smoothly loop the story
        }
        return next;
      });
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying]);

  const activeIdx = Math.min(
    MILESTONES.length - 1,
    Math.floor(progress * MILESTONES.length)
  );
  const active = MILESTONES[activeIdx];

  // Interpolated gliding marker position along the x-axis
  const exactIdx = progress * (POINTS.length - 1);
  const i0 = Math.floor(exactIdx);
  const i1 = Math.min(POINTS.length - 1, i0 + 1);
  const frac = exactIdx - i0;
  const glideX = POINTS[i0].x + (POINTS[i1].x - POINTS[i0].x) * frac;
  const glideY = POINTS[i0].y + (POINTS[i1].y - POINTS[i0].y) * frac;

  return (
    <div className="bg-[#002E63] text-white rounded border-2 border-[#002E63] p-5 sm:p-8">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/15">
        <div>
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#FFCC00]">
            Graph of Success Since 1965
          </span>
          <p className="mt-1 text-sm text-slate-200">
            Watch six decades of continuous foundry &amp; machining expansion, or click any year.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] bg-[#FF6200] text-white hover:bg-[#FFCC00] hover:text-[#002E63] rounded transition-colors cursor-pointer shrink-0"
        >
          {isPlaying ? "⏸ Pause Story" : "▶ Auto-Play Story"}
        </button>
      </div>

      {/* Smoothly Animated SVG Chart */}
      <div className="mt-6 overflow-x-auto pb-2">
        <div className="min-w-[680px]">
          <svg viewBox="0 0 900 290" className="w-full h-60 sm:h-72 overflow-visible">
            <defs>
              <clipPath id="growthSweepClip">
                <rect x="0" y="0" width={glideX + 8} height="290" />
              </clipPath>
            </defs>

            {/* Horizontal Grid Lines */}
            {[60, 110, 160, 210, 260].map((y) => (
              <line
                key={y}
                x1="24"
                y1={y}
                x2="876"
                y2={y}
                stroke="#FFFFFF"
                strokeOpacity="0.12"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            ))}

            {/* Vertical Footprint Bars */}
            {POINTS.map((pt, i) => {
              const barHeight = 260 - pt.y;
              const isReached = i <= activeIdx;
              return (
                <rect
                  key={`bar-${pt.year}`}
                  x={pt.x - 14}
                  y={isReached ? pt.y : 260}
                  width="28"
                  height={isReached ? barHeight : 0}
                  rx="3"
                  fill={i === activeIdx ? "#FF6200" : "#FFFFFF"}
                  fillOpacity={i === activeIdx ? 0.35 : 0.12}
                  className="transition-all duration-500"
                />
              );
            })}

            {/* Base Faint Trajectory */}
            <path
              d={FULL_CURVE}
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.22"
              strokeWidth="2.5"
              strokeDasharray="6 6"
            />

            {/* Smoothly Sweeping Active Curve & Area */}
            <g clipPath="url(#growthSweepClip)">
              <path d={AREA_CURVE} fill="#FF6200" fillOpacity="0.16" />
              <path d={FULL_CURVE} fill="none" stroke="#FFCC00" strokeWidth="3.5" />
            </g>

            {/* Smoothly Gliding Tracer */}
            <circle cx={glideX} cy={glideY} r="12" fill="#FF6200" fillOpacity="0.35" />
            <circle cx={glideX} cy={glideY} r="5.5" fill="#FFCC00" stroke="#FFFFFF" strokeWidth="2" />

            {/* Interactive Milestone Nodes */}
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
                    r={isActive ? 8 : 5.5}
                    fill={isActive ? "#FF6200" : isPassed ? "#FFCC00" : "#002E63"}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <text
                    x={pt.x}
                    y={278}
                    textAnchor="middle"
                    className={`text-[11px] font-semibold ${
                      isActive ? "fill-[#FFCC00]" : "fill-white/80"
                    }`}
                  >
                    {pt.year}
                  </text>
                  <text
                    x={pt.x}
                    y={pt.y - 14}
                    textAnchor="middle"
                    className={`text-[10px] font-medium ${
                      isActive ? "fill-[#FFCC00] opacity-100" : "fill-white/70 opacity-0"
                    } transition-opacity duration-300`}
                  >
                    {pt.capacity}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Active Chapter Spotlight */}
      <div className="mt-4 p-5 sm:p-6 bg-[#000000]/40 border border-white/15 border-l-4 border-l-[#FF6200] rounded">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-block px-3 py-1 text-xs font-semibold bg-[#FF6200] text-white rounded">
            {active.year} • Chapter {activeIdx + 1} of {MILESTONES.length}
          </span>
          <span className="text-xs font-medium uppercase tracking-wider text-[#FFCC00]">
            {active.process}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-8">
            <h3 className="text-xl sm:text-2xl font-semibold text-white">{active.title}</h3>
            <p className="mt-2 text-[15px] text-slate-200 leading-relaxed">{active.story}</p>
          </div>
          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            <div className="p-3 bg-white/10 rounded">
              <p className="text-[10px] uppercase tracking-wider text-[#FFCC00]">Facility Size</p>
              <p className="mt-0.5 text-sm sm:text-base font-semibold text-white">{active.area}</p>
            </div>
            <div className="p-3 bg-white/10 rounded">
              <p className="text-[10px] uppercase tracking-wider text-[#FFCC00]">Capacity</p>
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
