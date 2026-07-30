export const SITE = {
  name: "ALSC Private Limited",
  tagline: "Precision Specialty Chemical Manufacturing for a Progressive World",
  address: "Saykha GIDC, Gujarat, India",
  email: "info@alsc.com",
  phone: "+91 1234 567 890",
  description:
    "ALSC Private Limited is a specialty chemical manufacturer based in Saykha GIDC, Gujarat. We deliver high-performance chemical solutions across pharmaceuticals, agrochemicals, textiles, coatings, and industrial applications.",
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
    { label: "Quality", href: "/quality" },
  ],
  solutions: [
    { label: "Products", href: "/products" },
    { label: "Pharmaceuticals", href: "/industries" },
    { label: "Agrochemicals", href: "/industries" },
    { label: "Textiles & Coatings", href: "/industries" },
  ],
  support: [
    { label: "Careers", href: "/careers" },
    { label: "News & Updates", href: "/news" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/" },
    { label: "Terms of Service", href: "/" },
  ],
} as const;

export const BROCHURE_URL = "#";
export const NEWSLETTER_PLACEHOLDER = "your@email.com";
