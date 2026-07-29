import CTA from "@/components/CTA";
import { SITE } from "@/data/site";
import Link from "next/link";

export const metadata = {
  title: "About Us | ALSC Private Limited",
  description: SITE.tagline + " Learn about our mission, values, and manufacturing capabilities.",
};

export default function AboutPage() {
  return (
    <main>
      <section className="relative h-[60vh] min-h-[400px] flex items-center bg-navy-900">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 to-navy-900/40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white mb-4">
            About ALSC
          </h1>
          <p className="text-navy-200 text-lg max-w-2xl">
            A leading specialty chemical manufacturer based in Saykha GIDC, Gujarat, 
            delivering quality solutions to industries worldwide.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="mission-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 id="mission-heading" className="font-display font-bold text-3xl text-navy-900 mb-6">
                Our Mission
              </h2>
              <p className="text-navy-600 text-lg leading-relaxed mb-6">
                To deliver high-quality specialty chemicals that empower industries 
                while maintaining the highest standards of safety, sustainability, 
                and corporate responsibility.
              </p>
              <p className="text-navy-500 leading-relaxed">
                At ALSC Private Limited, we believe that chemistry is the foundation 
                of progress. Our commitment to innovation, precision, and reliability 
                drives everything we do — from raw material sourcing to final product delivery.
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-brand-teal/10 rounded-xl flex items-center justify-center flex-shrink-0 text-xl">🎯</div>
                <div>
                  <h3 className="font-display font-semibold text-navy-900 mb-1">Quality First</h3>
                  <p className="text-navy-500 text-sm">Every batch meets rigorous quality standards and specifications.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-brand-teal/10 rounded-xl flex items-center justify-center flex-shrink-0 text-xl">🔬</div>
                <div>
                  <h3 className="font-display font-semibold text-navy-900 mb-1">Innovation Driven</h3>
                  <p className="text-navy-500 text-sm">Continuous R&D investment to develop advanced chemical solutions.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-brand-teal/10 rounded-xl flex items-center justify-center flex-shrink-0 text-xl">🤝</div>
                <div>
                  <h3 className="font-display font-semibold text-navy-900 mb-1">Customer-Centric</h3>
                  <p className="text-navy-500 text-sm">Building lasting partnerships through technical support and reliability.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy-50" aria-labelledby="why-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 id="why-heading" className="font-display font-bold text-3xl sm:text-4xl text-navy-900 mb-4">
              Why Choose ALSC?
            </h2>
            <p className="text-navy-500 text-lg max-w-2xl mx-auto">
              [Placeholders: Add key differentiators such as years of experience, manufacturing capacity, certifications, etc.]
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "State-of-the-Art Facility", desc: "Modern manufacturing infrastructure at Saykha GIDC" },
              { title: "Experienced Team", desc: "Skilled chemists, engineers, and quality professionals" },
              { title: "Scalable Production", desc: "Flexible capacity to meet small and large volume needs" },
              { title: "Timely Delivery", desc: "Reliable logistics ensuring on-time order fulfillment" },
              { title: "Technical Support", desc: "Dedicated team for application and formulation guidance" },
              { title: "Competitive Pricing", desc: "Cost-effective solutions without compromising quality" },
            ].map((item, i) => (
              <div key={i} className="glass-card p-6 hover:shadow-glass-lg transition-shadow duration-300">
                <h3 className="font-display font-semibold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-navy-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Ready to Partner with ALSC?"
        description="Contact us to discuss your chemical requirements and discover how we can support your business."
        primaryLabel="Request a Quote"
        primaryHref="/contact"
        secondaryLabel="View Products"
        secondaryHref="/products"
      />
    </main>
  );
}