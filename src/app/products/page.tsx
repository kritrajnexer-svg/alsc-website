import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { IMAGES } from "@/data/images";
import Link from "next/link";

export const metadata = {
  title: "Products",
  description: "Explore ALSC's range of specialty chemicals including organic solvents, polymer resins, surfactants, and more.",
};

export default function ProductsPage() {
  return (
    <main>
      <PageHero
        title="Our Products"
        description="Chemistry, cataloged. High-purity specialty chemicals for pharmaceutical, agrochemical, industrial, and coating applications — every batch certified, every shipment documented."
        image={IMAGES.hero.bg}
      />

      <section className="section-padding bg-white" aria-labelledby="catalog-heading">
        <div className="container-wide">
          <Reveal>
            <div className="text-center mb-10">
              <span className="text-label-sm text-brand-teal uppercase mb-3 block">Product Catalog</span>
              <h2 id="catalog-heading" className="font-display text-display-lg text-navy-900 mb-4 text-balance">
                Chemistry, Cataloged
              </h2>
              <p className="text-body-lg text-navy-500 max-w-2xl mx-auto">
                Every molecule below leaves the plant with a Certificate of Analysis — verified by GC, HPLC, FTIR, and Karl Fischer against validated specifications.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="flex flex-wrap gap-3 mb-10 justify-center" role="list" aria-label="Product categories">
              {PRODUCT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className="px-5 py-2 rounded-full text-body-sm font-medium bg-navy-50 text-navy-700 hover:bg-brand-teal hover:text-white transition-colors duration-300"
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8" role="list">
            {PRODUCTS.map((product, index) => (
              <Reveal key={product.id} delay={(index % 3) * 100}>
                <div
                  className="group glass-card overflow-hidden hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 h-full"
                  role="listitem"
                >
                  <div className="aspect-video bg-navy-100 overflow-hidden relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 text-body-xs font-semibold text-white bg-brand-teal/90 px-3 py-1 rounded-full backdrop-blur-sm">
                      {product.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display font-semibold text-display-sm text-navy-900 mt-1 mb-3">
                      {product.name}
                    </h3>
                    <p className="text-body-sm text-navy-500 mb-4">{product.description}</p>
                    {product.purity && (
                      <p className="text-body-xs text-navy-400 mb-3">
                        Purity: <span className="font-semibold text-navy-600">{product.purity}</span>
                      </p>
                    )}
                    <div className="mb-4">
                      <span className="text-body-xs font-semibold text-navy-400 uppercase tracking-wider">Applications</span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {product.applications.map((app) => (
                          <span key={app} className="text-body-xs bg-navy-50 text-navy-600 px-2.5 py-1 rounded-md">
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Link
                      href={`/contact?product=${product.id}`}
                      className="inline-flex items-center gap-1.5 text-body-sm font-semibold text-brand-teal hover:text-teal-600 transition-colors"
                    >
                      Request Details
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy-50" aria-labelledby="custom-heading">
        <div className="container-wide text-center">
          <Reveal direction="zoom">
            <div className="max-w-2xl mx-auto">
              <div className="w-16 h-16 bg-brand-teal/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-brand-teal">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-4.59 4.59M12 3v3m0 0l-3-3m3 3l3-3M5.25 21h13.5A2.25 2.25 0 0021 18.75V5.25A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25v13.5A2.25 2.25 0 005.25 21z" />
                </svg>
              </div>
              <h2 id="custom-heading" className="font-display text-display-lg text-navy-900 mb-4 text-balance">
                Don't See It? We'll Make It.
              </h2>
              <p className="text-body-lg text-navy-500 mb-8">
                Off-shelf not enough? We synthesize to spec. Our R&D team runs custom synthesis and contract manufacturing from gram-scale feasibility through pilot optimization to metric-ton production — route selection, process intensification, and impurity profiling included.
              </p>
              <Link
                href="/contact"
                className="btn-primary shadow-lg shadow-brand-teal/20 hover:shadow-xl hover:shadow-brand-teal/25"
              >
                Request a Custom Quote
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
