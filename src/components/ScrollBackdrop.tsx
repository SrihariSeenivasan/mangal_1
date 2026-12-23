"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";

const PAGE_BACKDROPS: Record<string, { src: string; alt: string }> = {
  "/": {
    src: "/images/industries/food-dairy.jpg",
    alt: "Industrial precision investment casting background",
  },
  "/about": {
    src: "/images/facility/shapar-aerial.jpeg",
    alt: "Shapar Rajkot manufacturing campus background",
  },
  "/products": {
    src: "/images/industries/valves.jpg",
    alt: "Precision industrial valve castings background",
  },
  "/quality": {
    src: "/images/industries/pumps.jpg",
    alt: "Industrial pumps and quality engineering background",
  },
  "/contact": {
    src: "/images/process/p9_1.jpeg",
    alt: "Engineering and foundry operations background",
  },
};

export default function ScrollBackdrop() {
  const pathname = usePathname();
  const backdrop = PAGE_BACKDROPS[pathname] ?? PAGE_BACKDROPS["/"];

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden select-none bg-white"
    >
      <Image
        src={backdrop.src}
        alt={backdrop.alt}
        fill
        priority={false}
        className="object-cover object-center opacity-100"
        sizes="100vw"
      />
    </div>
  );
}
