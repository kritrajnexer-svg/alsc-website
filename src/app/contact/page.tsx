import { SITE, BROCHURE_URL } from "@/data/site";
import { IMAGES } from "@/data/images";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Contact Us",
  description: "Get in touch with ALSC Private Limited for inquiries, quotes, and partnerships.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const { product } = await searchParams;
  return (
    <main>
      <PageHero
        title="Contact Us"
        description="Start with a conversation. Product specs, custom synthesis, partnerships, or technical questions — we answer like chemists: precisely."
        image={IMAGES.hero.about}
      />

      <section className="section-padding bg-white" aria-labelledby="form-heading">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12">
            <Reveal direction="left">
              <div>
                <h2 id="form-heading" className="font-display text-display-lg text-primary mb-6 text-balance">
                  Let&apos;s Talk Chemistry
                </h2>
                <ContactForm productId={product} />
              </div>
            </Reveal>

            <Reveal direction="right" delay={100}>
              <div className="space-y-6">
                <div className="glass-card p-6">
                  <h3 className="font-display font-semibold text-body-base text-primary mb-5">Contact Information</h3>
                  <p className="text-body-sm text-on-surface-variant mb-5">
                    Prefer a human? So do we. Every message lands with our technical team — expect a reply from a chemist, not a bot.
                  </p>
                  <div className="space-y-5">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 bg-secondary-container rounded flex items-center justify-center flex-shrink-0 text-secondary">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-body-sm font-medium text-primary">Address</p>
                        <p className="text-body-sm text-on-surface-variant">{SITE.address}</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-10 h-10 bg-secondary-container rounded flex items-center justify-center flex-shrink-0 text-secondary">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-body-sm font-medium text-primary">Email</p>
                        <a href={`mailto:${SITE.email}`} className="text-body-sm text-secondary hover:text-teal-600 transition-colors">
                          {SITE.email}
                        </a>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-10 h-10 bg-secondary-container rounded flex items-center justify-center flex-shrink-0 text-secondary">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-body-sm font-medium text-primary">Phone</p>
                        <a href={`tel:${SITE.phone}`} className="text-body-sm text-secondary hover:text-teal-600 transition-colors">
                          {SITE.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div className="aspect-video bg-surface-container rounded overflow-hidden shadow-card-hover">
                  <img src={IMAGES.map} alt="Location map" className="w-full h-full object-cover" loading="lazy" />
                </div>

                {/* Brochure download */}
                <div className="glass-card p-6 text-center">
                  <div className="w-12 h-12 bg-secondary-container rounded flex items-center justify-center mx-auto mb-4 text-secondary">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                    </svg>
                  </div>
                  <h3 className="font-display font-semibold text-body-base text-primary mb-2">Download Brochure</h3>
                  <p className="text-body-sm text-on-surface-variant mb-4">
                    A full overview of our products, capabilities, and quality standards — in one downloadable file.
                    <span className="placeholder-badge ml-2">Demo</span>
                  </p>
                  <a
                    href={BROCHURE_URL}
                    className="btn-primary shadow-lg shadow-secondary/20"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                    </svg>
                    Download PDF
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
