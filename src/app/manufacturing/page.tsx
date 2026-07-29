import { MANUFACTURING_STEPS, CAPABILITIES } from "@/data/timelines";
import CTA from "@/components/CTA";
import Link from "next/link";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Manufacturing | ALSC Private Limited",
  description: "Learn about our manufacturing processes, production capabilities, and quality-driven approach at ALSC Private Limited.",
};

export default function ManufacturingPage() {
  return (
    <main>
      <section className="relative h-[50vh] min-h-[350px] flex items-center bg-navy-900">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 to-navy-900/40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white mb-4">
            Manufacturing Excellence
          </h1>
          <p className="text-navy-200 text-lg max-w-2xl">
            Our state-of-the-art manufacturing processes ensure consistency, 
            quality, and safety at every stage of production.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="process-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 id="process-heading" className="font-display font-bold text-3xl sm:text-4xl text-navy-900 mb-4">
              Production Process
            </h2>
            <p className="text-navy-500 text-lg max-w-2xl mx-auto">
              A systematic approach from raw material to delivery.
            </p>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-8 left-0 right-0 h-0.5 bg-navy-200" aria-hidden="true" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-4">
              {MANUFACTURING_STEPS.map((step, index) => (
                <div key={index} className="relative">
                  <div className="glass-card p-6 text-center h-full hover:shadow-glass-lg transition-shadow duration-300">
                    <div className="w-12 h-12 mx-auto mb-4 bg-brand-teal text-white rounded-full flex items-center justify-center font-display font-bold text-lg" aria-hidden="true">
                      {step.step}
                    </div>
                    <h3 className="font-display font-semibold text-navy-900 mb-2">{step.title}</h3>
                    <p className="text-navy-500 text-sm mb-3">{step.description}</p>
                    <span className="inline-block text-xs font-semibold text-brand-teal bg-brand-teal/10 px-3 py-1 rounded-full">
                      {step.duration}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy-50" aria-labelledby="capabilities-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 id="capabilities-heading" className="font-display font-bold text-3xl sm:text-4xl text-navy-900 mb-4">
              Our Capabilities
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {CAPABILITIES.map((cap, i) => (
              <div key={i} className="glass-card p-6 hover:shadow-glass-lg transition-shadow duration-300">
                <div className="w-10 h-10 bg-brand-blue/10 rounded-lg flex items-center justify-center mb-4 text-xl">
                  {cap.icon === "batch" && "⚙️"}
                  {cap.icon === "custom" && "🔧"}
                  {cap.icon === "scale" && "📈"}
                  {cap.icon === "contract" && "🤝"}
                  {cap.icon === "rd" && "💡"}
                  {cap.icon === "regulatory" && "📋"}
                </div>
                <h3 className="font-display font-semibold text-navy-900 mb-2">{cap.title}</h3>
                <p className="text-navy-500 text-sm">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="facility-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 id="facility-heading" className="font-display font-bold text-3xl text-navy-900 mb-6">
                Modern Facility at Saykha GIDC
              </h2>
              <p className="text-navy-500 leading-relaxed mb-6">
                Our manufacturing facility is located at Saykha GIDC, Gujarat, 
                equipped with precision reactors, distillation units, quality control laboratories, 
                and automated packaging lines. [Placeholder: Add specific details about facility size, 
                equipment, or capacity when available.]
              </p>
              <ul className="space-y-3 text-navy-600">
                <li className="flex items-center gap-3">
                  <span className="text-brand-teal" aria-hidden="true">✓</span> Precision chemical reactors
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-brand-teal" aria-hidden="true">✓</span> Advanced QC laboratory
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-brand-teal" aria-hidden="true">✓</span> Automated packaging lines
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-brand-teal" aria-hidden="true">✓</span> Temperature & pressure controlled environments
                </li>
              </ul>
            </div>
            <div className="aspect-video bg-navy-200 rounded-2xl overflow-hidden">
              <img src="/images/facility.jpg" alt="ALSC manufacturing facility" className="w-full h-full object-cover" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <CTA
        title="Explore Our Products"
        description="Discover our range of specialty chemicals designed for your industry."
        primaryLabel="Browse Products"
        primaryHref="/products"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </main>
  );
}