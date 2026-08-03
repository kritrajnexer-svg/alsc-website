"use client";

import { useMemo, useState } from "react";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import Reveal from "@/components/Reveal";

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

const SAFETY_STANDARDS = ["ISO 9001:2015", "REACH Compliant", "GMP"];
const PAGE_SIZE = 6;

type SortMode = "featured" | "name-asc" | "name-desc";

export default function ProductCatalog() {
  const [category, setCategory] = useState<string>("All");
  const [safety, setSafety] = useState<string[]>(["ISO 9001:2015"]);
  const [maxPh, setMaxPh] = useState(14);
  const [sort, setSort] = useState<SortMode>("featured");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const list = PRODUCTS.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        safety.every((s) => p.safety.includes(s)) &&
        p.ph <= maxPh
    );
    if (sort === "name-asc") list.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "name-desc") list.sort((a, b) => b.name.localeCompare(a.name));
    return list;
  }, [category, safety, maxPh, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSafety = (cert: string) => {
    setSafety((prev) =>
      prev.includes(cert) ? prev.filter((c) => c !== cert) : [...prev, cert]
    );
    setPage(1);
  };

  return (
    <div className="container-wide py-lg flex flex-col md:flex-row gap-lg">
      <aside className="w-full md:w-64 shrink-0 space-y-lg">
        <section>
          <h3 className="label-caps text-on-surface-variant mb-md border-b border-outline-variant pb-xs">
            Product Categories
          </h3>
          <ul className="space-y-base">
            {PRODUCT_CATEGORIES.map((cat) => {
              const active = cat === category;
              return (
                <li key={cat}>
                  <button
                    onClick={() => {
                      setCategory(cat);
                      setPage(1);
                    }}
                    className={`w-full flex items-center gap-xs px-sm py-xs text-left transition-colors ${
                      active
                        ? "bg-surface-container-high text-primary font-medium"
                        : "text-on-surface-variant hover:bg-surface-container cursor-pointer"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {cat === "All" ? "biotech" : CATEGORY_ICONS[cat] || "science"}
                    </span>
                    {cat}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
        <section className="bg-surface-container-lowest border border-outline-variant p-md">
          <h3 className="label-caps text-primary mb-md font-bold">Refine Selection</h3>
          <div className="space-y-md">
            <div>
              <span className="label-caps text-on-surface-variant mb-xs block">Safety Standards</span>
              <div className="space-y-xs">
                {SAFETY_STANDARDS.map((cert) => (
                  <label key={cert} className="flex items-center gap-xs font-mono text-technical-data">
                    <input
                      type="checkbox"
                      checked={safety.includes(cert)}
                      onChange={() => toggleSafety(cert)}
                      className="accent-secondary"
                    />
                    {cert}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <span className="label-caps text-on-surface-variant mb-xs block">pH Range</span>
              <input
                type="range"
                min={0}
                max={14}
                step={0.5}
                value={maxPh}
                onChange={(e) => {
                  setMaxPh(Number(e.target.value));
                  setPage(1);
                }}
                className="w-full accent-secondary"
                aria-label="pH range"
              />
              <div className="flex justify-between text-[10px] font-mono mt-xs text-outline">
                <span>ACIDIC</span>
                <span>NEUTRAL</span>
                <span>ALKALINE</span>
              </div>
            </div>
          </div>
        </section>
      </aside>

      <section className="flex-grow">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-md mb-lg">
          <div>
            <h1 className="font-display text-display-lg text-primary tracking-tight">
              Chemical Catalog
            </h1>
            <p className="text-on-surface-variant text-body-md mt-base font-mono">
              {filtered.length} Precision Formulations Available
            </p>
          </div>
          <div className="flex gap-sm items-center">
            <label className="flex items-center gap-2 border border-outline-variant px-sm py-xs bg-white transition-colors">
              <span className="material-symbols-outlined text-[18px] text-on-surface-variant">sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortMode)}
                className="label-caps bg-transparent outline-none cursor-pointer text-on-surface"
                aria-label="Sort by"
              >
                <option value="featured">Sort By: Featured</option>
                <option value="name-asc">Name: A–Z</option>
                <option value="name-desc">Name: Z–A</option>
              </select>
            </label>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-md" role="list">
          {pageItems.map((product, index) => {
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
                        <span className="material-symbols-outlined text-base">add_circle</span>
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {totalPages > 1 && (
          <div className="mt-lg flex justify-center items-center gap-sm">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="w-11 h-11 flex items-center justify-center border border-outline-variant hover:bg-surface-container transition-colors disabled:opacity-40 disabled:hover:bg-white"
              aria-label="Previous page"
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-11 h-11 flex items-center justify-center font-bold ${
                  p === page
                    ? "bg-secondary text-white"
                    : "border border-outline-variant hover:bg-surface-container transition-colors"
                }`}
                aria-label={`Page ${p}`}
                aria-current={p === page ? "page" : undefined}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="w-11 h-11 flex items-center justify-center border border-outline-variant hover:bg-surface-container transition-colors disabled:opacity-40 disabled:hover:bg-white"
              aria-label="Next page"
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
