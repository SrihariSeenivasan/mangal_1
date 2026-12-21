import type { Metadata } from "next";
import ProductsClient from "@/components/ProductsClient";

export const metadata: Metadata = {
  title: "Products & Alloys",
  description:
    "Explore 14 investment casting product families from 100g to 90 kg—Ball Valves, 3CV Flanges, Butterfly & Globe Valves, Pump Impellers, Strainers, and Food & Automotive parts.",
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsPage() {
  return <ProductsClient />;
}
