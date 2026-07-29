import { SITE } from "@/data/site";
import Link from "next/link";

export const metadata = {
  title: "Quality Assurance | ALSC Private Limited",
  description: "ALSC Private Limited maintains rigorous quality assurance processes to deliver consistent, high-quality specialty chemicals.",
};

export default function QualityPage() {
  return (
    <main>
      <section className="relative h-[50vh] min-h-[350px] flex items-center bg-navy-900">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 to-navy-900/40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white mb-4">
            Quality Assurance
          </h1>
          <p className="text-navy-200 text-lg max-w-2xl">
            Rigorous processes ensuring every product meets the highest standards.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="commitment-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 id="commitment-heading" className="font-display font-bold text-3xl text-navy-900 mb-6">
                Our Quality Commitment
              </h2>
              <p className="text-navy-500 text-lg leading-relaxed mb-6">
                Quality is embedded in every stage of our operations — from raw material inspection 
                to final product release. [Placeholder: Add specific details about QC processes, 
                testing protocols, or certifications.]
              </p>
              <div className="space-y-4">
                {[
                  "Incoming raw material verification and testing",
                  "In-process quality monitoring at each production stage",
                  "Final product analytical certification",
                  "Full batch traceability and documentation",
                  "Continuous improvement through internal audits",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="w-6 h-6 bg-brand-teal rounded-full flex items-center justify-center text-white text-xs font-bold" aria-hidden="true">✓</span>
                    <span className="text-navy-600">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="aspect-video bg-navy-100 rounded-2xl overflow-hidden">
              <img src="/images/quality-lab.jpg" alt="Quality control laboratory" className="w-full h-full object-cover" loading="lazy" />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-8 mb-16">
            {[
              { title: "Testing Capabilities", desc: "[Placeholder: List analytical instruments and test methods]", icon: "🧪" },
              { title: "Documentation", desc: "[Placeholder: Describe documentation and record-keeping practices]", icon: "📄" },
              { title: "Audit Readiness", desc: "[Placeholder: Describe internal audit processes and standards]", icon: "🔍" },
            ].map((item, i) => (
              <div key={i} className="glass-card p-8 text-center">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-display font-semibold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-navy-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="glass-card p-8 lg:p-12 text-center">
            <h3 className="font-display font-bold text-2xl text-navy-900 mb-4">
              Certificates & Documentation
            </h3>
            <p className="text-navy-500 mb-6">
              [Placeholder: Mention available certificates such as COA, MSDS, GHS compliance.]
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#" className="inline-flex items-center px-6 py-3 bg-brand-blue text-white rounded-full font-semibold hover:bg-navy-800 transition-colors">
                Download MSDS
              </a>
              <a href="#" className="inline-flex items-center px-6 py-3 border-2 border-brand-blue text-brand-blue rounded-full font-semibold hover:bg-brand-blue hover:text-white transition-colors">
                Request CoA
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}