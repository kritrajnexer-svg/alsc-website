export interface Industry {
  id: string;
  name: string;
  description: string;
  solutions: string[];
  image: string;
  icon: string;
}

export const INDUSTRY_IMAGES: Record<string, string> = {
  pharma: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&q=80",
  agro: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
  textiles: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80",
  oil: "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=800&q=80",
  construction: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",
  paints: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&q=80",
};

export const INDUSTRIES: Industry[] = [
  {
    id: "pharma",
    name: "Pharmaceuticals",
    description: "High-purity intermediates, solvents, and custom synthesis for drug manufacturers. Our cGMP-compliant production supports both clinical-stage and commercial-scale API manufacturing with complete analytical documentation.",
    solutions: ["API Intermediates & Building Blocks", "High-Purity Process Solvents", "Excipients & Formulation Aids", "Custom Synthesis & Scale-Up"],
    image: INDUSTRY_IMAGES.pharma,
    icon: "pharma",
  },
  {
    id: "agro",
    name: "Agrochemicals",
    description: "Speciality formulations and intermediates designed for modern agriculture. From crop protection intermediates to adjuvant systems, our chemicals enhance the efficacy and application of agricultural formulations.",
    solutions: ["Crop Protection Intermediates", "Fertilizer Additives & Coating Agents", "Growth Regulator Formulations", "Surfactant & Wetting Agent Systems"],
    image: INDUSTRY_IMAGES.agro,
    icon: "agro",
  },
  {
    id: "textiles",
    name: "Textiles & Coatings",
    description: "Comprehensive chemical solutions for textile processing and industrial coatings. Our product range spans pretreatment, dyeing, finishing auxiliaries, and high-performance coating resins for diverse substrate applications.",
    solutions: ["Pretreatment & Scouring Agents", "Dyeing Assistants & Leveling Agents", "Finishing Chemicals & Softeners", "Industrial Coating Resins & Additives"],
    image: INDUSTRY_IMAGES.textiles,
    icon: "textiles",
  },
  {
    id: "oil",
    name: "Oil & Gas",
    description: "Specialty chemicals engineered for upstream and downstream operations. Our portfolio includes drilling fluid additives, production chemicals, and refinery process aids designed to optimize performance in demanding environments.",
    solutions: ["Drilling Fluid Systems & Additives", "Corrosion & Scale Inhibitors", "Demulsifiers & Emulsion Breakers", "Refinery Process Chemicals"],
    image: INDUSTRY_IMAGES.oil,
    icon: "oil",
  },
  {
    id: "construction",
    name: "Construction & Infrastructure",
    description: "Advanced chemical admixtures and protective systems for the construction industry. Our products enhance concrete performance, provide waterproofing solutions, and deliver long-lasting protective coatings for infrastructure projects.",
    solutions: ["Concrete Admixtures & Plasticizers", "Waterproofing & Sealant Systems", "Protective Coatings & Linings", "Grouting & Anchoring Compounds"],
    image: INDUSTRY_IMAGES.construction,
    icon: "construction",
  },
  {
    id: "paints",
    name: "Paints, Inks & Coatings",
    description: "High-performance raw materials for paint, ink, and coating manufacturers. We supply binder resins, pigment preparations, solvent blends, and functional additives that meet the evolving demands of the coatings industry.",
    solutions: ["Synthetic Binder Resins", "Pigment Dispersions & Pastes", "Custom Solvent Blends", "Rheology Modifiers & Wetting Agents"],
    image: INDUSTRY_IMAGES.paints,
    icon: "paints",
  },
];
