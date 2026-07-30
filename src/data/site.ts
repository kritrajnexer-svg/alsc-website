export const SITE = {
  name: "ALSC Private Limited",
  tagline: "Precision Specialty Chemical Manufacturing for a Progressive World",
  address: "Saykha GIDC, Bharuch, Gujarat 393010, India",
  email: "info@alsc.com",
  phone: "+91 1234 567 890",
  description:
    "ALSC Private Limited is a Gujarat-based specialty chemical manufacturer specializing in high-purity organic solvents, polymer resins, surfactants, and pharmaceutical intermediates. Our state-of-the-art facility at Saykha GIDC operates with a focus on quality, safety, and environmental stewardship, serving industries from pharmaceuticals to industrial coatings across domestic and international markets.",
  image: "/images/alsc-logo.png",
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Quality", href: "/quality" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Careers", href: "/careers" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
] as const;

export const SOCIAL_LINKS = {
  linkedin: "#",
  twitter: "#",
  youtube: "#",
  email: "info@alsc.com",
} as const;

export const FOOTER_LINKS = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Manufacturing", href: "/manufacturing" },
    { label: "Infrastructure", href: "/infrastructure" },
    { label: "Sustainability", href: "/sustainability" },
    { label: "Quality Assurance", href: "/quality" },
  ],
  solutions: [
    { label: "Product Catalog", href: "/products" },
    { label: "Pharmaceuticals", href: "/industries" },
    { label: "Agrochemicals", href: "/industries" },
    { label: "Textiles & Coatings", href: "/industries" },
    { label: "Oil & Gas", href: "/industries" },
  ],
  support: [
    { label: "Careers", href: "/careers" },
    { label: "News & Updates", href: "/news" },
    { label: "Contact Us", href: "/contact" },
    { label: "Request a Quote", href: "/contact" },
  ],
} as const;

export const BROCHURE_URL = "#";
export const NEWSLETTER_PLACEHOLDER = "your@email.com";
