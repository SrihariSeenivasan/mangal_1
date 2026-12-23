import Link from "next/link";
import Image from "next/image";
import HeroSection from "@/components/HeroSection";
import FoundrySpecsSection from "@/components/FoundrySpecsSection";

const TOP_PILLARS = [
  {
    num: "01",
    title: "55+ Years Heritage",
    desc: "Continuous foundry excellence since 1965, serving global OEMs.",
  },
  {
    num: "02",
    title: "80,000 Sq. Ft. Campus",
    desc: "36,000 sq. ft. automated foundry & 9,000 sq. ft. CNC machine shop.",
  },
  {
    num: "03",
    title: "< 2 Weeks Prototyping",
    desc: "In-house 3D printing patterns for rapid sample qualification.",
  },
];

const SERVICES_BAND = [
  {
    num: "01",
    title: "Lost-Wax Investment Casting",
    desc: "Single-piece castings from 100g to 90 kg (500×500×400 mm) in 50+ ferrous & non-ferrous alloys.",
    image: "/images/facility/p4_0.jpeg",
    href: "/quality",
  },
  {
    num: "02",
    title: "IT-6 CNC & VMC Machining",
    desc: "Precision turning, VMC milling, induction hardening, and cylindrical grinding to IT-6 tolerances.",
    image: "/images/process/p9_1.jpeg",
    href: "/quality",
  },
  {
    num: "03",
    title: "Spectrometer & NDT Testing",
    desc: "Every heat verified by Spectrometer, UTM, Charpy (-196°C), X-Ray, Ultrasonic, and Zeiss CMM.",
    image: "/images/testing/t_p11_0.jpeg",
    href: "/quality",
  },
];

const FEATURED_PRODUCTS = [
  {
    name: "Ball Valve Castings",
    industry: "Valves & Flow Control",
    spec: "0.5 kg – 45 kg • VDG P-690 / ISO 8062",
    image: "/images/products/p15_0.jpeg",
  },
  {
    name: "3CV Flange End & Valve Parts",
    industry: "Valves & Flow Control",
    spec: "0.4 kg – 35 kg • ISO 8062 CT5–CT6",
    image: "/images/products/p15_3.jpeg",
  },
  {
    name: "Fire Assembly Castings",
    industry: "Fire Fighting Systems",
    spec: "0.3 kg – 18 kg • IS:11166 / ISO 8062",
    image: "/images/products/p15_2.jpeg",
  },
  {
    name: "Butterfly Valve Body & Flappers",
    industry: "Valves & Flow Control",
    spec: "1.2 kg – 65 kg • ISO 8062 CT5–CT6",
    image: "/images/products/p16_2.jpeg",
  },
  {
    name: "Automotive Industry Castings",
    industry: "Automotive & Commercial Vehicles",
    spec: "0.25 kg – 25 kg • IT-6 Tolerance",
    image: "/images/products/p16_0.jpeg",
  },
  {
    name: "Agricultural Machinery Parts",
    industry: "Agricultural Equipment",
    spec: "0.3 kg – 30 kg • VDG P-690",
    image: "/images/products/p16_1.jpeg",
  },
];

const TECHNICAL_SPECS = [
  { label: "Single-Piece Weight", value: "100 Gms – 90 Kg" },
  { label: "Max Component Size", value: "500 × 500 × 400 mm" },
  { label: "Casting Tolerances", value: "VDG P-690, ISO 8062, IS:11166" },
  { label: "Machining Precision", value: "IT-6 & Close Tolerances" },
  { label: "Shell Firing Temp", value: "800°C – 1150°C" },
  { label: "Liquid Metal Pouring", value: "1550°C – 1650°C" },
];

const ALLOYS = [
  "300 Series Stainless",
  "400 Series Stainless",
  "Duplex Stainless",
  "Precipitation Hardening SS",
  "Carbon Steel",
  "Low Alloy Steels",
  "Nickel Base",
  "Cobalt Based",
  "Copper Based",
  "Brass & Bronze",
];

const INDUSTRIES = [
  { name: "Agricultural Equipment", image: "/images/industries/agricultural.jpg", sub: "Tractors & linkages" },
  { name: "Food & Dairy", image: "/images/industries/food-dairy.jpg", sub: "Sanitary SS 316L parts" },
  { name: "Automotive", image: "/images/products/p16_2.jpeg", sub: "IT-6 powertrain castings" },
  { name: "Oil & Gas", image: "/images/products/p17_1.jpeg", sub: "PED strainers & valves" },
  { name: "Pumps", image: "/images/industries/pumps.jpg", sub: "Impellers & adaptors" },
  { name: "Valves", image: "/images/industries/valves.jpg", sub: "3CV ball & globe valves" },
  { name: "Fire Fighting", image: "/images/industries/fire.jpg", sub: "Hydrants & couplings" },
  { name: "Structural Hardware", image: "/images/products/p19_4.jpeg", sub: "Corner blocks up to 90 kg" },
  { name: "General Engineering", image: "/images/process/p9_1.jpeg", sub: "Custom CNC hubs" },
  { name: "Fittings & Assemblies", image: "/images/industries/fittings.jpg", sub: "Elbows, tees & nozzles" },
];

