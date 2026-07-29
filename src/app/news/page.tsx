import { SITE } from "@/data/site";
import Link from "next/link";

export const metadata = {
  title: "News & Updates | ALSC Private Limited",
  description: "Stay updated with the latest news and announcements from ALSC Private Limited.",
};

export default function NewsPage() {
  const articles = [
    {
      title: "Industry Trends in Specialty Chemicals",
      date: "2026",
      excerpt: "[Placeholder: Add article summary about industry trends.]",
      category: "Industry Insights",
    },
    {
      title: "ALSC Expands Production Capacity",
      date: "2026",
      excerpt: "[Placeholder: Add news about expansion.]",
      category: "Company News",
    },
    {
      title: "Sustainability Initiatives Update",
      date: "2026",
      excerpt: "[Placeholder: Add sustainability program details.]",
      category: "Sustainability",
    },
  ];

  return (
    <main>
      <section className="relative h-[50vh] min-h-[350px] flex items-center bg-navy-900">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 to-navy-900/40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white mb-4">
            News & Updates
          </h1>
          <p className="text-navy-200 text-lg max-w-2xl">
            Recent developments and announcements from ALSC.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="articles-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" id="articles-heading">
            {articles.map((article, i) => (
              <article key={i} className="group glass-card overflow-hidden hover:shadow-glass-lg transition-shadow">
                <div className="aspect-video bg-navy-100 overflow-hidden">
                  <img
                    src={`/images/news/${i + 1}.jpg`}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold text-brand-teal uppercase tracking-wider">
                    {article.category}
                  </span>
                  <h3 className="font-display font-semibold text-lg text-navy-900 mt-2 mb-3 group-hover:text-brand-teal transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-navy-500 text-sm mb-4">{article.excerpt}</p>
                  <span className="text-xs text-navy-400">{article.date}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-navy-400 text-sm">
              [Placeholder: More news articles or archives available upon request.]
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}