"use client";

import { useState } from "react";
import Link from "next/link";

const SLIDES = [
  {
    eyebrow: "EXCELLENCE IN PRECISION CASTING • EST. 1965",
    headline: "Industrial Solutions in Lost-Wax Investment Casting",
    summary:
      "Mangal Invest Cast Pvt. Ltd. delivers 100g to 90 kg castings across 50+ ferrous and non-ferrous alloys, finished to IT-6 CNC tolerances.",
    video: "/Video/Molten_steel_poured_into_mold_bf231338.mp4",
  },
  {
    eyebrow: "80,000 SQ. FT. INTEGRATED CAMPUS • RAJKOT",
    headline: "90 MT/PM Capacity with In-House CNC Machining",
    summary:
      "From rapid 3D-printed prototypes in under 2 weeks to serial production, backed by 2,000+ ERP-tracked dies and climate-controlled shelling.",
    video: "/Video/CNC_tool_machining_metal_flange_ed3237f1.mp4",
  },
  {
    eyebrow: "ISO 9001:2015 • PED 2014/68/EU • AD 2000-W0",
    headline: "Zero-Defect Quality Verified In-House",
    summary:
      "Spectrometer analysis on every heat, computerized UTM, Charpy impact (-196°C), X-Ray Radiography, Ultrasonic, and Zeiss CMM inspection.",
    video: "/Video/Industrial_components_on_workbench_4c5b17a3.mp4",
  },
];

export default function HeroSection() {
  const [active, setActive] = useState(0);

  const current = SLIDES[active];

  return (
    <section className="relative w-full h-[calc(100vh-76px)] min-h-[600px] flex items-center bg-[#002E63] overflow-hidden">
      {/* Full-Bleed 3-Video Looping Sequence: Pour → CNC Machining → Finished Products */}
      <video
        key={current.video}
        className="absolute inset-0 w-full h-full object-cover object-center"
        src={current.video}
        poster="/images/industries/valves.jpg"
        autoPlay
        muted
        playsInline
        onEnded={() => setActive((prev) => (prev + 1) % SLIDES.length)}
      />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-12 lg:px-16 pt-16 pb-28 sm:py-24 lg:pb-32">
        <div className="max-w-2xl rounded-xl bg-black/35 backdrop-blur-md border border-white/20 p-6 sm:p-8 lg:p-10 shadow-2xl">
          <p className="font-anybody text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#FFCC00] mb-4">
            {current.eyebrow}
          </p>

          <h1 className="font-anybody text-3xl sm:text-5xl lg:text-[52px] font-bold leading-[1.1] tracking-normal text-white">
            {current.headline}
          </h1>

          <p className="mt-5 font-anybody text-base sm:text-lg leading-relaxed text-slate-100 max-w-xl">
            {current.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] text-white bg-[#FF6200] hover:bg-white hover:text-[#002E63] transition-colors duration-200"
            >
              Our Capabilities →
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] text-white border border-white/60 hover:bg-white hover:text-[#002E63] transition-colors duration-200"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </div>

      {/* Signature Axima Floating Orange Highlight Box (Bottom Right) */}
      <div className="hidden lg:block absolute right-16 bottom-24 z-20 bg-[#FF6200] text-white p-7 max-w-xs">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FFCC00]">
          Shapar, Rajkot Campus
        </p>
        <p className="mt-2 text-2xl font-bold leading-snug">
          90 MT / Month Investment Casting
        </p>
        <Link
          href="/quality"
          className="mt-4 inline-block text-xs font-semibold uppercase tracking-wider text-white border-b border-white pb-0.5 hover:text-[#FFCC00] hover:border-[#FFCC00] transition-colors"
        >
          View 21-Stage Process →
        </Link>
      </div>
    </section>
  );
}
