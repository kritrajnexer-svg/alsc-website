import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import Link from "next/link";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Products | ALSC Private Limited",
  description: "Explore ALSC's range of specialty chemicals including organic solvents, polymer resins, surfactants, and more.",
};

export default function ProductsPage() {
  return (
    <main>
      <section className="relative h-[50vh] min-h-[350px] flex items-center bg-navy-900">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 to-navy-900/40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white mb-4">
            Our Products
          </h1>
          <p className="text-navy-200 text-lg max-w-2xl">
            A comprehensive range of specialty chemicals for diverse industrial applications.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="catalog-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 mb-10 justify-center" role="list" aria-label="Product categories">
            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                className="px-5 py-2 rounded-full text-sm font-medium bg-navy-50 text-navy-700 hover:bg-brand-teal hover:text-white transition-colors duration-300"
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8" role="list">
            {PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="group glass-card overflow-hidden hover:shadow-glass-lg transition-shadow duration-300"
                role="listitem"
              >
                <div className="aspect-video bg-navy-100 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold text-brand-teal uppercase tracking-wider">
                    {product.category}
                  </span>
                  <h3 className="font-display font-bold text-xl text-navy-900 mt-1 mb-3">
                    {product.name}
                  </h3>
                  <p className="text-navy-500 text-sm mb-4">{product.description}</p>
                  <div className="mb-4">
                    <h4 className="text-xs font-semibold text-navy-400 uppercase mb-2">Applications</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.applications.map((app) => (
                        <span key={app} className="text-xs bg-navy-50 text-navy-600 px-2 py-1 rounded">
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                  <a
                    href={`/contact?product=${product.id}`}
                    className="inline-flex items-center text-brand-blue text-sm font-semibold group-hover:text-brand-teal transition-colors"
                  >
                    Request Details →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy-50" aria-labelledby="custom-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 id="custom-heading" className="font-display font-bold text-3xl sm:text-4xl text-navy-900 mb-4">
            Need a Custom Solution?
          </h2>
          <p className="text-navy-500 text-lg mb-8 max-w-2xl mx-auto">
            [Placeholder: Add information about custom synthesis or contract manufacturing services.]
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-brand-blue text-white rounded-full font-semibold hover:bg-navy-800 transition-all duration-300"
          >
            Request a Custom Quote
          </Link>
        </div>
      </section>
    </main>
  );
}