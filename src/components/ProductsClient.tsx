"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ALLOYS, PRODUCTS } from "@/data/mangalData";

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
    <div>
      {/* Header */}
      <section className="bg-[#002E63] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#FFCC00]">
            Product Portfolio &amp; Metallurgy
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-tight">
            Engineered Castings &amp; Machined Components
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed">
            Single-piece investment castings from <strong className="text-white">100g to 90 kg</strong>{" "}
            and up to <strong className="text-white">500 × 500 × 400 mm</strong>, manufactured to
            VDG P-690, ISO 8062, and IS:11166 tolerances.
          </p>
        </div>
      </section>

      {/* Filter & Product Grid */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Industry Filter Pills */}
          <div className="flex flex-wrap gap-2 pb-8 border-b border-slate-200">
            {FILTER_INDUSTRIES.map((industry) => {
              const active = selectedIndustry === industry;
              return (
                <button
                  key={industry}
                  type="button"
                  onClick={() => setSelectedIndustry(industry)}
                  className={`px-4 py-2 rounded text-xs font-medium uppercase tracking-wider transition-colors duration-200 ${
                    active
                      ? "bg-[#FF6200] text-white"
                      : "bg-[#F8FAFC] text-[#002E63] border border-slate-200 hover:border-[#002E63]"
                  }`}
                >
                  {industry}
                </button>
              );
            })}
          </div>

          {/* Product Cards */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="flex flex-col justify-between rounded border border-slate-200 hover:border-[#002E63] transition-colors duration-200 bg-white overflow-hidden"
              >
                <div>
                  <div className="bg-[#F8FAFC] border-b border-slate-200 h-52 flex items-center justify-center p-4">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={400}
                      height={260}
                      className="max-h-44 w-auto object-contain"
                    />
                  </div>
                  <div className="p-6 pb-0">
                    <span className="inline-block px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider bg-[#F1F5F9] text-[#002E63] rounded">
                      {product.industry}
                    </span>
                    <h2 className="mt-3 text-xl font-semibold text-[#002E63]">{product.name}</h2>
                    <p className="mt-2 text-[16px] text-slate-700 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="m-6 mt-6 pt-4 border-t border-slate-100 space-y-2 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500 font-medium">Materials:</span>
                    <span className="text-slate-900 font-medium text-right">{product.material}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500 font-medium">Weight Range:</span>
                    <span className="text-slate-900 font-medium">{product.weightRange}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500 font-medium">Standard:</span>
                    <span className="text-[#FF6200] font-semibold">{product.tolerance}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alloys & Catalogue Download */}
      <section className="py-16 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#002E63] text-white rounded-lg p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#FFCC00]">
                50+ Alloy Grades Available
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold">
                Custom Alloy &amp; Drawing-Based Manufacturing
              </h2>
              <p className="mt-3 text-[15px] text-slate-200 max-w-2xl">
                {ALLOYS.join(" • ")}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href="/docs/catalogue-mipl.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 text-xs font-medium uppercase tracking-[0.1em] text-[#002E63] bg-[#FFCC00] hover:bg-yellow-400 rounded transition-colors"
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
