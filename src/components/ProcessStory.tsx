"use client";

import { useState } from "react";
import Image from "next/image";

interface ProcessStep {
  step: string;
  phase: string;
  title: string;
  image: string;
  points: string[];
}

const PHASES = [
  "All 21 Stages",
  "Tooling & Wax",
  "Shelling & Casting",
  "Finishing & Metallurgy",
  "Machining & Inspection",
];

const PROCESS_STORY_STEPS: ProcessStep[] = [
  {
    step: "01",
    phase: "Tooling & Wax",
    title: "INTEGRATED TOOL STORAGE ROOM",
    image: "/images/process/p3_1.jpeg",
    points: [
      "Can store up to 2,000 tools (Auto / Manual).",
      "Keeps track record of each tool in our ERP system.",
      "Maintains die records including past history, present revisions & inspection reports.",
    ],
  },
  {
    step: "02",
    phase: "Tooling & Wax",
    title: "WAX PATTERN INJECTION",
    image: "/images/process/p3_2.jpeg",
    points: [
      "Equipped with hi-tech auto as well as manual wax injection press machines.",
      "Injected wax patterns are thoroughly inspected visually and dimensionally.",
      "Controls room temperature, wax hardness & ash content, plus machine temperature, pressure & dwell time.",
    ],
  },
  {
    step: "03",
    phase: "Tooling & Wax",
    title: "WAX PATTERNS",
    image: "/images/process/p4_5.jpeg",
    points: [
      "Precision sacrificial wax replicas capture intricate internal and external part geometry.",
      "Each pattern is staged and verified for surface finish prior to tree assembly.",
    ],
  },
  {
    step: "04",
    phase: "Tooling & Wax",
    title: "WAX ASSEMBLY",
    image: "/images/process/p4_0.jpeg",
    points: [
      "Each wax pattern is attached to the Runner / Sprue to form a tree shell.",
      "Tree shells are thoroughly checked esthetically, for welding/patching, air vents, and dimensionally.",
    ],
  },
  {
    step: "05",
    phase: "Shelling & Casting",
    title: "PRIMARY COATING",
    image: "/images/process/p4_1.jpeg",
    points: [
      "Wax trees are dipped in fine refractory slurry and stuccoed with zircon sand.",
      "Forms a smooth, high-definition inner mold face for superior casting surface finish.",
    ],
  },
  {
    step: "06",
    phase: "Shelling & Casting",
    title: "BACK-UP COATING",
    image: "/images/process/p4_6.jpeg",
    points: [
      "8–15 layers of ceramic coats are applied depending on component size and weight.",
      "Builds structural shell strength to withstand molten metal hydrostatic pressure.",
    ],
  },
  {
    step: "07",
    phase: "Shelling & Casting",
    title: "SHELLING",
    image: "/images/process/p5_1.jpeg",
    points: [
      "Shelling and drying take place between intermediate coats in an air-conditioned room.",
      "Hi-tech machinery controls room temperature and relative humidity (RH) with full coat-by-coat logs.",
    ],
  },
  {
    step: "08",
    phase: "Shelling & Casting",
    title: "DEWAXING AND WAX ROOM",
    image: "/images/process/p5_0.jpeg",
    points: [
      "Centralized wax feeding and transferring line with zero human touch between tanks.",
      "100% of wax passes through a high-shear wax centrifuge before returning straight to injection presses.",
    ],
  },
  {
    step: "09",
    phase: "Shelling & Casting",
    title: "DEWAXED SHELL STORE",
    image: "/images/process/p6_3.jpeg",
    points: [
      "Hollow ceramic shells with wax completely evacuated are inspected and staged in racks.",
      "Ready for high-temperature shell firing and molten metal pouring.",
    ],
  },
  {
    step: "10",
    phase: "Shelling & Casting",
    title: "SHELL FIRING",
    image: "/images/process/p6_0.jpeg",
    points: [
      "Shells are pre-heated and fired in the shell firing furnace at 800°C to 1150°C.",
      "Every quarter, the furnace is calibrated to ensure accurate thermal results.",
    ],
  },
  {
    step: "11",
    phase: "Shelling & Casting",
    title: "METAL CASTING",
    image: "/images/process/p6_1.jpeg",
    points: [
      "Hot shells are placed on trays and liquid metal is poured into the shells.",
      "Liquid metal temperature varies from 1550°C to 1650°C with strict control over pouring techniques.",
    ],
  },
  {
    step: "12",
    phase: "Finishing & Metallurgy",
    title: "GATE CUTTING",
    image: "/images/process/p6_2.jpeg",
    points: [
      "Cast parts are separated from runners and sprues via plasma/arc cutting and abrasive cut-off machines.",
    ],
  },
  {
    step: "13",
    phase: "Finishing & Metallurgy",
    title: "FETTLING",
    image: "/images/process/p7_3.jpeg",
    points: [
      "All castings are visually inspected and fettled through pneumatic grinders.",
      "Ensures no burrs or leftover metal remain on the castings.",
    ],
  },
  {
    step: "14",
    phase: "Finishing & Metallurgy",
    title: "HEAT TREATMENT",
    image: "/images/process/p7_2.jpeg",
    points: [
      "Controlled furnace heat treatment (solution annealing, normalizing, hardening & tempering).",
      "Relieves internal stresses and achieves target metallurgical grain structure.",
    ],
  },
  {
    step: "15",
    phase: "Finishing & Metallurgy",
    title: "TUMBLE BLASTING",
    image: "/images/process/p7_1.jpeg",
    points: [
      "Shot and media tumble blasting removes residual ceramic shell and heat-treat scale.",
      "Delivers a clean, uniform matte metallic surface ready for finishing.",
    ],
  },
  {
    step: "16",
    phase: "Finishing & Metallurgy",
    title: "GRINDING",
    image: "/images/process/p7_0.jpeg",
    points: [
      "Precision belt and surface grinding smooths parting lines and gate stubs to tight dimensional limits.",
    ],
  },
  {
    step: "17",
    phase: "Machining & Inspection",
    title: "VISUAL INSPECTION",
    image: "/images/process/p8_1.jpeg",
    points: [
      "In-process visual inspection verifies surface soundness, cleanliness, and casting integrity before machining.",
    ],
  },
  {
    step: "18",
    phase: "Machining & Inspection",
    title: "STRAIGHTENING",
    image: "/images/process/p8_2.jpeg",
    points: [
      "Hydraulic press straightening corrects any minor thermal distortion to meet flatness and runout tolerances.",
    ],
  },
  {
    step: "19",
    phase: "Machining & Inspection",
    title: "WELDING",
    image: "/images/process/p8_0.jpeg",
    points: [
      "Well equipped with both TIG and MIG welding stations.",
      "Certified welders follow qualified WPS / PQR welding procedures.",
    ],
  },
  {
    step: "20",
    phase: "Machining & Inspection",
    title: "FINAL VISUAL & DIMENSIONAL INSPECTION",
    image: "/images/process/p9_0.jpeg",
    points: [
      "Each cast and machined part is visually and dimensionally inspected against customer drawings.",
      "Verified using CMM and calibrated gauges to maintain strict quality parameters.",
    ],
  },
  {
    step: "21",
    phase: "Machining & Inspection",
    title: "MACHINED PART (IT-6 PRECISION)",
    image: "/images/process/p9_1.jpeg",
    points: [
      "In-house CNC Turning, VMC, Induction Hardening, Milling & Cylindrical Grinding.",
      "Delivers finished precision components having IT-6 & close tolerances ready for export.",
    ],
  },
];

