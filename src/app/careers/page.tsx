import { SITE } from "@/data/site";
import Link from "next/link";

export const metadata = {
  title: "Careers | ALSC Private Limited",
  description: "Join ALSC Private Limited and build your career in specialty chemical manufacturing.",
};

export default function CareersPage() {
  return (
    <main>
      <section className="relative h-[50vh] min-h-[350px] flex items-center bg-navy-900">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 to-navy-900/40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white mb-4">
            Careers at ALSC
          </h1>
          <p className="text-navy-200 text-lg max-w-2xl">
            Build your career with a leading specialty chemical manufacturer.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="open-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 id="open-heading" className="font-display font-bold text-3xl sm:text-4xl text-navy-900 mb-4">
              Open Positions
            </h2>
            <p className="text-navy-500 text-lg max-w-2xl mx-auto">
              [Placeholder: List current job openings with role, department, and location.]
            </p>
          </div>

          <div className="space-y-6 max-w-3xl mx-auto">
            {[
              { role: "Chemical Engineer", department: "Production", location: "Saykha GIDC, Gujarat", type: "Full-time" },
              { role: "QC Analyst", department: "Quality Control", location: "Saykha GIDC, Gujarat", type: "Full-time" },
              { role: "Research Associate", department: "R&D", location: "Saykha GIDC, Gujarat", type: "Full-time" },
              { role: "Operations Coordinator", department: "Operations", location: "Saykha GIDC, Gujarat", type: "Full-time" },
            ].map((job, i) => (
              <div key={i} className="glass-card p-6 hover:shadow-glass-lg transition-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-semibold text-navy-900 text-lg">{job.role}</h3>
                  <p className="text-navy-500 text-sm">{job.department} · {job.location}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs bg-brand-teal/10 text-brand-teal px-3 py-1 rounded-full font-semibold">{job.type}</span>
                  <button className="text-brand-blue font-semibold text-sm hover:text-brand-teal transition-colors">
                    Apply →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy-50" aria-labelledby="benefits-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 id="benefits-heading" className="font-display font-bold text-3xl sm:text-4xl text-navy-900 mb-4">
              Why Work with ALSC?
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              "Competitive Compensation",
              "Professional Development",
              "Safe Work Environment",
              "Innovation Culture",
            ].map((benefit, i) => (
              <div key={i} className="glass-card p-6 text-center">
                <div className="w-12 h-12 mx-auto bg-brand-teal/10 rounded-xl flex items-center justify-center text-xl mb-4">
                  {["💼", "📚", "🛡️", "🚀"][i]}
                </div>
                <h3 className="font-display font-semibold text-navy-900 text-sm">{benefit}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="send-cv-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 id="send-cv-heading" className="font-display font-bold text-3xl text-navy-900 mb-4">
            Don't See a Role That Fits?
          </h2>
          <p className="text-navy-500 text-lg mb-8">
            [Placeholder: Add text about sending unsolicited resumes or checking back later.]
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-brand-blue text-white rounded-full font-semibold hover:bg-navy-800 transition-all duration-300"
          >
            Contact HR
          </Link>
        </div>
      </section>
    </main>
  );
}