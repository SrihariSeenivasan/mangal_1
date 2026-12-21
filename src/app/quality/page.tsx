import type { Metadata } from "next";
import Image from "next/image";
import {
  CERTIFICATIONS,
  PROCESS_STEPS,
  TESTING_FACILITIES,
} from "@/data/mangalData";

export const metadata: Metadata = {
  title: "Quality & Infrastructure",
  description:
    "14-step lost-wax investment casting process, in-house Spectrometer, UTM, Charpy -196°C, X-Ray, Ultrasonic, CMM, and ISO 9001:2015 / PED 2014/68/EU certifications.",
};

export default function QualityPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-[#002E63] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#FFCC00]">
            Quality Assurance &amp; Infrastructure
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-tight">
            Zero-Defect Engineering &amp; Testing
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed">
            Every heat is spectrometer-verified prior to pouring, and every component undergoes
            rigorous dimensional, mechanical, and non-destructive testing.
          </p>
        </div>
      </section>

      {/* 14-Step Process */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#FF6200]">
            Lost-Wax Investment Casting
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-medium text-[#002E63]">
            14-Stage Controlled Manufacturing Process
          </h2>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROCESS_STEPS.map((step, index) => (
              <div
                key={step}
                className="flex items-start gap-3 p-4 rounded border border-slate-200 bg-[#F8FAFC]"
              >
                <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-[#002E63] text-white text-xs font-semibold shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-sm font-medium text-slate-900 leading-snug pt-0.5">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testing & Machining Facilities */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#FF6200]">
                In-House Laboratories
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-medium text-[#002E63]">
                Testing, NDT &amp; Precision Machining
              </h2>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {TESTING_FACILITIES.map((group) => (
                  <div
                    key={group.category}
                    className="bg-white p-6 rounded border border-slate-200"
                  >
                    <h3 className="text-base font-medium text-[#002E63] pb-3 border-b border-slate-100">
                      {group.category}
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-[16px] text-slate-700">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FF6200] mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded overflow-hidden border border-slate-200 bg-white">
                <Image
                  src="/images/facility/p3_2.jpeg"
                  alt="Wax Injection & Shelling Facility"
                  width={600}
                  height={420}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4 text-xs text-slate-600 font-medium">
                  Climate-controlled wax injection &amp; centralized closed-loop wax transfer
                </div>
              </div>
              <div className="rounded overflow-hidden border border-slate-200 bg-white">
                <Image
                  src="/images/facility/p4_0.jpeg"
                  alt="Shelling & Quality Inspection"
                  width={600}
                  height={420}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4 text-xs text-slate-600 font-medium">
                  8–15 coat ceramic shelling with monitored temperature &amp; relative humidity
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-medium text-[#002E63] mb-8">
            Accreditations &amp; Compliance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.code}
                className="p-6 rounded border-2 border-[#002E63] bg-white"
              >
                <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#FF6200]">
                  {cert.issuer}
                </p>
                <h3 className="mt-2 text-xl font-medium text-[#002E63]">{cert.code}</h3>
                <p className="mt-2 text-[16px] text-slate-700 leading-relaxed">{cert.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
