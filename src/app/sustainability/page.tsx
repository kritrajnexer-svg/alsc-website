import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Sustainability | ALSC Private Limited",
  description: "ALSC Private Limited is committed to sustainable chemical manufacturing practices and environmental responsibility.",
};

export default function SustainabilityPage() {
  return (
    <main>
      <PageHero
        title="Sustainability"
        description="Our commitment to responsible chemical manufacturing."
        image="/images/sustainability.jpg"
      />

      <section className="section-padding bg-white" aria-labelledby="principles-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 id="principles-heading" className="font-display font-bold text-3xl text-navy-900 mb-6">
                Our Approach
              </h2>
              <p className="text-navy-600 text-lg leading-relaxed mb-6">
                Sustainability is at the core of our operations. We continuously work to 
                minimize environmental impact while delivering high-quality chemical products.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { title: "Waste Reduction", desc: "[Placeholder: Describe waste minimization strategies]" },
                  { title: "Energy Efficiency", desc: "[Placeholder: Describe energy conservation measures]" },
                  { title: "Water Management", desc: "[Placeholder: Describe water recycling and usage]" },
                  { title: "Emissions Control", desc: "[Placeholder: Describe emission reduction initiatives]" },
                ].map((item, i) => (
                  <div key={i} className="p-5 bg-navy-50 rounded-xl">
                    <h3 className="font-display font-semibold text-navy-900 mb-1">{item.title}</h3>
                    <p className="text-navy-600 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="aspect-video bg-navy-100 rounded-2xl overflow-hidden">
              <img src="/images/sustainability.jpg" alt="Sustainability initiatives" className="w-full h-full object-cover" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy-50" aria-labelledby="goals-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 id="goals-heading" className="font-display font-bold text-3xl sm:text-4xl text-navy-900 mb-4">
              Future Goals
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "Implement advanced wastewater treatment systems",
              "Increase renewable energy usage in operations",
              "Develop eco-friendly product alternatives",
              "Reduce carbon footprint across supply chain",
              "Achieve [placeholder: relevant industry sustainability certification]",
              "Community engagement and environmental education",
            ].map((goal, i) => (
              <div key={i} className="glass-card p-6 flex items-start gap-4">
                <span className="w-8 h-8 bg-brand-teal rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0" aria-hidden="true">{i + 1}</span>
                <p className="text-navy-600 text-sm">{goal}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Building a Greener Future"
        description="[Placeholder: Add sustainability vision statement.]"
        primaryLabel="Learn More"
        primaryHref="/about"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </main>
  );
}