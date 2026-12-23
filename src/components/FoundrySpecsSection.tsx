"use client";

import { useState } from "react";

const TECHNICAL_SPECS = [
  { label: "Single-Piece Weight", value: "100g – 90 Kg" },
  { label: "Max Envelope", value: "500×500×400 mm" },
  { label: "Casting Standard", value: "VDG P-690 / ISO 8062" },
  { label: "Machining", value: "IT-6 Tolerance" },
  { label: "Shell Firing", value: "800°C – 1150°C" },
  { label: "Metal Pouring", value: "1550°C – 1650°C" },
];

const ALLOY_ELEMENTS = [
  {
    num: "01",
    symbol: "300",
    base: "Fe-Cr-Ni",
    name: "300 Series Stainless",
    grades: "SS 304, 304L, 316, 316L (CF8 / CF8M / CF3M)",
    use: "Valves, pumps, food & dairy sanitary equipment, and chemical processing.",
  },
  {
    num: "02",
    symbol: "400",
    base: "Fe-Cr",
    name: "400 Series Stainless",
    grades: "SS 410, 416, 420, 431 (CA15 / CA40)",
    use: "High-strength shafts, valve stems, wear rings, and automotive components.",
  },
  {
    num: "03",
    symbol: "DPX",
    base: "Fe-Cr-Ni-Mo",
    name: "Duplex Stainless",
    grades: "CD4MCu, 2205, Super Duplex 2507",
    use: "Offshore oil & gas, desalination, and high-chloride corrosive pipelines.",
  },
  {
    num: "04",
    symbol: "PH",
    base: "Fe-Cr-Cu",
    name: "Precipitation Hardening SS",
    grades: "17-4PH (CB7Cu-1), 15-5PH",
    use: "High-stress aerospace, defense, and precision actuator housings.",
  },
  {
    num: "05",
    symbol: "WCB",
    base: "Fe-C",
    name: "Carbon Steel",
    grades: "WCB, WCC, AISI 1020, 1045",
    use: "Industrial valve bodies, structural corner blocks, and general engineering.",
  },
  {
    num: "06",
    symbol: "LAS",
    base: "Fe-Cr-Mo",
    name: "Low Alloy Steels",
    grades: "4140, 4340, 8620, WC6, WC9",
    use: "High-wear agricultural linkages, gears, and high-temperature steam valves.",
  },
  {
    num: "07",
    symbol: "Ni",
    base: "Ni-Base",
    name: "Nickel Base",
    grades: "Inconel, Monel, Hastelloy",
    use: "Extreme heat and severe acid/chemical resistance in petrochemical plants.",
  },
  {
    num: "08",
    symbol: "Co",
    base: "Co-Cr-W",
    name: "Cobalt Based",
    grades: "Stellite 6, Stellite 21",
    use: "High-wear valve seats, turbine components, and thermal-shock parts.",
  },
  {
    num: "09",
    symbol: "Cu",
    base: "Cu-Base",
    name: "Copper Based",
    grades: "Electrolytic Copper, Cu-Ni",
    use: "Electrical switchgear, busbar clamps, and marine heat-exchanger parts.",
  },
  {
    num: "10",
    symbol: "Brz",
    base: "Cu-Sn-Al",
    name: "Brass & Bronze",
    grades: "Aluminum Bronze, Phosphor Bronze, Gunmetal",
    use: "Fire-fighting hydrants, marine impellers, and corrosion-free bushings.",
  },
];

export default function FoundrySpecsSection() {
  const [selected, setSelected] = useState(0);
  const active = ALLOY_ELEMENTS[selected];

  return (
    <section className="py-16 sm:py-20 bg-[#002E63]/40 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl border border-slate-200/80 shadow-xl p-6 sm:p-10">
        {/* Part 1: Architectural Horizontal Engineering Spec Strip */}
        <div className="pb-12 border-b border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6200]">
                Technical Specifications
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold text-[#002E63]">
                Foundry &amp; Machining Parameters
              </h2>
            </div>
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              IS:11166 • VDG P-690 • ISO 8062
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {TECHNICAL_SPECS.map((spec) => (
              <div key={spec.label} className="border-l-2 border-[#FF6200] pl-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {spec.label}
                </p>
                <p className="mt-1 font-anybody text-base sm:text-lg font-semibold text-[#002E63]">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Creative Periodic-Style Metallurgy Matrix */}
        <div className="pt-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6200]">
                50+ Alloy Grades Poured
              </p>
              <h3 className="mt-1.5 text-2xl sm:text-3xl font-semibold text-[#002E63]">
                Ferrous &amp; Non-Ferrous Metallurgy Matrix
              </h3>
            </div>
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Select any alloy tile to inspect
            </span>
          </div>

          {/* 10 Rounded Soft-Surface Alloy Tiles (Fredoka Display Symbols) */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
            {ALLOY_ELEMENTS.map((item, idx) => {
              const isActive = idx === selected;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setSelected(idx)}
                  className={`p-4 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#002E63] text-white ring-2 ring-[#FF6200]"
                      : "bg-[#F8FAFC] hover:bg-slate-100 text-[#002E63]"
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider">
                    <span className={isActive ? "text-[#FFCC00]" : "text-slate-400"}>
                      {item.num}
                    </span>
                    <span className={isActive ? "text-slate-300" : "text-slate-400"}>
                      {item.base}
                    </span>
                  </div>
                  <p
                    className={`mt-2 font-anybody text-2xl font-semibold tracking-tight ${
                      isActive ? "text-[#FF6200]" : "text-[#002E63]"
                    }`}
                  >
                    {item.symbol}
                  </p>
                  <p
                    className={`mt-1 text-xs font-medium leading-snug ${
                      isActive ? "text-white" : "text-slate-700"
                    }`}
                  >
                    {item.name}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Alloy Specification Bar */}
          <div className="mt-5 p-6 rounded-xl bg-[#002E63] text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="font-anybody text-xs font-semibold uppercase tracking-[0.12em] text-[#FFCC00]">
                {active.num} — {active.name} ({active.base})
              </p>
              <p className="mt-1 text-base sm:text-lg font-semibold text-white">{active.grades}</p>
            </div>
            <p className="text-sm text-slate-200 max-w-md">{active.use}</p>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
