import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { COMPANY_INFO, TIMELINE } from "@/data/mangalData";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Over 55 years of casting heritage since 1965. Learn about Mangal Invest Cast Pvt. Ltd.'s 80,000 sq. ft. facility in Shapar, Rajkot.",
};

export default function AboutPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#002E63] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#FFCC00]">
            About {COMPANY_INFO.shortName}
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-tight">
            {COMPANY_INFO.tagline}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed">
            Standing with pride since 1965 in grey cast iron and expanded into lost-wax investment
            casting in 2004, Mangal Invest Cast Pvt. Ltd. combines multi-generational metallurgical
            expertise with modern automated manufacturing.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-medium text-[#002E63]">
                Built for Scale, Precision &amp; Long-Term Partnerships
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Our 2021 expansion in Shapar (Veraval), Rajkot established an 80,000 sq. ft.
                campus—including a 36,000 sq. ft. investment casting facility and a 9,000 sq. ft.
                precision CNC machine shop—capable of producing up to 90 metric tonnes of
                investment castings per month.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                Every stage—from ERP-tracked tool storage (2,000+ dies) and centralized closed-loop
                wax handling to spectrometer-verified pouring and CMM inspection—is engineered for
                zero-defect consistency.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <a
                  href="/docs/presentation-booklet-mipl.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 text-xs font-medium uppercase tracking-[0.1em] text-white bg-[#002E63] hover:bg-[#00224a] rounded transition-colors"
                >
                  Download Corporate Presentation ↗
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center px-6 py-3 text-xs font-medium uppercase tracking-[0.1em] text-[#002E63] border-2 border-[#002E63] hover:bg-[#002E63] hover:text-white rounded transition-colors"
                >
                  Partner With Us
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="rounded overflow-hidden border border-slate-200">
                <Image
                  src="/images/facility/p2_1.jpeg"
                  alt="MICPL Manufacturing Plant"
                  width={500}
                  height={400}
                  className="w-full h-52 sm:h-64 object-cover"
                />
              </div>
              <div className="rounded overflow-hidden border border-slate-200">
                <Image
                  src="/images/facility/p3_1.jpeg"
                  alt="Tooling and Wax Injection Facility"
                  width={500}
                  height={400}
                  className="w-full h-52 sm:h-64 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Heritage Timeline */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#FF6200]">
            Our Journey
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-medium text-[#002E63]">
            Six Decades of Foundry Growth
          </h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TIMELINE.map((item) => (
              <div
                key={item.year}
                className="bg-white p-6 rounded border border-slate-200 border-t-4 border-t-[#002E63]"
              >
                <span className="inline-block px-2.5 py-1 text-xs font-semibold bg-[#FF6200] text-white rounded">
                  {item.year}
                </span>
                <h3 className="mt-4 text-lg font-medium text-[#002E63]">{item.title}</h3>
                <p className="mt-2 text-[16px] text-slate-700 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
