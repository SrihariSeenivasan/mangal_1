"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const ALLOYS = [
  "300 Series Stainless Steel",
  "400 Series Stainless Steel",
  "Duplex & Super Duplex Stainless",
  "Precipitation Hardening Stainless",
  "Carbon Steel",
  "Low Alloy Steels",
  "Nickel Base Alloys",
  "Cobalt Base Alloys",
  "Copper Base Alloys",
  "Brass & Bronze",
];

const PRODUCTS = [
  {
    id: "01-3cv-flange",
    name: "3CV Flange End",
    industry: "Valves & Flow Control",
    material: "CF8, CF8M, WCB, Duplex SS",
    weightRange: "0.4 kg – 35 kg",
    tolerance: "ISO 8062 CT5–CT6",
    description: "Three-piece flanged end connections engineered for pressure-retaining ball valves.",
    image: "/images/products/p15_2.jpeg",
  },
  {
    id: "02-ball-valve",
    name: "Ball Valve Castings",
    industry: "Valves & Flow Control",
    material: "300/400 Series SS, Duplex, Carbon Steel",
    weightRange: "0.5 kg – 45 kg",
    tolerance: "VDG P-690 / ISO 8062",
    description: "High-integrity investment-cast ball valve bodies with superior surface finish.",
    image: "/images/products/p15_0.jpeg",
  },
  {
    id: "03-ball-valve-parts",
    name: "Ball Valve Parts & Components",
    industry: "Valves & Flow Control",
    material: "SS 304, SS 316, WCB, Duplex",
    weightRange: "0.1 kg – 25 kg",
    tolerance: "IT-6 Machined",
    description: "Precision balls, stems, bonnets, and valve sub-assemblies machined to IT-6.",
    image: "/images/products/p15_1.jpeg",
  },
  {
    id: "04-fire-assembly",
    name: "Fire Assembly Castings",
    industry: "Fire Fighting Systems",
    material: "Copper Base, Bronze, SS 304/316",
    weightRange: "0.3 kg – 18 kg",
    tolerance: "IS:11166 / ISO 8062",
    description: "Reliable fire assembly castings tested under strict leak and pressure norms.",
    image: "/images/products/p15_3.jpeg",
  },
  {
    id: "05-automotive",
    name: "Automotive Industry Castings",
    industry: "Automotive & Commercial Vehicles",
    material: "Carbon Steel, Low Alloy, 400 Series SS",
    weightRange: "0.25 kg – 25 kg",
    tolerance: "IT-6 Close Tolerance",
    description: "High-wear brackets, linkages, and transmission components for automotive OEMs.",
    image: "/images/products/p16_2.jpeg",
  },
  {
    id: "06-agricultural",
    name: "Agricultural Machinery Parts",
    industry: "Automotive & Commercial Vehicles",
    material: "Carbon Steel, Low Alloy Steels",
    weightRange: "0.3 kg – 30 kg",
    tolerance: "VDG P-690",
    description: "Durable investment-cast components for heavy-duty agricultural equipment.",
    image: "/images/products/p16_3.jpeg",
  },
  {
    id: "07-butterfly-flappers",
    name: "Butterfly Flappers",
    industry: "Valves & Flow Control",
    material: "CF8, CF8M, Duplex SS",
    weightRange: "0.4 kg – 30 kg",
    tolerance: "ISO 8062",
    description: "Precision-cast butterfly valve discs and flappers for tight shutoff.",
    image: "/images/products/p16_5.jpeg",
  },
  {
    id: "08-butterfly-body",
    name: "Butterfly Valve Body",
    industry: "Valves & Flow Control",
    material: "CF8, CF8M, WCB, Duplex SS",
    weightRange: "1.2 kg – 65 kg",
    tolerance: "ISO 8062 CT5–CT6",
    description: "Wafer and lug-style butterfly valve bodies for industrial flow control.",
    image: "/images/products/p16_1.jpeg",
  },
  {
    id: "09-butterfly-valve-flappers",
    name: "Butterfly Valve Flappers (Heavy)",
    industry: "Valves & Flow Control",
    material: "SS 316, Duplex, Nickel Base",
    weightRange: "1.0 kg – 40 kg",
    tolerance: "PED 2014/68/EU",
    description: "High-strength butterfly valve flappers for corrosive process pipelines.",
    image: "/images/products/p16_4.jpeg",
  },
  {
    id: "10-pump-adaptors",
    name: "Pump Adaptors",
    industry: "Pumps & Fluid Handling",
    material: "SS 316, Duplex, Bronze",
    weightRange: "0.5 kg – 40 kg",
    tolerance: "IT-6 Machined",
    description: "Precision-machined pump adaptors and motor mounting brackets.",
    image: "/images/products/p16_6.jpeg",
  },
  {
    id: "11-fire-fighting",
    name: "Fire Fighting Castings",
    industry: "Fire Fighting Systems",
    material: "Copper Base, Bronze, SS 304/316",
    weightRange: "0.2 kg – 18 kg",
    tolerance: "IS:11166 / ISO 8062",
    description: "Hydrant valves, couplings, and high-pressure fire suppression castings.",
    image: "/images/products/p16_0.jpeg",
  },
  {
    id: "12-general-eng-1",
    name: "General Engineering Castings",
    industry: "General & Electrical Engineering",
    material: "Carbon Steel, Low Alloy, SS 304/316",
    weightRange: "0.1 kg – 60 kg",
    tolerance: "VDG P-690",
    description: "Custom multi-geometry industrial castings engineered to customer drawings.",
    image: "/images/products/p17_3.jpeg",
  },
  {
    id: "13-y-strainers",
    name: "Y Type Strainers",
    industry: "Oil & Gas",
    material: "300 Series SS, Low Alloy Steel",
    weightRange: "0.8 kg – 30 kg",
    tolerance: "PED 2014/68/EU",
    description: "Corrosion-resistant Y-type strainers for petrochemical and process lines.",
    image: "/images/products/p17_1.jpeg",
  },
  {
    id: "14-general-eng-2",
    name: "General Engineering Assemblies",
    industry: "General & Electrical Engineering",
    material: "Carbon Steel, Alloy Steel, SS",
    weightRange: "0.2 kg – 45 kg",
    tolerance: "ISO 8062",
    description: "Complex structural brackets, hubs, and precision mechanical housings.",
    image: "/images/products/p17_4.jpeg",
  },
  {
    id: "15-globe-valve",
    name: "Globe Valve Body",
    industry: "Valves & Flow Control",
    material: "CF8M, WCB, Nickel Base",
    weightRange: "1.5 kg – 75 kg",
    tolerance: "PED 2014/68/EU",
    description: "High-pressure globe valve bodies with uniform wall thickness.",
    image: "/images/products/p17_5.jpeg",
  },
  {
    id: "16-wafer-jacketed",
    name: "Wafer Type Jacketed Body",
    industry: "Valves & Flow Control",
    material: "SS 316L, CF8M, Duplex",
    weightRange: "2.0 kg – 55 kg",
    tolerance: "PED 2014/68/EU",
    description: "Steam-jacketed wafer valve bodies for viscous and high-temperature media.",
    image: "/images/products/p17_2.jpeg",
  },
  {
    id: "17-pump-industry",
    name: "Pump Industry Castings",
    industry: "Pumps & Fluid Handling",
    material: "SS 316, Duplex, Bronze, Nickel Base",
    weightRange: "0.4 kg – 50 kg",
    tolerance: "IT-6 Machined",
    description: "Pump casings, diffusers, volutes, and wear rings for industrial pumps.",
    image: "/images/products/p17_0.jpeg",
  },
  {
    id: "18-machined-food",
    name: "Machined Food Processing Parts",
    industry: "Food & Dairy Machinery",
    material: "SS 304L, SS 316L (Sanitary Grade)",
    weightRange: "0.1 kg – 15 kg",
    tolerance: "Ra ≤ 1.6 µm Machined",
    description: "Hygienic, crevice-free machined components for food and dairy processing.",
    image: "/images/products/p18_4.jpeg",
  },
  {
    id: "19-solenoid-body",
    name: "Solenoid Body Castings",
    industry: "General & Electrical Engineering",
    material: "SS 304, SS 316, Soft Magnetic Alloys",
    weightRange: "0.1 kg – 12 kg",
    tolerance: "IT-6 Close Tolerance",
    description: "Precision solenoid valve bodies and pneumatic actuator housings.",
    image: "/images/products/p18_7.jpeg",
  },
  {
    id: "20-food-industry",
    name: "Food Industry Castings",
    industry: "Food & Dairy Machinery",
    material: "SS 304L, SS 316L",
    weightRange: "0.2 kg – 18 kg",
    tolerance: "ISO 8062",
    description: "Corrosion-resistant sanitary castings for commercial food machinery.",
    image: "/images/products/p18_3.jpeg",
  },
  {
    id: "21-hydro-nozzle",
    name: "Hydro Nozzle Castings",
    industry: "Food & Dairy Machinery",
    material: "SS 316L, Duplex",
    weightRange: "0.1 kg – 8 kg",
    tolerance: "IT-6 Machined",
    description: "High-precision hydro nozzles with smooth internal fluid passages.",
    image: "/images/products/p18_6.jpeg",
  },
  {
    id: "22-food-machinery-1",
    name: "Food Machinery Parts (Augers & Screws)",
    industry: "Food & Dairy Machinery",
    material: "SS 316L, PH Stainless",
    weightRange: "0.3 kg – 20 kg",
    tolerance: "IT-6 / Mirror Finish",
    description: "Helical screws, augers, and rotary components for food & pharma lines.",
    image: "/images/products/p18_5.jpeg",
  },
  {
    id: "23-food-machinery-2",
    name: "Food Machinery Parts (Housings)",
    industry: "Food & Dairy Machinery",
    material: "SS 304L, SS 316L",
    weightRange: "0.2 kg – 14 kg",
    tolerance: "Ra ≤ 1.6 µm",
    description: "Sanitary manifolds, clamps, and precision-machined dairy fittings.",
    image: "/images/products/p18_2.jpeg",
  },
  {
    id: "24-machined-part",
    name: "Precision Machined Part",
    industry: "General & Electrical Engineering",
    material: "SS 316, Low Alloy, Carbon Steel",
    weightRange: "0.1 kg – 22 kg",
    tolerance: "IT-6 CNC / VMC",
    description: "Turnkey CNC-turned and VMC-milled investment castings ready for assembly.",
    image: "/images/products/p18_1.jpeg",
  },
  {
    id: "25-ss-fittings",
    name: "SS Fittings",
    industry: "Food & Dairy Machinery",
    material: "SS 304, SS 316, SS 316L",
    weightRange: "0.1 kg – 12 kg",
    tolerance: "ISO 8062 / IT-6",
    description: "Stainless steel elbows, tees, couplings, and high-pressure pipe fittings.",
    image: "/images/products/p18_0.jpeg",
  },
  {
    id: "26-breather-valve",
    name: "Breather Valve Body",
    industry: "Oil & Gas",
    material: "300 Series SS, Carbon Steel",
    weightRange: "1.0 kg – 28 kg",
    tolerance: "PED 2014/68/EU",
    description: "Storage tank breather valve bodies engineered for vapor-tight sealing.",
    image: "/images/products/p19_1.jpeg",
  },
  {
    id: "27-electrical-eng",
    name: "Electrical Engineering Castings",
    industry: "General & Electrical Engineering",
    material: "Copper Base, Brass, SS, Aluminum-Bronze",
    weightRange: "0.2 kg – 35 kg",
    tolerance: "VDG P-690",
    description: "High-conductivity switchgear, busbar clamps, and electrical housings.",
    image: "/images/products/p19_2.jpeg",
  },
  {
    id: "28-pump-impellers",
    name: "Pump Impellers",
    industry: "Pumps & Fluid Handling",
    material: "SS 316, Duplex, Bronze",
    weightRange: "0.3 kg – 38 kg",
    tolerance: "IT-6 Machined",
    description: "Hydraulically balanced closed and semi-open multi-vane pump impellers.",
    image: "/images/products/p19_0.jpeg",
  },
  {
    id: "29-corner-block",
    name: "Container Casting Corner Block",
    industry: "General & Electrical Engineering",
    material: "Carbon Steel, Low Alloy Steel",
    weightRange: "2.0 kg – 90 kg",
    tolerance: "VDG P-690 / ISO 1161",
    description: "Heavy-duty structural container corner blocks up to 90 kg single piece.",
    image: "/images/products/p19_4.jpeg",
  },
];

