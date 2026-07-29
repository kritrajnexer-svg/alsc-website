export const INDUSTRIES = [
  {
    id: "pharmaceuticals",
    name: "Pharmaceuticals",
    icon: "pill",
    description:
      "High-purity specialty chemicals for API manufacturing, formulation, and pharmaceutical processing.",
    solutions: [
      "API Synthesis Solvents",
      "Excipient-grade Chemicals",
      "Purification Reagents",
      "Cleaning Validation Chemicals",
    ],
    image: "/images/industries/pharma.jpg",
  },
  {
    id: "agrochemicals",
    name: "Agrochemicals",
    icon: "leaf",
    description:
      "Specialty intermediates and process chemicals for herbicide, insecticide, and fungicide production.",
    solutions: [
      "Synthesis Intermediates",
      "Formulation Aids",
      "Stabilizers & Antioxidants",
      "Adjuvants",
    ],
    image: "/images/industries/agro.jpg",
  },
  {
    id: "textiles",
    name: "Textiles",
    icon: "fabric",
    description:
      "Chemicals for textile processing including dyeing, finishing, and treatment for textile manufacturers.",
    solutions: [
      "Dyeing Auxiliaries",
      "Finishing Agents",
      "Scouring Agents",
      "Moisture Regulators",
    ],
    image: "/images/industries/textile.jpg",
  },
  {
    id: "coatings",
    name: "Coatings & Paints",
    icon: "paint",
    description:
      "Specialty resins, additives, and curing agents for architectural and industrial coatings.",
    solutions: [
      "Resin Systems",
      "Curing Agents",
      "Additives & Modifiers",
      "Pigment Dispersants",
    ],
    image: "/images/industries/coatings.jpg",
  },
  {
    id: "construction",
    name: "Construction",
    icon: "building",
    description:
      "Chemical solutions for construction materials including concrete admixtures, sealants, and adhesives.",
    solutions: [
      "Concrete Admixtures",
      "Tile Adhesives",
      "Sealant Systems",
      "Waterproofing Compounds",
    ],
    image: "/images/industries/construction.jpg",
  },
  {
    id: "oil-gas",
    name: "Oil & Gas",
    icon: "oil",
    description:
      "Specialty chemicals for upstream, midstream, and downstream oil and gas operations.",
    solutions: [
      "Drilling Fluids",
      "Completion Chemicals",
      "Corrosion Inhibitors",
      "Scale Inhibitors",
    ],
    image: "/images/industries/oilgas.jpg",
  },
] as const;

export const INDUSTRY_ICONS = {
  pill: "💊",
  leaf: "🌿",
  fabric: "🏭",
  paint: "🎨",
  building: "🏗️",
  oil: "⛽",
} as const;