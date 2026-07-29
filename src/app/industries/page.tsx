import { INDUSTRIES } from "@/data/industries";
import Link from "next/link";

export const metadata = {
  title: "Industries We Serve | ALSC Private Limited",
  description: "ALSC Private Limited serves diverse industries including pharmaceuticals, agrochemicals, textiles, coatings, construction, and oil & gas.",
};

const iconMap: Record<string, string> = {
  pill: "💊",
  leaf: "🌿",
  fabric: "🏭",
  paint: "🎨",
  building: "🏗️",
  oil: "⛽",
};

export default function IndustriesPage() {
  return (
    <main>
      <section className="relative h-[50vh] min-h-[350px] flex items-center bg-navy-900">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 to-navy-900/40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white mb-4">
            Industries We Serve
          </h1>
          <p className="text-navy-200 text-lg max-w-2xl">
            Delivering specialty chemical solutions across a wide range of sectors.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="grid-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8" id="grid-heading">
            {INDUSTRIES.map((industry) => (
              <div
                key={industry.id}
                className="group glass-card overflow-hidden hover:shadow-glass-lg transition-shadow duration-300"
              >
                <div className="aspect-video bg-navy-100 overflow-hidden relative">
                  <img
                    src={industry.image}
                    alt={industry.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-3">
                    <span className="text-3xl" aria-hidden="true">{iconMap[industry.icon]}</span>
                    <h3 className="font-display font-bold text-xl text-white">{industry.name}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-navy-500 text-sm mb-4">{industry.description}</p>
                  <ul className="space-y-2">
                    {industry.solutions.map((solution, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-navy-600">
                        <span className="w-1.5 h-1.5 bg-brand-teal rounded-full flex-shrink-0" aria-hidden="true" />
                        {solution}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy-50" aria-labelledby="not-found-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 id="not-found-heading" className="font-display font-bold text-3xl text-navy-900 mb-4">
            Looking for a Specific Industry?
          </h2>
          <p className="text-navy-500 text-lg mb-8 max-w-xl mx-auto">
            [Placeholder: Add mention of additional industries or custom formulations.]
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-brand-blue text-white rounded-full font-semibold hover:bg-navy-800 transition-all duration-300"
          >
            Speak with Our Team
          </Link>
        </div>
      </section>
    </main>
  );
}