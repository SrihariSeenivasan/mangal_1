import Link from "next/link";
import Image from "next/image";

const PLANT_ADDRESS =
  "Survey No. 316, Plot No. 1/a, 1/b, 2, Shapar Dholara Main Road, Shapar (Veraval), Dist: Rajkot - 360024, Gujarat, India";
const PLANT_PHONE = "+91 97263 60009";
const PLANT_EMAIL = "info@mangalsteelcastings.com";

export default function Footer() {
  return (
    <footer className="bg-[#002E63] text-white border-t-4 border-[#FF6200]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Summary (Official Dark-Background Logo per Guideline Page 4) */}
          <div>
            <Image
              src="/images/logo-dark.png"
              alt="Mangal Invest Cast Pvt. Ltd."
              width={150}
              height={160}
              className="h-28 w-auto object-contain"
            />
            <p className="mt-4 text-[15px] text-slate-200 leading-relaxed">
              Precision lost-wax investment castings from 100g to 90 kg. Serving global OEMs since 1965 with ISO 9001:2015 &amp; PED 2014/68/EU certified manufacturing.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[#FFCC00] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-[15px] text-slate-200">
              <li>
                <Link href="/" className="hover:text-[#FF6200] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#FF6200] transition-colors">
                  About Us &amp; Heritage
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#FF6200] transition-colors">
                  Products &amp; Alloys
                </Link>
              </li>
              <li>
                <Link href="/quality" className="hover:text-[#FF6200] transition-colors">
                  Quality &amp; Infrastructure
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#FF6200] transition-colors">
                  Contact &amp; RFQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Investor & Technical Docs */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[#FFCC00] mb-4">
              Technical Resources
            </h3>
            <ul className="space-y-2.5 text-[15px] text-slate-200">
              <li>
                <a
                  href="/docs/catalogue-mipl.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF6200] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Product Catalogue (PDF)</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="/docs/presentation-booklet-mipl.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF6200] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Corporate Presentation (PDF)</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li className="pt-2 text-xs text-slate-300">
                Certifications: ISO 9001:2015 (TÜV NORD) • PED 2014/68/EU • AD 2000-Merkblatt W0
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[#FFCC00] mb-4">
              Plant &amp; Contact
            </h3>
            <p className="text-[15px] text-slate-200 leading-relaxed">
              {PLANT_ADDRESS}
            </p>
            <div className="mt-4 space-y-1.5 text-sm">
              <p>
                <span className="text-slate-400">Phone: </span>
                <a href="tel:+919726360009" className="text-white hover:text-[#FF6200] transition-colors font-medium">
                  {PLANT_PHONE}
                </a>
              </p>
              <p>
                <span className="text-slate-400">Email: </span>
                <a
                  href={`mailto:${PLANT_EMAIL}`}
                  className="text-white hover:text-[#FF6200] transition-colors font-medium"
                >
                  {PLANT_EMAIL}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <p>© 2026 Mangal Invest Cast Pvt. Ltd. All rights reserved.</p>
          <p>Shapar (Veraval), Rajkot, Gujarat, India</p>
        </div>
      </div>
    </footer>
  );
}
