import Link from "next/link";
import Image from "next/image";
import HeroSection from "@/components/HeroSection";

const KEY_METRICS = [
  { value: "90 MT", label: "Monthly Casting Capacity", sub: "1,000+ MT/PA Investment Casting" },
  { value: "80,000", label: "Total Sq. Ft. Facility", sub: "36,000 Sq. Ft. Manufacturing" },
  { value: "50+", label: "Alloy Grades Poured", sub: "Ferrous & Non-Ferrous" },
  { value: "100g – 90 kg", label: "Single Piece Weight", sub: "Up to 500×500×400 mm" },
];

const KEY_FEATURES = [
  { num: "01", text: "Over 80,000 sq. ft. of total area and 36,000 sq. ft. manufacturing facility." },
  { num: "02", text: "50+ year history of excellence in Grey Cast Iron & 17+ years in Investment Casting." },
  { num: "03", text: "Capacity to produce up to 90 metric tonnes of investment castings per month." },
  { num: "04", text: "Single-piece components from a few grams (100g) up to 90 kg." },
  { num: "05", text: "In-house 3D printing patterns delivering sample castings in less than 2 weeks." },
  { num: "06", text: "Machine precision components achieving IT-6 & close tolerances." },
];

const FEATURED_PRODUCTS = [
  {
    id: "ball-valve",
    name: "Ball Valve Castings",
    industry: "Valves & Flow Control",
    weightRange: "0.5 kg – 45 kg",
    tolerance: "VDG P-690 / ISO 8062",
    description: "High-integrity pressure-retaining ball valve bodies and components with superior surface finish.",
    image: "/images/products/p15_0.jpeg",
  },
  {
    id: "3cv-flange",
    name: "3CV Flange End & Valve Parts",
    industry: "Valves & Flow Control",
    weightRange: "0.4 kg – 35 kg",
    tolerance: "ISO 8062 CT5–CT6",
    description: "Three-piece flanged end connections and precision ball valve parts.",
    image: "/images/products/p15_3.jpeg",
  },
  {
    id: "fire-assembly",
    name: "Fire Assembly Castings",
    industry: "Fire Fighting Systems",
    weightRange: "0.3 kg – 18 kg",
    tolerance: "IS:11166 / ISO 8062",
    description: "Reliable fire assembly castings tested under strict leak and pressure norms.",
    image: "/images/products/p15_2.jpeg",
  },
  {
    id: "butterfly-valve",
    name: "Butterfly Valve Body & Flappers",
    industry: "Valves & Flow Control",
    weightRange: "1.2 kg – 65 kg",
    tolerance: "ISO 8062 CT5–CT6",
    description: "Butterfly valve bodies and flappers engineered for zero-leakage industrial flow control.",
    image: "/images/products/p16_2.jpeg",
  },
  {
    id: "automotive-castings",
    name: "Automotive Industry Castings",
    industry: "Automotive & Commercial Vehicles",
    weightRange: "0.25 kg – 25 kg",
    tolerance: "IT-6 Close Tolerance",
    description: "High-wear brackets, linkages, and transmission components for automotive OEMs.",
    image: "/images/products/p16_0.jpeg",
  },
  {
    id: "agri-parts",
    name: "Agricultural Machinery Parts",
    industry: "Automotive & Commercial Vehicles",
    weightRange: "0.3 kg – 30 kg",
    tolerance: "VDG P-690",
    description: "Durable investment-cast components for heavy-duty agricultural equipment.",
    image: "/images/products/p16_1.jpeg",
  },
];

const INDUSTRIES = [
  "Valves & Flow Control",
  "Pumps & Fluid Handling",
  "Oil & Gas",
  "Food & Dairy Machinery",
  "Automotive & Commercial Vehicles",
  "Agricultural Equipment",
  "Fire Fighting Systems",
  "Structural & Architectural Hardware",
  "General & Electrical Engineering",
  "Fittings & Assemblies",
];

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

const CERTIFICATIONS = [
  {
    code: "ISO 9001:2015",
    issuer: "TÜV NORD",
    detail: "Certified Quality Management System across foundry and precision machining operations.",
  },
  {
    code: "PED 2014/68/EU",
    issuer: "European Pressure Equipment Directive",
    detail: "Approved for pressure-retaining castings and industrial valve/pump components.",
  },
  {
    code: "AD 2000-Merkblatt W0",
    issuer: "German Pressure Vessel Standard",
    detail: "Qualified material manufacturing for high-integrity European & global markets.",
  },
];

