export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  applications: string[];
  image: string;
  code: string;
  cas?: string;
  purity?: string;
  safety: string[];
  ph: number;
}

export const PRODUCT_CATEGORIES = [
  "All",
  "Organic Solvents",
  "Polymer Resins",
  "Surfactants",
  "Intermediates",
  "Specialty Additives",
] as const;

export const PRODUCT_IMAGES = [
  "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80",
  "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&q=80",
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
  "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&q=80",
  "https://images.unsplash.com/photo-1567789884554-0b844b597180?w=800&q=80",
  "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=800&q=80",
];

export const PRODUCTS: Product[] = [
  {
    id: "alsc-001",
    name: "High-Purity Acetone",
    category: "Organic Solvents",
    description: "Premium-grade acetone (CAS 67-64-1) with 99.9% purity, manufactured under controlled distillation for pharmaceutical, cleaning, and chemical synthesis applications. Low water content and stringent QC ensure batch-to-batch consistency.",
    applications: ["API Purification", "Cleaning Agents", "Chemical Synthesis", "Laboratory Reagents"],
    image: PRODUCT_IMAGES[0],
    code: "SOL-9012",
    cas: "67-64-1",
    purity: "99.9%",
    safety: ["ISO 9001:2015", "REACH Compliant"],
    ph: 7.0,
  },
  {
    id: "alsc-002",
    name: "Epoxy Resin ER-200",
    category: "Polymer Resins",
    description: "Medium-viscosity Bisphenol-A epoxy resin with excellent adhesion, chemical resistance, and mechanical strength. Formulated for high-performance coatings, structural adhesives, and composite matrices in industrial environments.",
    applications: ["Protective Coatings", "Structural Adhesives", "Composite Materials", "Electronics Encapsulation"],
    image: PRODUCT_IMAGES[1],
    code: "RES-4402",
    safety: ["ISO 9001:2015"],
    ph: 8.0,
  },
  {
    id: "alsc-003",
    name: "Linear Alkylbenzene Sulfonate",
    category: "Surfactants",
    description: "High-purity anionic surfactant with superior wetting, emulsification, and foaming properties. Biodegradable formulation suitable for household detergents, industrial cleaning compounds, and agrochemical emulsifiers.",
    applications: ["Detergent Formulations", "Industrial Cleaners", "Emulsion Polymerization", "Agrochemical Wetting Agents"],
    image: PRODUCT_IMAGES[2],
    code: "SRF-7718",
    safety: ["ISO 9001:2015", "REACH Compliant"],
    ph: 9.5,
  },
  {
    id: "alsc-004",
    name: "Pharmaceutical Intermediate PIP-100",
    category: "Intermediates",
    description: "Key piperidine-based intermediate for active pharmaceutical ingredient (API) synthesis. Controlled purity of 98.5%+ with comprehensive analytical documentation. Suitable for drug development and commercial-scale API production.",
    applications: ["API Synthesis", "Drug Development", "Contract Manufacturing", "Research Applications"],
    image: PRODUCT_IMAGES[3],
    code: "INT-1109",
    purity: "98.5% min",
    safety: ["ISO 9001:2015", "GMP"],
    ph: 7.5,
  },
  {
    id: "alsc-005",
    name: "UV Stabilizer UVS-50",
    category: "Specialty Additives",
    description: "Hindered amine light stabilizer (HALS) for polymer systems requiring extended UV resistance. Compatible with polyolefins, coatings, and engineering plastics. Provides long-term thermal and photochemical stability.",
    applications: ["Polymer Processing", "Industrial Coatings", "Packaging Materials", "Automotive Components"],
    image: PRODUCT_IMAGES[4],
    code: "ADD-3301",
    safety: ["ISO 9001:2015"],
    ph: 7.0,
  },
  {
    id: "alsc-006",
    name: "Polyethylene Glycol PEG-400",
    category: "Organic Solvents",
    description: "High-purity polyethylene glycol (CAS 25322-68-3) with narrow molecular weight distribution. Used as a solvent, plasticizer, and humectant in pharmaceutical, cosmetic, and industrial formulations.",
    applications: ["Pharmaceutical Excipients", "Cosmetic Formulations", "Industrial Lubricants", "Chemical Processing"],
    image: PRODUCT_IMAGES[5],
    code: "SOL-0051",
    cas: "25322-68-3",
    safety: ["ISO 9001:2015", "REACH Compliant", "GMP"],
    ph: 6.5,
  },
];
