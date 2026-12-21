export interface ProductItem {
  id: string;
  name: string;
  industry: string;
  material: string;
  weightRange: string;
  tolerance: string;
  description: string;
  image: string;
}

export const COMPANY_INFO = {
  name: "Mangal Invest Cast Pvt. Ltd.",
  shortName: "MICPL",
  tagline: "The Engineering of Excellence",
  heritageYear: 1965,
  investmentCastingSince: 2004,
  expansionYear: 2021,
  website: "www.mangalsteelcastings.com",
  emails: ["info@mangalsteelcastings.com", "mail@mangalsteelcastings.com"],
  phone: "+91 97263 60009",
  address:
    "Survey No. 316, Plot No. 1/a, 1/b, 2, Shapar Dholara Main Road, Shapar (Veraval), Dist: Rajkot - 360024, Gujarat, India",
};

export const KEY_METRICS = [
  { value: "90 MT", label: "Monthly Casting Capacity", sub: "1,000+ MT/PA Investment Casting" },
  { value: "80,000", label: "Total Sq. Ft. Facility", sub: "36,000 Sq. Ft. Manufacturing" },
  { value: "50+", label: "Alloy Grades Poured", sub: "Ferrous & Non-Ferrous" },
  { value: "100g – 90 kg", label: "Single Piece Weight", sub: "Up to 500×500×400 mm" },
];

