import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GrowthStoryGraph from "@/components/GrowthStoryGraph";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Over 55 years of casting heritage since 1965. Learn about Mangal Invest Cast Pvt. Ltd.'s 80,000 sq. ft. facility in Shapar, Rajkot and the 10 industries we serve.",
  alternates: {
    canonical: "/about",
  },
};

const CASTING_VERTICALS = [
  {
    vertical: "Sand Casting (Since 1965)",
    process: "No-bake & Green sand molding",
    moc: "Grey Cast Iron",
    weightRange: "25 – 250 Kgs single piece",
    capacity: "1,800 MT / PA",
  },
  {
    vertical: "Investment Casting (Since 2004)",
    process: "Lost-wax ceramic shelling (8–15 coats)",
    moc: "Fe, Ni, Cu alloys grade (50+ alloys)",
    weightRange: "Few grams (100g) to 90 Kg",
    capacity: "1,000 MT / PA (90 MT / PM)",
  },
];

const INDUSTRIES_SERVED = [
  {
    name: "Agricultural Equipment",
    image: "/images/industries/agricultural.jpg",
    detail:
      "Heavy-duty wear-resistant brackets, linkages, and transmission castings built for tractors and harvesting machinery.",
  },
  {
    name: "Food & Dairy",
    image: "/images/industries/food-dairy.jpg",
    detail:
      "Sanitary-grade SS 304L and SS 316L machined components, augers, and crevice-free dairy processing fittings.",
  },
  {
    name: "Automotive",
    image: "/images/products/p16_2.jpeg",
    detail:
      "Close-tolerance IT-6 chassis, powertrain, and exhaust castings in carbon steel, low alloy, and 400 series stainless.",
  },
  {
    name: "Oil & Gas",
    image: "/images/products/p17_1.jpeg",
    detail:
      "PED 2014/68/EU certified Y-type strainers, breather valves, and pressure-retaining castings for harsh environments.",
  },
  {
    name: "Pumps",
    image: "/images/industries/pumps.jpg",
    detail:
      "Hydraulically balanced impellers, diffusers, volute casings, and pump adaptors in SS 316, Duplex, and Bronze.",
  },
  {
    name: "Valves",
    image: "/images/industries/valves.jpg",
    detail:
      "3CV flanged ball valves, butterfly valve bodies, globe valves, and wafer jacketed bodies up to 75 kg.",
  },
  {
    name: "Fire",
    image: "/images/industries/fire.jpg",
    detail:
      "Leak-tested hydrant assemblies, couplings, and nozzles in bronze, copper-base, and stainless alloys.",
  },
  {
    name: "Structural Hardware",
    image: "/images/products/p19_4.jpeg",
    detail:
      "High-strength container corner blocks and heavy structural castings up to 90 kg single-piece weight.",
  },
  {
    name: "General Engineering",
    image: "/images/process/p9_1.jpeg",
    detail:
      "Custom multi-geometry industrial hubs, solenoid housings, and electrical switchgear components.",
  },
  {
    name: "Fittings & Assemblies",
    image: "/images/industries/fittings.jpg",
    detail:
      "Precision stainless steel elbows, tees, couplings, hydro nozzles, and turnkey CNC-machined sub-assemblies.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-transparent text-black">
      {/* Page Header — Clean Industrial Editorial (Axima / Franklin Castings style) */}
      <section className="bg-[#002E63]/40 text-white py-12 sm:py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#002E63]/55 backdrop-blur-sm border border-white/15 rounded-lg p-6 sm:p-10">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-slate-300 mb-4">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#FF6200] font-semibold">About Us</span>
            </div>
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.12]">
                Mangal Invest Cast Pvt. Ltd. — The Engineering of Excellence
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed">
                Standing with pride since 1965 into casting and expanded its new vertical of
                Investment Casting since 2004.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Official About MICPL Overview (Presentation Booklet Page 2) */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-[#FF6200]" />
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6200]">
                  Why Mangal?
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-semibold text-[#002E63] tracking-tight">
                Lost-Wax Precision from 100 Gms. to 90 Kg.
              </h2>
              <p className="text-[16px] text-slate-600 leading-relaxed">
                MICPL produces Investment Castings through the lost-wax process with weights
                ranging from <strong className="text-[#002E63] font-semibold">100 Gms. – 90 Kg.</strong> single
                piece cast components of{" "}
                <strong className="text-[#002E63] font-semibold">500mm × 500mm × 400mm</strong> in size.
              </p>
              <p className="text-[16px] text-slate-600 leading-relaxed">
                We pour all types of Ferrous &amp; Non-Ferrous Alloys including 300 and 400 Series
                Stainless, Duplex Stainless, Precipitation Hardening Stainless, Carbon Steel, Low
                Alloy Steels, Nickel Base, Cobalt Base, Copper Base, Brass, and Bronze.
              </p>
              <p className="text-[16px] text-slate-600 leading-relaxed">
                Today we have the capacity to produce up to{" "}
                <strong className="text-[#002E63] font-semibold">90 MT of castings per month</strong>. Dimensional
                tolerances conform to <strong className="text-[#002E63] font-semibold">VDG P-690, ISO 8062, and IS:11166</strong>,
                with in-house machining achieving <strong className="text-[#002E63] font-semibold">IT-6 &amp; close tolerances</strong>.
              </p>

              {/* Minimal Key Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
                {[
                  { label: "Weight Range", value: "100g – 90 Kg" },
                  { label: "Alloys Poured", value: "50+ Grades" },
                  { label: "Monthly Output", value: "90 MT / PM" },
                  { label: "Machining", value: "IT-6 Grade" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-3.5 rounded-lg border border-slate-200 bg-[#F8FAFC]"
                  >
                    <p className="text-[11px] uppercase tracking-wider text-slate-500">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-base font-semibold text-[#002E63]">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href="/docs/presentation-booklet-mipl.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#002E63] border border-[#002E63]/25 hover:border-[#002E63] bg-white rounded transition-colors"
                >
                  Corporate Presentation (PDF) ↗
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white bg-[#FF6200] hover:bg-[#e55800] rounded transition-colors"
                >
                  Partner With Us
                </Link>
              </div>
            </div>

            {/* THEN (2004) vs NOW (2021) Facility Showcase */}
            <div className="lg:col-span-6 space-y-5">
              <div className="rounded-lg overflow-hidden border border-slate-200 bg-white">
                <div className="px-5 py-3 border-b border-slate-200 bg-[#F8FAFC] flex items-center justify-between text-xs font-semibold uppercase tracking-wider">
                  <span className="text-[#002E63]">NOW — Shapar, Rajkot (2021)</span>
                  <span className="text-slate-500 font-medium">90 MT/PM • 80,000 Total Sq. Ft.</span>
                </div>
                <div className="relative w-full aspect-[16/10] bg-white">
                  <Image
                    src="/images/facility/shapar-aerial.jpeg"
                    alt="MICPL Shapar Rajkot 80,000 Sq. Ft. Campus and Proposed Machine Shop"
                    fill
                    className="object-contain"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>

              <div className="rounded-lg overflow-hidden border border-slate-200 bg-white">
                <div className="px-5 py-3 border-b border-slate-200 bg-[#F8FAFC] flex items-center justify-between text-xs font-semibold uppercase tracking-wider">
                  <span className="text-slate-700">THEN — Aji GIDC, Rajkot (Founded 2004)</span>
                  <span className="text-slate-500 font-medium">20 MT/PM • 9,000 Total Sq. Ft.</span>
                </div>
                <div className="relative w-full aspect-[16/10] bg-white">
                  <Image
                    src="/images/facility/cat_p3_0.jpeg"
                    alt="MICPL Aji GIDC Rajkot Original 2004 Facility"
                    fill
                    className="object-contain"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Easy-to-Read Animated Growth Graph */}
      <section className="py-14 sm:py-20 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-[#FF6200]" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6200]">
                Our Journey
              </span>
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#002E63] tracking-tight">
              Six Decades of Foundry Growth
            </h2>
          </div>

          <GrowthStoryGraph />

          {/* Dual-Vertical Capacity Table (Catalogue Page 2) */}
          <div className="mt-8 bg-white rounded-lg border border-slate-200 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#002E63] text-white text-xs uppercase tracking-wider">
                  <th className="py-3.5 px-5 font-medium">Manufacturing Vertical</th>
                  <th className="py-3.5 px-5 font-medium">Process</th>
                  <th className="py-3.5 px-5 font-medium">Material of Construction (MOC)</th>
                  <th className="py-3.5 px-5 font-medium">Weight Range</th>
                  <th className="py-3.5 px-5 font-medium">Annual Capacity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
                {CASTING_VERTICALS.map((row) => (
                  <tr key={row.vertical} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-5 font-semibold text-[#002E63]">{row.vertical}</td>
                    <td className="py-4 px-5">{row.process}</td>
                    <td className="py-4 px-5">{row.moc}</td>
                    <td className="py-4 px-5">{row.weightRange}</td>
                    <td className="py-4 px-5 font-semibold text-[#002E63]">{row.capacity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Industries Served (All 10 Sectors with Real Product Photos & Explanations) */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-[#FF6200]" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6200]">
                Global Sector Reach
              </span>
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#002E63] tracking-tight">
              Industries Served
            </h2>
            <p className="mt-2 text-[16px] text-slate-600 max-w-2xl">
              Precision investment castings and CNC-machined assemblies engineered for 10 critical
              industrial sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {INDUSTRIES_SERVED.map((ind, idx) => (
              <div
                key={ind.name}
                className="group rounded-lg border border-slate-200 hover:border-[#002E63] transition-colors bg-white overflow-hidden flex flex-col"
              >
                <div className="relative w-full aspect-[16/10] bg-[#F8FAFC] border-b border-slate-100 overflow-hidden">
                  <Image
                    src={ind.image}
                    alt={ind.name}
                    fill
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 text-[10px] font-semibold tracking-wider bg-white/90 text-[#002E63] rounded border border-slate-200/80">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="p-4 flex-1">
                  <h3 className="text-base font-semibold text-[#002E63]">{ind.name}</h3>
                  <p className="mt-1.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {ind.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