const FACILITY_GALLERY = [
  { src: "/images/facility/p2_1.jpeg", label: "Shapar 80,000 Sq. Ft. Campus" },
  { src: "/images/facility/p3_1.jpeg", label: "2,000+ ERP-Tracked Tool Room" },
  { src: "/images/facility/p3_2.jpeg", label: "Closed-Loop Wax Injection" },
  { src: "/images/facility/p3_3.jpeg", label: "Automated Wax Patterning" },
  { src: "/images/facility/p3_4.jpeg", label: "Wax Assembly & Tree Building" },
  { src: "/images/facility/p4_0.jpeg", label: "8–15 Coat Ceramic Shelling" },
  { src: "/images/facility/p4_1.jpeg", label: "Shell Firing (800°C–1150°C)" },
  { src: "/images/facility/p4_6.jpeg", label: "Precision Pouring (1550°C–1650°C)" },
  { src: "/images/facility/p1_1.jpeg", label: "Finished Investment Castings" },
];

export default function HomePage() {
  return (
    <div>
      {/* 1. Flagship 3CV Ball Valve Hero */}
      <HeroSection />

      {/* 2. Key Metrics Bar */}
      <section className="bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {KEY_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="bg-white p-5 rounded border border-slate-200 border-t-4 border-t-[#FF6200]"
              >
                <p className="text-2xl sm:text-3xl font-semibold text-[#002E63]">
                  {metric.value}
                </p>
                <p className="mt-1 text-base font-medium text-slate-900">{metric.label}</p>
                <p className="mt-0.5 text-sm text-slate-600">{metric.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Complete Factory & Facility Gallery (All PDF Facility Photos) */}
      <section className="py-10 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#FF6200]">
                55+ Years of Metallurgical Heritage • Shapar, Rajkot
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-[#002E63]">
                Inside Our 80,000 Sq. Ft. Foundry &amp; Machine Shop
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center px-4 py-2 text-xs font-medium uppercase tracking-[0.1em] text-white bg-[#002E63] hover:bg-[#00224a] rounded transition-colors"
              >
                Heritage Timeline →
              </Link>
              <a
                href="/docs/presentation-booklet-mipl.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 text-xs font-medium uppercase tracking-[0.1em] text-[#002E63] border border-[#002E63] hover:bg-[#002E63] hover:text-white rounded transition-colors"
              >
                Company Booklet (PDF) ↗
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FACILITY_GALLERY.map((item) => (
              <div
                key={item.src}
                className="rounded overflow-hidden border border-slate-200 bg-[#F8FAFC]"
              >
                <Image
                  src={item.src}
                  alt={item.label}
                  width={500}
                  height={340}
                  className="w-full h-48 object-cover"
                />
                <div className="px-4 py-2.5 bg-white border-t border-slate-200">
                  <p className="text-sm font-medium text-[#002E63]">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 6 Key Features (From Catalogue Page 5) */}
      <section className="py-10 sm:py-12 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#FF6200]">
              Key Features
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-[#002E63]">
              Why Global OEMs Choose Mangal Invest Cast
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {KEY_FEATURES.map((feat) => (
              <div
                key={feat.num}
                className="p-5 rounded border border-slate-200 bg-white flex items-start gap-4"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded bg-[#002E63] text-[#FFCC00] text-sm font-semibold shrink-0">
                  {feat.num}
                </span>
                <p className="text-[15px] text-slate-800 leading-relaxed">{feat.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Product Portfolio */}
      <section className="py-10 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#FF6200]">
                Product Portfolio
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-[#002E63]">
                Precision Cast Components Across Industries
              </h2>
            </div>
            <Link
              href="/products"
              className="text-sm font-medium text-[#002E63] hover:text-[#FF6200] transition-colors"
            >
              View All 29 Products →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURED_PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="rounded border border-slate-200 hover:border-[#002E63] transition-colors duration-200 bg-white overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="bg-white border-b border-slate-200 h-44 flex items-center justify-center p-3">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={360}
                      height={220}
                      className="max-h-36 w-auto object-contain"
                    />
                  </div>
                  <div className="p-5">
                    <span className="inline-block px-2.5 py-0.5 text-xs font-medium bg-[#F1F5F9] text-[#002E63] rounded">
                      {product.industry}
                    </span>
                    <h3 className="mt-2.5 text-lg font-medium text-[#002E63]">{product.name}</h3>
                    <p className="mt-1.5 text-[15px] text-slate-700 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-4 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                  <span>{product.weightRange}</span>
                  <span className="text-[#FF6200] font-medium">{product.tolerance}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. In-House Testing & NDT Laboratories */}
      <section className="py-10 sm:py-12 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#FF6200]">
                Quality Assurance
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-[#002E63]">
                In-House Testing &amp; NDT Laboratories
              </h2>
            </div>
            <Link
              href="/quality"
              className="text-sm font-medium text-[#002E63] hover:text-[#FF6200] transition-colors"
            >
              Explore 14-Stage Process &amp; Labs →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="bg-white rounded border border-slate-200 overflow-hidden">
              <Image
                src="/images/testing/t_p11_0.jpeg"
                alt="Optical Emission Spectrometer"
                width={480}
                height={300}
                className="w-full h-44 object-cover"
              />
              <div className="p-4">
                <h3 className="text-base font-medium text-[#002E63]">Spectro &amp; Chemical Analysis</h3>
                <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                  Every heat button sample is tested prior to pouring across Fe, Ni, and Cu base alloys.
                </p>
              </div>
            </div>

            <div className="bg-white rounded border border-slate-200 overflow-hidden">
              <Image
                src="/images/testing/t_p11_2.jpeg"
                alt="Universal Testing Machine and Electronic Extensometer"
                width={480}
                height={300}
                className="w-full h-44 object-cover"
              />
              <div className="p-4">
                <h3 className="text-base font-medium text-[#002E63]">UTM &amp; Charpy (-196°C)</h3>
                <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                  Computerized UTM with electronic extensometer and 300J Charpy V-Notch impact testing.
                </p>
              </div>
            </div>

            <div className="bg-white rounded border border-slate-200 overflow-hidden">
              <Image
                src="/images/testing/t_p13_1.jpeg"
                alt="Ultrasonic, X-Ray and CMM Inspection"
                width={480}
                height={300}
                className="w-full h-44 object-cover"
              />
              <div className="p-4">
                <h3 className="text-base font-medium text-[#002E63]">X-Ray, Ultrasonic &amp; CMM</h3>
                <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                  Radiography, Ultrasonic (500 KHz–20 MHz), MPI, Dye Penetrant, and CMM metrology.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Industries & Alloys Split */}
      <section className="py-10 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#FF6200]">
                Industries Served
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-[#002E63]">
                Trusted Across Critical Sectors
              </h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {INDUSTRIES.map((industry) => (
                  <div
                    key={industry}
                    className="flex items-center gap-2.5 bg-[#F8FAFC] px-3.5 py-2.5 rounded border border-slate-200 text-sm font-medium text-slate-800"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#FF6200] shrink-0" />
                    <span>{industry}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#FF6200]">
                Metallurgy
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-[#002E63]">
                Ferrous &amp; Non-Ferrous Alloys
              </h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ALLOYS.map((alloy) => (
                  <div
                    key={alloy}
                    className="flex items-center gap-2.5 bg-[#F8FAFC] px-3.5 py-2.5 rounded border border-slate-200 text-sm font-medium text-slate-800"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#002E63] shrink-0" />
                    <span>{alloy}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Certifications & Investor CTA */}
      <section className="py-10 sm:py-12 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#FF6200]">
                Compliance &amp; Standards
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-[#002E63]">
                Internationally Accredited Quality
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 text-xs font-medium uppercase tracking-[0.1em] text-white bg-[#FF6200] hover:bg-[#e55800] rounded transition-colors"
            >
              Start a Technical Inquiry →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.code}
                className="p-5 rounded bg-[#002E63] text-white border-b-4 border-[#FFCC00]"
              >
                <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#FFCC00]">
                  {cert.issuer}
                </p>
                <h3 className="mt-1.5 text-xl font-medium text-white">{cert.code}</h3>
                <p className="mt-2 text-sm text-slate-200 leading-relaxed">{cert.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
