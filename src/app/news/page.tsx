import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "News & Updates",
  description: "Stay updated with the latest news and announcements from ALSC Private Limited.",
};

const ARTICLES = [
  {
    title: "Industry Trends in Specialty Chemicals 2026",
    date: "March 2026",
    excerpt: "An overview of emerging trends shaping the specialty chemical industry, including sustainability drivers and digital transformation. [Placeholder article.]",
    category: "Industry Insights",
    image: "/images/news/1.jpg",
  },
  {
    title: "ALSC Expands Production Capacity at Saykha GIDC",
    date: "February 2026",
    excerpt: "New reactor lines and enhanced distillation capabilities to meet growing demand. [Placeholder news article.]",
    category: "Company News",
    image: "/images/news/2.jpg",
  },
  {
    title: "Sustainability Initiatives Update: Progress Report",
    date: "January 2026",
    excerpt: "Key milestones achieved in waste reduction, water recycling, and energy optimization programs. [Placeholder sustainability update.]",
    category: "Sustainability",
    image: "/images/news/3.jpg",
  },
  {
    title: "ALSC at India Chem 2026: Innovation Showcase",
    date: "December 2025",
    excerpt: "ALSC Private Limited to showcase latest product innovations at India's premier chemical exhibition. [Placeholder event coverage.]",
    category: "Events",
    image: "/images/news/4.jpg",
  },
];

export default function NewsPage() {
  return (
    <main>
      <PageHero
        title="News & Updates"
        description="Recent developments, insights, and announcements from ALSC."
        image="/images/hero-bg.jpg"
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
