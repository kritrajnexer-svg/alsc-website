import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { SITE } from "@/data/site";
import { IMAGES } from "@/data/images";

export const metadata = {
  title: "About Us",
  description: SITE.tagline + " Learn about our mission, values, and manufacturing capabilities.",
};

const VALUES = [
  {
    title: "Batches Without Compromise",
    description: "Every batch released only after full analytical clearance by GC, HPLC, FTIR, and wet chemistry methods against validated specifications.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Curiosity at Industrial Scale",
    description: "Continuous R&D investment in process optimization, route selection, impurity profiling, and green chemistry alternatives.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    ),
  },
  {
    title: "Your Specs, Our Obsession",
    description: "Dedicated technical support team providing formulation assistance, application testing, and custom synthesis program management.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
  },
  {
    title: "Safety in Every Bond",
    description: "Process hazard analysis, HAZOP studies, and stringent safety protocols including gas detection, fire suppression, and emergency response systems.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: "Chemistry That Gives Back",
    description: "Solvent recovery targeting 80%+ recycling, zero liquid discharge implementation, and continuous emissions monitoring across all production streams.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.712 4.33a9.027 9.027 0 011.652 1.306c.51.51.944 1.064 1.306 1.652M16.712 4.33l-3.448 4.138m3.448-4.138a9.014 9.014 0 00-9.424 0M19.67 7.288l-4.138 3.448m4.138-3.448a9.014 9.014 0 010 9.424m-4.138-5.976a3.736 3.736 0 00-.88-1.388 3.737 3.737 0 00-1.388-.88m2.268 2.268a3.765 3.765 0 010 2.528m-2.268-4.796l-3.448 4.138m0 0a3.736 3.736 0 00-.88 1.388 3.765 3.765 0 000 2.528m.88-3.916l-4.138 3.448m0 0a9.027 9.027 0 01-1.306 1.652 9.027 9.027 0 01-1.652 1.306m2.958-2.958l-3.448 4.138m3.448-4.138a9.014 9.014 0 010 9.424m-3.448-5.286a3.736 3.736 0 001.388.88 3.765 3.765 0 002.528 0" />
      </svg>
    ),
  },
  {
    title: "Documentation Beyond Doubt",
    description: "Products manufactured in compliance with applicable regulatory frameworks with full batch traceability, stability data, and GHS-compliant documentation.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
];

