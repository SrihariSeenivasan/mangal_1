"use client";

import { useState, FormEvent } from "react";

const COMPANY_INFO = {
  name: "Mangal Invest Cast Pvt. Ltd.",
  emails: ["info@mangalsteelcastings.com", "mail@mangalsteelcastings.com"],
  phone: "+91 97263 60009",
  address:
    "Survey No. 316, Plot No. 1/a, 1/b, 2, Shapar Dholara Main Road, Shapar (Veraval), Dist: Rajkot - 360024, Gujarat, India",
};

export default function ContactClient() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-[#002E63]/40 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#002E63]/55 backdrop-blur-sm border border-white/15 rounded-lg p-6 sm:p-10">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#FF6200]">
              Contact &amp; Request for Quote
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.12]">
              Connect With Our Engineering Team
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
              Share your component specifications, alloy requirements, or investor inquiries. Our
              team responds within 24 business hours.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 sm:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* RFQ Form */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-lg border border-slate-200">
              <div className="inline-flex items-center gap-2.5 mb-2">
                <span className="h-[2px] w-6 bg-[#FF6200]" />
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6200]">
                  RFQ Form
                </span>
              </div>
              <h2 className="text-2xl font-semibold text-[#002E63] tracking-tight">Request a Quote (RFQ)</h2>
              <p className="mt-2 text-[16px] text-slate-700">
                Provide your part details below for a technical feasibility &amp; commercial quote.
              </p>

              {submitted ? (
                <div className="mt-8 p-6 rounded bg-[#002E63] text-white">
                  <p className="text-xs font-medium uppercase tracking-wider text-[#FFCC00]">
                    Inquiry Received
                  </p>
                  <h3 className="mt-2 text-xl font-semibold">Thank you for contacting MICPL</h3>
                  <p className="mt-2 text-[15px] text-slate-200">
                    Your RFQ details have been recorded. For immediate drawing attachments (STEP /
                    IGES / PDF), please email{" "}
                    <a
                      href={`mailto:${COMPANY_INFO.emails[0]}`}
                      className="underline text-[#FFCC00]"
                    >
                      {COMPANY_INFO.emails[0]}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 px-5 py-2.5 text-xs font-medium uppercase tracking-wider bg-[#FF6200] text-white rounded hover:bg-[#e55800] transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-xs font-medium uppercase tracking-wider text-[#002E63] mb-2">
                        Full Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        placeholder="e.g. Rajesh Patel"
                        className="w-full px-4 py-3 text-sm border border-slate-300 rounded focus:outline-none focus:border-[#002E63]"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-xs font-medium uppercase tracking-wider text-[#002E63] mb-2">
                        Company / Organization *
                      </label>
                      <input
                        id="company"
                        type="text"
                        required
                        placeholder="Company Name"
                        className="w-full px-4 py-3 text-sm border border-slate-300 rounded focus:outline-none focus:border-[#002E63]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="email" className="block text-xs font-medium uppercase tracking-wider text-[#002E63] mb-2">
                        Business Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        placeholder="name@company.com"
                        className="w-full px-4 py-3 text-sm border border-slate-300 rounded focus:outline-none focus:border-[#002E63]"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-medium uppercase tracking-wider text-[#002E63] mb-2">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+91 ..."
                        className="w-full px-4 py-3 text-sm border border-slate-300 rounded focus:outline-none focus:border-[#002E63]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="alloy" className="block text-xs font-medium uppercase tracking-wider text-[#002E63] mb-2">
                        Target Alloy / Grade
                      </label>
                      <input
                        id="alloy"
                        type="text"
                        placeholder="e.g. SS 316, Duplex, WCB"
                        className="w-full px-4 py-3 text-sm border border-slate-300 rounded focus:outline-none focus:border-[#002E63]"
                      />
                    </div>
                    <div>
                      <label htmlFor="volume" className="block text-xs font-medium uppercase tracking-wider text-[#002E63] mb-2">
                        Estimated Annual Volume
                      </label>
                      <input
                        id="volume"
                        type="text"
                        placeholder="e.g. 5,000 pcs / year"
                        className="w-full px-4 py-3 text-sm border border-slate-300 rounded focus:outline-none focus:border-[#002E63]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-medium uppercase tracking-wider text-[#002E63] mb-2">
                      Component Details &amp; Requirements *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      placeholder="Describe part weight, tolerances (e.g., ISO 8062 / IT-6 machining), or testing requirements..."
                      className="w-full px-4 py-3 text-sm border border-slate-300 rounded focus:outline-none focus:border-[#002E63]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 text-xs font-medium uppercase tracking-[0.1em] text-white bg-[#FF6200] hover:bg-[#e55800] rounded transition-colors duration-200"
                  >
                    Submit RFQ
                  </button>
                </form>
              )}
            </div>

            {/* Direct Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#002E63] text-white p-8 rounded-lg">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#FF6200]">
                  Manufacturing Plant
                </p>
                <h3 className="mt-2 text-xl font-semibold">{COMPANY_INFO.name}</h3>
                <p className="mt-4 text-[15px] text-slate-300 leading-relaxed">
                  {COMPANY_INFO.address}
                </p>

                <div className="mt-6 pt-6 border-t border-white/15 space-y-3 text-sm">
                  <div>
                    <span className="text-slate-400 block text-xs uppercase">Phone</span>
                    <a
                      href="tel:+919726360009"
                      className="font-medium text-white hover:text-[#FF6200] transition-colors"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-xs uppercase">Email</span>
                    <a
                      href={`mailto:${COMPANY_INFO.emails[0]}`}
                      className="font-medium text-white hover:text-[#FF6200] transition-colors block"
                    >
                      {COMPANY_INFO.emails[0]}
                    </a>
                    <a
                      href={`mailto:${COMPANY_INFO.emails[1]}`}
                      className="font-medium text-white hover:text-[#FF6200] transition-colors block"
                    >
                      {COMPANY_INFO.emails[1]}
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border border-slate-200">
                <h3 className="text-base font-semibold text-[#002E63]">
                  Rapid Prototyping &amp; Sample Lead Time
                </h3>
                <p className="mt-2 text-[16px] text-slate-700 leading-relaxed">
                  With in-house 3D printing patterns and an ERP-tracked tool room storing 2,000+
                  dies, we deliver sample castings in under 2 weeks.
                </p>
              </div>

              {/* Plant Location Map */}
              <div className="bg-white rounded border border-slate-200 overflow-hidden">
                <div className="px-5 py-3 border-b border-slate-200 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#002E63]">
                    Plant Location Map
                  </span>
                  <a
                    href="https://maps.google.com/?q=Mangal+Invest+Cast+Pvt+Ltd+Shapar+Veraval+Rajkot+360024"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#FF6200] hover:underline"
                  >
                    Open in Maps ↗
                  </a>
                </div>
                <iframe
                  title="Mangal Invest Cast Pvt. Ltd. Location Map"
                  src="https://www.google.com/maps?q=Shapar+Veraval,+Rajkot,+Gujarat+360024,+India&output=embed"
                  className="w-full h-64 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
