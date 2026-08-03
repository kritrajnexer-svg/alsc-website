import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { IMAGES } from "@/data/images";
import Link from "next/link";

export const metadata = {
  title: "Products",
  description: "Explore ALSC's range of specialty chemicals including organic solvents, polymer resins, surfactants, and more.",
};

const CATEGORY_ICONS: Record<string, string> = {
  "Textile Auxiliaries": "checkroom",
  "Construction Chemicals": "foundation",
  "Agro-Chemicals": "agriculture",
  "Water Treatment": "water_drop",
  "Specialized Polymers": "science",
  "Organic Solvents": "biotech",
  "Surfactants": "bubble_chart",
  "Resins": "palette",
};

const STATUSES = [
  { label: "In Production", className: "bg-secondary text-white" },
  { label: "Certified", className: "bg-on-surface text-white" },
  { label: "Tested", className: "bg-secondary text-white" },
];

export default function ProductsPage() {
  return (
    <main>
      <PageHero
        kicker="Product Catalog"
        title="Chemistry, Cataloged"
        description="Every molecule below leaves the plant with a Certificate of Analysis — verified by GC, HPLC, FTIR, and Karl Fischer against validated specifications."
        image={IMAGES.hero.bg}
      />

      <div className="container-wide py-lg flex flex-col md:flex-row gap-lg">
        {/* Sidebar Navigation & Filters */}
        <aside className="w-full md:w-64 shrink-0 space-y-lg">
          <section>
            <h3 className="label-caps text-on-surface-variant mb-md border-b border-outline-variant pb-xs">
              Product Categories
            </h3>
            <ul className="space-y-base">
              <li className="flex items-center gap-xs px-sm py-xs bg-surface-container-high text-primary font-medium">
                <span className="material-symbols-outlined text-[18px]">biotech</span> All Products
              </li>
              {PRODUCT_CATEGORIES.slice(1).map((cat) => (
                <li key={cat}>
                  <span className="flex items-center gap-xs px-sm py-xs text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer">
                    <span className="material-symbols-outlined text-[18px]">{CATEGORY_ICONS[cat] || "science"}</span>
                    {cat}
                  </span>
                </li>
              ))}
            </ul>
          </section>
          <section className="bg-surface-container-lowest border border-outline-variant p-md">
            <h3 className="label-caps text-primary mb-md font-bold">Refine Selection</h3>
            <div className="space-y-md">
              <div>
                <span className="label-caps text-on-surface-variant mb-xs block">Safety Standards</span>
                <div className="space-y-xs">
                  {["ISO 9001:2015", "REACH Compliant", "GMP"].map((cert) => (
                    <label key={cert} className="flex items-center gap-xs font-mono text-technical-data">
                      <input type="checkbox" defaultChecked={cert === "ISO 9001:2015"} className="accent-secondary" />
                      {cert}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <span className="label-caps text-on-surface-variant mb-xs block">pH Range</span>
                <input type="range" className="w-full accent-secondary" aria-label="pH range" />
                <div className="flex justify-between text-[10px] font-mono mt-xs text-outline">
                  <span>ACIDIC</span>
                  <span>NEUTRAL</span>
                  <span>ALKALINE</span>
                </div>
              </div>
            </div>
          </section>
        </aside>

        {/* Main Product Grid */}
        <section className="flex-grow">
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-md mb-lg">
            <div>
              <h1 className="font-display text-display-lg text-primary tracking-tight">
                Chemical Catalog
              </h1>
              <p className="text-on-surface-variant text-body-md mt-base font-mono">
                {PRODUCTS.length} Precision Formulations Available
              </p>
            </div>
            <div className="flex gap-sm">
              <button className="flex items-center gap-xs border border-outline-variant px-sm py-xs bg-white hover:bg-surface-container transition-colors">
                <span className="material-symbols-outlined text-[18px]">sort</span>
                <span className="label-caps">Sort By</span>
              </button>
              <button className="flex items-center gap-xs border border-outline-variant px-sm py-xs bg-white hover:bg-surface-container transition-colors">
                <span className="material-symbols-outlined text-[18px]">grid_view</span>
              </button>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-md" role="list">
            {PRODUCTS.map((product, index) => {
              const status = STATUSES[index % STATUSES.length];
              return (
                <Reveal key={product.id} delay={(index % 3) * 100} className="h-full">
                  <div className="bg-white border border-outline-variant overflow-hidden flex flex-col h-full group relative hover:border-secondary hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300" role="listitem">
                    <div className="absolute top-sm right-sm z-10">
                      <span className={`font-mono text-[10px] px-xs py-[2px] uppercase ${status.className}`}>
                        {status.label}
                      </span>
                    </div>
                    <div className="h-48 overflow-hidden bg-surface-container">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-500"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-md flex-grow flex flex-col">
                      <div className="flex justify-between items-start mb-xs">
                        <span className="label-caps text-secondary uppercase tracking-widest">{product.category}</span>
                        <span className="font-mono text-[10px] text-on-surface-variant">BATCH: {product.code}</span>
                      </div>
                      <h3 className="font-display text-display-sm text-primary mb-xs">{product.name}</h3>
                      <p className="text-on-surface-variant text-body-sm mb-md line-clamp-3">{product.description}</p>
                      <div className="flex flex-wrap gap-xs mb-md">
                        {product.applications.slice(0, 3).map((app) => (
                          <span key={app} className="text-body-xs bg-surface-container-low text-on-surface-variant px-2 py-0.5 rounded">
                            {app}
                          </span>
                        ))}
                      </div>
                      <div className="mt-auto pt-md border-t border-outline-variant flex justify-between items-center">
                        <a href={`/contact?product=${product.id}`} className="text-secondary label-caps flex items-center gap-xs group/link">
                          View SDS
                          <span className="material-symbols-outlined text-[16px] group-hover/link:translate-x-1 transition-transform">picture_as_pdf</span>
                        </a>
                        <span className="p-xs text-primary-fixed-dim hover:text-secondary transition-colors cursor-pointer">
                          <span className="material-symbols-outlined text-sm">add_circle</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Pagination */}
          <div className="mt-lg flex justify-center items-center gap-sm">
            <button className="w-10 h-10 flex items-center justify-center border border-outline-variant hover:bg-surface-container transition-colors" aria-label="Previous page">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                className={`w-10 h-10 flex items-center justify-center font-bold ${
                  page === 1 ? "bg-secondary text-white" : "border border-outline-variant hover:bg-surface-container transition-colors"
                }`}
                aria-label={`Page ${page}`}
              >
                {page}
              </button>
            ))}
            <button className="w-10 h-10 flex items-center justify-center border border-outline-variant hover:bg-surface-container transition-colors" aria-label="Next page">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </section>
      </div>

      <section className="section-padding bg-surface-container-low technical-grid" aria-labelledby="custom-heading">
        <div className="container-wide text-center">
          <Reveal direction="zoom">
            <div className="max-w-2xl mx-auto">
              <div className="w-14 h-14 bg-secondary-container flex items-center justify-center mx-auto mb-md">
                <span className="material-symbols-outlined text-secondary text-2xl">science</span>
              </div>
              <span className="label-caps text-secondary uppercase mb-3 block">Custom Synthesis</span>
              <h2 id="custom-heading" className="font-display text-display-lg text-primary mb-4 text-balance">
                Don&apos;t See It? We&apos;ll Make It.
              </h2>
              <p className="text-body-lg text-on-surface-variant mb-lg">
                Off-shelf not enough? We synthesize to spec. Our R&D team runs custom synthesis and contract manufacturing from gram-scale feasibility through pilot optimization to metric-ton production — route selection, process intensification, and impurity profiling included.
              </p>
              <Link href="/contact" className="btn-primary">
                Request a Custom Quote
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
