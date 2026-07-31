import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { IMAGES } from "@/data/images";

export const metadata = {
  title: "Infrastructure",
  description: "Explore our manufacturing infrastructure at Saykha GIDC, Gujarat, featuring state-of-the-art equipment and facilities.",
};

const GALLERY_ITEMS = [
  { label: "Reactor Vessel", span: "col-span-1 row-span-1", image: IMAGES.infrastructure[0] },
  { label: "QC Laboratory", span: "col-span-1 row-span-2", image: IMAGES.infrastructure[1] },
  { label: "Warehouse", span: "col-span-1 row-span-1", image: IMAGES.infrastructure[2] },
  { label: "Control Room", span: "col-span-2 row-span-1", image: IMAGES.infrastructure[3] },
  { label: "Packaging Line", span: "col-span-1 row-span-1", image: IMAGES.infrastructure[4] },
  { label: "R&D Lab", span: "col-span-1 row-span-2", image: IMAGES.infrastructure[5] },
  { label: "Storage Tanks", span: "col-span-2 row-span-1", image: IMAGES.infrastructure[0] },
  { label: "Safety Systems", span: "col-span-1 row-span-1", image: IMAGES.infrastructure[1] },
];

const FEATURES = [
  {
    title: "Production Units",
    description: "Multi-product batch processing with jacketed SS 316 and glass-lined reactors from 500 L to 10,000 L capacity. Temperature range -10°C to 200°C, pressure up to 10 bar, with overhead condensers, decanters, and receiver vessels for multi-step synthesis campaigns.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c.784.467 3.195 1.915 5.25 3.9M9.75 3.104c-2.6.964-5.416 1.004-7.5.625m14.25 5.94l-3.75-1.875m3.75 1.875L21 12m-5.25-5.921l3.75-1.875m-3.75 1.875v5.344M21 12v3.75" />
      </svg>
    ),
  },
  {
    title: "Quality Control Lab",
    description: "ISO-classified analytical laboratory housing Agilent GC-FID/GC-MS, Shimadzu HPLC-PDA, PerkinElmer FTIR, Karl Fischer titrators, UV-Vis spectrophotometers, and automated polarimeters. All test methods are validated and traceable to pharmacopoeial standards.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-2.6.964-5.416 1.004-7.5.625m14.25 5.94l-3.75-1.875m3.75 1.875L21 12m-5.25-5.921l3.75-1.875m-3.75 1.875v5.344M21 12v3.75" />
      </svg>
    ),
  },
  {
    title: "Warehousing",
    description: "Temperature-controlled godown with 2,000+ pallet positions across three zones: ambient (15–30°C), cool (2–8°C), and hazardous materials storage with segregated bays, spill containment, and 24/7 CCTV and gas monitoring.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
      </svg>
    ),
  },
  {
    title: "Research Wing",
    description: "Dedicated 2,000 sq ft R&D laboratory with 12 fume hoods, parallel synthesizers, microwave reactor, rotary evaporators (5 L to 50 L), preparative HPLC, and cheminformatics software for route scouting, process optimization, and impurity isolation.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    ),
  },
  {
    title: "Safety Infrastructure",
    description: "Multi-layered safety systems including addressable fire alarm panel, sprinkler and hydrant network, foam injection system for solvent fires, safety showers and eyewash stations every 15 m, toxic gas detectors (H2S, Cl2, CO, VOC), and 24/7 EHS team on site.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: "Utilities",
    description: "Integrated utility block with 3 ton/h oil-fired thermic fluid heater, 150 TR chilled water system, 200 CFM compressed air with desiccant dryer, standby DG set (500 kVA), and 50 KLD effluent treatment plant with neutralization and activated carbon filtration.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
];

export default function InfrastructurePage() {
  return (
    <main>
      <PageHero
        title="Our Infrastructure"
        description="Built to industrial grade — reactors, labs, and utilities engineered for precision chemical processing, rigorous QC, and uncompromising safety."
        image={IMAGES.facility}
      />

      <section className="section-padding bg-white" aria-labelledby="gallery-heading">
        <div className="container-wide">
          <Reveal>
            <div className="text-center mb-12">
              <span className="text-label-sm text-brand-teal uppercase mb-3 block">Walk the Plant</span>
              <h2 id="gallery-heading" className="font-display text-display-lg text-navy-900 mb-4 text-balance">
                Inside the Plant
              </h2>
              <p className="text-body-lg text-navy-500 max-w-2xl mx-auto">
                Reactor floors, QC benches, and control rooms — a look at where your chemistry actually happens.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[120px] md:auto-rows-[160px]">
            {GALLERY_ITEMS.map((item, i) => (
              <Reveal key={i} delay={(i % 4) * 80} className={item.span}>
                <div
                  className="bg-navy-100 rounded-xl overflow-hidden relative group cursor-pointer h-full"
                >
                  <img
                    src={item.image}
                    alt={item.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="absolute bottom-2 left-2 text-body-xs text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy-50" aria-labelledby="features-heading">
        <div className="container-wide">
          <Reveal>
            <div className="text-center mb-12">
              <span className="text-label-sm text-brand-teal uppercase mb-3 block">Infrastructure</span>
              <h2 id="features-heading" className="font-display text-display-lg text-navy-900 mb-4 text-balance">
                Where Precision Lives
              </h2>
              <p className="text-body-lg text-navy-500 max-w-2xl mx-auto">
                Every square foot at Saykha GIDC exists for one purpose: to make your chemistry at scale, safely, and reproducibly.
              </p>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((item, i) => (
              <Reveal key={i} delay={(i % 3) * 100}>
                <div className="glass-card p-6 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 h-full">
                  <div className="w-12 h-12 bg-brand-teal/10 rounded-xl flex items-center justify-center mb-4 text-brand-teal">
                    {item.icon}
                  </div>
                  <h3 className="font-display font-semibold text-body-base text-navy-900 mb-2">{item.title}</h3>
                  <p className="text-body-sm text-navy-500">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="See the Plant Yourself"
        description="Schedule a walkthrough of the reactor floor, the QC lab, and the utility block — judge our infrastructure the way you'd audit any supplier."
        primaryLabel="Schedule a Visit"
        primaryHref="/contact"
        secondaryLabel="Download Brochure"
        secondaryHref="#"
      />
    </main>
  );
}
