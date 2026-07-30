import { SITE } from "@/data/site";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact Us | ALSC Private Limited",
  description: "Get in touch with ALSC Private Limited for inquiries, quotes, and partnerships.",
};

export default function ContactPage() {
  return (
    <main>
      <section className="relative h-[50vh] min-h-[350px] flex items-center bg-navy-900">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 to-navy-900/40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white mb-4">
            Contact Us
          </h1>
          <p className="text-navy-200 text-lg max-w-2xl">
            We are here to help. Reach out for inquiries, quotes, or partnership opportunities.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="form-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 id="form-heading" className="font-display font-bold text-2xl text-navy-900 mb-6">
                Send Us a Message
              </h2>
              <ContactForm />
            </div>

            <div className="space-y-8">
              <div className="glass-card p-6">
                <h3 className="font-display font-semibold text-navy-900 mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <span className="text-xl flex-shrink-0" aria-hidden="true">📍</span>
                    <div>
                      <p className="text-sm font-medium text-navy-900">Address</p>
                      <p className="text-sm text-navy-500">{SITE.address}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-xl flex-shrink-0" aria-hidden="true">✉️</span>
                    <div>
                      <p className="text-sm font-medium text-navy-900">Email</p>
                      <a href={`mailto:${SITE.email}`} className="text-sm text-brand-blue hover:text-brand-teal transition-colors">
                        {SITE.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-xl flex-shrink-0" aria-hidden="true">📞</span>
                    <div>
                      <p className="text-sm font-medium text-navy-900">Phone</p>
                      <a href={`tel:${SITE.phone}`} className="text-sm text-brand-blue hover:text-brand-teal transition-colors">
                        {SITE.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="aspect-video bg-navy-100 rounded-2xl overflow-hidden">
                <img src="/images/location-map.jpg" alt="Location map" className="w-full h-full object-cover" loading="lazy" />
              </div>

              <div className="glass-card p-6 text-center">
                <h3 className="font-display font-semibold text-navy-900 mb-2">Download Brochure</h3>
                <p className="text-navy-500 text-sm mb-4">
                  [Placeholder: Add description of brochure content.]
                </p>
                <a
                  href="#"
                  className="inline-flex items-center px-6 py-3 bg-brand-teal text-white rounded-full font-semibold hover:bg-teal-600 transition-colors"
                >
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}