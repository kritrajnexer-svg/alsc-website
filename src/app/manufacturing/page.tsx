import { MANUFACTURING_STEPS, CAPABILITIES } from "@/data/timelines";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { IMAGES } from "@/data/images";

export const metadata = {
  title: "Manufacturing",
  description: "Learn about our manufacturing processes, production capabilities, and quality-driven approach at ALSC Private Limited.",
};

const CAPABILITY_ICONS: Record<string, React.ReactNode> = {
  batch: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c.784.467 3.195 1.915 5.25 3.9M9.75 3.104c-2.6.964-5.416 1.004-7.5.625m14.25 5.94l-3.75-1.875m3.75 1.875L21 12m-5.25-5.921l3.75-1.875m-3.75 1.875v5.344M21 12v3.75" />
    </svg>
  ),
  custom: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-4.59 4.59M12 3v3m0 0l-3-3m3 3l3-3M5.25 21h13.5A2.25 2.25 0 0021 18.75V5.25A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25v13.5A2.25 2.25 0 005.25 21z" />
    </svg>
  ),
  scale: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
  ),
  contract: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
    </svg>
  ),
  rd: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
    </svg>
  ),
  regulatory: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  ),
};

const FACILITY_FEATURES = [
  "Jacketed SS 316 and glass-lined reactors from 500 L to 10,000 L",
  "Fractional distillation columns with vacuum capability up to 5 mbar",
  "Automated process control with real-time temperature, pressure, and pH monitoring",
  "Centrifugal extractors and filter presses for solid-liquid separation",
  "Solvent recovery and thin-film evaporation systems for waste minimization",
  "Classified storage with segregated hazardous zone and temperature-controlled warehouses",
];

export default function ManufacturingPage() {
  return (
    <main>
      <PageHero
        title="Manufacturing Excellence"
        description="Six steps. Zero shortcuts. Batch processing with a quality gate at every stage — from raw material qualification to certified dispatch."
        image={IMAGES.hero.bg}
      />

      <section className="section-padding bg-white" aria-labelledby="process-heading">
        <div className="container-wide">
          <Reveal>
            <div className="text-center mb-16">
              <span className="text-label-sm text-brand-teal uppercase mb-3 block">Production Process</span>
              <h2 id="process-heading" className="font-display text-display-lg text-navy-900 mb-4 text-balance">
                Six Steps. Zero Shortcuts.
              </h2>
              <p className="text-body-lg text-navy-500 max-w-2xl mx-auto">
                Every batch travels the same disciplined route — from dock to dispatch — with quality gates that don't bend.
              </p>
            </div>
          </Reveal>

          <div className="relative">
            <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-teal via-navy-200 to-brand-teal" aria-hidden="true" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-4">
              {MANUFACTURING_STEPS.map((step, index) => (
                <Reveal key={index} delay={index * 100}>
                  <div className="relative flex flex-col items-center h-full">
                    {index < MANUFACTURING_STEPS.length - 1 && (
                      <div className="lg:hidden absolute top-12 left-1/2 w-0.5 h-[calc(100%+1.5rem)] bg-navy-200 -translate-x-1/2" aria-hidden="true" />
                    )}
                    <div className="glass-card p-6 text-center h-full w-full hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 relative z-10">
                      <div className="w-12 h-12 mx-auto mb-4 bg-brand-teal text-white rounded-full flex items-center justify-center font-display font-bold text-lg shadow-lg shadow-brand-teal/20" aria-hidden="true">
                        {step.step}
                      </div>
                      <h3 className="font-display font-semibold text-body-base text-navy-900 mb-2">{step.title}</h3>
                      <p className="text-body-sm text-navy-500 mb-3">{step.description}</p>
                      <span className="inline-block text-body-xs font-semibold text-brand-teal bg-brand-teal/10 px-3 py-1 rounded-full">
                        {step.duration}
                      </span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy-50" aria-labelledby="capabilities-heading">
        <div className="container-wide">
          <Reveal>
            <div className="text-center mb-12">
              <span className="text-label-sm text-brand-teal uppercase mb-3 block">Our Capabilities</span>
              <h2 id="capabilities-heading" className="font-display text-display-lg text-navy-900 mb-4 text-balance">
                Engineered to Scale
              </h2>
              <p className="text-body-lg text-navy-500 max-w-2xl mx-auto">
                Lab-scale feasibility, pilot optimization, and metric-ton production under one roof — so your molecule never has to change partners mid-journey.
              </p>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="glass-card p-6 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 h-full">
                  <div className="w-12 h-12 bg-brand-teal/10 rounded-xl flex items-center justify-center mb-4 text-brand-teal">
                    {CAPABILITY_ICONS[cap.icon] || (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12a7.5 7.5 0 1115 0 7.5 7.5 0 01-15 0z" />
                      </svg>
                    )}
                  </div>
                  <h3 className="font-display font-semibold text-body-base text-navy-900 mb-2">{cap.title}</h3>
                  <p className="text-body-sm text-navy-500">{cap.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="facility-heading">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Reveal direction="left">
              <div>
                <span className="text-label-sm text-brand-teal uppercase mb-3 block">Facility</span>
                <h2 id="facility-heading" className="font-display text-display-lg text-navy-900 mb-6 text-balance">
                  One Plant. Every Stage of Scale.
                </h2>
                <p className="text-body-lg text-navy-600 leading-relaxed mb-6">
                  At Saykha GIDC, Gujarat, our production blocks run jacketed stainless steel (SS 316) and glass-lined reactors, fractional distillation columns, solvent recovery systems, and a fully equipped QC laboratory. Each block operates on independent utilities and dedicated process control — so concurrent multi-product campaigns stay clean, contained, and on schedule.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {FACILITY_FEATURES.map((feature, i) => (
                    <Reveal key={i} delay={i * 60}>
                      <div className="flex items-center gap-3 text-body-sm text-navy-600">
                        <svg className="w-5 h-5 text-brand-teal flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        {feature}
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal direction="right" delay={100}>
              <div className="aspect-video bg-navy-100 rounded-2xl overflow-hidden shadow-card-hover">
                <img src={IMAGES.facility} alt="ALSC manufacturing facility" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTA
        title="Explore Our Products"
        description="Discover the range of specialty chemicals we manufacture — every one traceable to a batch, a spec, and a Certificate of Analysis."
        primaryLabel="Browse Products"
        primaryHref="/products"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </main>
  );
}
