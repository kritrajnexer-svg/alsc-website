import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { IMAGES } from "@/data/images";
import Link from "next/link";

export const metadata = {
  title: "Careers",
  description: "Join ALSC Private Limited and build your career in specialty chemical manufacturing.",
};

const OPEN_POSITIONS = [
  { role: "Senior Chemical Engineer", department: "Production", location: "Saykha GIDC, Gujarat", type: "Full-time", description: "Own scale-up campaigns from pilot batches to full production runs — process control, yield optimization, and troubleshooting on the plant floor." },
  { role: "QC Analyst — Chromatography", department: "Quality Control", location: "Saykha GIDC, Gujarat", type: "Full-time", description: "Run GC and HPLC methods for raw material and finished product release, maintain instrument calibration, and issue batch certificates." },
  { role: "Research Associate — Organic Synthesis", department: "R&D", location: "Saykha GIDC, Gujarat", type: "Full-time", description: "Design and execute multi-step syntheses, screen routes, and hand off optimized processes to the pilot plant with full documentation." },
  { role: "Production Shift Supervisor", department: "Operations", location: "Saykha GIDC, Gujarat", type: "Full-time", description: "Lead a shift across reactors and utilities — batch scheduling, safety compliance, and keeping every campaign on spec and on time." },
  { role: "Safety Officer — EHS", department: "Environment, Health & Safety", location: "Saykha GIDC, Gujarat", type: "Full-time", description: "Drive HAZOPs, permit-to-work systems, gas detection upkeep, and the training calendar that keeps our zero-incident culture intact." },
  { role: "Supply Chain Executive — Chemical Logistics", department: "Logistics", location: "Saykha GIDC, Gujarat", type: "Full-time", description: "Coordinate raw material inbound and hazardous goods dispatch — documentation, compliance, and on-time delivery across domestic and export lanes." },
];

const BENEFITS = [
  {
    title: "Compensation That Compounds",
    description: "Industry-leading salaries, annual performance bonuses, provident fund, and medical insurance coverage for employees and dependents.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Skills That Keep Growing",
    description: "Structured training programs in process safety, analytical techniques, and regulatory compliance. Sponsorship for external certifications and advanced degree programs.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342" />
      </svg>
    ),
  },
  {
    title: "A Safety Culture You Can Trust",
    description: "Comprehensive PPE program, quarterly safety training, HAZOP participation, and a zero-incident culture driven by management commitment and employee engagement.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: "Ideas Get a Bench",
    description: "Dedicated time and resources for research ideas, access to cheminformatics tools and literature databases, and recognition programs for process improvement contributions.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    ),
  },
];

export default function CareersPage() {
  return (
    <main>
      <PageHero
        title="Careers at ALSC"
        description="Build a career in real chemistry — in the lab, on the plant floor, or in the systems that keep it all safe and on spec."
        image={IMAGES.hero.about}
      />

      <section className="section-padding bg-white" aria-labelledby="open-heading">
        <div className="container-wide">
          <Reveal>
            <div className="text-center mb-12">
              <span className="label-caps text-secondary uppercase mb-3 block">Current Openings</span>
              <h2 id="open-heading" className="font-display text-display-lg text-navy-900 mb-4 text-balance">
                Do Work That Makes a Difference — Literally
              </h2>
              <p className="text-body-lg text-navy-500 max-w-2xl mx-auto">
                Six roles open at our Saykha GIDC facility right now. If your chemistry is right, one of them has your name on it.
              </p>
            </div>
          </Reveal>

          <div className="space-y-4 max-w-3xl mx-auto">
            {OPEN_POSITIONS.map((job, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="glass-card p-5 hover:shadow-card-hover transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-secondary-container rounded-xl flex items-center justify-center flex-shrink-0 text-brand-teal">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-body-base text-navy-900">{job.role}</h3>
                      <p className="text-body-sm text-navy-500 mb-1">{job.department} &middot; {job.location}</p>
                      <p className="text-body-sm text-navy-500 max-w-xl">{job.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 sm:flex-shrink-0">
                    <span className="text-body-xs bg-secondary-container text-secondary px-3 py-1 rounded-full font-semibold">{job.type}</span>
                    <button className="inline-flex items-center gap-1 text-body-sm font-semibold text-secondary hover:text-teal-600 transition-colors">
                      Apply
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy-50" aria-labelledby="benefits-heading">
        <div className="container-wide">
          <Reveal>
            <div className="text-center mb-12">
              <span className="label-caps text-secondary uppercase mb-3 block">Benefits</span>
              <h2 id="benefits-heading" className="font-display text-display-lg text-navy-900 mb-4 text-balance">
                Work That Pays Back
              </h2>
              <p className="text-body-lg text-navy-500 max-w-2xl mx-auto">
                We invest in the people who make the batches — with pay, training, safety, and a bench for good ideas.
              </p>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BENEFITS.map((benefit, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="glass-card p-6 text-center hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 h-full">
                  <div className="w-14 h-14 mx-auto bg-secondary-container rounded-2xl flex items-center justify-center mb-4 text-brand-teal">
                    {benefit.icon}
                  </div>
                  <h3 className="font-display font-semibold text-body-base text-navy-900 mb-2">{benefit.title}</h3>
                  <p className="text-body-sm text-navy-500">{benefit.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="send-cv-heading">
        <div className="container-wide text-center">
          <Reveal direction="zoom">
            <div className="max-w-xl mx-auto">
              <div className="w-16 h-16 bg-secondary-container rounded-2xl flex items-center justify-center mx-auto mb-6 text-brand-teal">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>
              <h2 id="send-cv-heading" className="font-display text-display-lg text-navy-900 mb-4 text-balance">
                Don&apos;t See a Role That Fits?
              </h2>
              <p className="text-body-lg text-navy-500 mb-8">
                Chemists, engineers, and operators at every level are welcome here. Send your resume to our HR team — some of our best people arrived before the job posting did.
              </p>
              <Link
                href="/contact"
                className="btn-primary shadow-lg shadow-secondary/20"
              >
                Contact HR
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
