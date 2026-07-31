import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { IMAGES } from "@/data/images";
import Link from "next/link";

export const metadata = {
  title: "News & Updates",
  description: "Stay updated with the latest news and announcements from ALSC Private Limited.",
};

const ARTICLES = [
  {
    title: "Navigating the Specialty Chemicals Demand Surge in India",
    date: "March 2026",
    excerpt: "Indian specialty chemical demand is compounding at 8–10% annually, and the winners will be manufacturers who pair scale with documented quality. Here's how ALSC's capacity expansion and QC systems position us for it.",
    category: "Industry Insights",
    image: IMAGES.news[0],
  },
  {
    title: "Why Batch Traceability Matters More Than Ever",
    date: "February 2026",
    excerpt: "A recalled batch costs more than money — it costs trust. We walk through the electronic batch records, deviation logs, and analytical chains that make every ALSC shipment audit-proof, from drum to destination.",
    category: "Technical Insights",
    image: IMAGES.news[1],
  },
  {
    title: "ALSC Hits 72% Solvent Recovery — and Keeps Going",
    date: "January 2026",
    excerpt: "Two years after commissioning our thin-film evaporators and recovery columns, we're recycling 72% of process solvents. With zero liquid discharge fully operational and an 80% recovery target in sight, the roadmap is ahead of schedule.",
    category: "Sustainability",
    image: IMAGES.news[2],
  },
  {
    title: "Greener Routes to Key Pharmaceutical Intermediates",
    date: "December 2025",
    excerpt: "Our R&D team is presenting cost-efficient, waste-reducing synthesis routes at India Chem 2026 — proof that greener chemistry can also be cheaper chemistry, without giving up a point of purity.",
    category: "Events",
    image: IMAGES.news[3],
  },
];

export default function NewsPage() {
  return (
    <main>
      <PageHero
        title="News & Updates"
        description="From the lab bench to the plant floor — insights, announcements, and market perspective from ALSC."
        image={IMAGES.hero.bg}
      />

      <section className="section-padding bg-white" aria-labelledby="articles-heading">
        <div className="container-wide">
          <Reveal>
            <div className="text-center mb-12">
              <span className="text-label-sm text-brand-teal uppercase mb-3 block">Latest Updates</span>
              <h2 id="articles-heading" className="font-display text-display-lg text-navy-900 mb-4 text-balance">
                From the Lab Bench
              </h2>
              <p className="text-body-lg text-navy-500 max-w-2xl mx-auto">
                What we're learning in the reactors, the markets, and the sustainability reports — written by the people who run them.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-8">
            {ARTICLES.map((article, i) => (
              <Reveal key={i} delay={(i % 2) * 100}>
                <article className="group glass-card overflow-hidden hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 h-full">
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
              </Reveal>
            ))}
          </div>

          <Reveal direction="zoom">
            <div className="text-center mt-12 p-8 bg-navy-50 rounded-2xl">
              <h3 className="font-display font-semibold text-display-sm text-navy-900 mb-3">
                Want the Full Story?
              </h3>
              <p className="text-body-sm text-navy-500">
                Behind every article is a batch of real work. Ask us directly — we'll talk you through the chemistry, the data, and the decisions.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 mt-4 text-body-sm font-semibold text-brand-teal hover:text-teal-600 transition-colors"
              >
                Ask us directly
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
