export const PRODUCTS = [
  {
    id: "specialty-solvents",
    name: "Specialty Solvents",
    category: "Organic Solvents",
    description:
      "High-purity industrial solvents for pharmaceutical extraction, coating formulations, and chemical synthesis processes.",
    applications: ["Pharmaceutical Extraction", "Coating Formulations", "Chemical Synthesis"],
    specs: {
      purity: "99.5%+",
      appearance: "Clear, colorless liquid",
      packaging: "200L HDPE Drum / IBC",
    },
    image: "/images/products/solvents.jpg",
    featured: true,
  },
  {
    id: "adhesive-polymers",
    name: "Adhesive Polymers",
    category: "Polymer Resins",
    description:
      "Engineered polymer resins for high-bond adhesive applications in packaging, automotive, and construction industries.",
    applications: ["Packaging Adhesives", "Automotive Bonding", "Construction Sealants"],
    specs: {
      viscosity: "2000-5000 cP",
      solidContent: "65-75%",
      packaging: "25 kg Bag / 1000 kg Super Sack",
    },
    image: "/images/products/polymers.jpg",
    featured: true,
  },
  {
    id: "industrial-surfactants",
    name: "Industrial Surfactants",
    category: "Surfactants & Emulsifiers",
    description:
      "Specialized nonionic and anionic surfactants for emulsion polymerization, textile processing, and metalworking fluids.",
    applications: ["Emulsion Polymerization", "Textile Processing", "Metalworking Fluids"],
    specs: {
      hlb: "8-16",
      active: "95% min",
      packaging: "200L Drum / Flexi Tank",
    },
    image: "/images/products/surfactants.jpg",
    featured: true,
  },
  {
    id: "corrosion-inhibitors",
    name: "Corrosion Inhibitors",
    category: "Chemical Additives",
    description:
      "Advanced corrosion inhibitors for protecting industrial equipment and pipelines in harsh chemical environments.",
    applications: ["Pipeline Protection", "Cooling Systems", "Boiler Treatment"],
    specs: {
      type: "Film-forming amine",
      dosage: "50-200 ppm",
      packaging: "25 kg Drum / Tote",
    },
    image: "/images/products/inhibitors.jpg",
    featured: false,
  },
  {
    id: "water-treatment-chem",
    name: "Water Treatment Chemicals",
    category: "Treatment Solutions",
    description:
      "Effluent treatment chemicals including coagulants, flocculants, and pH adjusters for industrial wastewater management.",
    applications: ["Effluent Treatment", "Municipal Water", "Recycling Systems"],
    specs: {
      form: "Liquid / Powder",
      dosage: "As per application",
      packaging: "25 kg Bag / IBC",
    },
    image: "/images/products/water-treatment.jpg",
    featured: false,
  },
  {
    id: "agrochemical-intermediates",
    name: "Agrochemical Intermediates",
    category: "Agrochemical Raw Materials",
    description:
      "High-quality chemical intermediates for the formulation of herbicides, insecticides, and fungicides.",
    applications: ["Herbicide Formulation", "Insecticide Synthesis", "Fungicide Production"],
    specs: {
      purity: "98% min",
      form: "Crystalline / Liquid",
      packaging: "25 kg Fiber Drum / Bag",
    },
    image: "/images/products/agrochemical.jpg",
    featured: false,
  },
] as const;

export const PRODUCT_CATEGORIES = [
  "Organic Solvents",
  "Polymer Resins",
  "Surfactants & Emulsifiers",
  "Chemical Additives",
  "Treatment Solutions",
  "Agrochemical Raw Materials",
] as const;