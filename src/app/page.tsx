import Hero from "@/components/Hero";
import KPICard from "@/components/KPICard";
import CTA from "@/components/CTA";
import { SITE } from "@/data/site";
import Link from "next/link";

const KPI_DATA = [
  { end: 500, suffix: "+", label: "Batches Manufactured", description: "Successfully delivered chemical batches worldwide", icon: "🏭" },
  { end: 25, suffix: "+", label: "Years of Experience", description: "Decades of specialty chemical manufacturing expertise", icon: "📋" },
  { end: 50, suffix: "+", label: "Industrial Clients", description: "Trusted partnerships across diverse industries", icon: "🏢" },
  { end: 15, suffix: "", label: "Product Lines", description: "Comprehensive range of specialty chemicals", icon: "🧪" },
];

export default function Home() {
  return (
    <main>
      <Hero />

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

      <CTA
        title="Partner with ALSC for Your Chemical Needs"
        description="From custom synthesis to large-scale production, we deliver quality, reliability, and technical excellence."
        primaryLabel="Get in Touch"
        primaryHref="/contact"
        secondaryLabel="View Products"
        secondaryHref="/products"
      />

      <section className="section-padding bg-navy-50" aria-labelledby="intro-heading">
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
              <div className="aspect-video bg-navy-200 rounded-2xl overflow-hidden shadow-lg">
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