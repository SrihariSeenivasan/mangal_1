import type { Metadata } from "next";
import ContactClient from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact & Request for Quote (RFQ)",
  description:
    "Request a quote for precision investment castings and IT-6 CNC machined components. Contact Mangal Invest Cast Pvt. Ltd. in Shapar (Veraval), Rajkot, Gujarat.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
