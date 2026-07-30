import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Infrastructure | ALSC Private Limited",
  description: "Explore our manufacturing infrastructure at Saykha GIDC, Gujarat, featuring state-of-the-art equipment and facilities.",
};

export default function InfrastructurePage() {
  return (
    <main>
      <PageHero
        title="Our Infrastructure"
        description="Modern facilities designed for precision, safety, and efficiency."
        image="/images/hero-bg.jpg"
      />

      <section className="section-padding bg-white" aria-labelledby="gallery-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 id="gallery-heading" className="font-display font-bold text-3xl sm:text-4xl text-navy-900 mb-4">
              Facility Gallery
            </h2>
            <p className="text-navy-600 text-lg max-w-2xl mx-auto">
              [Placeholder: Images of the manufacturing plant, warehouses, and laboratory facilities.]
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-square bg-navy-100 rounded-xl overflow-hidden">
                <img
                  src={`/images/infrastructure/${i}.jpg`}
                  alt={`ALSC facility image ${i}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy-50" aria-labelledby="features-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 id="features-heading" className="font-display font-bold text-3xl sm:text-4xl text-navy-900 mb-4">
              Key Infrastructure Features
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Production Units", desc: "[Placeholder: Describe production unit specifications]", icon: "🏭" },
              { title: "Quality Control Lab", desc: "[Placeholder: Describe lab equipment and testing capabilities]", icon: "🔬" },
              { title: "Warehousing", desc: "[Placeholder: Describe storage capacity and conditions]", icon: "🏗️" },
              { title: "Research Wing", desc: "[Placeholder: Describe R&D facilities]", icon: "💡" },
            ].map((item, i) => (
              <div key={i} className="glass-card p-8 text-center hover:shadow-glass-lg transition-shadow">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-display font-semibold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-navy-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Visit Our Facility"
        description="[Placeholder: Mention facility tour scheduling or virtual visits.]"
        primaryLabel="Schedule a Visit"
        primaryHref="/contact"
        secondaryLabel="Download Brochure"
        secondaryHref="#"
      />
    </main>
  );
}