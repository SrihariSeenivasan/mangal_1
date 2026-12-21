import Link from "next/link";
import Image from "next/image";
import HeroSection from "@/components/HeroSection";
import {
  ALLOYS,
  CERTIFICATIONS,
  INDUSTRIES,
  KEY_METRICS,
  PRODUCTS,
} from "@/data/mangalData";

const FEATURED_PRODUCTS = PRODUCTS.slice(0, 6);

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

      {/* 4. Core Capabilities */}
      <section className="py-10 sm:py-12 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded border border-slate-200 bg-white">
              <div className="w-10 h-1 bg-[#FF6200] mb-4" />
              <h3 className="text-lg font-medium text-[#002E63]">Rapid 3D Prototyping</h3>
              <p className="mt-1.5 text-[15px] text-slate-700 leading-relaxed">
                In-house 3D printing pattern capabilities enable sample casting delivery in less
                than 2 weeks, accelerating OEM validation.
              </p>
            </div>
            <div className="p-6 rounded border border-slate-200 bg-white">
              <div className="w-10 h-1 bg-[#FF6200] mb-4" />
              <h3 className="text-lg font-medium text-[#002E63]">IT-6 Precision Machining</h3>
              <p className="mt-1.5 text-[15px] text-slate-700 leading-relaxed">
                Castings conform to VDG P-690, ISO 8062, and IS:11166, backed by CNC Turning, VMC,
                Induction Hardening, and Cylindrical Grinding.
              </p>
            </div>
            <div className="p-6 rounded border border-slate-200 bg-white">
              <div className="w-10 h-1 bg-[#FF6200] mb-4" />
              <h3 className="text-lg font-medium text-[#002E63]">Controlled Metallurgy</h3>
              <p className="mt-1.5 text-[15px] text-slate-700 leading-relaxed">
                Shell firing at 800°C–1150°C and liquid metal pouring at 1550°C–1650°C with
                spectrometer analysis on every single heat.
              </p>
            </div>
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
              View All 14 Product Families →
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
                src="/images/testing/t_p11_1.jpeg"
                alt="Universal Testing Machine and Charpy Impact"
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
                src="/images/testing/t_p12_1.jpeg"
                alt="NDT and CMM Inspection"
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
