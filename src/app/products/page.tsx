import PageHero from "@/components/PageHero";
import ProductCatalog from "@/components/ProductCatalog";
import { IMAGES } from "@/data/images";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Products",
  description: "Explore ALSC's range of specialty chemicals including organic solvents, polymer resins, surfactants, and more.",
};

export default function ProductsPage() {
  return (
    <main>
      <PageHero
        kicker="Product Catalog"
        title="Chemistry, Cataloged"
        description="Every molecule below leaves the plant with a Certificate of Analysis — verified by GC, HPLC, FTIR, and Karl Fischer against validated specifications."
        image={IMAGES.hero.bg}
      />

      <ProductCatalog />

      <section className="section-padding bg-surface-container-low technical-grid" aria-labelledby="custom-heading">
        <div className="container-wide text-center">
          <Reveal direction="zoom">
            <div className="max-w-2xl mx-auto">
              <div className="w-14 h-14 bg-secondary-container flex items-center justify-center mx-auto mb-md">
                <span className="material-symbols-outlined text-secondary text-2xl">science</span>
              </div>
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
