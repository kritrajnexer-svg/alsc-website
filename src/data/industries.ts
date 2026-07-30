export interface Industry {
  id: string;
  name: string;
  description: string;
  solutions: string[];
  image: string;
  icon: string;
}

export const INDUSTRIES: Industry[] = [
  {
    id: "pharma",
    name: "Pharmaceuticals",
    description: "High-purity intermediates, solvents, and active ingredients for drug manufacturing and research applications. [Demo content.]",
    solutions: ["API Intermediates", "High-Purity Solvents", "Excipients", "Custom Synthesis"],
    image: "/images/industries/pharma.jpg",
    icon: "pharma",
  },
  {
    id: "agrochemicals",
    name: "Agrochemicals",
    description: "Specialty formulations and intermediates for crop protection, fertilizers, and yield enhancement solutions. [Demo content.]",
    solutions: ["Crop Protection", "Fertilizer Additives", "Growth Regulators", "Wetting Agents"],
    image: "/images/industries/agro.jpg",
    icon: "agro",
  },
  {
    id: "textiles",
    name: "Textiles & Coatings",
    description: "Processing chemicals, finishing agents, resins, and additives for textile manufacturing and industrial coatings. [Demo content.]",
    solutions: ["Dyeing Assistants", "Finishing Agents", "Coating Resins", "Pigment Dispersions"],
    image: "/images/industries/textiles.jpg",
    icon: "textiles",
  },
  {
    id: "oil-gas",
    name: "Oil & Gas",
    description: "Specialty chemicals for drilling, production, refining, and pipeline operations. [Demo content.]",
    solutions: ["Drilling Fluids", "Corrosion Inhibitors", "Demulsifiers", "Refinery Chemicals"],
    image: "/images/industries/oil.jpg",
    icon: "oil",
  },
  {
    id: "construction",
    name: "Construction",
    description: "Chemical admixtures, sealants, and protective coatings for construction and infrastructure projects. [Demo content.]",
    solutions: ["Concrete Admixtures", "Waterproofing", "Protective Coatings", "Sealants"],
    image: "/images/industries/construction.jpg",
    icon: "construction",
  },
  {
    id: "paints",
    name: "Paints & Inks",
    description: "Resins, pigments, solvents, and specialty additives for paints, inks, and printing applications. [Demo content.]",
    solutions: ["Binder Resins", "Pigment Pastes", "Solvent Blends", "Rheology Modifiers"],
    image: "/images/industries/paints.jpg",
    icon: "paints",
  },
];
