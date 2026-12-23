import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProcessStory from "@/components/ProcessStory";

export const metadata: Metadata = {
  title: "Quality & Infrastructure",
  description:
    "14-step lost-wax investment casting process, in-house Spectrometer, UTM, Charpy -196°C, X-Ray, Ultrasonic, CMM, and ISO 9001:2015 / PED 2014/68/EU certifications.",
  alternates: {
    canonical: "/quality",
  },
};

const PROCESS_STEPS = [
  "Pattern Tooling Creation",
  "Wax Injection (Auto & Manual)",
  "Wax Assembly & Tree Building",
  "Shelling (8–15 Coats)",
  "Dewax (Closed-Loop)",
  "Shell Firing (800°C–1150°C)",
  "Chemical Analysis (Spectro)",
  "Casting (1550°C–1650°C)",
  "Fettling & Gate Cutting",
  "Heat Treatment",
  "Surface Treatment",
  "Machining (IT-6 CNC/VMC)",
  "Final Inspection & Testing",
  "Packaging & Shipping",
];

const TESTING_FACILITIES = [
  {
    category: "Casting",
    items: [
      "Spectrometer Analysis (Fe, Ni, Cu alloys)",
      "Universal Testing Machine (UTM) with Electronic Extensometer",
      "Hardness Testing Machine",
      "Charpy V-Notched Impact Test (300J, down to -196°C)",
      "NDT Testing (X-Ray Radiography, Ultrasonic 500 KHz–20 MHz, MPI, Red & Fluorescent Dye Penetrant)",
      "Leak Testing & Surface Roughness Testing",
      "All types of dimensional measuring instruments",
    ],
  },
  {
    category: "Machining (OS)",
    items: [
      "Precision Machine Shop (9,000 Sq. Ft.)",
      "CNC Turning",
      "Vertical Machining Centre (VMC)",
      "Induction Hardening",
      "Milling & Cylindrical Grinding",
      "Coordinate Measuring Machine (CMM)",
      "TIG & MIG Welding (Certified Welders, WPS / PQR)",
    ],
  },
  {
    category: "Raw Material",
    items: [
      "Wax Ash Content Testing",
      "Wax Congealing Point Test",
      "Wax Hardness Test",
      "Binder pH Testing",
      "Binder SiO₂ Content",
      "Binder Specific Gravity Test",
      "Sand Sieve Analysis & Shell Room RH/Temp Control",
    ],
  },
];

