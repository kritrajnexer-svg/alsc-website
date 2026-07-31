import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { IMAGES } from "@/data/images";
import { QUALITY_STEPS } from "@/data/timelines";

export const metadata = {
  title: "Quality Assurance",
  description: "ALSC Private Limited maintains rigorous quality assurance processes to deliver consistent, high-quality specialty chemicals.",
};

const TESTING_CAPABILITIES = [
  {
    title: "Gas & Liquid Chromatography",
    description: "Agilent GC-FID/GC-MS for residual solvent analysis, purity assays, and impurity profiling. Shimadzu HPLC-PDA for non-volatile compounds, chiral separations, and quantitative analysis down to 0.05% detection limit.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5" />
      </svg>
    ),
  },
  {
    title: "Spectroscopic Analysis",
    description: "PerkinElmer FTIR for functional group identification and identity confirmation. UV-Vis spectrophotometry for quantitative analysis and color measurement. NMR available through partner labs for structural elucidation.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z" />
      </svg>
    ),
  },
  {
    title: "Wet Chemistry & Titrimetry",
    description: "Automated Karl Fischer coulometric/volumetric titrators for water content (range 10 ppm to 100%). Potentiometric and visual titration for acid value, saponification value, hydroxyl value, and free monomer content.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c.784.467 3.195 1.915 5.25 3.9M9.75 3.104c-2.6.964-5.416 1.004-7.5.625m14.25 5.94l-3.75-1.875m3.75 1.875L21 12m-5.25-5.921l3.75-1.875m-3.75 1.875v5.344M21 12v3.75" />
      </svg>
    ),
  },
  {
    title: "Physical & Rheological Testing",
    description: "Brookfield viscometer, density meter, refractometer, melting point apparatus, and particle size analyzer. Tests conducted per ASTM, IS, and pharmacopoeial methods with instrument calibration traceable to NIST standards.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625z" />
      </svg>
    ),
  },
  {
    title: "Stability & Shelf-Life Studies",
    description: "Accelerated stability testing at 40°C/75% RH and 25°C/60% RH per ICH Q1A guidelines. Real-time stability studies with periodic testing at 0, 3, 6, 12, 18, 24, and 36 months. Photostability and freeze-thaw cycling available.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Microbiological Testing",
    description: "Total aerobic microbial count, total yeast and mold count, and specified pathogen testing per USP <61> and <62>. Bioburden analysis for raw materials and finished products in dedicated microbiology laboratory.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
      </svg>
    ),
  },
];

const CERTIFICATES = [
  { label: "Certificate of Analysis (CoA)", desc: "Detailed batch-specific analytical data with specification limits and observed values for every shipment." },
  { label: "Material Safety Data Sheet (MSDS)", desc: "Comprehensive safety and handling documentation per GHS Rev. 8 format with 16-section structure." },
  { label: "GHS-Compliant Labeling", desc: "All containers labelled with GHS hazard pictograms, signal words, hazard and precautionary statements." },
  { label: "Full Batch Traceability", desc: "Complete electronic batch records with raw material lot traceability, in-process data, deviation logs, and final disposition." },
];

