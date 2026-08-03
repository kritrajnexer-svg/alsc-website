import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { IMAGES } from "@/data/images";
import { SUSTAINABILITY_GOALS } from "@/data/timelines";

export const metadata = {
  title: "Sustainability",
  description: "ALSC Private Limited is committed to sustainable chemical manufacturing practices and environmental responsibility.",
};

const APPROACH_ITEMS = [
  {
    title: "Solvent Recovery & Recycling",
    description: "Operating thin-film evaporators and fractional distillation columns dedicated to solvent recovery, targeting 80%+ recycling rate across acetone, methanol, toluene, and ethyl acetate streams.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
      </svg>
    ),
  },
  {
    title: "Energy Optimization",
    description: "Heat integration across reactor jacket circuits and distillation columns to reduce energy intensity by 15% per batch. Variable frequency drives on all major rotating equipment and LED lighting throughout the facility.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
  },
  {
    title: "Zero Liquid Discharge",
    description: "Multi-effect evaporator with condensate recovery system processing up to 50 KLD of process effluent. Recovered water reused in cooling tower makeup and floor washing, minimizing freshwater withdrawal from groundwater.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247" />
      </svg>
    ),
  },
  {
    title: "Emissions Control",
    description: "Two-stage scrubber system (alkaline + activated carbon) for VOC abatement on reactor vents and storage tank breathing lines. Continuous emissions monitoring system for particulate matter, SOx, NOx, and VOCs with data logged to Gujarat PCB portal.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" />
      </svg>
    ),
  },
  {
    title: "Green Chemistry Adoption",
    description: "Active programs to replace traditional solvents with bio-derived alternatives, reduce E-factor through process intensification, and develop solvent-free reaction protocols for select product lines. Biocatalytic route development underway for key intermediates.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
  },
  {
    title: "Community Engagement",
    description: "Regular tree plantation drives in and around Saykha GIDC, water conservation awareness programs in neighboring villages, and educational outreach to local schools on environmental stewardship and chemical safety.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
  },
];

export default function SustainabilityPage() {
  return (
    <main>
      <PageHero
        title="Sustainability"
        description="Progress without compromise. Solvent recovery, energy optimization, zero liquid discharge, and green chemistry — built into how we manufacture, not bolted on after."
        image={IMAGES.sustainability}
      />

      <section className="section-padding bg-white" aria-labelledby="principles-heading">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <Reveal direction="left">
              <div>
                <span className="label-caps text-secondary uppercase mb-3 block">Our Approach</span>
                <h2 id="principles-heading" className="font-display text-display-lg text-navy-900 mb-6 text-balance">
                  Clean Chemistry, Clear Conscience
                </h2>
                <p className="text-body-lg text-navy-600 leading-relaxed mb-6">
                  Sustainability isn't a CSR slide at ALSC — it's the process. We recover solvents targeting 80%+ recycling, run a zero liquid discharge plant, monitor every emissions stream, and track energy and water intensity per batch like the KPIs they are.
                </p>
                <p className="text-body-base text-navy-500 leading-relaxed">
                  We believe responsible chemistry and commercial success go hand in hand. Our green chemistry program replaces hazardous solvents with safer alternatives, cuts waste at source through process intensification, and develops bio-catalytic routes for key product lines — because the cleanest route is usually the best route.
                </p>
              </div>
            </Reveal>
            <div className="grid grid-cols-2 gap-4">
              {APPROACH_ITEMS.slice(0, 4).map((item, i) => (
                <Reveal key={i} direction="right" delay={i * 100}>
                  <div className="p-5 bg-navy-50 rounded-xl hover:shadow-card-hover transition-shadow duration-300 h-full">
                    <div className="w-10 h-10 bg-secondary-container rounded-xl flex items-center justify-center mb-3 text-brand-teal">
                      {item.icon}
                    </div>
                    <h3 className="font-display font-semibold text-body-sm text-navy-900 mb-1">{item.title}</h3>
                    <p className="text-body-xs text-navy-500">{item.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {APPROACH_ITEMS.slice(4).map((item, i) => (
              <Reveal key={i} delay={(i % 3) * 100}>
                <div className="glass-card p-6 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 h-full">
                  <div className="w-12 h-12 bg-secondary-container rounded-xl flex items-center justify-center mb-4 text-brand-teal">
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

      <section className="section-padding bg-navy-50" aria-labelledby="goals-heading">
        <div className="container-wide">
          <Reveal>
            <div className="text-center mb-12">
              <span className="label-caps text-secondary uppercase mb-3 block">Future Goals</span>
              <h2 id="goals-heading" className="font-display text-display-lg text-navy-900 mb-4 text-balance">
                The 2030 Roadmap
              </h2>
              <p className="text-body-lg text-navy-500 max-w-2xl mx-auto">
                Concrete targets, measured every quarter, reported without spin.
              </p>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SUSTAINABILITY_GOALS.map((goal, i) => (
              <Reveal key={i} delay={(i % 3) * 100}>
                <div className="glass-card p-6 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 h-full">
                  <div className="flex items-start gap-4">
                    <span className="w-10 h-10 bg-secondary text-white rounded-full flex items-center justify-center font-display font-bold text-body-sm flex-shrink-0 shadow-md shadow-secondary/20" aria-hidden="true">
                      {goal.number}
                    </span>
                    <div>
                      <h3 className="font-display font-semibold text-body-base text-navy-900 mb-1">{goal.title}</h3>
                      <p className="text-body-sm text-navy-500">{goal.description}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Building a Greener Future"
        description="Sustainability isn't a side project — it's how we run the plant. See the numbers behind our roadmap."
        primaryLabel="Read Our Approach"
        primaryHref="/about"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </main>
  );
}
