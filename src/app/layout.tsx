import type { Metadata } from "next";
import { Anybody, Fredoka } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LogoPreloader from "@/components/LogoPreloader";
import ScrollBackdrop from "@/components/ScrollBackdrop";

const anybody = Anybody({
  subsets: ["latin"],
  variable: "--font-anybody",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  weight: ["500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mangalsteelcastings.com"),
  title: {
    default: "Mangal Invest Cast Pvt. Ltd. | Precision Investment Castings",
    template: "%s | Mangal Invest Cast Pvt. Ltd.",
  },
  description:
    "Precision lost-wax investment castings from 100g to 90 kg in 50+ ferrous & non-ferrous alloys. ISO 9001:2015 & PED 2014/68/EU certified foundry in Rajkot, India.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.mangalsteelcastings.com",
    siteName: "Mangal Invest Cast Pvt. Ltd.",
    title: "Mangal Invest Cast Pvt. Ltd. | Precision Investment Castings",
    description:
      "Precision lost-wax investment castings from 100g to 90 kg in 50+ alloys. ISO 9001:2015 (TÜV NORD) & PED 2014/68/EU certified.",
  },
  icons: {
    icon: [
      { url: "/images/logo-icon.svg?v=2", type: "image/svg+xml" },
      { url: "/images/logo-icon.png?v=2", type: "image/png", sizes: "256x256" },
    ],
    shortcut: "/images/logo-icon.png?v=2",
    apple: "/images/logo-icon.png?v=2",
  },
  keywords: [
    "Investment Casting",
    "Lost Wax Casting",
    "Mangal Invest Cast",
    "Stainless Steel Castings",
    "Precision Machined Components",
    "Rajkot Foundry",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anybody.variable} ${fredoka.variable}`} suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${anybody.className} min-h-screen flex flex-col bg-[#FFFFFF] text-[#000000]`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["Organization", "LocalBusiness"],
              name: "Mangal Invest Cast Pvt. Ltd.",
              alternateName: "MICPL",
              url: "https://www.mangalsteelcastings.com",
              logo: "https://www.mangalsteelcastings.com/images/logo-horizontal.png",
              telephone: "+91-97263-60009",
              email: "info@mangalsteelcastings.com",
              foundingDate: "1965",
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "Survey No. 316, Plot No. 1/a, 1/b, 2, Shapar Dholara Main Road, Shapar (Veraval)",
                addressLocality: "Rajkot",
                addressRegion: "Gujarat",
                postalCode: "360024",
                addressCountry: "IN",
              },
              description:
                "Precision lost-wax investment castings from 100g to 90 kg in 50+ ferrous and non-ferrous alloys, with IT-6 CNC machining and ISO 9001:2015 & PED 2014/68/EU certification.",
            }),
          }}
        />
        <LogoPreloader />
        <ScrollBackdrop />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