export default function QualityPage() {
  return (
    <main>
      <PageHero
        title="Quality Assurance"
        description="Trust, verified batch by batch. Raw material verification, in-process monitoring, finished product analysis, and stability testing — all of it documented."
        image={IMAGES.lab}
      />

      <section className="section-padding bg-white" aria-labelledby="commitment-heading">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <Reveal direction="left">
              <div>
                <span className="text-label-sm text-brand-teal uppercase mb-3 block">Our Commitment</span>
                <h2 id="commitment-heading" className="font-display text-display-lg text-navy-900 mb-6 text-balance">
                  Spec Is Non-Negotiable
                </h2>
                <p className="text-body-lg text-navy-600 leading-relaxed mb-6">
                  Quality isn't a department at ALSC — it's the operating system. From the first drum of raw material to the final dispatched pallet, every step is checked against validated analytical methods and instruments calibrated to national standards.
                </p>
                <div className="space-y-3">
                  {[
                    "Incoming raw material verification by GC/HPLC identity and purity tests",
                    "In-process quality monitoring at each reaction stage including IPC by TLC and GC",
                    "Finished product analytical certification with detailed CoA",
                    "Full batch traceability with electronic records and deviation management",
                    "Continuous improvement through internal audits and customer feedback integration",
                  ].map((item, i) => (
                    <Reveal key={i} delay={i * 60}>
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-brand-teal rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                        </div>
                        <span className="text-body-sm text-navy-600">{item}</span>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal direction="right" delay={100}>
              <div className="aspect-video bg-navy-100 rounded-2xl overflow-hidden shadow-card-hover">
                <img src={IMAGES.lab} alt="Quality control laboratory" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </Reveal>
          </div>

          {/* QC Process Timeline */}
          <div className="mb-20">
            <Reveal>
              <div className="text-center mb-12">
                <span className="text-label-sm text-brand-teal uppercase mb-3 block">QC Process</span>
                <h3 className="font-display text-display-lg text-navy-900 mb-4 text-balance">
                  Five Gates. No Exceptions.
                </h3>
                <p className="text-body-lg text-navy-500 max-w-2xl mx-auto">
                  Every batch passes five checkpoints — and not one of them is a rubber stamp.
                </p>
              </div>
            </Reveal>
            <div className="space-y-6">
              {QUALITY_STEPS.map((step, i) => (
                <Reveal key={i} direction="left" delay={i * 80}>
                  <div className="relative pl-14">
                    <div className="absolute left-0 top-0 w-10 h-10 bg-brand-teal text-white rounded-full flex items-center justify-center font-display font-bold text-sm shadow-lg shadow-brand-teal/20">
                      {i + 1}
                    </div>
                    {i < QUALITY_STEPS.length - 1 && (
                      <div className="absolute left-[19px] top-10 bottom-0 w-0.5 bg-navy-200" aria-hidden="true" />
                    )}
                    <div className="glass-card p-5">
                      <h4 className="font-display font-semibold text-body-base text-navy-900 mb-1">{step.title}</h4>
                      <p className="text-body-sm text-navy-500">{step.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Testing Capabilities */}
          <div className="mb-20">
            <Reveal>
              <div className="text-center mb-12">
                <span className="text-label-sm text-brand-teal uppercase mb-3 block">Testing Capabilities</span>
                <h3 className="font-display text-display-lg text-navy-900 mb-4 text-balance">
                  Instruments That Don't Guess
                </h3>
                <p className="text-body-lg text-navy-500 max-w-2xl mx-auto">
                  Agilent, Shimadzu, and PerkinElmer instruments running validated methods — with calibration traceable to national standards, so every number on your CoA is one you can take to the bank.
                </p>
              </div>
            </Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {TESTING_CAPABILITIES.map((item, i) => (
                <Reveal key={i} delay={(i % 3) * 100}>
                  <div className="glass-card p-6 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 h-full">
                    <div className="w-12 h-12 bg-brand-teal/10 rounded-xl flex items-center justify-center mb-4 text-brand-teal">
                      {item.icon}
                    </div>
                    <h4 className="font-display font-semibold text-body-base text-navy-900 mb-2">{item.title}</h4>
                    <p className="text-body-sm text-navy-500">{item.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Certificates */}
          <Reveal direction="zoom">
            <div className="glass-card p-8 lg:p-12">
              <div className="text-center mb-10">
                <div className="w-16 h-16 bg-brand-teal/10 rounded-2xl flex items-center justify-center mx-auto mb-5 text-brand-teal">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-display-md text-navy-900 mb-4">
                  Documentation You Can Stand On
                </h3>
                <p className="text-body-lg text-navy-500 max-w-xl mx-auto mb-6">
                  Every product ships with a complete quality package — CoA, MSDS, and full batch traceability records. Your auditors will find nothing to doubt.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {CERTIFICATES.map((cert, i) => (
                  <Reveal key={i} delay={i * 80}>
                    <div className="bg-navy-50 rounded-xl p-5 text-center h-full">
                      <h4 className="font-display font-semibold text-body-sm text-navy-900 mb-1">{cert.label}</h4>
                      <p className="text-body-xs text-navy-500">{cert.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#" className="btn-primary">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>
                  Download MSDS
                </a>
                <a href="#" className="btn-secondary">
                  Request CoA
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