export default function ProcessStory() {
  const [selectedPhase, setSelectedPhase] = useState("All 21 Stages");

  const visibleSteps =
    selectedPhase === "All 21 Stages"
      ? PROCESS_STORY_STEPS
      : PROCESS_STORY_STEPS.filter((s) => s.phase === selectedPhase);

  return (
    <div>
      {/* Phase Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="flex flex-wrap gap-2">
          {PHASES.map((phase) => {
            const active = selectedPhase === phase;
            return (
              <button
                key={phase}
                type="button"
                onClick={() => setSelectedPhase(phase)}
                className={`px-4 py-2 rounded text-xs font-medium uppercase tracking-wider transition-colors cursor-pointer ${
                  active
                    ? "bg-[#FF6200] text-white"
                    : "bg-[#F8FAFC] text-[#002E63] border border-slate-200 hover:border-[#002E63]"
                }`}
              >
                {phase}
              </button>
            );
          })}
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-[#002E63]">
          Showing {visibleSteps.length} of 21 Stages
        </span>
      </div>

      {/* Professional Engineering Timeline Grid */}
      <div className="mt-8 relative">
        {/* Vertical Timeline Spine (Desktop) */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2"
        />

        <div className="space-y-8">
          {visibleSteps.map((item, idx) => {
            const imageOnLeft = idx % 2 === 0;
            return (
              <div
                key={item.step}
                className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
              >
                {/* Center Timeline Step Marker (Desktop) */}
                <div
                  aria-hidden="true"
                  className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-[#002E63] border-4 border-white text-[#FFCC00] text-xs font-semibold items-center justify-center"
                >
                  {item.step}
                </div>

                {/* Image Column */}
                <div
                  className={`lg:col-span-6 ${
                    imageOnLeft ? "lg:order-1 lg:pr-8" : "lg:order-2 lg:pl-8"
                  }`}
                >
                  <div className="rounded overflow-hidden border border-slate-200 bg-[#F8FAFC] p-2 flex items-center justify-center">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={720}
                      height={460}
                      className="w-full h-56 sm:h-64 object-contain"
                    />
                  </div>
                </div>

                {/* Content Column */}
                <div
                  className={`lg:col-span-6 ${
                    imageOnLeft ? "lg:order-2 lg:pl-8" : "lg:order-1 lg:pr-8"
                  }`}
                >
                  <div className="p-6 rounded border border-slate-200 border-l-4 border-l-[#FF6200] bg-white">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider bg-[#002E63] text-[#FFCC00] rounded">
                        Stage {item.step}
                      </span>
                      <span className="text-xs font-medium uppercase tracking-wider text-[#FF6200]">
                        {item.phase}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg sm:text-xl font-semibold text-[#002E63]">
                      {item.title}
                    </h3>

                    <ul className="mt-3 space-y-2 text-[15px] text-slate-700 leading-relaxed">
                      {item.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FF6200] mt-2 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