const FILTER_INDUSTRIES = [
  "All",
  "Valves & Flow Control",
  "Pumps & Fluid Handling",
  "Oil & Gas",
  "Food & Dairy Machinery",
  "Fire Fighting Systems",
  "Automotive & Commercial Vehicles",
  "General & Electrical Engineering",
];

export default function ProductsClient() {
  const [selectedIndustry, setSelectedIndustry] = useState("All");

  const filteredProducts =
    selectedIndustry === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.industry === selectedIndustry);

  return (
    <div className="bg-transparent text-black">
      {/* Header */}
      <section className="bg-[#002E63]/40 text-white py-12 sm:py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#002E63]/55 backdrop-blur-sm border border-white/15 rounded-lg p-6 sm:p-10">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-slate-300 mb-4">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#FF6200] font-semibold">Products</span>
            </div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-200">
              Complete Product Portfolio • 29 Product Families
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.12]">
              Engineered Castings &amp; Machined Components
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed">
              Single-piece investment castings from <strong className="text-white font-semibold">100g to 90 kg</strong>{" "}
              and up to <strong className="text-white font-semibold">500 × 500 × 400 mm</strong>, manufactured to
              VDG P-690, ISO 8062, and IS:11166 tolerances.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Product Grid */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Industry Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div className="flex flex-wrap gap-2">
              {FILTER_INDUSTRIES.map((industry) => {
                const active = selectedIndustry === industry;
                return (
                  <button
                    key={industry}
                    type="button"
                    onClick={() => setSelectedIndustry(industry)}
                    className={`px-4 py-2 rounded-md text-xs font-medium uppercase tracking-wider transition-colors duration-200 cursor-pointer ${
                      active
                        ? "bg-[#002E63] text-white"
                        : "bg-white text-slate-700 border border-slate-200 hover:border-[#002E63] hover:text-[#002E63]"
                    }`}
                  >
                    {industry}
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Showing {filteredProducts.length} of {PRODUCTS.length} Products
            </span>
          </div>

          {/* 29 Product Cards */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product, idx) => (
              <div
                key={product.id}
                className="group flex flex-col justify-between rounded-lg border border-slate-200 hover:border-[#002E63] transition-colors duration-200 bg-white overflow-hidden"
              >
                <div>
                  <div className="relative w-full aspect-[16/10] bg-[#F8FAFC] border-b border-slate-100 p-4">
                    <span className="absolute top-3 left-3 z-10 px-2 py-0.5 text-[10px] font-semibold tracking-wider bg-white text-[#002E63] border border-slate-200 rounded">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain p-3 group-hover:scale-[1.02] transition-transform duration-300"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-5 pb-0">
                    <span className="inline-block px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider bg-[#F8FAFC] text-slate-600 border border-slate-200/80 rounded">
                      {product.industry}
                    </span>
                    <h2 className="mt-3 text-lg font-semibold text-[#002E63]">{product.name}</h2>
                    <p className="mt-1.5 text-[15px] text-slate-600 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="m-5 mt-5 pt-3.5 border-t border-slate-100 space-y-1.5 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Materials</span>
                    <span className="text-slate-900 font-medium text-right">{product.material}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Weight Range</span>
                    <span className="text-slate-900 font-medium">{product.weightRange}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Standard</span>
                    <span className="text-[#002E63] font-semibold">{product.tolerance}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alloys & Catalogue Download */}
      <section className="py-14 bg-[#002E63]/40 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#002E63]/50 backdrop-blur-sm border border-white/15 text-white rounded-lg p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#FF6200]">
                50+ Alloy Grades Available
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">
                Custom Alloy &amp; Drawing-Based Manufacturing
              </h2>
              <p className="mt-2.5 text-[15px] text-slate-300 max-w-2xl">
                {ALLOYS.join(" • ")}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href="/docs/catalogue-mipl.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white border border-white/25 hover:border-white rounded transition-colors"
              >
                Download Catalogue ↗
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 text-xs font-medium uppercase tracking-[0.1em] text-white bg-[#FF6200] hover:bg-[#e55800] rounded transition-colors"
              >
                Send Drawing / RFQ
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
