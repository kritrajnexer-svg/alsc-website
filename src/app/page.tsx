import Hero from "@/components/Hero";
import KPICard from "@/components/KPICard";
import CTA from "@/components/CTA";
import { SITE } from "@/data/site";
import Link from "next/link";

const KPI_DATA = [
  { end: 500, suffix: "+", label: "Batches Manufactured", description: "Successfully delivered chemical batches worldwide", icon: "flask" },
  { end: 25, suffix: "+", label: "Years of Experience", description: "Decades of specialty chemical manufacturing expertise", icon: "clock" },
  { end: 50, suffix: "+", label: "Industrial Clients", description: "Trusted partnerships across diverse industries", icon: "building" },
  { end: 15, suffix: "", label: "Product Lines", description: "Comprehensive range of specialty chemicals", icon: "beaker" },
];

const CLIENT_LOGOS = [
  "PharmaCorp", "AgriChem", "TexPro", "CoatPlus", "OilField", "BuildWell",
];

const INDUSTRY_SOLUTIONS = [
  { name: "Pharmaceuticals", description: "High-purity intermediates and active ingredients for drug manufacturing.", icon: "pill" },
  { name: "Agrochemicals", description: "Specialty formulations for crop protection and yield enhancement.", icon: "leaf" },
  { name: "Textiles", description: "Processing chemicals and finishing agents for textile manufacturing.", icon: "fabric" },
  { name: "Coatings & Paints", description: "Resins, pigments, and additives for industrial coatings.", icon: "paint" },
  { name: "Oil & Gas", description: "Drilling fluids, corrosion inhibitors, and refinery chemicals.", icon: "oil" },
  { name: "Construction", description: "Chemical admixtures and sealants for construction applications.", icon: "building" },
];

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Client Logos */}
      <section className="section-padding bg-navy-50" aria-label="Trusted by industry leaders">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-navy-500 text-sm font-medium uppercase tracking-widest mb-8">
            Trusted by Industry Leaders
          </p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
            {CLIENT_LOGOS.map((name) => (
              <div
                key={name}
                className="h-10 px-6 bg-white rounded-lg flex items-center justify-center text-navy-400 text-sm font-display font-semibold tracking-wide"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KPIs */}
      <section className="section-padding bg-white" aria-labelledby="kpi-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 id="kpi-heading" className="font-display font-bold text-3xl sm:text-4xl text-navy-900 mb-4 text-balance">
              ALSC at a Glance
            </h2>
            <p className="text-navy-600 text-lg max-w-2xl mx-auto text-pretty">
              Key metrics reflecting our commitment to quality, capacity, and customer satisfaction.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {KPI_DATA.map((kpi, index) => (
              <KPICard key={index} end={kpi.end} suffix={kpi.suffix} label={kpi.label} description={kpi.description} icon={kpi.icon} />
            ))}
          </div>
        </div>
      </section>

      {/* Solutions by Industry */}
      <section className="section-padding bg-navy-50" aria-labelledby="solutions-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 id="solutions-heading" className="font-display font-bold text-3xl sm:text-4xl text-navy-900 mb-4 text-balance">
              Solutions by Industry
            </h2>
            <p className="text-navy-600 text-lg max-w-2xl mx-auto text-pretty">
              Tailored chemical solutions for diverse industrial applications.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRY_SOLUTIONS.map((item) => (
              <Link
                key={item.name}
                href="/industries"
                className="group glass-card p-6 hover:shadow-glass-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-brand-teal/10 rounded-xl flex items-center justify-center mb-4 text-brand-teal group-hover:bg-brand-teal group-hover:text-white transition-colors duration-300">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-display font-semibold text-navy-900 mb-2 group-hover:text-brand-teal transition-colors">{item.name}</h3>
                <p className="text-navy-600 text-sm leading-relaxed">{item.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Partner with ALSC for Your Chemical Needs"
        description="From custom synthesis to large-scale production, we deliver quality, reliability, and technical excellence."
        primaryLabel="Get in Touch"
        primaryHref="/contact"
        secondaryLabel="View Products"
        secondaryHref="/products"
      />

      <section className="section-padding bg-white" aria-labelledby="intro-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 id="intro-heading" className="font-display font-bold text-3xl sm:text-4xl text-navy-900 mb-6 text-balance">
                Who We Are
              </h2>
              <p className="text-navy-600 text-lg leading-relaxed mb-6">
                {SITE.description}
              </p>
              <p className="text-navy-600 leading-relaxed mb-8">
                Located at Saykha GIDC, Gujarat, ALSC Private Limited operates with a focus on innovation, 
                sustainability, and customer-centric solutions. Our state-of-the-art facility is equipped to 
                handle diverse chemical manufacturing requirements with precision and care.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/about" className="inline-flex items-center px-6 py-3 bg-brand-blue text-white rounded-full hover:bg-navy-800 transition-all duration-300 font-semibold">
                  Learn More About Us
                </Link>
                <a href={`mailto:${SITE.email}`} className="inline-flex items-center px-6 py-3 border-2 border-brand-blue text-brand-blue rounded-full hover:bg-brand-blue hover:text-white transition-all duration-300 font-semibold">
                  Contact Us
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video bg-navy-100 rounded-2xl overflow-hidden shadow-lg">
                <img src="/images/about-hero.jpg" alt="ALSC manufacturing facility" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="absolute -bottom-6 -right-6 glass-card p-6 hidden md:block">
                <p className="font-display font-bold text-2xl text-brand-teal">100%</p>
                <p className="text-navy-600 text-sm">Quality Commitment</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}