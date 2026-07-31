import Hero from "@/components/Hero";
import KPICard from "@/components/KPICard";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import Link from "next/link";
import { CAPABILITIES } from "@/data/timelines";
import { SITE } from "@/data/site";
import { IMAGES } from "@/data/images";

const KPI_DATA = [
  { end: 500, suffix: "+", label: "Batches Manufactured", description: "Each one certified, traceable, and delivered on time", icon: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c.784.467 3.195 1.915 5.25 3.9M9.75 3.104c-2.6.964-5.416 1.004-7.5.625m14.25 5.94l-3.75-1.875m3.75 1.875L21 12m-5.25-5.921l3.75-1.875m-3.75 1.875v5.344M21 12v3.75" />
    </svg>
  )},
  { end: 25, suffix: "+", label: "Years of Chemistry", description: "A quarter century of specialty chemical expertise", icon: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )},
  { end: 50, suffix: "+", label: "Industrial Partners", description: "From pharma to petrochemicals, we power their progress", icon: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
    </svg>
  )},
  { end: 15, suffix: "", label: "Product Lines", description: "Solvents, resins, surfactants, and beyond", icon: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104a.75.75 0 01.521.372l3.75 7.5A.75.75 0 0113.5 12.75H5.25c-.066 0-.13-.009-.193-.025M9.75 3.104v5.714c0 .597-.237 1.17-.659 1.591 0 0-1.003 1.006-3.091 3.091" />
    </svg>
  )},
];

const CLIENT_LOGOS = [
  "PharmaCorp", "AgriChem", "TexPro Industries", "CoatPlus", "OilField Services", "BuildWell Chemicals", "PolyTech", "Nova Labs",
];

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Partners marquee */}
      <section className="py-12 bg-navy-50 border-y border-navy-100 overflow-hidden">
        <div className="container-wide">
          <p className="text-center text-label-sm text-navy-400 uppercase mb-8">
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
                className="h-10 px-8 bg-white rounded-lg flex items-center justify-center text-navy-400 text-body-sm font-display font-semibold tracking-wide mx-3 shrink-0"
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
            <div className="text-center mb-16">
              <span className="text-label-sm text-brand-teal uppercase mb-3 block">The Proof</span>
              <h2 id="stats-heading" className="font-display text-display-lg text-navy-900 mb-4">
                Numbers That Mean Something
              </h2>
              <p className="text-body-lg text-navy-500 max-w-2xl mx-auto">
                No vanity metrics. Just the capacity, experience, and consistency your supply chain depends on.
              </p>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {KPI_DATA.map((kpi, index) => (
              <Reveal key={index} delay={index * 100}>
                <KPICard end={kpi.end} suffix={kpi.suffix} label={kpi.label} description={kpi.description} icon={kpi.icon} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section-padding bg-navy-50" aria-labelledby="capabilities-heading">
        <div className="container-wide">
          <Reveal>
            <div className="text-center mb-12">
              <span className="text-label-sm text-brand-teal uppercase mb-3 block">What We Do</span>
              <h2 id="capabilities-heading" className="font-display text-display-lg text-navy-900 mb-4">
                One Partner. Full Spectrum.
              </h2>
              <p className="text-body-lg text-navy-500 max-w-2xl mx-auto">
                From a single gram of a custom intermediate to metric tons of a commercial product — 
                we carry your chemistry from bench to batch.
              </p>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="glass-card p-6 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 h-full">
                  <div className="w-12 h-12 bg-brand-teal/10 rounded-xl flex items-center justify-center mb-4 text-brand-teal group-hover:bg-brand-teal group-hover:text-white transition-colors">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-4.59 4.59M12 3v3m0 0l-3-3m3 3l3-3M5.25 21h13.5A2.25 2.25 0 0021 18.75V5.25A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25v13.5A2.25 2.25 0 005.25 21z" />
                    </svg>
                  </div>
                  <h3 className="font-display font-semibold text-body-base text-navy-900 mb-1.5">{cap.title}</h3>
                  <p className="text-navy-500 text-body-sm">{cap.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Your Next Molecule Deserves a Better Partner"
        description="Tell us what you're building. We'll engineer the chemistry, handle the scale-up, and deliver on spec — every batch, every time."
        primaryLabel="Start the Conversation"
        primaryHref="/contact"
        secondaryLabel="View Products"
        secondaryHref="/products"
      />

      {/* About section */}
      <section className="section-padding bg-white" aria-labelledby="about-heading">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="left">
              <div>
                <span className="text-label-sm text-brand-teal uppercase mb-3 block">Who We Are</span>
                <h2 id="about-heading" className="font-display text-display-lg text-navy-900 mb-6">
                  Engineered for Precision. Built for Trust.
                </h2>
                <p className="text-body-base text-navy-600 leading-relaxed mb-5">
                  {SITE.description}
                </p>
                <p className="text-body-base text-navy-500 leading-relaxed mb-8">
                  Our facility at Saykha GIDC operates jacketed stainless steel and glass-lined reactors 
                  ranging from 500 L to 10,000 L, with temperature control from -10°C to 200°C and pressure 
                  capabilities up to 10 bar. Every batch passes rigorous QC — from raw material qualification 
                  via GC/HPLC to finished product certification with full Certificate of Analysis.
                </p>
                <div className="flex flex-wrap gap-4">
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
                <div className="aspect-[4/3] bg-navy-100 rounded-2xl overflow-hidden shadow-card-hover">
                  <img src={IMAGES.hero.about} alt="ALSC manufacturing facility" className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="absolute -bottom-6 -right-6 glass-card p-6 hidden md:block shadow-card-hover">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand-teal/10 rounded-xl flex items-center justify-center">
                      <svg className="w-5 h-5 text-brand-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-display font-bold text-2xl text-brand-teal">100%</p>
                      <p className="text-navy-500 text-body-xs">Batch Release Rate</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