export default function HomePage() {
  return (
    <div className="bg-transparent text-slate-900">
      {/* 1. Axima-Style Full-Bleed Hero */}
      <HeroSection />

      {/* 2. Overlapping 3-Column Feature Strip (Exact 64px split matches -mt-16) */}
      <section className="relative z-20 w-full -mt-16 bg-[linear-gradient(to_bottom,transparent_64px,#ffffff_64px)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-2">
          <div className="grid grid-cols-1 md:grid-cols-3 bg-white border border-slate-200 shadow-lg divide-y md:divide-y-0 md:divide-x divide-slate-200">
          {TOP_PILLARS.map((item) => (
            <div key={item.num} className="p-7 sm:p-8 flex items-start gap-4">
              <span className="text-2xl font-bold text-[#FF6200] leading-none">{item.num}</span>
              <div>
                <h2 className="text-lg font-semibold text-[#002E63]">{item.title}</h2>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
          </div>
        </div>
      </section>

      {/* 3. About Split Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6200]">
                About Mangal Invest Cast Pvt. Ltd.
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#002E63] leading-tight">
                Providing Full Range of Precision Investment Castings
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Standing with pride since 1965 in foundry manufacturing and expanded into
                lost-wax investment casting in 2004, MICPL serves global OEMs from our 80,000
                sq. ft. Shapar, Rajkot campus.
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-medium text-[#002E63]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#FF6200]" />
                  <span>VDG P-690 &amp; ISO 8062</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#FF6200]" />
                  <span>50+ Ferrous &amp; Non-Ferrous Alloys</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#FF6200]" />
                  <span>2,000+ ERP-Tracked Dies</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#FF6200]" />
                  <span>ISO 9001:2015 &amp; PED Certified</span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-white bg-[#002E63] hover:bg-[#FF6200] transition-colors"
                >
                  More About Us →
                </Link>
                <a
                  href="/docs/presentation-booklet-mipl.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#002E63] border border-slate-300 hover:border-[#002E63] transition-colors"
                >
                  Company Booklet (PDF) ↗
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative w-full aspect-[16/10] border border-slate-200 overflow-hidden">
                <Image
                  src="/images/facility/shapar-aerial.jpeg"
                  alt="Mangal Invest Cast 80,000 Sq. Ft. Shapar Campus"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-6 -left-6 bg-[#002E63] text-white p-6 border-t-4 border-[#FF6200]">
                <p className="text-3xl font-bold text-[#FFCC00]">55+</p>
                <p className="text-xs uppercase tracking-wider text-slate-200 mt-1">
                  Years Foundry Experience
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dark Navy Core Capabilities Band (Axima Style) */}
      <section className="py-16 sm:py-24 bg-[#002E63]/40 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FFCC00]">
                What We Do
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-white">
                End-to-End Foundry &amp; Machining
              </h2>
            </div>
            <Link
              href="/quality"
              className="text-xs font-semibold uppercase tracking-[0.1em] text-[#FFCC00] hover:text-white transition-colors"
            >
              Explore 21-Stage Process →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES_BAND.map((srv) => (
              <Link
                key={srv.num}
                href={srv.href}
                className="group bg-white text-slate-900 overflow-hidden flex flex-col"
              >
                <div className="relative w-full aspect-[16/10] bg-slate-100">
                  <Image
                    src={srv.image}
                    alt={srv.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6 flex-1 border-t-4 border-[#FF6200]">
                  <span className="text-xs font-semibold text-[#FF6200]">{srv.num}</span>
                  <h3 className="mt-1 text-lg font-semibold text-[#002E63] group-hover:text-[#FF6200] transition-colors">
                    {srv.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{srv.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Products Grid */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6200]">
                Product Portfolio
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-[#002E63]">
                Precision Cast Components
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white bg-[#002E63] hover:bg-[#FF6200] transition-colors shrink-0"
            >
              View All 29 Products →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_PRODUCTS.map((product) => (
              <div
                key={product.name}
                className="bg-white border border-slate-200 hover:border-[#002E63] transition-colors overflow-hidden"
              >
                <div className="relative w-full aspect-[16/10] bg-white border-b border-slate-100">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain p-4"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FF6200]">
                    {product.industry}
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-[#002E63]">{product.name}</h3>
                  <p className="mt-1.5 text-xs text-slate-500">{product.spec}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Interactive Technical Specifications & 50+ Alloys */}
      <FoundrySpecsSection />

      {/* 7. Dedicated Industries Served Visual Grid (Compact Cards with Images) */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6200]">
                Global OEM Sectors
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#002E63]">
                Industries Served
              </h2>
            </div>
            <Link
              href="/about"
              className="text-xs font-semibold uppercase tracking-[0.1em] text-[#002E63] hover:text-[#FF6200] transition-colors"
            >
              View Sector Details →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {INDUSTRIES.map((ind) => (
              <div
                key={ind.name}
                className="bg-white border border-slate-200 hover:border-[#002E63] transition-colors overflow-hidden"
              >
                <div className="relative w-full h-28 bg-slate-100 border-b border-slate-100">
                  <Image
                    src={ind.image}
                    alt={ind.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  />
                </div>
                <div className="p-3.5">
                  <h3 className="text-sm font-semibold text-[#002E63] leading-snug">
                    {ind.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">{ind.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Accreditations & Request Quote Split */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6200]">
                Global Accreditations
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#002E63]">
                ISO 9001:2015 (TÜV NORD) • PED 2014/68/EU • AD 2000-Merkblatt W0
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Serving Valves, Pumps, Oil &amp; Gas, Food &amp; Dairy, Automotive, Agricultural,
                Fire Fighting, and General Engineering OEMs worldwide.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] text-white bg-[#FF6200] hover:bg-[#002E63] transition-colors"
              >
                Request a Quote →
              </Link>
              <a
                href="/docs/catalogue-mipl.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] text-[#002E63] border border-slate-300 hover:border-[#002E63] transition-colors"
              >
                Catalogue PDF ↗
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
