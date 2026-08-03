import Hero from "@/components/Hero";
import KPICard from "@/components/KPICard";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import Link from "next/link";
import { CAPABILITIES } from "@/data/timelines";
import { SITE } from "@/data/site";
import { IMAGES } from "@/data/images";

const KPI_DATA = [
  { end: 500, suffix: "+", label: "Batches Manufactured", description: "Each one certified, traceable, and delivered on time", icon: <span className="material-symbols-outlined">biotech</span> },
  { end: 25, suffix: "+", label: "Years of Chemistry", description: "A quarter century of specialty chemical expertise", icon: <span className="material-symbols-outlined">history</span> },
  { end: 50, suffix: "+", label: "Industrial Partners", description: "From pharma to petrochemicals, we power their progress", icon: <span className="material-symbols-outlined">precision_manufacturing</span> },
  { end: 15, suffix: "", label: "Product Lines", description: "Solvents, resins, surfactants, and beyond", icon: <span className="material-symbols-outlined">science</span> },
];

const CLIENT_LOGOS = [
  "PharmaCorp", "AgriChem", "TexPro Industries", "CoatPlus", "OilField Services", "BuildWell Chemicals", "PolyTech", "Nova Labs",
];

const NEWS_ITEMS = [
  {
    date: "JUNE 12, 2026",
    tag: "CASE STUDY",
    title: "Advancing Polymer Conductivity for Next-Gen Tech",
    excerpt: "How our latest formulation improved electrical throughput by 15% for semiconductor clients.",
    image: IMAGES.news[0],
  },
  {
    date: "MAY 28, 2026",
    tag: "SUSTAINABILITY",
    title: "Net-Zero Operations: Our 2030 Roadmap",
    excerpt: "Exploring the transition to solar-powered extraction and recycled solvent loops.",
    image: IMAGES.news[1],
  },
  {
    date: "MAY 15, 2026",
    tag: "R&D INSIGHTS",
    title: "New Breakthrough in Biodegradable Surfactants",
    excerpt: "Our R&D team completes pilot testing for a 100% plant-based industrial cleaner.",
    image: IMAGES.news[2],
  },
];

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Partners marquee */}
      <section className="py-lg bg-surface-container-low border-b border-outline-variant overflow-hidden">
        <div className="container-wide">
          <p className="text-center label-caps text-on-surface-variant uppercase mb-md">
            <span className="inline-flex items-center gap-1.5">
              <span className="placeholder-badge">Demo</span>
              Trusted by Industry Leaders
            </span>
          </p>
        </div>
        <div className="relative">
          <div className="marquee">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((name, i) => (
              <div
                key={`${name}-${i}`}
                className="h-10 px-8 bg-white border border-outline-variant flex items-center justify-center text-on-surface-variant text-body-sm font-display font-semibold tracking-wide mx-3 shrink-0"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-white" aria-labelledby="stats-heading">
        <div className="container-wide">
          <Reveal>
            <div className="text-center mb-lg">
              <span className="label-caps text-secondary uppercase mb-3 block">The Proof</span>
              <h2 id="stats-heading" className="font-display text-display-lg text-primary mb-4">
                Numbers That Mean Something
              </h2>
              <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
                No vanity metrics. Just the capacity, experience, and consistency your supply chain depends on.
              </p>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-md">
            {KPI_DATA.map((kpi, index) => (
              <Reveal key={index} delay={index * 100}>
                <KPICard end={kpi.end} suffix={kpi.suffix} label={kpi.label} description={kpi.description} icon={kpi.icon} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Bento Grid */}
      <section className="section-padding bg-surface-bright relative" aria-labelledby="expertise-heading">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row justify-between items-end mb-lg gap-md">
            <Reveal>
              <div>
                <span className="label-caps text-secondary uppercase mb-3 block">What We Do</span>
                <h2 id="expertise-heading" className="font-display text-display-lg text-primary mb-2">
                  Our Expertise
                </h2>
                <p className="text-body-md text-on-surface-variant max-w-md">
                  Driven by excellence, we provide tailored chemical solutions for the world&apos;s most demanding industries.
                </p>
              </div>
            </Reveal>
            <div className="font-mono text-technical-data text-secondary uppercase tracking-widest hidden md:block">
              Division Matrix // 2026
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-md">
            {/* Speciality Chemicals */}
            <Reveal className="md:col-span-8">
              <div className="group relative overflow-hidden border border-outline-variant bg-white p-lg flex flex-col justify-between h-full hover:border-secondary transition-all duration-300 hover:shadow-card-hover">
                <div className="absolute top-0 right-0 p-md font-mono text-label-sm text-outline">BATCH_REF: SC-01</div>
                <div>
                  <span className="material-symbols-outlined text-secondary text-4xl mb-md">biotech</span>
                  <h3 className="font-display text-display-md text-primary mb-sm">Speciality Chemicals</h3>
                  <p className="text-body-md text-on-surface-variant max-w-lg mb-md">
                    High-purity reagents and custom syntheses designed for high-end electronic and pharmaceutical applications.
                  </p>
                  <ul className="space-y-base font-mono text-technical-data text-on-surface-variant">
                    {["Polymer Additives", "Surfactant Systems", "Catalyst Formulation"].map((item) => (
                      <li key={item} className="flex items-center gap-xs">
                        <span className="w-1.5 h-1.5 bg-secondary rounded-full" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href="/products" className="inline-flex items-center gap-xs label-caps text-primary hover:text-secondary transition-colors mt-lg">
                  Learn More <span className="material-symbols-outlined text-sm">open_in_new</span>
                </Link>
              </div>
            </Reveal>

            {/* Industrial Formulations */}
            <Reveal className="md:col-span-4" delay={100}>
              <div className="bg-primary-container text-on-primary p-lg flex flex-col justify-between h-full">
                <div>
                  <span className="material-symbols-outlined text-secondary-fixed text-4xl mb-md">factory</span>
                  <h3 className="font-display text-display-md mb-sm">Industrial Formulations</h3>
                  <p className="text-body-md text-primary-fixed-dim mb-md">
                    Scalable solutions for heavy industry, mining, and large-scale manufacturing processes.
                  </p>
                </div>
                <Link href="/contact" className="w-full py-sm border border-outline text-white label-caps text-center hover:bg-white/5 transition-colors">
                  Request Specs
                </Link>
              </div>
            </Reveal>

            {/* R&D Capabilities */}
            <Reveal className="md:col-span-4" delay={150}>
              <div className="border border-outline-variant bg-surface-container-low p-lg flex flex-col justify-between h-full group hover:border-secondary transition-all duration-300">
                <div>
                  <span className="material-symbols-outlined text-secondary text-4xl mb-md">science</span>
                  <h3 className="font-display text-display-md text-primary mb-sm">R&D Capabilities</h3>
                  <p className="text-body-md text-on-surface-variant">
                    Continuous innovation cycle from lab-scale to pilot production.
                  </p>
                </div>
                <div className="h-24 w-full bg-outline-variant/20 mt-md relative overflow-hidden technical-grid">
                  <div className="absolute inset-0 flex items-center justify-center font-mono text-outline text-[10px] opacity-40">
                    ANALYSIS_VISUALIZATION_FEED
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Global Distribution */}
            <Reveal className="md:col-span-8" delay={200}>
              <div className="border border-outline-variant p-lg flex flex-col md:flex-row gap-lg items-center h-full hover:border-secondary transition-all duration-300">
                <div className="flex-1">
                  <span className="material-symbols-outlined text-secondary text-4xl mb-md">local_shipping</span>
                  <h3 className="font-display text-display-md text-primary mb-sm">Global Distribution</h3>
                  <p className="text-body-md text-on-surface-variant mb-md">
                    Operating across 4 continents with optimized logistics for hazardous and sensitive materials.
                  </p>
                  <div className="flex gap-md">
                    <div className="border-l-2 border-secondary pl-sm">
                      <div className="font-display text-display-md text-secondary font-mono">24+</div>
                      <div className="label-caps text-outline">Regions</div>
                    </div>
                    <div className="border-l-2 border-secondary pl-sm">
                      <div className="font-display text-display-md text-secondary font-mono">400+</div>
                      <div className="label-caps text-outline">Formulations</div>
                    </div>
                  </div>
                </div>
                <div className="w-full md:w-1/3 h-48 bg-surface-container-high overflow-hidden">
                  <img src={IMAGES.news[3]} alt="Global distribution hub" className="w-full h-full object-cover opacity-80" loading="lazy" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why ALSC */}
      <section className="section-padding bg-primary relative overflow-hidden" aria-labelledby="why-heading">
        <div className="absolute inset-0 technical-grid-dark opacity-30 pointer-events-none" />
        <div className="container-wide relative z-10">
          <Reveal>
            <div className="text-center mb-xl">
              <span className="label-caps text-secondary-fixed uppercase mb-sm block">Why Choose ALSC?</span>
              <h2 id="why-heading" className="font-display text-display-lg text-white mb-sm">
                Built on Science. Delivered on Trust.
              </h2>
              <div className="w-24 h-1 bg-safety-orange mx-auto" />
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            {[
              {
                icon: "verified",
                title: "Quality Assurance",
                text: "Every batch undergoes rigorous QC testing in our ISO-certified facilities to ensure consistent purity and performance.",
              },
              {
                icon: "public",
                title: "Global Reach",
                text: "Seamless export documentation and hazardous material handling expertise for international logistics across all borders.",
              },
              {
                icon: "eco",
                title: "Sustainable Practices",
                text: "Committed to Green Chemistry. We minimize waste and energy consumption in every formulation process.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 100}>
                <div className="text-center p-md">
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-md border border-white/10 group hover:border-secondary transition-colors">
                    <span className="material-symbols-outlined text-secondary-fixed text-3xl">{item.icon}</span>
                  </div>
                  <h4 className="font-display text-display-sm text-white mb-sm">{item.title}</h4>
                  <p className="text-body-md text-primary-fixed-dim">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <section className="section-padding bg-white" aria-labelledby="news-heading">
        <div className="container-wide">
          <Reveal>
            <div className="flex justify-between items-end mb-lg">
              <div>
                <span className="label-caps text-secondary uppercase mb-3 block">Latest News &amp; Insights</span>
                <h2 id="news-heading" className="font-display text-display-lg text-primary">
                  From the Lab Floor
                </h2>
              </div>
              <Link href="/news" className="hidden md:flex items-center gap-xs label-caps text-secondary hover:gap-sm transition-all">
                View All Articles <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
            {NEWS_ITEMS.map((article, i) => (
              <Reveal key={article.title} delay={i * 100}>
                <Link href="/news" className="block border border-outline-variant group cursor-pointer hover:border-secondary transition-colors h-full">
                  <div className="h-48 w-full overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-md">
                    <div className="font-mono text-label-sm text-outline mb-xs">
                      {article.date} / {article.tag}
                    </div>
                    <h4 className="font-display text-body-lg font-bold text-primary mb-sm leading-snug group-hover:text-secondary transition-colors">
                      {article.title}
                    </h4>
                    <p className="text-body-sm text-on-surface-variant mb-md line-clamp-2">{article.excerpt}</p>
                    <span className="label-caps text-secondary flex items-center gap-xs">
                      Read Article <span className="material-symbols-outlined text-sm">arrow_right_alt</span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About section */}
      <section className="section-padding bg-surface-container-low technical-grid" aria-labelledby="about-heading">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-lg items-center">
            <Reveal direction="left">
              <div>
                <span className="label-caps text-secondary uppercase mb-3 block">Company Profile</span>
                <h2 id="about-heading" className="font-display text-display-lg text-primary mb-md">
                  Engineered for Precision. Built for Trust.
                </h2>
                <p className="text-body-base text-on-surface-variant leading-relaxed mb-md">
                  {SITE.description}
                </p>
                <p className="text-body-sm text-on-surface-variant leading-relaxed mb-lg">
                  Our facility at Saykha GIDC operates jacketed stainless steel and glass-lined reactors
                  ranging from 500 L to 10,000 L, with temperature control from -10°C to 200°C and pressure
                  capabilities up to 10 bar. Every batch passes rigorous QC — from raw material qualification
                  via GC/HPLC to finished product certification with full Certificate of Analysis.
                </p>
                <div className="flex flex-wrap gap-md">
                  <Link href="/about" className="btn-primary">
                    Meet ALSC
                  </Link>
                  <a href={`mailto:${SITE.email}`} className="btn-secondary">
                    Talk to Us
                  </a>
                </div>
              </div>
            </Reveal>
            <Reveal direction="right" delay={150}>
              <div className="relative">
                <div className="aspect-[4/3] bg-surface-container overflow-hidden border border-outline-variant">
                  <img src={IMAGES.hero.about} alt="ALSC manufacturing facility" className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-white border border-outline-variant p-md hidden md:block shadow-card-hover">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-secondary-container flex items-center justify-center">
                      <span className="material-symbols-outlined text-secondary">verified</span>
                    </div>
                    <div>
                      <p className="font-display font-bold text-2xl text-secondary font-mono">100%</p>
                      <p className="text-on-surface-variant text-body-xs label-caps">Batch Release Rate</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTA
        title="Ready to Innovate Your Formulation?"
        description="Contact our technical experts for a custom consultation or to request detailed Safety Data Sheets (SDS) for our products."
        primaryLabel="Request a Quote"
        primaryHref="/contact"
        secondaryLabel="View Catalog"
        secondaryHref="/products"
      />
    </main>
  );
}
