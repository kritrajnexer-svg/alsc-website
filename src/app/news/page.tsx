import PageHero from "@/components/PageHero";
import { IMAGES } from "@/data/images";
import Link from "next/link";

export const metadata = {
  title: "News & Updates",
  description: "Stay updated with the latest news and announcements from ALSC Private Limited.",
};

const ARTICLES = [
  {
    title: "Specialty Chemical Market Outlook 2026: Sustainability Driving Demand",
    date: "March 2026",
    excerpt: "The global specialty chemical market is projected to reach USD 1.2 trillion by 2027, with sustainability mandates and green chemistry adoption reshaping production paradigms. ALSC's solvent recovery and ZLD initiatives position the company for this evolving landscape.",
    category: "Industry Insights",
    image: IMAGES.news[0],
  },
  {
    title: "ALSC Expands Reactor Capacity at Saykha GIDC Facility",
    date: "February 2026",
    excerpt: "Installation of two new 10,000 L jacketed SS 316 reactors and an additional fractional distillation column increases batch processing capacity by 40%, supporting growing demand for high-purity solvents and polymer resins.",
    category: "Company News",
    image: IMAGES.news[1],
  },
  {
    title: "Sustainability Progress Report: Key Milestones Achieved in FY 2025–26",
    date: "January 2026",
    excerpt: "ALSC achieved 72% solvent recycling rate, reduced energy intensity by 11% per batch, and completed installation of a 50 KLD zero liquid discharge system. Comprehensive roadmap to 2030 published with measurable targets.",
    category: "Sustainability",
    image: IMAGES.news[2],
  },
  {
    title: "ALSC to Present Novel Intermediate Synthesis Routes at India Chem 2026",
    date: "December 2025",
    excerpt: "Our R&D team will showcase cost-efficient, greener synthesis routes for key pharmaceutical intermediates at India Chem 2026, demonstrating continuous investment in process innovation and impurity control.",
    category: "Events",
    image: IMAGES.news[3],
  },
];

export default function NewsPage() {
  return (
    <main>
      <PageHero
        title="News & Updates"
        description="Recent developments, industry insights, and announcements from ALSC Private Limited."
        image={IMAGES.hero.bg}
      />

      <section className="section-padding bg-white" aria-labelledby="articles-heading">
        <div className="container-wide">
          <div className="text-center mb-12">
            <span className="text-label-sm text-brand-teal uppercase mb-3 block">Latest Updates</span>
            <h2 id="articles-heading" className="font-display text-display-lg text-navy-900 mb-4 text-balance">
              News & Insights
            </h2>
            <p className="text-body-lg text-navy-500 max-w-2xl mx-auto">
              Stay informed with the latest from ALSC.
              <span className="placeholder-badge ml-2">Demo</span>
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {ARTICLES.map((article, i) => (
              <article key={i} className="group glass-card overflow-hidden hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5">
                <div className="aspect-video bg-navy-100 overflow-hidden relative">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 text-body-xs font-semibold text-white bg-brand-teal/90 px-3 py-1 rounded-full backdrop-blur-sm">
                    {article.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display font-semibold text-display-sm text-navy-900 mt-1 mb-3 group-hover:text-brand-teal transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-body-sm text-navy-500 mb-4">{article.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-body-xs text-navy-400">{article.date}</span>
                    <span className="inline-flex items-center gap-1 text-body-sm font-semibold text-brand-teal opacity-0 group-hover:opacity-100 transition-opacity">
                      Read More
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12 p-8 bg-navy-50 rounded-2xl">
            <p className="text-body-sm text-navy-500">
              This is a demo news section. More articles and archives will be available on request.
              <span className="placeholder-badge ml-2">Demo</span>
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 mt-4 text-body-sm font-semibold text-brand-teal hover:text-teal-600 transition-colors"
            >
              Contact us for more information
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