const WHY_CHOOSE = [
  { title: "Built for the Hard Batches", description: "Manufacturing plant at Saykha GIDC equipped with jacketed SS/GL reactors from 500 L to 10,000 L, fractional distillation columns, solvent recovery systems, and automated process control." },
  { title: "Chemists, Not Just Suppliers", description: "Team of skilled organic chemists, chemical engineers, and QC analysts with collective expertise spanning process development, scale-up, and regulatory compliance." },
  { title: "From Grams to Metric Tons", description: "Flexible capacity supporting gram-scale R&D batches through pilot plant optimization to metric-ton commercial production with full analytical support at every stage." },
  { title: "On Time, Every Time", description: "Integrated logistics network ensuring consistent on-time delivery across domestic and international markets with proper hazardous material handling and documentation." },
  { title: "Answers, Not Auto-Replies", description: "In-house application lab providing formulation development, compatibility testing, and analytical method development for customer-specific requirements." },
  { title: "Purity Shouldn't Cost a Premium", description: "Cost-optimized manufacturing through process intensification, solvent recycling, and efficient raw material sourcing without compromising purity or safety standards." },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        title="About ALSC"
        description="Chemistry with character. A Gujarat-based specialty chemical manufacturer delivering high-purity organic solvents, polymer resins, surfactants, and pharmaceutical intermediates — batch after certified batch."
        image={IMAGES.hero.about}
      />

      <section className="section-padding bg-white" aria-labelledby="mission-heading">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="left">
              <div>
                <span className="text-label-sm text-brand-teal uppercase mb-3 block">Our Mission</span>
                <h2 id="mission-heading" className="font-display text-display-lg text-navy-900 mb-6 text-balance">
                  Chemistry with Character
                </h2>
                <p className="text-body-lg text-navy-600 leading-relaxed mb-6">
                  To put molecules to work for human progress — cleanly, safely, and on spec — so the industries that heal, feed, build, and protect can trust the chemistry underneath their products.
                </p>
                <p className="text-body-base text-navy-500 leading-relaxed">
                  ALSC Private Limited brings together advanced chemical processing infrastructure, rigorous quality systems, and deep technical expertise. Every batch undergoes comprehensive analytical testing by GC, HPLC, FTIR, and Karl Fischer methods before release. Our commitment to precision drives everything from raw material qualification to finished product dispatch.
                </p>
              </div>
            </Reveal>
            <div className="space-y-6">
              {VALUES.map((val, i) => (
                <Reveal key={i} direction="right" delay={i * 80}>
                  <div className="flex gap-4 group">
                    <div className="w-12 h-12 bg-brand-teal/10 rounded-xl flex items-center justify-center flex-shrink-0 text-brand-teal group-hover:bg-brand-teal group-hover:text-white transition-all duration-300">
                      {val.icon}
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-navy-900 mb-1">{val.title}</h3>
                      <p className="text-body-sm text-navy-500">{val.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy-50" aria-labelledby="why-heading">
        <div className="container-wide">
          <Reveal>
            <div className="text-center mb-12">
              <span className="text-label-sm text-brand-teal uppercase mb-3 block">Why Choose ALSC</span>
              <h2 id="why-heading" className="font-display text-display-lg text-navy-900 mb-4 text-balance">
                The Difference Is in the Details
              </h2>
              <p className="text-body-lg text-navy-500 max-w-2xl mx-auto">
                We measure ourselves the way you'll measure us — in yield, in purity, in on-time dispatches, and in chemistry that performs the first time.
              </p>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE.map((item, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="glass-card p-6 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 h-full">
                  <h3 className="font-display font-semibold text-body-base text-navy-900 mb-2">{item.title}</h3>
                  <p className="text-body-sm text-navy-500">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Reveal direction="left">
              <div className="aspect-video lg:aspect-auto lg:h-full bg-navy-100 rounded-2xl overflow-hidden shadow-card-hover">
                <img src={IMAGES.facility} alt="ALSC facility at Saykha GIDC" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </Reveal>
            <Reveal direction="right" delay={100}>
              <div>
                <span className="text-label-sm text-brand-teal uppercase mb-3 block">Our Facility</span>
                <h2 className="font-display text-display-lg text-navy-900 mb-6 text-balance">
                  Manufacturing at Saykha GIDC
                </h2>
                <p className="text-body-base text-navy-600 leading-relaxed mb-6">
                  Our facility spans dedicated production blocks for organic solvents, polymer resins, surfactants, and specialty intermediates. Each block runs on its own utility connections, process control systems, and safety infrastructure — so parallel campaigns never cross paths, and your product never sees contamination.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <Reveal delay={150}>
                    <div className="glass-card p-4 text-center">
                      <p className="font-display font-bold text-2xl text-brand-teal">500&ndash;10,000 L</p>
                      <p className="text-body-xs text-navy-500">Reactor Capacity Range</p>
                    </div>
                  </Reveal>
                  <Reveal delay={250}>
                    <div className="glass-card p-4 text-center">
                      <p className="font-display font-bold text-2xl text-brand-teal">&minus;10 to 200&deg;C</p>
                      <p className="text-body-xs text-navy-500">Operating Temperature Range</p>
                    </div>
                  </Reveal>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTA
        title="Ready to Partner with ALSC?"
        description="Tell us the molecule. We'll bring the plant, the people, and the documentation to make it real."
        primaryLabel="Request a Quote"
        primaryHref="/contact"
        secondaryLabel="View Products"
        secondaryHref="/products"
      />
    </main>
  );
}