const LAB_GALLERY = [
  {
    src: "/images/testing/t_p11_0.jpeg",
    title: "SPECTRO ANALYSIS",
    points: [
      "Spectro analytical machine, to test the metal grades.",
      "Each button sample of the heat, prior to pouring have been tested to maintain the grade specification.",
      "We can make any alloy grade under Fe (Ferrous base), Ni (Nickel base), & Cu (Copper base).",
    ],
  },
  {
    src: "/images/testing/t_p11_2.jpeg",
    title: "UNIVERSAL TESTING MACHINE",
    points: [
      "Computerized Universal Testing Machine to test the mechanical properties.",
      "We also have Electronic Extensometer for the more accurate results.",
    ],
  },
  {
    src: "/images/testing/t_p11_1.jpeg",
    title: "IMPACT TESTING",
    points: [
      "Charpy impact test, is commonly used to determine the service life of a part or material.",
      "The impact test helps measure the amount of energy absorbed by the specimen during fracture.",
      "Charpy V-notch impact testing with a maximum capacity of 300J.",
      "It can test the specimen to (-196°C).",
    ],
  },
  {
    src: "/images/testing/t_p12_5.jpeg",
    title: "HARDNESS TESTING MACHINE",
    points: [
      "Measures material indentation resistance across Rockwell and Brinell scales after heat treatment.",
      "Confirms wear resistance, strength uniformity, and compliance with alloy specifications.",
    ],
  },
  {
    src: "/images/testing/t_p12_1.jpeg",
    title: "CMM",
    points: [
      "Zeiss Contura G2 Coordinate Measuring Machine (CMM) for high-precision 3D dimensional inspection.",
      "Validates geometric tolerances (GD&T), bore concentricity, and IT-6 machined features against CAD drawings.",
    ],
  },
  {
    src: "/images/testing/t_p12_3.jpeg",
    title: "DYE PENETRANT TESTING",
    points: [
      "Dye Penetrant testing of castings can be done with Red and Fluorescent Dye.",
      "Surface discontinuities like, pin holes, blow holes, hair cracks, etc. one which cannot be visible through naked eyes.",
    ],
  },
  {
    src: "/images/testing/t_p12_4.jpeg",
    title: "MAGNETIC PARTICLE TESTING",
    points: [
      "Magnetic Particle Testing is technique used to detect surface and slightly subsurface flaws in most ferromagnetic materials such as iron, nickel, cobalt, and some of their alloys.",
    ],
  },
  {
    src: "/images/testing/t_p13_1.jpeg",
    title: "ULTRASONIC TESTING",
    points: [
      "Ultrasonic Testing is a method of characterizing the thickness or internal structure of a test piece through the use of high frequency sound waves.",
      "The frequencies, or pitch, used for ultrasonic testing are many times higher than the limit of human hearing, most commonly in the range from 500 KHz to 20 MHz.",
    ],
  },
  {
    src: "/images/testing/t_p13_0.png",
    title: "RADIOGRAPHIC TESTING",
    points: [
      "Radiography testing also known as X rays, is a distribution of energy from an external source to the object.",
      "It detects the change in energy and intensity by a sensitive detector.",
    ],
  },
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

export default function QualityPage() {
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
              <span className="text-[#FF6200] font-semibold">Quality</span>
            </div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-200">
              Quality Assurance &amp; Material Testing
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.12]">
              Testing of Mechanical &amp; Technological Properties
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed">
              Every heat is spectrometer-verified prior to pouring, and every component undergoes
              rigorous dimensional, mechanical, and non-destructive testing.
            </p>
          </div>
        </div>
      </section>

      {/* 21-Step Interactive Manufacturing Story */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-[#FF6200]" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6200]">
                The Process
              </span>
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#002E63] tracking-tight">
              21-Stage Controlled Manufacturing Journey
            </h2>
          </div>

          <ProcessStory />
        </div>
      </section>

      {/* Casting / Machining / Raw Material Labs */}
      <section className="py-12 sm:py-16 bg-[#002E63]/40 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-[#FF6200]" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FFCC00]">
                In-House Laboratories
              </span>
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Casting, Machining (OS) &amp; Raw Material Testing
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTING_FACILITIES.map((group) => (
              <div
                key={group.category}
                className="bg-white p-6 rounded-lg border border-slate-200 hover:border-[#002E63] transition-colors"
              >
                <h3 className="text-lg font-semibold text-[#002E63] pb-3 border-b border-slate-200">
                  {group.category}
                </h3>
                <ul className="mt-4 space-y-2.5 text-[15px] text-slate-600">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#002E63] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Testing & Inspection Equipment Photo Gallery (All PDF Lab Images) */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-[#FF6200]" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6200]">
                Testing Equipment Gallery
              </span>
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#002E63] tracking-tight">
              Accredited Inspection &amp; NDT Facilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LAB_GALLERY.map((item, idx) => (
              <div
                key={item.src}
                className="group rounded-lg overflow-hidden border border-slate-200 hover:border-[#002E63] transition-colors bg-white flex flex-col"
              >
                <div className="relative w-full aspect-[16/10] bg-[#F8FAFC] border-b border-slate-100 p-2">
                  <span className="absolute top-3 left-3 z-10 px-2 py-0.5 text-[10px] font-semibold tracking-wider bg-white text-[#002E63] border border-slate-200 rounded">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-contain p-2 group-hover:scale-[1.02] transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-5 flex-1">
                  <h3 className="text-base font-semibold uppercase tracking-wide text-[#002E63]">
                    {item.title}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600 leading-relaxed">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#002E63] mt-2 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-12 sm:py-16 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-[#FF6200]" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6200]">
                Standards
              </span>
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#002E63] tracking-tight">
              Accreditations &amp; Compliance
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.code}
                className="p-6 rounded-lg border border-slate-200 border-t-2 border-t-[#002E63] bg-white"
              >
                <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#FF6200]">
                  {cert.issuer}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-[#002E63]">{cert.code}</h3>
                <p className="mt-2 text-[15px] text-slate-700 leading-relaxed">{cert.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
