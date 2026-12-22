"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const SHOWCASE_VIEWS = [
  {
    id: "01",
    label: "Assembled Valve",
    title: "3CV Flanged Ball Valve Assembly",
    spec: "CF8 • CF8M • WCB • Duplex SS • 0.5 kg – 45 kg",
    detail:
      "Precision lost-wax cast valve body, bolted 3CV flange ends, and ISO-pad stem—machined to IT-6 tolerances and pressure-tested to PED 2014/68/EU.",
    image: "/images/ball-valve-assembled.png",
  },
  {
    id: "02",
    label: "Exploded View",
    title: "5-Part Investment Cast Components",
    spec: "VDG P-690 • ISO 8062 CT5–CT6 • IS:11166",
    detail:
      "Left 3CV flange end cap, mirror-polished stainless steel ball, center cast body, valve stem, and right 3CV flange end cap.",
    image: "/images/ball-valve-exploded.png",
  },
];

export default function HeroSection() {
  const [viewIndex, setViewIndex] = useState(0);
  const current = SHOWCASE_VIEWS[viewIndex];

  return (
    <section className="relative bg-[#002E63] text-[#FFFFFF] overflow-hidden">
      {/* Subtle CAD Blueprint Grid Lines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-6">
        {/* Top Engineering Drawing Header Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#FFFFFF]/20 text-[11px] font-anybody font-medium uppercase tracking-[0.14em]">
          <div className="flex items-center gap-3 text-[#FFCC00]">
            <span>+</span>
            <span>MAIN PRODUCT: 3-PIECE FLANGED BALL VALVE</span>
            <span className="hidden sm:inline text-[#FFFFFF]/35">|</span>
            <span className="hidden sm:inline text-[#FFFFFF]/90">Shapar, Rajkot • Est. 1965</span>
          </div>
          <div className="flex items-center gap-3 text-[#FFFFFF]/90">
            <span>ISO 9001:2015</span>
            <span className="text-[#FF6200]">•</span>
            <span>PED 2014/68/EU</span>
            <span className="text-[#FF6200]">•</span>
            <span>AD 2000-W0</span>
          </div>
        </div>

        {/* Main Blueprint Stage */}
        <div className="py-7 lg:py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Authoritative Positioning + Spec Readout */}
          <div className="lg:col-span-5 animate-fade-in">
            <p className="font-anybody text-xs font-medium uppercase tracking-[0.16em] text-[#FFCC00] mb-3">
              Flagship Investment Casting
            </p>

            <h1 className="font-anybody text-4xl sm:text-5xl lg:text-[52px] font-bold leading-[1.06] tracking-normal text-[#FFFFFF]">
              Forged for{" "}
              <span className="text-[#FF6200]">Precision.</span>
              <br />
              Cast to Scale.
            </h1>

            <p className="mt-4 font-anybody text-[15px] sm:text-base leading-[1.55] text-[#FFFFFF]/85 max-w-md">
              From raw lost-wax investment castings to IT-6 CNC-machined 3CV
              flanged ball valves—engineered for zero-leakage industrial service.
            </p>

            {/* Spec Card */}
            <div className="mt-5 p-4 sm:p-5 bg-[#000000]/50 border border-[#FFFFFF]/20 border-l-4 border-l-[#FF6200]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-anybody text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FFCC00]">
                  View {current.id} / 02
                </span>
                <span className="font-anybody text-[11px] uppercase tracking-[0.1em] text-[#FFFFFF]/70">
                  {current.label}
                </span>
              </div>
              <h2 className="mt-1.5 font-anybody text-lg font-semibold text-[#FFFFFF]">
                {current.title}
              </h2>
              <p className="mt-1 font-anybody text-xs font-medium text-[#FF6200]">
                {current.spec}
              </p>
              <p className="mt-1.5 font-anybody text-sm text-[#FFFFFF]/85 leading-relaxed">
                {current.detail}
              </p>
            </div>

            {/* Dual Action Row */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] text-[#FFFFFF] bg-[#FF6200] hover:bg-[#FFCC00] hover:text-[#002E63] transition-colors duration-200"
              >
                Request a Quote
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] text-[#FFFFFF] border border-[#FFFFFF]/60 hover:bg-[#FFFFFF] hover:text-[#002E63] transition-colors duration-200"
              >
                All 29 Products
              </Link>
            </div>
          </div>

          {/* Right Column: Clean, Seamless 3D Product Render */}
          <div className="lg:col-span-7 relative">
            <div className="relative">
              {/* Top Scale Micro-Header */}
              <div className="flex items-center justify-between text-[10px] font-anybody uppercase tracking-[0.14em] text-[#FFFFFF]/60 px-1 pb-1">
                <span>+ {current.label.toUpperCase()}</span>
                <span>VDG P-690 • ISO 8062 +</span>
              </div>

              {/* Clean Blended Product Image */}
              <div className="relative w-full aspect-[4/3] max-h-[420px] mx-auto">
                <Image
                  key={current.id}
                  src={current.image}
                  alt={current.title}
                  fill
                  priority
                  className="object-contain animate-fade-in"
                  style={{
                    maskImage:
                      "radial-gradient(ellipse 70% 70% at 50% 50%, black 55%, transparent 98%)",
                    WebkitMaskImage:
                      "radial-gradient(ellipse 70% 70% at 50% 50%, black 55%, transparent 98%)",
                  }}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>

              {/* Clean 2-Button View Switcher */}
              <div className="mt-2 grid grid-cols-2 border border-[#FFFFFF]/20 divide-x divide-[#FFFFFF]/20 bg-[#000000]/30">
                {SHOWCASE_VIEWS.map((view, idx) => {
                  const isActive = idx === viewIndex;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      onClick={() => setViewIndex(idx)}
                      className={`py-2.5 px-4 text-center transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? "bg-[#FF6200] text-[#FFFFFF]"
                          : "text-[#FFFFFF]/80 hover:text-[#FFCC00] hover:bg-[#FFFFFF]/5"
                      }`}
                    >
                      <span className="text-xs font-semibold uppercase tracking-[0.1em]">
                        {view.id} — {view.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Architectural CAD Title Block */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t-2 border-[#FFCC00] divide-x divide-[#FFFFFF]/15">
          <div className="pt-4 pb-1 pr-4">
            <p className="font-anybody text-[10px] uppercase tracking-[0.14em] text-[#FFCC00]">
              Capacity
            </p>
            <p className="mt-0.5 font-anybody text-lg sm:text-xl font-bold text-[#FFFFFF]">
              90 MT / PM
            </p>
          </div>
          <div className="pt-4 pb-1 px-4">
            <p className="font-anybody text-[10px] uppercase tracking-[0.14em] text-[#FFCC00]">
              Weight Range
            </p>
            <p className="mt-0.5 font-anybody text-lg sm:text-xl font-bold text-[#FFFFFF]">
              100g – 90 kg
            </p>
          </div>
          <div className="pt-4 pb-1 pr-4 lg:px-4 border-t lg:border-t-0 border-[#FFFFFF]/15">
            <p className="font-anybody text-[10px] uppercase tracking-[0.14em] text-[#FFCC00]">
              Campus Size
            </p>
            <p className="mt-0.5 font-anybody text-lg sm:text-xl font-bold text-[#FFFFFF]">
              80,000 Sq. Ft.
            </p>
          </div>
          <div className="pt-4 pb-1 pl-4 border-t lg:border-t-0 border-[#FFFFFF]/15">
            <p className="font-anybody text-[10px] uppercase tracking-[0.14em] text-[#FFCC00]">
              Sample Lead Time
            </p>
            <p className="mt-0.5 font-anybody text-lg sm:text-xl font-bold text-[#FFFFFF]">
              &lt; 2 Weeks
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
