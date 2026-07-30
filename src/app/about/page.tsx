import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import { SITE } from "@/data/site";
import Link from "next/link";

export const metadata = {
  title: "About Us",
  description: SITE.tagline + " Learn about our mission, values, and manufacturing capabilities.",
};

const VALUES = [
  {
    title: "Quality First",
    description: "Every batch meets rigorous quality standards and specifications.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Innovation Driven",
    description: "Continuous R&D investment to develop advanced chemical solutions.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    ),
  },
  {
    title: "Customer-Centric",
    description: "Building lasting partnerships through technical support and reliability.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
  },
  {
    title: "Safety First",
    description: "Stringent safety protocols protecting our people and environment.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: "Sustainable Practices",
    description: "Commitment to environmental responsibility and green chemistry.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.712 4.33a9.027 9.027 0 011.652 1.306c.51.51.944 1.064 1.306 1.652M16.712 4.33l-3.448 4.138m3.448-4.138a9.014 9.014 0 00-9.424 0M19.67 7.288l-4.138 3.448m4.138-3.448a9.014 9.014 0 010 9.424m-4.138-5.976a3.736 3.736 0 00-.88-1.388 3.737 3.737 0 00-1.388-.88m2.268 2.268a3.765 3.765 0 010 2.528m-2.268-4.796l-3.448 4.138m0 0a3.736 3.736 0 00-.88 1.388 3.765 3.765 0 000 2.528m.88-3.916l-4.138 3.448m0 0a9.027 9.027 0 01-1.306 1.652 9.027 9.027 0 01-1.652 1.306m2.958-2.958l-3.448 4.138m3.448-4.138a9.014 9.014 0 010 9.424m-3.448-5.286a3.736 3.736 0 001.388.88 3.765 3.765 0 002.528 0" />
      </svg>
    ),
  },
  {
    title: "Regulatory Compliance",
    description: "Full adherence to industry regulations and compliance standards.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
];

const WHY_CHOOSE = [
  { title: "State-of-the-Art Facility", description: "Modern manufacturing infrastructure at Saykha GIDC equipped with precision reactors and automated systems." },
  { title: "Experienced Team", description: "Skilled chemists, engineers, and quality professionals with decades of combined industry experience." },
  { title: "Scalable Production", description: "Flexible capacity to meet both small-scale R&D needs and large-volume commercial requirements." },
  { title: "Timely Delivery", description: "Reliable logistics network ensuring consistent on-time order fulfillment across India and globally." },
  { title: "Technical Support", description: "Dedicated application and formulation support team to help optimize your chemical processes." },
  { title: "Competitive Pricing", description: "Cost-effective solutions delivered without compromising on quality or safety standards." },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        title="About ALSC"
        description="A leading specialty chemical manufacturer based in Saykha GIDC, Gujarat, delivering quality solutions to industries worldwide."
        image="/images/hero-bg.jpg"
      />

      <section className="section-padding bg-white" aria-labelledby="mission-heading">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-label-sm text-brand-teal uppercase mb-3 block">Our Mission</span>
              <h2 id="mission-heading" className="font-display text-display-lg text-navy-900 mb-6 text-balance">
                Precision Chemistry, Uncompromising Quality
              </h2>
              <p className="text-body-lg text-navy-600 leading-relaxed mb-6">
                To deliver high-quality specialty chemicals that empower industries
                while maintaining the highest standards of safety, sustainability,
                and corporate responsibility.
              </p>
              <p className="text-body-base text-navy-500 leading-relaxed">
                At ALSC Private Limited, chemistry is the foundation of progress. Our commitment
                to innovation, precision, and reliability drives everything from raw material
                sourcing to final product delivery.
                <span className="placeholder-text ml-1">[About content for demo.]</span>
                <span className="placeholder-badge ml-2">Demo</span>
              </p>
            </div>
            <div className="space-y-6">
              {VALUES.map((val, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="w-12 h-12 bg-brand-teal/10 rounded-xl flex items-center justify-center flex-shrink-0 text-brand-teal group-hover:bg-brand-teal group-hover:text-white transition-all duration-300">
                    {val.icon}
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-navy-900 mb-1">{val.title}</h3>
                    <p className="text-body-sm text-navy-500">{val.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy-50" aria-labelledby="why-heading">
        <div className="container-wide">
          <div className="text-center mb-12">
            <span className="text-label-sm text-brand-teal uppercase mb-3 block">Why Choose ALSC</span>
            <h2 id="why-heading" className="font-display text-display-lg text-navy-900 mb-4 text-balance">
              What Sets Us Apart
            </h2>
            <p className="text-body-lg text-navy-500 max-w-2xl mx-auto">
              Key differentiators that make ALSC your trusted partner in specialty chemicals.
              <span className="placeholder-badge ml-2">Demo</span>
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE.map((item, i) => (
              <div key={i} className="glass-card p-6 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5">
                <h3 className="font-display font-semibold text-body-base text-navy-900 mb-2">{item.title}</h3>
                <p className="text-body-sm text-navy-500">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Ready to Partner with ALSC?"
        description="Contact us to discuss your chemical requirements and discover how we can support your business."
        primaryLabel="Request a Quote"
        primaryHref="/contact"
        secondaryLabel="View Products"
        secondaryHref="/products"
      />
    </main>
  );
}