export const CERTIFICATIONS = [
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

export const ALLOYS = [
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

export const INDUSTRIES = [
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

export const TIMELINE = [
  { year: "1965", title: "Mangal Foundry", detail: "Founded grey cast iron manufacturing (3,000 sq. ft., 10 MT/PM)." },
  { year: "1974–1988", title: "Foundry & Machine Shop Expansion", detail: "Scaled across Jay Mangal Foundry, Jay Ram Industries, Sita Foundry, and Mangal Industries up to 125 MT/PM." },
  { year: "2004", title: "Mangal Invest Cast Pvt. Ltd.", detail: "Launched dedicated lost-wax investment casting vertical at Aji GIDC, Rajkot (20 MT/PM)." },
  { year: "2021+", title: "Shapar Mega-Facility Expansion", detail: "Commissioned 80,000 sq. ft. state-of-the-art plant with 90 MT/PM capacity and 9,000 sq. ft. CNC machine shop." },
];

export const PROCESS_STEPS = [
  "Pattern Tooling Creation",
  "Wax Injection (Auto & Manual)",
  "Wax Assembly & Tree Building",
  "Primary & Back-up Shelling (8–15 Coats)",
  "Dewaxing (Centralized Closed-Loop)",
  "Shell Firing (800°C – 1150°C)",
  "Spectro Chemical Analysis",
  "Metal Casting (1550°C – 1650°C)",
  "Gate Cutting & Fettling",
  "Heat Treatment & Tumble Blasting",
  "Precision CNC Machining (IT-6)",
  "NDT & Dimensional Inspection (CMM)",
  "Final Visual & Leak Testing",
  "Export-Grade Packaging & Shipping",
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "ball-valve",
    name: "Ball Valve Castings",
    industry: "Valves & Flow Control",
    material: "300/400 Series SS, Duplex, Carbon Steel",
    weightRange: "0.5 kg – 45 kg",
    tolerance: "VDG P-690 / ISO 8062",
    description: "High-integrity pressure-retaining ball valve bodies and components with superior surface finish.",
    image: "/images/products/p15_0.jpeg",
  },
  {
    id: "3cv-flange",
    name: "3CV Flange End & Valve Parts",
    industry: "Valves & Flow Control",
    material: "CF8, CF8M, WCB, Duplex SS",
    weightRange: "0.4 kg – 35 kg",
    tolerance: "ISO 8062 CT5–CT6",
    description: "Three-piece flanged end connections and precision ball valve parts.",
    image: "/images/products/p15_3.jpeg",
  },
  {
    id: "fire-assembly",
    name: "Fire Assembly Castings",
    industry: "Fire Fighting Systems",
    material: "Copper Base, Bronze, SS 304/316",
    weightRange: "0.3 kg – 18 kg",
    tolerance: "IS:11166 / ISO 8062",
    description: "Reliable fire assembly castings tested under strict leak and pressure norms.",
    image: "/images/products/p15_2.jpeg",
  },
  {
    id: "butterfly-valve",
    name: "Butterfly Valve Body & Flappers",
    industry: "Valves & Flow Control",
    material: "CF8, CF8M, Duplex SS",
    weightRange: "1.2 kg – 65 kg",
    tolerance: "ISO 8062 CT5–CT6",
    description: "Butterfly valve bodies and flappers engineered for zero-leakage industrial flow control.",
    image: "/images/products/p16_2.jpeg",
  },
  {
    id: "automotive-castings",
    name: "Automotive Industry Castings",
    industry: "Automotive & Commercial Vehicles",
    material: "Carbon Steel, Low Alloy, 400 Series SS",
    weightRange: "0.25 kg – 25 kg",
    tolerance: "IT-6 Close Tolerance",
    description: "High-wear brackets, linkages, and transmission components for automotive OEMs.",
    image: "/images/products/p16_0.jpeg",
  },
  {
    id: "agri-parts",
    name: "Agricultural Machinery Parts",
    industry: "Automotive & Commercial Vehicles",
    material: "Carbon Steel, Low Alloy Steels",
    weightRange: "0.3 kg – 30 kg",
    tolerance: "VDG P-690",
    description: "Durable investment-cast components for heavy-duty agricultural equipment.",
    image: "/images/products/p16_1.jpeg",
  },
  {
    id: "pump-adaptors",
    name: "Pump Adaptors & Pump Castings",
    industry: "Pumps & Fluid Handling",
    material: "SS 316, Duplex, Bronze, Nickel Base",
    weightRange: "0.5 kg – 40 kg",
    tolerance: "IT-6 Machined",
    description: "Precision-machined pump adaptors and housings for industrial fluid handling.",
    image: "/images/products/p16_6.jpeg",
  },
  {
    id: "y-strainers",
    name: "Y-Type Strainers",
    industry: "Oil & Gas",
    material: "300 Series SS, Low Alloy Steel",
    weightRange: "0.8 kg – 30 kg",
    tolerance: "PED 2014/68/EU",
    description: "Corrosion-resistant Y-type strainers for petrochemical and process pipelines.",
    image: "/images/products/p17_2.jpeg",
  },
  {
    id: "globe-valve",
    name: "Globe Valve Body & Wafer Jacketed Body",
    industry: "Valves & Flow Control",
    material: "CF8M, WCB, Nickel Base",
    weightRange: "1.5 kg – 75 kg",
    tolerance: "PED 2014/68/EU",
    description: "Globe valve bodies and wafer-type jacketed bodies for high-pressure service.",
    image: "/images/products/p17_4.jpeg",
  },
  {
    id: "food-machinery",
    name: "Machined Food Processing Parts",
    industry: "Food & Dairy Machinery",
    material: "SS 304L, SS 316L (Sanitary Grade)",
    weightRange: "0.1 kg – 15 kg",
    tolerance: "Ra ≤ 1.6 µm Machined",
    description: "Hygienic, crevice-free machined food & dairy processing components.",
    image: "/images/products/p18_1.jpeg",
  },
  {
    id: "hydro-nozzle",
    name: "Hydro Nozzle Castings & SS Fittings",
    industry: "Food & Dairy Machinery",
    material: "SS 316L, SS 304",
    weightRange: "0.1 kg – 10 kg",
    tolerance: "IT-6 Machined",
    description: "Precision hydro nozzles, sanitary SS fittings, and solenoid body castings.",
    image: "/images/products/p18_4.jpeg",
  },
  {
    id: "breather-valve",
    name: "Breather Valve Body",
    industry: "Oil & Gas",
    material: "300 Series SS, Carbon Steel",
    weightRange: "1.0 kg – 28 kg",
    tolerance: "PED 2014/68/EU",
    description: "Storage tank breather valve bodies engineered for vapor-tight sealing.",
    image: "/images/products/p19_0.jpeg",
  },
  {
    id: "pump-impellers",
    name: "Pump Impellers",
    industry: "Pumps & Fluid Handling",
    material: "SS 316, Duplex, Bronze",
    weightRange: "0.3 kg – 38 kg",
    tolerance: "IT-6 Machined",
    description: "Hydraulically balanced closed and semi-open pump impellers.",
    image: "/images/products/p19_1.jpeg",
  },
  {
    id: "corner-block",
    name: "Container Casting Corner Block & Electrical",
    industry: "General & Electrical Engineering",
    material: "Carbon Steel, Cobalt/Nickel Base",
    weightRange: "0.4 kg – 90 kg",
    tolerance: "VDG P-690",
    description: "Heavy-duty container corner blocks and electrical engineering castings.",
    image: "/images/products/p19_2.jpeg",
  },
];

export const TESTING_FACILITIES = [
  {
    category: "Chemical & Mechanical Testing",
    items: [
      "Optical Emission Spectrometer (Fe, Ni, Cu base)",
      "Computerized Universal Testing Machine (UTM) with Electronic Extensometer",
      "Charpy V-Notch Impact Testing (up to 300J, down to -196°C)",
      "Hardness Testing Machine (Rockwell / Brinell)",
    ],
  },
  {
    category: "Non-Destructive Testing (NDT)",
    items: [
      "Radiographic Testing (X-Ray)",
      "Ultrasonic Testing (500 KHz – 20 MHz)",
      "Magnetic Particle Testing (MPI)",
      "Dye Penetrant Testing (Red & Fluorescent)",
      "Hydrostatic & Pneumatic Leak Testing",
    ],
  },
  {
    category: "Precision Machining & Metrology",
    items: [
      "Coordinate Measuring Machine (CMM)",
      "CNC Turning & Vertical Machining Centres (VMC)",
      "Surface Roughness Tester & IT-6 Gauging",
      "Induction Hardening, Milling & Cylindrical Grinding",
    ],
  },
  {
    category: "Raw Material & Wax/Shell Lab",
    items: [
      "Wax Ash Content, Congealing Point & Hardness",
      "Binder pH, SiO₂ Content & Specific Gravity",
      "Sand Sieve Analysis & Shell Room RH/Temp Control",
      "ERP-Tracked Tooling Room (2,000+ Dies Capacity)",
    ],
  },
];
