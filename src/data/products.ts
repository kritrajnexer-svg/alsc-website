export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  applications: string[];
  image: string;
  cas?: string;
  purity?: string;
}

export const PRODUCT_CATEGORIES = [
  "All",
  "Organic Solvents",
  "Polymer Resins",
  "Surfactants",
  "Intermediates",
  "Specialty Additives",
] as const;

export const PRODUCTS: Product[] = [
  {
    id: "alsc-001",
    name: "High-Purity Acetone",
    category: "Organic Solvents",
    description: "Premium grade acetone for pharmaceutical and industrial applications. [Demo product — specifications are representative.]",
    applications: ["Pharmaceuticals", "Cleaning Agents", "Chemical Synthesis"],
    image: "/images/products/1.jpg",
    cas: "67-64-1",
    purity: "99.9%",
  },
  {
    id: "alsc-002",
    name: "Epoxy Resin ER-200",
    category: "Polymer Resins",
    description: "High-performance epoxy resin for coatings, adhesives, and composite materials. [Demo product.]",
    applications: ["Coatings", "Adhesives", "Composites", "Electronics"],
    image: "/images/products/2.jpg",
  },
  {
    id: "alsc-003",
    name: "Alkyl Benzene Sulfonate",
    category: "Surfactants",
    description: "Anionic surfactant for detergents, emulsifiers, and industrial cleaning formulations. [Demo product.]",
    applications: ["Detergents", "Emulsifiers", "Industrial Cleaning"],
    image: "/images/products/3.jpg",
  },
  {
    id: "alsc-004",
    name: "Pharma Intermediate PIP-100",
    category: "Intermediates",
    description: "Key intermediate for active pharmaceutical ingredient synthesis. [Demo product — for illustration only.]",
    applications: ["API Synthesis", "Drug Development", "Research"],
    image: "/images/products/4.jpg",
    purity: "98.5%",
  },
  {
    id: "alsc-005",
    name: "UV Stabilizer UVS-50",
    category: "Specialty Additives",
    description: "Advanced UV stabilizer for polymers and coatings requiring extended weather resistance. [Demo product.]",
    applications: ["Plastics", "Coatings", "Packaging", "Automotive"],
    image: "/images/products/5.jpg",
  },
  {
    id: "alsc-006",
    name: "Polyethylene Glycol PEG-400",
    category: "Organic Solvents",
    description: "Versatile polyethylene glycol for pharmaceutical, cosmetic, and industrial applications. [Demo product.]",
    applications: ["Pharmaceuticals", "Cosmetics", "Lubricants"],
    image: "/images/products/6.jpg",
    cas: "25322-68-3",
  },
];
